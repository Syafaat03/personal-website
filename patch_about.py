import re

with open('src/components/AboutSection.tsx', 'r') as f:
    content = f.read()

# 1. Remove text-justify
content = content.replace(' text-justify', '')

# 2. Rewrite the pillar card to match skills card structure (inline icon, border bottom)
old_card = """                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>"""

new_card = """                <div>
                  <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-800/40">
                    <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white tracking-wide font-sans">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>"""

content = content.replace(old_card, new_card)

with open('src/components/AboutSection.tsx', 'w') as f:
    f.write(content)
