import React from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { FileDown } from 'lucide-react';

interface PDFExportButtonProps {
  targetId: string;
  fileName: string;
  title: string;
}

export const PDFExportButton: React.FC<PDFExportButtonProps> = ({ targetId, fileName, title }) => {
  const [isExporting, setIsExporting] = React.useState(false);

  const handleExport = async () => {
    const element = document.getElementById(targetId);
    if (!element) return;

    setIsExporting(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#09090b', // Match dark theme
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.setFontSize(18);
      pdf.setTextColor(124, 58, 237); // Primary purple
      pdf.text(title, 10, 15);
      
      pdf.addImage(imgData, 'PNG', 0, 25, pdfWidth, pdfHeight);
      pdf.save(`${fileName}.pdf`);
    } catch (error) {
      console.error('PDF Export Error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={isExporting}
      className="btn-primary"
    >
      <FileDown size={18} />
      {isExporting ? 'Đang xuất...' : 'Tải tài liệu PDF'}
    </button>
  );
};
