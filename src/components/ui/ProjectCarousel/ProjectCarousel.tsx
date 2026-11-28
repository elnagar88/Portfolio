import { useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import socialApp from '../../../assets/images/SocialApp.png'
import Ecommerce from '../../../assets/images/Ecommerce.png'
import Portfolio from '../../../assets/images/Portfolio.png'
import CrudSystem from '../../../assets/images/CrudSystem.png'

type Project = {
    title: string;
    image: string;
    alt: string;
    description: string;
    tags: string[];
    link?: string;
};

const projects: Project[] = [
    {
        title: "E-Commerce",
        image: Ecommerce,
        alt: "E-Commerce screenshot",
        description: "A modern e-commerce platform built with Next.js, allowing users to browse products, manage their carts and wishlists, and complete secure checkout. Features include authentication, product filtering, and a responsive user interface.",
        tags: ["Next", "TypeScript"],
        link: "https://e-commerce-ruddy-kappa-ns7bc6njyh.vercel.app/",
    },
    {
        title: "Social App",
        image: socialApp,
        alt: "Social App screenshot",
        description: "A social media application that allows users to connect, share posts, and interact with others through a simple and intuitive interface.",
        tags: ["React", "JavaScript"],
        link: "https://social-app-jade-mu.vercel.app/",
    },
    {
        title: "Portfolio",
        image: Portfolio,
        alt: "Portfolio screenshot",
        description: "A personal portfolio website showcasing my skills, projects, and experience as a Frontend Developer, featuring a clean, modern design and a fully responsive layout.",
        tags: ["React", "TypeScript"],
    },
    {
        title: "CRUD System",
        image: CrudSystem,
        alt: "CRUD System screenshot",
        description: "A smart login and sign-up system that stores user accounts in localStorage, with form validation, duplicate email checks, a password strength meter, and a personalized welcome page.",
        tags: ["JavaScript", "Bootstrap"],
        link: "https://crud-system-rosy.vercel.app/",
    },
];

// Literal class names so Tailwind picks them up
const orderClasses = ["order-1 delay-0", "order-2 delay-100", "order-3 delay-200", "order-4 delay-300"];

export default function ProjectsCarousel() {
    const [index, setIndex] = useState(0);
    const [dir, setDir] = useState("next");
    const count = projects.length;

    return (
        <section className="py-8">
            <div className="relative mx-auto max-w-6xl">
                <button
                    onClick={() => {
                        setDir("prev");
                        setIndex((index - 1 + count) % count);
                    }}
                    className="absolute -left-4 lg:-left-14 top-30 z-10 -translate-y-1/2 rounded-full bg-gray-100 dark:bg-[#222] p-3 md:p-4 text-black dark:text-white shadow transition hover:bg-gray-200 dark:hover:bg-[#333] cursor-pointer active:scale-90"
                >
                    <FaAngleLeft />
                </button>

                <button
                    onClick={() => {
                        setDir("next");
                        setIndex((index + 1) % count);
                    }}
                    className="absolute -right-4 lg:-right-14 top-30 z-10 -translate-y-1/2 rounded-full bg-gray-100 dark:bg-[#222] p-3 md:p-4 text-black dark:text-white shadow transition hover:bg-gray-200 dark:hover:bg-[#333] cursor-pointer active:scale-90"
                >
                    <FaAngleRight />
                </button>

                <div className="overflow-hidden">
                    <div key={index} className="flex">
                        {projects.map((project, i) => {
                            const position = (i - index + count) % count;
                            return (
                                <div
                                    key={project.title}
                                    className={`group w-full shrink-0 px-2 md:px-4 md:w-1/3 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:opacity-0 starting:blur-sm ${dir === "next" ? "starting:translate-x-10" : "starting:-translate-x-10"} ${orderClasses[position]}`}
                                >
                                    <div className="h-60 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-[#222]">
                                        <img src={project.image} alt={project.alt} className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                                    </div>
                                    <h3 className="mt-6 text-xl md:text-2xl font-bold text-black dark:text-white">{project.title}</h3>
                                    <p className="mt-2 text-base md:text-lg text-gray-600 dark:text-gray-400">
                                        {project.description}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="rounded-full bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300">{tag}</span>
                                        ))}
                                    </div>
                                    {project.link ? (
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-lg font-medium text-blue-600 dark:text-blue-400 hover:underline">
                                            View project →
                                        </a>
                                    ) : (
                                        <span className="mt-4 inline-block text-lg font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                                            View project →
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
