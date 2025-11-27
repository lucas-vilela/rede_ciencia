import { Ubuntu } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/daisy/NavBar";



const ubuntu = Ubuntu({
  variable: '--font-ubuntu',
  weight: "400",
  subsets: ["latin"]
})


export const metadata = {
  title: "Rede Ciência",
  description: "Esse software irá mapear e visualizar as redes de colaboração de pesquisadores de maneira interativa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={ubuntu.className}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
