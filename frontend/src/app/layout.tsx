import type { Metadata } from "next";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillProof | AI-Powered Skill Verification & Talent Intelligence",
  description: "Evidence-Based Skill Intelligence Engine (ESIE) verifying practical technical capabilities through multi-source assessment, code execution, GitHub inspection, and adaptive AI viva.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-navy-950 text-slate-100 flex flex-col antialiased selection:bg-cyan-500 selection:text-navy-950">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
