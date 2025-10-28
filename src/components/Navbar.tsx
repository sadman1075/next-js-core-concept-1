"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname()

    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul


                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><Link href="/" className={`${pathname === "/home" ? "text-blue-500 font-semibold underline" : "hover:underline"}`}>home</Link></li>
                            <li><Link href="/product">products</Link></li>
                            <li>
                                <Link href="/dashboard" className={`${pathname === "/dashboard" ? "text-blue-500 font-semibold underline" : " hover:underline"}`}>Dashboard</Link>

                            </li>
                        <li><Link href="/contact" className={`${pathname === "/contact" ? "text-blue-500 font-semibold underline" : " hover:underline"}`}>contacts</Link></li>
                        </ul>
                    </div>
                    <Link href={"/"} className="btn btn-ghost text-xl">daisyUI</Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><Link href="/" className={`${pathname === "/" ? "text-blue-500 font-semibold underline" : " hover:underline"}`}>home</Link></li>
                        <li><Link href="/product" className={`${pathname === "/product" ? "text-blue-500 font-semibold underline" : " hover:underline"}`}>Products</Link></li>
                        <li>
                            <details>
                                <summary><Link href="/dashboard" className={`${pathname === "/dashboard" ? "text-blue-500 font-semibold underline" : " hover:underline"}`}>Dashboard</Link></summary>

                            </details>
                        </li>
                        <li><Link href="/contact" className={`${pathname === "/contact" ? "text-blue-500 font-semibold underline" : " hover:underline"}`}>contacts</Link></li>
                    </ul>
                </div>
                <div className="navbar-end gap-5">
                    <input type="text" placeholder="Search" className="input input-bordered w-40 md:w-auto" />

                    <Link href={"/login"} className="btn">Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;