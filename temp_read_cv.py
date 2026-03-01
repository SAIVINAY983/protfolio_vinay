import sys
import subprocess
file_path = "C:\\Users\\saivi\\AppData\\Local\\Packages\\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\\LocalState\\sessions\\C33169FF460EAD584BCBDA85DD1C0A290C480FEC\\transfers\\2026-09\\pep cv upload.pdf"
try:
    import pypdf
except ImportError:
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'pypdf', '--quiet'])
    import pypdf

reader = pypdf.PdfReader(file_path)
text = ''
for page in reader.pages:
    text += page.extract_text() + '\n'

with open("C:\\Users\\saivi\\OneDrive\\Documents\\protfolio\\cv_text.txt", "w", encoding="utf-8") as f:
    f.write(text)
