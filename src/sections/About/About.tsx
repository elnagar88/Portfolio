import SkillBadge from "../../components/ui/SkillBadge/SkillBadge";

export default function About() {
    return <div className='py-12 container flex flex-col md:flex-row border-b border-black/10 dark:border-white/10 gap-6 md:gap-8 md:items-center scroll-mt-20' id="about">
        <div className="text-black dark:text-white text-3xl md:text-4xl font-nunito font-bold md:w-1/3 shrink-0">About Me</div>
        <div className="flex flex-col">
            <p className="text-gray-700 dark:text-[#f0f0f0] text-base md:text-xl tracking-wider">I'm a passionate Frontend Developer who enjoys turning ideas and designs into clean, responsive, and user-friendly web experiences.
                I work primarily with React, TypeScript, JavaScript, and modern CSS, focusing on writing clean, maintainable code and building intuitive user interfaces.
                I'm always eager to learn new technologies, improve my skills, and take on new challenges that help me grow as a developer.
            </p>
            <p className="text-black dark:text-white font-semibold my-5 text-xl">Skills</p>
            <div className="flex flex-wrap gap-2">
                <SkillBadge skill="HTML5" />
                <SkillBadge skill="CSS3" />
                <SkillBadge skill="JavaScript (ES6+)" />
                <SkillBadge skill="TypeScript" />
                <SkillBadge skill="React.js" />
                <SkillBadge skill="Next.js" />
                <SkillBadge skill="Responsive Web Design" />
                <SkillBadge skill="Tailwind CSS" />
                <SkillBadge skill="shadcn/ui" />
                <SkillBadge skill="Git & GitHub" />
            </div>
        </div>
    </div>
}
