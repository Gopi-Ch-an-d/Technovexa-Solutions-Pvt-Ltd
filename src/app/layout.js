import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ 
  subsets: ["latin"],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

export const metadata = {
  title: "Technovexa Solutions Pvt Ltd ",
  description: "Technovexa Solutions Pvt Ltd provides cutting-edge IT services, professional consulting, and modern technology solutions for businesses.",
  icons: {
    icon: "/favicon-transparent-64.ico",
  },
};

import FloatingBackground from "@/components/FloatingBackground";
import WhatsAppFAB from "@/components/WhatsAppFAB";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${montserrat.className} bg-[#020617]`}>
        <FloatingBackground />
        <WhatsAppFAB />
        {children}
      </body>
    </html>
  );
}
