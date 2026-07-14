import jsPDF from 'jspdf'
import { type NdaFormData } from './validation'
import { fillNdaTemplate } from './nda-template'

export function generateNdaPdf(data: NdaFormData): void {
  try {
    const filledContent = fillNdaTemplate(data)

    // Create PDF instance
    const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  // Set margins
  const margin = 20
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const maxLineWidth = pageWidth - (2 * margin)

  // Split content into lines
  const lines = filledContent.split('\n')

  let y = margin

  lines.forEach((line, index) => {
    // Check if we need a new page
    if (y > pageHeight - margin) {
      pdf.addPage()
      y = margin
    }

    // Handle headers (lines starting with #)
    if (line.startsWith('# ')) {
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'bold')
      const text = line.replace('# ', '')
      pdf.text(text, margin, y)
      y += 10
    } else if (line.startsWith('## ')) {
      pdf.setFontSize(14)
      pdf.setFont('helvetica', 'bold')
      const text = line.replace('## ', '')
      pdf.text(text, margin, y)
      y += 8
    } else if (line.startsWith('**') && line.endsWith('**')) {
      // Bold text
      pdf.setFontSize(11)
      pdf.setFont('helvetica', 'bold')
      const text = line.replace(/\*\*/g, '')
      const textLines = pdf.splitTextToSize(text, maxLineWidth)
      pdf.text(textLines, margin, y)
      y += textLines.length * 6
    } else if (line.startsWith('---')) {
      // Horizontal line
      pdf.setLineWidth(0.5)
      pdf.line(margin, y, pageWidth - margin, y)
      y += 8
    } else if (line.trim() === '') {
      // Empty line
      y += 4
    } else {
      // Regular text
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'normal')
      const textLines = pdf.splitTextToSize(line, maxLineWidth)
      pdf.text(textLines, margin, y)
      y += textLines.length * 5
    }
  })

  // Add page numbers
  const pageCount = pdf.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i)
    pdf.setFontSize(8)
    pdf.setFont('helvetica', 'italic')
    pdf.text(
      `Page ${i} of ${pageCount}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    )
  }

  // Generate filename
  const filename = `Mutual-NDA-${data.party1.company}-${data.party2.company}.pdf`
    .replace(/[^a-z0-9.-]/gi, '_')

    // Download PDF
    pdf.save(filename)
  } catch (error) {
    console.error('PDF generation failed:', error)
    throw new Error('Failed to generate PDF. Please try again.')
  }
}
