
import { Facebook, Instagram } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer({ children }) {
    return (
        <footer className="flex  gap-4  bg-primary-foreground  p-4 sm:p-10">
            <aside className="flex sm:w-1/2 gap-2 text-sm sm:text-base text-muted-foreground items-center">
                <Link href='/'>
                    <Image
                        src='/logolabeq.png'
                        width={50}
                        height={100}
                        alt="logotipo" />
                </Link>
                <p>
                    Laboratório de ensino de Química.
                    <br />
                    Frase de efeito
                </p>
            </aside>
            <nav className="flex flex-col items-start sm:w-1/2">
                <h6 className="footer-title">Social</h6>
                <div className="grid grid-flow-col gap-4">

                    <Link href={'/'}>
                        <Facebook size={24} />
                    </Link>
                    <Link href={'/'}>
                        <Instagram size={24} />
                    </Link>
                </div>
            </nav>
        </footer>
    );
}