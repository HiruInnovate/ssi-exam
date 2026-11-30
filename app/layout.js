import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ModalProvider } from '@/lib/contexts/ModalContext';
import Modal from '@/components/Modal';

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading", display: "swap" });

export const metadata = {
  title: "SSI Exam Portal | Coding & MCQ Assessment",
  description: "Official secure examination portal for Study Smart Innovations. Features proctored coding challenges and MCQ assessments.",
  keywords: "Study Smart Innovations, Exam Portal, Coding Exam, Programming Assessment, MCQ Exam",
  authors: [{ name: "Study Smart Innovations" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ModalProvider>
          {children}
          <Modal />
        </ModalProvider>
      </body>
    </html>
  );
}
