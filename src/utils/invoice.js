import { jsPDF } from "jspdf";
import { formatCurrency } from "./formatCurrency";

export function generateInvoicePdf(order) {
  const doc = new jsPDF();
  const left = 16;
  const right = 194;
  let y = 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Dhanushspices", left, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  y += 8;
  doc.text("Modern Indian comfort food", left, y);
  y += 6;
  doc.text(`Invoice ID: ${order.id}`, left, y);
  y += 6;
  doc.text(
    `Date: ${new Date(order.date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    })}`,
    left,
    y
  );

  y += 12;
  doc.setFont("helvetica", "bold");
  doc.text("Customer", left, y);
  doc.setFont("helvetica", "normal");
  y += 7;
  doc.text(order.customerName, left, y);
  y += 6;
  doc.text(order.customerEmail, left, y);
  y += 6;
  doc.text(`UPI: ${order.upiId}`, left, y);

  y += 12;
  doc.setFont("helvetica", "bold");
  doc.text("Items", left, y);
  y += 8;

  doc.setFont("helvetica", "normal");
  order.items.forEach((item) => {
    const lineTotal = item.price * item.quantity;

    if (y > 265) {
      doc.addPage();
      y = 20;
    }

    doc.text(item.name, left, y);
    doc.text(`x${item.quantity}`, 128, y);
    doc.text(formatCurrency(lineTotal), right, y, { align: "right" });
    y += 8;
  });

  y += 4;
  doc.line(left, y, right, y);
  y += 10;

  doc.text("Subtotal", 128, y);
  doc.text(formatCurrency(order.subtotal), right, y, { align: "right" });
  y += 8;
  doc.text("Delivery", 128, y);
  doc.text(formatCurrency(order.deliveryFee), right, y, { align: "right" });
  y += 8;
  doc.text("Tax", 128, y);
  doc.text(formatCurrency(order.tax), right, y, { align: "right" });
  y += 10;

  doc.setFont("helvetica", "bold");
  doc.text("Total", 128, y);
  doc.text(formatCurrency(order.total), right, y, { align: "right" });
  y += 16;
  doc.text("Payment status: Simulated success", left, y);
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.text("Thank you for ordering with Dhanushspices.", left, y);

  doc.save(`Dhanushspices-Invoice-${order.id}.pdf`);
}
