export default function SkillBadge({ skill }: { skill: string }) {
    return (
        <span className="whitespace-nowrap rounded-full border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-[#222] px-3 py-1 text-sm text-gray-700 dark:text-gray-300 transition hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white duration-300">
            {skill}
        </span>
    );
}
