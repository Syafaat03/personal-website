import re

with open('src/components/ProjectsSection.tsx', 'r') as f:
    content = f.read()

# Replace header structure
old_header = """        <div className="mb-12">
          <div className="font-mono text-xs font-bold text-cyan-400 mb-3 tracking-widest uppercase">
            Featured Projects
          </div>
          <h2 className="font-bold text-3xl md:text-4xl text-white mb-4 tracking-tight">
            Selected Engineering Work
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm md:text-base leading-relaxed">
            Applied technical research and engineering projects specializing in biomedical computer vision and statistical time-series forecasting.
          </p>
        </div>"""

new_header = """        <div className="max-w-3xl mb-16 md:mb-20">
          <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase font-mono">
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
            Selected Engineering Work
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans mt-4">
            Applied technical research and engineering projects specializing in biomedical computer vision and statistical time-series forecasting.
          </p>
        </div>"""

content = content.replace(old_header, new_header)

with open('src/components/ProjectsSection.tsx', 'w') as f:
    f.write(content)

