// PATH: src/components/sections/ExportPDFSection.jsx

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ExportPDFSection({ targetRef }) {
  const exportPDF = async () => {
    if (!targetRef?.current) return;

    const element = targetRef.current;

    // High‑resolution canvas render for neon theme clarity
    const canvas = await html2canvas(element, {
      scale: 3,
      useCORS: true,
      logging: false,
      backgroundColor: "#000000"
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let remainingHeight = imgHeight;
    let position = 0;

    // Single‑page export
    if (imgHeight <= pageHeight) {
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    } else {
      // Multi‑page export
      while (remainingHeight > 0) {
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        remainingHeight -= pageHeight;
        position -= pageHeight;

        if (remainingHeight > 0) {
          pdf.addPage();
        }
      }
    }

    pdf.save("dive-plan.pdf");
  };

  return (
    <div className="export-section neon-card">
      <h2>Export</h2>

      <button className="export-btn" onClick={exportPDF}>
        Download Dive Plan (PDF)
      </button>
    </div>
  );
}
