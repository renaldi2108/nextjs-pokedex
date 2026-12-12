import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { NavigationTracker } from "@/shared/ui/navigation-tracker";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: { default: "Pokedex", template: "%s · Pokedex" },
  description: "Pokédex 151 Pokémon pertama: cari, saring per tipe, lihat stat dan evolusinya, simpan favorit.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#111118" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${roboto.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full font-sans">
        <NavigationTracker />
        {children}
      </body>
    </html>
  );
}
