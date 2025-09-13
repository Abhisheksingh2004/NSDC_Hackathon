import html2pdf from 'html2pdf.js';

/**
 * Export a React component as PDF by rendering it to DOM and converting to PDF
 * @param {string} elementId - The ID of the element to convert to PDF
 * @param {string} filename - The name of the PDF file
 * @param {Object} options - PDF generation options
 */
export const exportToPDF = async (elementId, filename = 'resume.pdf', options = {}) => {
  const element = document.getElementById(elementId);

  if (!element) {
    throw new Error(`Element with ID '${elementId}' not found`);
  }

  // Default options for PDF generation
  const defaultOptions = {
    margin: [5, 5, 5, 5], // top, right, bottom, left in mm
    filename: filename,
    image: {
      type: 'jpeg',
      quality: 0.95
    },
    html2canvas: {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      letterRendering: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      scrollX: 0,
      scrollY: 0,
      width: 794, // A4 width in pixels at 96 DPI
      height: 1123 // A4 height in pixels at 96 DPI
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
      compress: true
    },
    pagebreak: {
      mode: ['avoid-all', 'css', 'legacy'],
      before: '.page-break-before',
      after: '.page-break-after',
      avoid: '.page-break-avoid'
    }
  };

  // Merge with custom options
  const finalOptions = { ...defaultOptions, ...options };

  try {
    // Add PDF export class for styling
    element.classList.add('pdf-export-mode');

    // Set A4 dimensions for better PDF output
    const originalStyle = element.style.cssText;
    element.style.width = '210mm';
    element.style.minHeight = '297mm';
    element.style.maxWidth = '210mm';
    element.style.padding = '15mm';
    element.style.margin = '0 auto';
    element.style.backgroundColor = '#ffffff';
    element.style.color = '#000000';
    element.style.fontSize = '11px';
    element.style.lineHeight = '1.4';
    element.style.fontFamily = 'Arial, sans-serif';

    // Hide non-printable elements
    const elementsToHide = element.querySelectorAll('.no-print, button:not(.resume-button), .sticky, nav, header:not(.resume-header)');
    const hiddenElements = [];

    elementsToHide.forEach(el => {
      if (el.style.display !== 'none') {
        hiddenElements.push({ element: el, originalDisplay: el.style.display });
        el.style.display = 'none';
      }
    });

    // Wait for styles to apply
    await new Promise(resolve => setTimeout(resolve, 200));

    // Generate PDF
    await html2pdf().set(finalOptions).from(element).save();

    // Restore hidden elements
    hiddenElements.forEach(({ element, originalDisplay }) => {
      element.style.display = originalDisplay;
    });

    // Restore original styles
    element.style.cssText = originalStyle;
    element.classList.remove('pdf-export-mode');

    return true;
  } catch (error) {
    // Restore styles in case of error
    if (element) {
      element.style.cssText = originalStyle;
      element.classList.remove('pdf-export-mode');
    }
    throw error;
  }
};

/**
 * Preview PDF in a new window before downloading
 * @param {string} elementId - The ID of the element to convert to PDF
 * @param {Object} options - PDF generation options
 */
export const previewPDF = async (elementId, options = {}) => {
  const element = document.getElementById(elementId);

  if (!element) {
    throw new Error(`Element with ID '${elementId}' not found`);
  }

  const defaultOptions = {
    margin: [0.5, 0.5, 0.5, 0.5],
    image: {
      type: 'jpeg',
      quality: 0.98
    },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      allowTaint: false,
      backgroundColor: '#ffffff'
    },
    jsPDF: {
      unit: 'in',
      format: 'a4',
      orientation: 'portrait'
    }
  };

  const finalOptions = { ...defaultOptions, ...options };

  try {
    // Temporarily modify styles for better PDF output
    const originalStyle = element.style.cssText;
    element.style.width = '210mm';
    element.style.minHeight = '297mm';
    element.style.padding = '10mm';
    element.style.backgroundColor = '#ffffff';

    // Wait a bit for styles to apply
    await new Promise(resolve => setTimeout(resolve, 100));

    // Generate PDF blob and open in new window
    const pdfBlob = await html2pdf().set(finalOptions).from(element).outputPdf('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, '_blank');

    // Restore original styles
    element.style.cssText = originalStyle;

    return true;
  } catch (error) {
    // Restore original styles in case of error
    if (element) {
      element.style.cssText = originalStyle;
    }
    throw error;
  }
};

/**
 * Export with custom print styles for better PDF output
 * @param {string} elementId - The ID of the element to convert to PDF
 * @param {string} filename - The name of the PDF file
 */
export const exportWithPrintStyles = async (elementId, filename = 'resume.pdf') => {
  const element = document.getElementById(elementId);

  if (!element) {
    throw new Error(`Element with ID '${elementId}' not found`);
  }

  // Create a new window for printing
  const printWindow = window.open('', '_blank');

  // Copy the element HTML
  const elementHTML = element.outerHTML;

  // Create print-optimized HTML
  const printHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Resume PDF Export</title>
      <style>
        @page {
          size: A4;
          margin: 0.5in;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
          font-size: 12px;
          line-height: 1.4;
          color: #000;
          background: #fff;
          margin: 0;
          padding: 0;
        }
        
        .max-w-4xl {
          max-width: 100%;
          width: 100%;
        }
        
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        
        .bg-white {
          background-color: #fff;
        }
        
        .text-gray-900 {
          color: #111827;
        }
        
        .font-sans {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
        }
        
        .leading-relaxed {
          line-height: 1.625;
        }
        
        /* Add more print-specific styles here */
        .text-4xl { font-size: 2.25rem; }
        .text-xl { font-size: 1.25rem; }
        .font-bold { font-weight: 700; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-3 { margin-bottom: 0.75rem; }
        .border-b-2 { border-bottom-width: 2px; }
        .border-gray-200 { border-color: #e5e7eb; }
        .pb-1 { padding-bottom: 0.25rem; }
        
        @media print {
          body { -webkit-print-color-adjust: exact; }
        }
      </style>
    </head>
    <body>
      ${elementHTML}
    </body>
    </html>
  `;

  printWindow.document.write(printHTML);
  printWindow.document.close();

  // Wait for the content to load
  await new Promise(resolve => {
    printWindow.onload = resolve;
    setTimeout(resolve, 1000); // Fallback timeout
  });

  // Trigger print dialog
  printWindow.print();

  // Close the window after a delay
  setTimeout(() => {
    printWindow.close();
  }, 1000);
};
