import os
import glob

files = glob.glob("src/**/*.ts*", recursive=True)

for file in files:
    with open(file, "r") as f:
        content = f.read()
    
    modified = False
    new_lines = []
    for line in content.split('\n'):
        if line.startswith('import {') and 'domain/models' in line:
            new_lines.append(line.replace('import {', 'import type {', 1))
            modified = True
        else:
            new_lines.append(line)
            
    if modified:
        with open(file, "w") as f:
            f.write('\n'.join(new_lines))
