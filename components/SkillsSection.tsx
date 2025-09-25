import { bungeeFont } from "@/app/page";
import { SkillBadges } from "./SkillBadges";

export const SkillsSection = () => {

    return <>
        <div className="flex flex-col w-full items-center">
            <h2 className={`${bungeeFont.className}`}>
                Skills
            </h2>
            <SkillBadges/>
        </div>
    </>
}

export default SkillsSection;