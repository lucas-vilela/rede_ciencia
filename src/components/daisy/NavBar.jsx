import { Send, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar({ children }) {
    return (
        <div className="navbar bg-primary-foreground shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>

                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-primary-foreground rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><Link className="text-base!" href={'/equipe'}><UsersRound size={14}/> Equipe</Link></li>
                        <li><Link className="text-base!" href={'/contato'}><Send size={14}/> Contato</Link></li>
                    </ul>
                </div>
                <Link href='/'>
                    <Image
                        src='/logo.png'
                        width={150}
                        height={50}
                        alt="logotipo" />
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 text-base">
                    <li><Link href={'/equipe'}><UsersRound size={14}/> Equipe</Link></li>
                    <li><Link href={'/contato'}><Send size={14}/> Contato</Link></li>
                </ul>
            </div>
            <div className="navbar-end">
                <Link href='/'>
                    <Image
                        src='/logolabeq.png'
                        width={40}
                        height={50}
                        alt="logotipo" />
                </Link>
            </div>
        </div>
    );
}