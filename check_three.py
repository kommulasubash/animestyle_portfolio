import os
import re

src_dir = r"C:\Users\subbu\animestyle_portfolio\src"

def check_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Simple heuristic: find 'new THREE.' that is NOT preceded by 'const ' or 'let ' or 'var ' at the start of the line or 'useMemo'
    lines = content.split('\n')
    for i, line in enumerate(lines):
        if 'new THREE.' in line:
            if 'const ' not in line and 'let ' not in line and 'var ' not in line and 'useMemo' not in line:
                print(f"{filepath}:{i+1}: {line.strip()}")

for root, _, files in os.walk(src_dir):
    for file in files:
        if file.endswith(('.ts', '.tsx')):
            check_file(os.path.join(root, file))
