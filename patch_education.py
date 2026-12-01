import re

with open('src/components/EducationSection.tsx', 'r') as f:
    content = f.read()

# 1. Remove text-justify
content = content.replace(' text-justify', '')

# 2. Modify badge coloring and title size
old_card = """                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#060910] text-xs font-medium text-slate-400 font-sans">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5 font-sans">
                    {item.title}
                  </h3>"""

new_card = """                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-md text-xs font-medium font-sans border ${
                      item.type === 'education' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' :
                      item.type === 'certification' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    }`}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-[15px] leading-tight font-bold text-white mb-1.5 font-sans" title={item.title}>
                    {item.title}
                  </h3>"""

content = content.replace(old_card, new_card)

with open('src/components/EducationSection.tsx', 'w') as f:
    f.write(content)
