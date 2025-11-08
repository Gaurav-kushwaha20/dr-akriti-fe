import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import { Upload } from 'lucide-react';

interface ReusableExportButtonProps {
  data?: any[];
  fileName?: string;
  title?: string;
}

const ExportButton: React.FC<ReusableExportButtonProps> = ({
  data = [],
  fileName = 'export',
  title = 'Data List',
}) => {
  const [open, setOpen] = useState(false);

  // CSV Export
  const exportCSV = () => {
    if (!data.length) return alert('No data to export!');
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];
    data.forEach((row) => {
      const values = headers.map((key) => JSON.stringify(row[key] ?? ''));
      csvRows.push(values.join(','));
    });
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Excel Export
  const exportExcel = () => {
    if (!data.length) return alert('No data to export!');
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  };

  // PDF Export
  const exportPDF = () => {
    if (!data.length) return alert('No data to export!');
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const keys = Object.keys(data[0]);
    const lineHeight = 7;
    const cardPadding = 10;
    let yPos = 20;

    doc.setFontSize(16);
    doc.text(title, pageWidth / 2, yPos, { align: 'center' });
    yPos += 10;

    data.forEach((item) => {
      const cardHeight = keys.length * lineHeight + cardPadding * 2;

      if (yPos + cardHeight > pageHeight - 10) {
        doc.addPage();
        yPos = 20;
        doc.setFontSize(16);
        doc.text(title, pageWidth / 2, yPos, { align: 'center' });
        yPos += 10;
      }

      yPos += 5;
      let textY = yPos + cardPadding;

      keys.forEach((key) => {
        doc.setFontSize(12);
        doc.setTextColor(0);
        doc.text(`${key}: ${item[key] ?? '-'}`, 15, textY);
        textY += lineHeight;
      });

      // Divider line
      doc.setDrawColor(200);
      doc.setLineWidth(0.2);
      doc.line(10, textY, pageWidth - 10, textY);

      yPos += lineHeight * keys.length + cardPadding * 2;
    });

    doc.save(`${fileName}.pdf`);
  };

  return (
    <div className="relative inline-block z-20">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-x-2 typo-manrope-small-body-text-medium text-text-600 bg-[#FEFEFE] border-[0.6px] border-text-200 rounded-3xl px-3 py-1.5
 ${
   data.length === 0 ? 'text-gray-400 border-gray-300 cursor-not-allowed' : ' hover:bg-primary-50'
 }`}
        disabled={data.length === 0}
      >
        <Upload color="#2a2a2a" size={13} />
        Export
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-lg z-10">
          <button
            onClick={() => {
              setOpen(false);
              exportCSV();
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            Export as CSV
          </button>
          <button
            onClick={() => {
              setOpen(false);
              exportExcel();
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            Export as Excel
          </button>
          <button
            onClick={() => {
              setOpen(false);
              exportPDF();
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            Export as PDF
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportButton;
