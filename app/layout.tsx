import type { Metadata } from "next";
import { DM_Sans, Lora } from "next/font/google";
import { Toaster } from "sonner";
import { ReadyProvider } from "@/components/ready/ready-provider";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-ready-sans" });
const serif = Lora({ subsets: ["latin"], variable: "--font-ready-serif" });

export const metadata: Metadata = {
  title: { default: "Ready", template: "%s · Ready" },
  description: "Choose less. Begin gently.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} min-h-screen antialiased`}>
        <ReadyProvider>{children}</ReadyProvider>
        <Toaster position="bottom-center" richColors closeButton />
      </body>
    </html>
  );
}
