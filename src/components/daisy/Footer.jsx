
import { Facebook, Instagram } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer({ children }) {
    return (
        <footer className="footer gap-2 sm:gap-4 sm:footer-horizontal bg-primary-foreground text-primary p-10">
            <aside className="flex sm:flex-col">
                <Link href='/'>
                    <Image
                        src='/logolabeq.png'
                        width={80}
                        height={100}
                        alt="logotipo" />
                </Link>
                <p>
                    Laboratório de ensino de Química.
                    <br />
                    Frase de efeito sobre o laboratório de química da UFPEL
                </p>
            </aside>
            <nav>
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