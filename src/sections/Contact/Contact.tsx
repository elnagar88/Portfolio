import EmailButton from "../../components/ui/EmailButton/EmailButton";

export default function Contact() {
  return <div className="text-black dark:text-white py-12 container border-b border-black/10 dark:border-white/10 scroll-mt-20" id="contact">
    <h6 className="text-3xl md:text-4xl font-bold font-nunito">Let's work together</h6>
    <p className="text-gray-600 dark:text-[#a0a0a0] my-5">Have a project or a job opening? Send me an email.</p>
    <EmailButton email="ahmedelnajjar786@gmail.com"/>
    <div className="flex flex-wrap gap-5 py-5 font-semibold text-lg md:text-xl">
        <a href="https://github.com/elnagar88" target="_blank" rel="noopener noreferrer" className="border-b border-black/20 dark:border-white/20 hover:text-blue-600 dark:hover:text-blue-300 duration-300">GitHub</a>
        <a href="https://www.linkedin.com/in/ahmed-elnajjar-44892a225/" target="_blank" rel="noopener noreferrer" className="border-b border-black/20 dark:border-white/20 hover:text-blue-600 dark:hover:text-blue-300 duration-300">LinkedIn</a>
        <a href="https://wa.me/201271699212" target="_blank" rel="noopener noreferrer" className="border-b border-black/20 dark:border-white/20 hover:text-blue-600 dark:hover:text-blue-300 duration-300">WhatsApp</a>
    </div>
  </div>
}
