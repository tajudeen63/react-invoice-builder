import { useState } from "react";
import html2pdf from "html2pdf.js";

import ClientForm from "./components/ClientForm";
import InvoiceTable from "./components/InvoiceTable";
import InvoiceSummary from "./components/InvoiceSummary";
import InvoicePreview from "./components/InvoicePreview";

function App() {
  const generateInvoiceNumber = () => {
    const random = Math.floor(100 + Math.random() * 1000);
    return `INV-${random}`;
  };

  const [client, setClient] = useState({
    name: "",
    address: "",
    invoiceNumber: generateInvoiceNumber(),
    date: new Date().toISOString().split("T")[0]
  });

  const [items, setItems] = useState([
    {
      description: "",
      quantity: 1,
      rate: 0
    }
  ]);

  const [tax, setTax] = useState(10);

  // Calculations
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.rate,
    0
  );

  const taxAmount = subtotal * (tax / 100);
  const total = subtotal + taxAmount;

  // PDF Export
  const downloadPDF = () => {
    const element = document.getElementById("invoice-preview");

    html2pdf().from(element).save("invoice.pdf");
  };

  return (
   <div className="min-h-screen bg-gray-100 p-8">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[70%_30%] gap-8">

    {/* Left Side Form */}
    <div className="bg-white shadow-lg rounded-xl p-8">

      <div className="text-center mb-6 border-b pb-4">
  <h1 className="text-3xl font-bold">
    Namma Kadai
  </h1>

  <p className="text-gray-600">
    Your One-Stop Grocery Store
  </p>

  <p className="text-sm text-gray-500">
    Tambaram, Chennai
  </p>

  <h2 className="text-xl font-semibold mt-4">
    TAX INVOICE
  </h2>
</div>

      <div id="invoice">

        <ClientForm
          client={client}
          setClient={setClient}
        />

        <InvoiceTable
          items={items}
          setItems={setItems}
        />

        <div className="mt-4">
          <label className="block mb-2 font-semibold">
            Tax %
          </label>

          <input
            type="number"
            value={tax}
            onChange={(e) => setTax(Number(e.target.value))}
            className="border p-2 rounded w-full"
          />
        </div>

        <InvoiceSummary
          subtotal={subtotal}
          taxAmount={taxAmount}
          total={total}
        />

      </div>
    </div>

    {/* Right Side Preview */}
    <InvoicePreview
  client={client}
  items={items}
  subtotal={subtotal}
  tax={tax}
  taxAmount={taxAmount}
  total={total}
  downloadPDF={downloadPDF}
/>


  </div>
</div>
  );
}

export default App;