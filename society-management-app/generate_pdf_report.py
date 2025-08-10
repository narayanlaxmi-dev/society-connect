#!/usr/bin/env python3
"""
PDF Report Generator for Society Management System
Generates a professional PDF report from the markdown file
"""

import os
import sys
from datetime import datetime

def create_html_from_markdown():
    """Convert markdown to HTML with custom styling"""
    
    # Read the markdown file
    try:
        with open('project-report.md', 'r', encoding='utf-8') as f:
            markdown_content = f.read()
    except FileNotFoundError:
        print("❌ Error: project-report.md not found!")
        return None
    
    # Simple markdown to HTML conversion
    html_content = markdown_content
    
    # Replace markdown headers
    html_content = html_content.replace('# ', '<h1>').replace('\n# ', '</h1>\n<h1>')
    html_content = html_content.replace('## ', '<h2>').replace('\n## ', '</h2>\n<h2>')
    html_content = html_content.replace('### ', '<h3>').replace('\n### ', '</h3>\n<h3>')
    html_content = html_content.replace('#### ', '<h4>').replace('\n#### ', '</h4>\n<h4>')
    
    # Replace bold text
    html_content = html_content.replace('**', '<strong>').replace('**', '</strong>')
    
    # Replace code blocks
    html_content = html_content.replace('```', '<pre><code>').replace('```', '</code></pre>')
    
    # Replace inline code
    html_content = html_content.replace('`', '<code>').replace('`', '</code>')
    
    # Replace lists
    html_content = html_content.replace('- ', '<li>').replace('\n- ', '</li>\n<li>')
    
    # Replace paragraphs
    html_content = html_content.replace('\n\n', '</p>\n<p>')
    
    # Add closing tags
    html_content = html_content.replace('<h1>', '</h1>\n<h1>')
    html_content = html_content.replace('<h2>', '</h2>\n<h2>')
    html_content = html_content.replace('<h3>', '</h3>\n<h3>')
    html_content = html_content.replace('<h4>', '</h4>\n<h4>')
    
    # Create full HTML document
    html_template = f"""
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Society Management System - Project Report</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}
        
        body {{
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            background: white;
            padding: 40px;
            max-width: 210mm;
            margin: 0 auto;
        }}
        
        h1 {{
            font-size: 2.5em;
            font-weight: 700;
            color: #1a365d;
            margin-bottom: 20px;
            border-bottom: 3px solid #3182ce;
            padding-bottom: 10px;
        }}
        
        h2 {{
            font-size: 1.8em;
            font-weight: 600;
            color: #2d3748;
            margin: 30px 0 15px 0;
            border-left: 4px solid #3182ce;
            padding-left: 15px;
        }}
        
        h3 {{
            font-size: 1.4em;
            font-weight: 600;
            color: #4a5568;
            margin: 25px 0 10px 0;
        }}
        
        h4 {{
            font-size: 1.2em;
            font-weight: 500;
            color: #4a5568;
            margin: 20px 0 8px 0;
        }}
        
        p {{
            margin-bottom: 15px;
            text-align: justify;
        }}
        
        ul, ol {{
            margin: 15px 0;
            padding-left: 30px;
        }}
        
        li {{
            margin-bottom: 8px;
        }}
        
        code {{
            background-color: #f7fafc;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
            color: #e53e3e;
        }}
        
        pre {{
            background-color: #f7fafc;
            padding: 20px;
            border-radius: 8px;
            overflow-x: auto;
            margin: 20px 0;
            border: 1px solid #e2e8f0;
        }}
        
        pre code {{
            background: none;
            padding: 0;
            color: #2d3748;
        }}
        
        blockquote {{
            border-left: 4px solid #3182ce;
            padding-left: 20px;
            margin: 20px 0;
            font-style: italic;
            color: #4a5568;
        }}
        
        table {{
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            font-size: 0.9em;
        }}
        
        th, td {{
            border: 1px solid #e2e8f0;
            padding: 12px;
            text-align: left;
        }}
        
        th {{
            background-color: #3182ce;
            color: white;
            font-weight: 600;
        }}
        
        tr:nth-child(even) {{
            background-color: #f7fafc;
        }}
        
        .highlight {{
            background-color: #fef5e7;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #ed8936;
            margin: 20px 0;
        }}
        
        .success {{
            background-color: #f0fff4;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #38a169;
            margin: 20px 0;
        }}
        
        .info {{
            background-color: #ebf8ff;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #3182ce;
            margin: 20px 0;
        }}
        
        .architecture-diagram {{
            text-align: center;
            margin: 30px 0;
            padding: 20px;
            background-color: #f7fafc;
            border-radius: 8px;
        }}
        
        .architecture-diagram pre {{
            background: none;
            border: none;
            font-family: 'Courier New', monospace;
            font-size: 0.8em;
            line-height: 1.4;
        }}
        
        .page-break {{
            page-break-before: always;
        }}
        
        .footer {{
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            font-size: 0.9em;
            color: #718096;
        }}
        
        @media print {{
            body {{
                padding: 20px;
            }}
            
            .page-break {{
                page-break-before: always;
            }}
        }}
    </style>
</head>
<body>
    {html_content}
    
    <div class="footer">
        <p><strong>Society Management System - Project Report</strong></p>
        <p>Generated on: {datetime.now().strftime('%B %d, %Y')}</p>
        <p>Status: Production Ready</p>
    </div>
</body>
</html>
"""
    
    return html_template

def generate_pdf_with_weasyprint():
    """Generate PDF using weasyprint"""
    try:
        from weasyprint import HTML, CSS
        from weasyprint.text.fonts import FontConfiguration
        
        print("📖 Reading markdown report...")
        html_content = create_html_from_markdown()
        
        if not html_content:
            return False
        
        print("🔄 Converting to HTML...")
        with open('project-report.html', 'w', encoding='utf-8') as f:
            f.write(html_content)
        
        print("📄 Generating PDF with WeasyPrint...")
        font_config = FontConfiguration()
        html_doc = HTML(string=html_content)
        html_doc.write_pdf('Society-Management-System-Report.pdf', font_config=font_config)
        
        print("✅ PDF generated successfully!")
        print("📁 File: Society-Management-System-Report.pdf")
        print("📁 HTML version: project-report.html")
        return True
        
    except ImportError:
        print("❌ WeasyPrint not installed. Trying alternative method...")
        return False

def generate_pdf_with_reportlab():
    """Generate PDF using reportlab"""
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
        from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
        from reportlab.lib.units import inch
        from reportlab.lib import colors
        
        print("📖 Reading markdown report...")
        with open('project-report.md', 'r', encoding='utf-8') as f:
            content = f.read()
        
        print("📄 Generating PDF with ReportLab...")
        doc = SimpleDocTemplate("Society-Management-System-Report.pdf", pagesize=A4)
        styles = getSampleStyleSheet()
        story = []
        
        # Create custom styles
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=24,
            spaceAfter=30,
            textColor=colors.HexColor('#1a365d')
        )
        
        heading_style = ParagraphStyle(
            'CustomHeading',
            parent=styles['Heading2'],
            fontSize=18,
            spaceAfter=20,
            textColor=colors.HexColor('#2d3748')
        )
        
        # Split content into sections
        sections = content.split('\n## ')
        
        for i, section in enumerate(sections):
            if i == 0:
                # Main title
                lines = section.split('\n')
                title = lines[0].replace('# ', '')
                story.append(Paragraph(title, title_style))
                story.append(Spacer(1, 20))
                
                # Add remaining content
                remaining_content = '\n'.join(lines[1:])
                if remaining_content.strip():
                    story.append(Paragraph(remaining_content, styles['Normal']))
            else:
                # Section headings
                lines = section.split('\n')
                heading = lines[0]
                story.append(PageBreak())
                story.append(Paragraph(heading, heading_style))
                
                # Add section content
                remaining_content = '\n'.join(lines[1:])
                if remaining_content.strip():
                    story.append(Paragraph(remaining_content, styles['Normal']))
        
        doc.build(story)
        
        print("✅ PDF generated successfully!")
        print("📁 File: Society-Management-System-Report.pdf")
        return True
        
    except ImportError:
        print("❌ ReportLab not installed. Trying alternative method...")
        return False

def generate_simple_html():
    """Generate a simple HTML version that can be printed to PDF"""
    print("📖 Reading markdown report...")
    html_content = create_html_from_markdown()
    
    if not html_content:
        return False
    
    print("🔄 Creating HTML version...")
    with open('project-report.html', 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    print("✅ HTML file generated!")
    print("📁 File: project-report.html")
    print("💡 You can open this file in a browser and print to PDF")
    print("💡 Or use online tools like: https://www.sejda.com/html-to-pdf")
    return True

def main():
    """Main function to generate PDF report"""
    print("🚀 Starting PDF Report Generation...")
    print("=" * 50)
    
    # Try different methods
    if generate_pdf_with_weasyprint():
        return
    elif generate_pdf_with_reportlab():
        return
    else:
        print("📦 No PDF libraries found. Generating HTML version...")
        generate_simple_html()
        print("\n💡 To generate PDF, you can:")
        print("1. Install WeasyPrint: pip install weasyprint")
        print("2. Install ReportLab: pip install reportlab")
        print("3. Use online HTML to PDF converters")
        print("4. Open project-report.html in browser and print to PDF")

if __name__ == "__main__":
    main()
