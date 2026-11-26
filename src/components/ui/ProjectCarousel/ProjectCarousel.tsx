import { useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import socialApp from '../../../assets/images/SocialApp.png'
import Ecommerce from '../../../assets/images/Ecommerce.png'
import Portfolio from '../../../assets/images/Portfolio.png'

export default function ProjectsCarousel() {
    const [index, setIndex] = useState(0);
    const [dir, setDir] = useState("next");

    return (
        <section className="py-8">
            <div className="relative mx-auto max-w-6xl">
                <button
                    onClick={() => {
                        setDir("prev");
                        setIndex(index === 0 ? 2 : index - 1);
                    }}
                    className="absolute -left-4 lg:-left-14 top-30 z-10 -translate-y-1/2 rounded-full bg-gray-100 dark:bg-[#222] p-3 md:p-4 text-black dark:text-white shadow transition hover:bg-gray-200 dark:hover:bg-[#333] cursor-pointer active:scale-90"
                >
                    <FaAngleLeft />
                </button>

                <button
                    onClick={() => {
                        setDir("next");
                        setIndex(index === 2 ? 0 : index + 1);
                    }}
                    className="absolute -right-4 lg:-right-14 top-30 z-10 -translate-y-1/2 rounded-full bg-gray-100 dark:bg-[#222] p-3 md:p-4 text-black dark:text-white shadow transition hover:bg-gray-200 dark:hover:bg-[#333] cursor-pointer active:scale-90"
                >
                    <FaAngleRight />
                </button>

                <div className="overflow-hidden">
                    <div key={index} className="flex">
                        {/* Card 1 */}
                        <div
                            className={`group w-full shrink-0 px-2 md:px-4 md:w-1/3 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:opacity-0 starting:blur-sm ${dir === "next" ? "starting:translate-x-10" : "starting:-translate-x-10"} ${index === 0 ? "order-1 delay-0" : index === 1 ? "order-3 delay-200" : "order-2 delay-100"}`}
                        >
                            <div className="h-60 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-[#222]">
                                <img src={Ecommerce} alt="E-Commerce screenshot" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                            </div>
                            <h3 className="mt-6 text-xl md:text-2xl font-bold text-black dark:text-white">E-Commerce</h3>
                            <p className="mt-2 text-base md:text-lg text-gray-600 dark:text-gray-400">
                                A modern e-commerce platform built with Next.js, allowing users to browse products, manage their carts and wishlists, and complete secure checkout. Features include authentication, product filtering, and a responsive user interface.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                <span className="rounded-full bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300">Next</span>
                                <span className="rounded-full bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300">TypeScript</span>
                            </div>
                            <a href="https://e-commerce-ruddy-kappa-ns7bc6njyh.vercel.app/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-lg font-medium text-blue-600 dark:text-blue-400 hover:underline">
                                View project →
                            </a>
                        </div>

                        {/* Card 2 */}
                        <div
                            className={`group w-full shrink-0 px-2 md:px-4 md:w-1/3 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:opacity-0 starting:blur-sm ${dir === "next" ? "starting:translate-x-10" : "starting:-translate-x-10"} ${index === 0 ? "order-2 delay-100" : index === 1 ? "order-1 delay-0" : "order-3 delay-200"}`}
                        >
                            <div className="h-60 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-[#222]">
                                <img src={socialApp} alt="Social App screenshot" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                            </div>
                            <h3 className="mt-6 text-xl md:text-2xl font-bold text-black dark:text-white">Social App</h3>
                            <p className="mt-2 text-base md:text-lg text-gray-600 dark:text-gray-400">
                                A social media application that allows users to connect, share posts, and interact with others through a simple and intuitive interface.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                <span className="rounded-full bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300">React</span>
                                <span className="rounded-full bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300">JavaScript</span>
                            </div>
                            <a href="https://social-app-jade-mu.vercel.app/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-lg font-medium text-blue-600 dark:text-blue-400 hover:underline">
                                View project →
                            </a>
                        </div>

                        {/* Card 3 */}
                        <div
                            className={`group w-full shrink-0 px-2 md:px-4 md:w-1/3 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:opacity-0 starting:blur-sm ${dir === "next" ? "starting:translate-x-10" : "starting:-translate-x-10"} ${index === 0 ? "order-3 delay-200" : index === 1 ? "order-2 delay-100" : "order-1 delay-0"}`}
                        >
                            <div className="h-60 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-[#222]">
                                <img src={Portfolio} alt="Portfolio screenshot" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                            </div>
                            <h3 className="mt-6 text-xl md:text-2xl font-bold text-black dark:text-white">Portfolio</h3>
                            <p className="mt-2 text-base md:text-lg text-gray-600 dark:text-gray-400">
                                A personal portfolio website showcasing my skills, projects, and experience as a Frontend Developer, featuring a clean, modern design and a fully responsive layout.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                <span className="rounded-full bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300">React</span>
                                <span className="rounded-full bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300">TypeScript</span>
                            </div>
                            <span className="mt-4 inline-block text-lg font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                                View project →
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}