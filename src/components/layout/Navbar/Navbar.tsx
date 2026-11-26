import { useState } from "react";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.classList.contains("dark"));

  return (
    <nav className="sticky top-0 z-50 w-full py-5 border-b border-black/10 dark:border-white/20 bg-white/80 dark:bg-[#121212]/80 backdrop-blur">
        <div className="relative flex justify-between items-center container">
            <a href="#hero" className="text-xl md:text-2xl font-semibold font-nunito text-black dark:text-white">Ahmed EL-Najjar</a>

            <div className="flex items-center gap-4 md:gap-8">
                <ul className={`${open ? "flex" : "hidden"} absolute top-full left-0 mt-5 w-full flex-col items-center gap-5 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1a1a1a] py-6 md:static md:mt-0 md:flex md:w-auto md:flex-row md:gap-8 md:border-0 md:bg-transparent md:py-0 md:dark:bg-transparent text-gray-500 dark:text-gray-400 font-nunito text-xl`}>
                    <li><a href="#work" onClick={() => setOpen(false)} className="inline-block hover:text-black dark:hover:text-white hover:scale-110 duration-300">Work</a></li>
                    <li><a href="#about" onClick={() => setOpen(false)} className="inline-block hover:text-black dark:hover:text-white hover:scale-110 duration-300">About</a></li>
                    <li><a href="#contact" onClick={() => setOpen(false)} className="inline-block hover:text-black dark:hover:text-white hover:scale-110 duration-300">Contact</a></li>
                </ul>

                <button
                    onClick={() => {
                        document.documentElement.classList.toggle("dark");
                        localStorage.theme = dark ? "light" : "dark";
                        setDark(!dark);
                    }}
                    aria-label="Toggle theme"
                    className="rounded-full p-2 text-lg text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer duration-300"
                >
                    {dark ? <FaSun /> : <FaMoon />}
                </button>

                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    className="md:hidden text-xl text-black dark:text-white cursor-pointer"
                >
                    {open ? <FaTimes /> : <FaBars />}
                </button>
            </div>
        </div>
    </nav>
  )
}
