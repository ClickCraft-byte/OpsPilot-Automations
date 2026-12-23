import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpsPilot Automations | Your business. Running smarter.",
  description: "Practical business automation for growing teams. Connect your tools, simplify repetitive work, and make more room for growth.",
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
