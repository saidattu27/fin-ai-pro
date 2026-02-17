import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: 'FinAI Pro - Intelligent Finance Management',
  description: 'AI-powered finance and accounting application.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Sidebar />
        <main style={{ marginLeft: '260px', padding: '40px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
