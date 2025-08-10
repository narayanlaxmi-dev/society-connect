const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const MarkdownIt = require('markdown-it');

// Initialize markdown-it with options
const md = new MarkdownIt({
    html: true,
    breaks: true,
    linkify: true
});

// HTML template for the PDF
const htmlTemplate = (content) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Society Management System - Project Report</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            background: white;
            padding: 40px;
            max-width: 210mm;
            margin: 0 auto;
        }
        
        h1 {
            font-size: 2.5em;
            font-weight: 700;
            color: #1a365d;
            margin-bottom: 20px;
            border-bottom: 3px solid #3182ce;
            padding-bottom: 10px;
        }
        
        h2 {
            font-size: 1.8em;
            font-weight: 600;
            color: #2d3748;
            margin: 30px 0 15px 0;
            border-left: 4px solid #3182ce;
            padding-left: 15px;
        }
        
        h3 {
            font-size: 1.4em;
            font-weight: 600;
            color: #4a5568;
            margin: 25px 0 10px 0;
        }
        
        h4 {
            font-size: 1.2em;
            font-weight: 500;
            color: #4a5568;
            margin: 20px 0 8px 0;
        }
        
        p {
            margin-bottom: 15px;
            text-align: justify;
        }
        
        ul, ol {
            margin: 15px 0;
            padding-left: 30px;
        }
        
        li {
            margin-bottom: 8px;
        }
        
        code {
            background-color: #f7fafc;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
            color: #e53e3e;
        }
        
        pre {
            background-color: #f7fafc;
            padding: 20px;
            border-radius: 8px;
            overflow-x: auto;
            margin: 20px 0;
            border: 1px solid #e2e8f0;
        }
        
        pre code {
            background: none;
            padding: 0;
            color: #2d3748;
        }
        
        blockquote {
            border-left: 4px solid #3182ce;
            padding-left: 20px;
            margin: 20px 0;
            font-style: italic;
            color: #4a5568;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            font-size: 0.9em;
        }
        
        th, td {
            border: 1px solid #e2e8f0;
            padding: 12px;
            text-align: left;
        }
        
        th {
            background-color: #3182ce;
            color: white;
            font-weight: 600;
        }
        
        tr:nth-child(even) {
            background-color: #f7fafc;
        }
        
        .highlight {
            background-color: #fef5e7;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #ed8936;
            margin: 20px 0;
        }
        
        .success {
            background-color: #f0fff4;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #38a169;
            margin: 20px 0;
        }
        
        .info {
            background-color: #ebf8ff;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #3182ce;
            margin: 20px 0;
        }
        
        .architecture-diagram {
            text-align: center;
            margin: 30px 0;
            padding: 20px;
            background-color: #f7fafc;
            border-radius: 8px;
        }
        
        .architecture-diagram pre {
            background: none;
            border: none;
            font-family: 'Courier New', monospace;
            font-size: 0.8em;
            line-height: 1.4;
        }
        
        .page-break {
            page-break-before: always;
        }
        
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            font-size: 0.9em;
            color: #718096;
        }
        
        @media print {
            body {
                padding: 20px;
            }
            
            .page-break {
                page-break-before: always;
            }
        }
    </style>
</head>
<body>
    ${content}
    
    <div class="footer">
        <p><strong>Society Management System - Project Report</strong></p>
        <p>Generated on: ${new Date().toLocaleDateString()}</p>
        <p>Status: Production Ready</p>
    </div>
</body>
</html>
`;

async function generatePDF() {
    try {
        console.log('📖 Reading markdown report...');
        const markdownContent = fs.readFileSync('project-report.md', 'utf8');
        
        console.log('🔄 Converting markdown to HTML...');
        const htmlContent = md.render(markdownContent);
        const fullHtml = htmlTemplate(htmlContent);
        
        // Write HTML file for debugging
        fs.writeFileSync('project-report.html', fullHtml);
        console.log('✅ HTML file generated: project-report.html');
        
        console.log('🚀 Launching browser...');
        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        console.log('📄 Creating PDF...');
        const page = await browser.newPage();
        await page.setContent(fullHtml, { waitUntil: 'networkidle0' });
        
        const pdfBuffer = await page.pdf({
            format: 'A4',
            margin: {
                top: '20mm',
                right: '20mm',
                bottom: '20mm',
                left: '20mm'
            },
            printBackground: true,
            displayHeaderFooter: false
        });
        
        console.log('💾 Saving PDF...');
        fs.writeFileSync('Society-Management-System-Report.pdf', pdfBuffer);
        
        await browser.close();
        
        console.log('🎉 PDF report generated successfully!');
        console.log('📁 File: Society-Management-System-Report.pdf');
        console.log('📁 HTML version: project-report.html');
        
    } catch (error) {
        console.error('❌ Error generating PDF:', error);
        process.exit(1);
    }
}

// Check if required packages are installed
function checkDependencies() {
    try {
        require('puppeteer');
        require('markdown-it');
        return true;
    } catch (error) {
        console.log('📦 Installing required dependencies...');
        console.log('Run: npm install puppeteer markdown-it');
        return false;
    }
}

// Main execution
if (checkDependencies()) {
    generatePDF();
} else {
    console.log('Please install dependencies first:');
    console.log('npm install puppeteer markdown-it');
}
