import React from "react";
import * as XLSX from "xlsx";
import { Document, Packer, Paragraph, TextRun } from "docx";
import jsPDF from "jspdf";

const Header = ({ title, data }) => {

  // ===== Excel Download =====
  const downloadExcel = () => {
    if (!data || data.length === 0) return alert("No records to download!");
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Records");
    XLSX.writeFile(workbook, "records.xlsx");
  };

  // ===== Word Download =====
  const downloadWord = () => {
    if (!data || data.length === 0) return alert("No records to download!");
    const doc = new Document();
    const paragraphs = data.map(record => 
      new Paragraph({
        children: [
          new TextRun(`ID: ${record.id}, Vehicle: ${record.vehicle}, Date: ${record.date}, Weight: ${record.weight}, Rate: ${record.rate}, Diesel: ${record.diesel}, Khuraki: ${record.khuraki}, Total: ${record.total}, Added By: ${record.addedBy}`)
        ]
      })
    );

    doc.addSection({ children: paragraphs });

    Packer.toBlob(doc).then(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "records.docx";
      a.click();
    });
  };

  // ===== PDF Download =====
  const downloadPDF = () => {
    if (!data || data.length === 0) return alert("No records to download!");
    const doc = new jsPDF();
    let y = 15;
    doc.setFontSize(12);
    data.forEach(record => {
      const text = `ID: ${record.id}, Vehicle: ${record.vehicle}, Date: ${record.date}, Weight: ${record.weight}, Rate: ${record.rate}, Diesel: ${record.diesel}, Khuraki: ${record.khuraki}, Total: ${record.total}, Added By: ${record.addedBy}`;
      doc.text(text, 10, y);
      y += 8;
      if (y > 280) { // new page if content exceeds
        doc.addPage();
        y = 15;
      }
    });
    doc.save("records.pdf");
  };

  return (
    <header className="header">
      <h1>{title}</h1>
      <div className="download-buttons">
        <button onClick={downloadExcel}>Excel</button>
        <button onClick={downloadWord}>Word</button>
        <button onClick={downloadPDF}>PDF</button>
      </div>
    </header>
  );
};

export default Header;
