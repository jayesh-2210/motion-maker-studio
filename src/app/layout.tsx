import type { Metadata } from "next";
import "./globals.css";
import { ProjectProvider } from "@/contexts/ProjectContext";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Motion Maker Studio",
  description: "AI-powered animation and motion content creation platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ProjectProvider>
          <Header />
          <main>{children}</main>
        </ProjectProvider>
      </body>
    </html>
  );
}
