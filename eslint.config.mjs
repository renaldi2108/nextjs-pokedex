import { defineConfig, globalIgnores } from "eslint/config";
import { fileNaming } from "./eslint-rules/file-naming.mjs";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const FEATURES = ["pokedex", "detail", "favorites"];
const climbing = { group: ["../../*"], message: "Gunakan alias @/… untuk impor lintas folder." };
const fence = (files, groups, message) => ({
  files,
  rules: {
    "no-restricted-imports": ["error", { patterns: groups.length ? [{ group: groups, message }, climbing] : [climbing] }],
  },
});

const TS_RESTRICT = "@typescript-eslint/no-restricted-imports";
const restrict = (files, { patterns = [], paths = [] }) => ({ files, rules: { [TS_RESTRICT]: ["error", { patterns, paths }] } });

const LOGIC = {
  group: ["@/features/*/lib/*", "@/shared/lib/*", "!@/shared/lib/palette", "@/shared/navigation/*"],
  allowTypeImports: true,
  message: "Komponen tidak boleh berisi business logic: hitung di lib/ (UI state) dan kirim hasilnya lewat props.",
};

const STATE = {
  group: ["**/controllers/*", "@/shared/store/*", "@/shared/hooks/use-favorites", "@/shared/hooks/use-navigation-trail", "@/server", "@/server/*"],
  message: "State, favorit dan data diakses lewat controller, lalu dikirim lewat props.",
};

const UI = ["**/components/*", "@/features/*/ui/*", "@/shared/ui/*"];

const PURE = {
  group: [
    "react",
    "react-dom",
    "react/*",
    "react-dom/*",
    "next",
    "next/*",
    "@/features/*/ui/*",
    "@/shared/ui/*",
    "@/features/*/hooks/*",
    "@/shared/hooks/*",
    "@/features/*/controllers/*",
    "@/shared/controllers/*",
  ],
  message: "Logika, UI state, konstanta dan store ditulis tanpa React, Next.js, hook, controller maupun UI.",
};

const HOOK_MESSAGE = "Hook React/Next.js dipakai di controllers/ (state & event screen) atau hooks/ (perilaku reusable), lalu dipanggil dari sini.";
const HOOKS_OUTSIDE = [
  {
    name: "react",
    importNames: ["use", "useState", "useReducer", "useEffect", "useLayoutEffect", "useMemo", "useCallback", "useRef", "useSyncExternalStore", "useContext", "useTransition", "useOptimistic", "useActionState"],
    message: HOOK_MESSAGE,
  },
  { name: "react-dom", importNames: ["browser", "useFormStatus"], message: HOOK_MESSAGE },
  { name: "next/navigation", importNames: ["useRouter", "usePathname", "useSearchParams", "useParams"], message: HOOK_MESSAGE },
];

const NAMING = "@typescript-eslint/naming-convention";
const BASE_NAMES = [
  { selector: "default", format: ["camelCase"], leadingUnderscore: "allow" },
  { selector: "import", format: ["camelCase", "PascalCase"] },
  { selector: "variable", format: ["camelCase", "UPPER_CASE"] },
  { selector: "variable", modifiers: ["destructured"], format: null },
  { selector: "parameter", format: ["camelCase"], leadingUnderscore: "allow" },
  { selector: "typeLike", format: ["PascalCase"] },
  { selector: "interface", format: ["PascalCase"], custom: { regex: "^I[A-Z]", match: false } },
  { selector: "enumMember", format: ["PascalCase"] },
  { selector: ["objectLiteralProperty", "typeProperty"], format: ["camelCase", "PascalCase"] },
  { selector: ["objectLiteralProperty", "typeProperty"], modifiers: ["requiresQuotes"], format: null },
  { selector: "objectLiteralProperty", filter: { regex: "^__html$", match: true }, format: null },
];
const NOT_A_HOOK = { regex: "^use[A-Z]", match: false };
const PLAIN_NAMES = [...BASE_NAMES, { selector: "function", format: ["camelCase"], custom: NOT_A_HOOK }];
const COMPONENT_NAMES = [...BASE_NAMES, { selector: "function", format: ["camelCase", "PascalCase"], custom: NOT_A_HOOK }];
const names = (files, rules, ignores = []) => ({ files, ignores, rules: { [NAMING]: ["error", ...rules] } });

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    "test-results/**",
    "playwright-report/**",
  ]),
  fence(
    ["src/shared/**"],
    ["@/features/*", "@/server/*", "@/server", "@/app/*"],
    "shared dipakai semua lapisan dan tidak boleh bergantung pada features, server, atau app.",
  ),
  ...FEATURES.map((name) =>
    fence(
      [`src/features/${name}/**`],
      [
        ...FEATURES.filter((other) => other !== name).map((other) => `@/features/${other}/*`),
        "@/server/*",
        "@/server",
        "@/app/*",
      ],
      `Fitur ${name} tidak boleh mengimpor fitur lain atau server; pindahkan yang dipakai bersama ke shared, dan biarkan halaman yang mengambil data.`,
    ),
  ),
  fence(
    ["src/server/**"],
    ["@/features/*", "@/app/*", "@/shared/ui/*", "@/shared/hooks/*", "@/shared/controllers/*", "@/shared/store/*"],
    "Server (data access layer) hanya memakai shared/lib dan shared/constants; ia tidak mengenal UI, hook, controller, store maupun fitur.",
  ),
  fence(["src/app/**"], [], ""),
  restrict(["src/features/*/ui/components/**", "src/shared/ui/components/**"], {
    patterns: [LOGIC, STATE],
    paths: [...HOOKS_OUTSIDE],
  }),
  restrict(["src/features/*/ui/*.tsx", "src/shared/ui/*.tsx"], {
    patterns: [
      {
        group: ["@/shared/store/*", "@/shared/hooks/use-favorites", "@/server", "@/server/*"],
        message: "Screen mengambil state dan data dari controller-nya, bukan langsung.",
      },
    ],
    paths: [...HOOKS_OUTSIDE],
  }),
  restrict(["src/app/**"], { paths: [...HOOKS_OUTSIDE] }),
  restrict(
    [
      "src/features/*/lib/**",
      "src/features/*/constants.ts",
      "src/shared/lib/**",
      "src/shared/constants/**",
      "src/shared/navigation/**",
      "src/shared/store/**",
    ],
    { patterns: [PURE] },
  ),
  restrict(["src/features/*/controllers/**", "src/shared/controllers/**"], {
    patterns: [{ group: UI, message: "Controller memegang state dan event; tampilan ada di ui/." }],
  }),
  restrict(["src/features/*/hooks/**", "src/shared/hooks/**"], {
    patterns: [
      {
        group: [...UI, "**/controllers/*"],
        message: "Hook adalah perilaku yang bisa dipakai ulang: tidak bergantung pada tampilan maupun controller.",
      },
    ],
  }),
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/app/**", "src/**/constants.ts", "src/shared/constants/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Program > VariableDeclaration[kind='const'] > VariableDeclarator[id.name=/^[A-Z][A-Z0-9_]*$/]",
          message: "Konstanta (NAMA_KAPITAL) diletakkan di file constants.",
        },
        {
          selector:
            "Program > ExportNamedDeclaration > VariableDeclaration[kind='const'] > VariableDeclarator[id.name=/^[A-Z][A-Z0-9_]*$/]",
          message: "Konstanta (NAMA_KAPITAL) diletakkan di file constants.",
        },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}", "test/**/*.{ts,tsx}", "e2e/**/*.ts"],
    plugins: { local: { rules: { "file-naming": fileNaming } } },
    rules: { "local/file-naming": "error" },
  },
  names(["src/**/*.ts", "test/**/*.ts", "e2e/**/*.ts"], PLAIN_NAMES),
  names(["src/**/*.tsx", "test/**/*.tsx"], COMPONENT_NAMES),
  names(["src/features/*/ui/**", "src/shared/ui/**"], [
    ...COMPONENT_NAMES,
    { selector: "function", modifiers: ["exported"], format: ["PascalCase"] },
  ]),
  names(["src/features/*/controllers/**", "src/shared/controllers/**"], [
    ...PLAIN_NAMES,
    { selector: "function", modifiers: ["exported"], format: ["camelCase"], custom: { regex: "^use[A-Z][A-Za-z]*Controller$", match: true } },
  ]),
  names(["src/features/*/hooks/**", "src/shared/hooks/**"], [
    ...PLAIN_NAMES,
    { selector: "function", modifiers: ["exported"], format: ["camelCase"], custom: { regex: "^use[A-Z]", match: true } },
  ]),
  names(["src/shared/store/**"], [
    ...PLAIN_NAMES,
    { selector: "variable", modifiers: ["exported"], format: ["camelCase"], custom: { regex: "Store$", match: true } },
  ]),
  names(["src/**/constants.ts", "src/shared/constants/**"], [
    ...PLAIN_NAMES,
    { selector: "variable", modifiers: ["exported"], format: ["UPPER_CASE"] },
  ]),
]);

export default eslintConfig;
