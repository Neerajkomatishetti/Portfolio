
import { SkillBadges } from "./SkillBadges";

export const SkillsSection = () => {
  return (
    <>
      <section>
        <div className="flex flex-col w-full items-center">
          <h2 className="font-mono text-lg font-bold">Skills</h2>
          <SkillBadges />
        </div>
      </section>
    </>
  );
};

export default SkillsSection;
