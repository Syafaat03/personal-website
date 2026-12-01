import re

with open('src/components/ExperienceSection.tsx', 'r') as f:
    content = f.read()

# Remove text-justify
content = content.replace(' text-justify', '')

with open('src/components/ExperienceSection.tsx', 'w') as f:
    f.write(content)
