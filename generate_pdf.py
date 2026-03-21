from fpdf import FPDF
import os

class PDF(FPDF):
    def header(self):
        self.set_font('helvetica', 'B', 15)
        self.cell(0, 10, 'Portfolio Presentation Script: B Sai Vinay', border=False, ln=1, align='C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('helvetica', 'I', 8)
        self.cell(0, 10, f'Page {self.page_no()}/{{nb}}', align='C')

def create_pdf(input_file, output_file):
    pdf = PDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.add_page()
    pdf.set_font("helvetica", size=12)

    if not os.path.exists(input_file):
        print(f"Error: {input_file} not found.")
        return

    with open(input_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    for line in lines:
        line = line.strip()
        if not line:
            pdf.ln(5)
            continue
        
        # Simple Markdown parsing
        if line.startswith('# '):
            pdf.ln(5)
            pdf.set_font("helvetica", 'B', 16)
            pdf.multi_cell(0, 10, line[2:])
            pdf.set_font("helvetica", size=12)
        elif line.startswith('## '):
            pdf.ln(5)
            pdf.set_font("helvetica", 'B', 14)
            pdf.multi_cell(0, 10, line[3:])
            pdf.set_font("helvetica", size=12)
        elif line.startswith('### '):
            pdf.ln(2)
            pdf.set_font("helvetica", 'B', 12)
            pdf.multi_cell(0, 10, line[4:])
            pdf.set_font("helvetica", size=12)
        elif line.startswith('---'):
            pdf.line(pdf.get_x(), pdf.get_y(), pdf.get_x() + 190, pdf.get_y())
            pdf.ln(2)
        elif line.startswith('*Action:'):
            pdf.set_font("helvetica", 'I', 11)
            pdf.set_text_color(100, 100, 100)
            pdf.multi_cell(0, 7, line)
            pdf.set_text_color(0, 0, 0)
            pdf.set_font("helvetica", size=12)
        else:
            pdf.multi_cell(0, 7, line)

    pdf.output(output_file)
    print(f"PDF successfully created: {output_file}")

if __name__ == "__main__":
    script_path = r"C:\Users\saivi\.gemini\antigravity\brain\f46b347c-22e9-4245-9b11-3c5d6b7f2b56\presentation_script.md"
    output_pdf = r"C:\Users\saivi\OneDrive\Documents\protfolio\Presentation_Script_B_Sai_Vinay.pdf"
    create_pdf(script_path, output_pdf)
