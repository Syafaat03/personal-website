import re

with open('src/components/SkillsSection.tsx', 'r') as f:
    content = f.read()

# Remove any text-justify just in case
content = content.replace(' text-justify', '')

old_chip = """                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-[#060910] text-xs font-medium text-slate-300 font-sans"
                      >
                        {skill}
                      </span>
                    ))}"""

new_chip = """                    {category.skills.map((skill, skillIdx) => {
                      const isCore = skillIdx < 3;
                      return (
                        <span
                          key={skill}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium font-sans border ${
                            isCore 
                              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.05)]' 
                              : 'bg-[#060910] text-slate-300 border-transparent'
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}"""

content = content.replace(old_chip, new_chip)

with open('src/components/SkillsSection.tsx', 'w') as f:
    f.write(content)
