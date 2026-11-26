import me from "../../assets/images/Me.jpeg"

export default function Hero() {
  return (
    <div className="container flex flex-col-reverse md:flex-row min-h-[calc(100svh-73px)] items-center justify-center md:justify-between gap-10 py-12 border-b border-black/10 dark:border-white/10 scroll-mt-20" id="hero">
        <div className="w-full md:w-1/2 flex flex-col gap-5 text-center md:text-left">
            <h4 className="text-blue-600 dark:text-[#7d9bff] text-lg md:text-xl">Frontend Developer</h4>
            <h6 className="text-black dark:text-white text-4xl md:text-5xl lg:text-6xl font-bold">Hi, I'm Ahmed. I build clean, fast websites.</h6>
            <p className="text-gray-600 dark:text-[#a0a0a0] text-lg md:text-xl font-nunito">I turn ideas and designs into responsive, interactive websites using React and TypeScript.</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 mt-3">
                <a href="#work" className="p-3 rounded-xl border border-black dark:border-white bg-black text-white dark:bg-white dark:text-black hover:bg-transparent hover:text-black dark:hover:bg-transparent dark:hover:text-white duration-300">View My Work</a>
                <a href="#contact" className="p-3 rounded-xl border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black duration-300">Contact Me</a>
            </div>
        </div>
        <div className="w-2/3 sm:w-1/2 md:w-[40%]">
            <img src={me} alt="Ahmed EL-Najjar" className="w-full rounded-2xl" />
        </div>
    </div>
  )
}
