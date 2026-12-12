import { existsSync } from "node:fs";
import path from "node:path";

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ROUTE_SEGMENT = /^(?:\[{1,2}(?:\.\.\.)?[a-z][a-zA-Z0-9]*\]{1,2}|\([a-z0-9-]+\)|_[a-z0-9-]+|@[a-z0-9-]+)$/;
const FILE = /^(?<stem>[^.]+)(?<suffix>(?:\.(?:test|spec|d))?)\.(?<ext>tsx?|mts|mjs)$/;

const pascal = (kebab) => kebab.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const camel = (kebab) => {
  const p = pascal(kebab);
  return p[0].toLowerCase() + p.slice(1);
};

function exportedNames(program) {
  const names = new Set();
  for (const statement of program.body) {
    if (statement.type !== "ExportNamedDeclaration" || !statement.declaration) continue;
    const declaration = statement.declaration;
    if (declaration.type === "FunctionDeclaration" && declaration.id) names.add(declaration.id.name);
    if (declaration.type === "VariableDeclaration") {
      for (const v of declaration.declarations) if (v.id.type === "Identifier") names.add(v.id.name);
    }
  }
  return names;
}

export const fileNaming = {
  meta: {
    type: "problem",
    docs: { description: "Folder and file names by role, and names that match what a file exports." },
    schema: [],
    messages: { naming: "{{message}}" },
  },
  create(context) {
    const relative = path.relative(context.cwd, context.filename).split(path.sep);
    const [root] = relative;
    if (!["src", "test", "e2e"].includes(root)) return {};
    const base = relative.at(-1);
    const folders = relative.slice(1, -1);
    const file = `/${relative.join("/")}`;

    return {
      Program(program) {
        const problems = [];
        const report = (message) => problems.push(message);
        const match = FILE.exec(base);
        if (!match) {
          report(`"${base}" bukan nama file yang dikenali (gunakan .ts, .tsx, .test.ts(x) atau .spec.ts).`);
        } else {
          const { stem, suffix, ext } = match.groups;
          const exported = exportedNames(program);
          const mustExport = (name, why) => {
            if (!exported.has(name)) report(`${why} harus mengekspor "${name}" sesuai nama filenya.`);
          };

          for (const folder of folders) {
            const routeSegment = root === "src" && relative[1] === "app" && ROUTE_SEGMENT.test(folder);
            if (!KEBAB.test(folder) && !routeSegment) report(`Nama folder "${folder}" harus kebab-case.`);
          }
          if (!KEBAB.test(stem)) report(`Nama file "${base}" harus kebab-case.`);

          if (root === "src") {
            if (suffix) report("File test tidak diletakkan di src/; letakkan di test/ dengan path yang sama.");
            const plain = (why) => ext === "tsx" && report(`${why} berisi TypeScript biasa: gunakan .ts, bukan .tsx.`);

            if (file.includes("/controllers/")) {
              if (!stem.endsWith("-controller")) report("File di controllers/ dinamai <nama>-controller.ts.");
              plain("Controller");
              mustExport(`use${pascal(stem)}`, "Controller");
            } else if (file.includes("/hooks/")) {
              if (!stem.startsWith("use-")) report("File di hooks/ dinamai use-<nama>.ts.");
              plain("Hook");
              mustExport(camel(stem), "Hook");
            } else if (file.includes("/store/")) {
              if (!stem.endsWith("-store")) report("File di store/ dinamai <nama>-store.ts.");
              plain("Store");
              mustExport(camel(stem), "Store");
            } else if (file.includes("/ui/")) {
              if (ext !== "tsx") report("File di ui/ adalah tampilan: gunakan .tsx.");
              if (stem.endsWith("-screen")) mustExport(pascal(stem), "Screen");
            } else if (/\/(lib|constants|navigation|server)\//.test(file) || stem === "constants") {
              plain("Logika, konstanta dan data");
              if (stem.endsWith("-ui-state")) mustExport(camel(stem), "UI state");
            }
          }

          if (root === "test" && folders[0] !== "support") {
            if (suffix !== ".test") report("File di test/ dinamai <nama>.test.ts(x), sesuai file yang dites di src/.");
            const mirror = path.join(context.cwd, "src", ...folders, stem);
            if (!existsSync(`${mirror}.ts`) && !existsSync(`${mirror}.tsx`)) {
              report(`Test ini tidak mencerminkan file di src/: tidak ada src/${[...folders, stem].join("/")}.ts(x).`);
            }
          }

          if (root === "e2e" && suffix !== ".spec") report("File di e2e/ dinamai <nama>.spec.ts.");
        }
        for (const message of problems) context.report({ node: program, messageId: "naming", data: { message } });
      },
    };
  },
};
