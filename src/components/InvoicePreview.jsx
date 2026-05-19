const InvoicePreview = ({
    client,
    items,
    subtotal,
    tax,
    taxAmount,
    total,
    downloadPDF
}) => {
    return (
        <div
            id="invoice-preview"
            className="bg-white border rounded-xl p-6 shadow-md h-fit"
        >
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

            {/* Client Details */}
            <div className="mb-6">
                <p><strong>Client:</strong> {client.name || "N/A"}</p>
                <p><strong>Address:</strong> {client.address || "N/A"}</p>
                <p><strong>Invoice No:</strong> {client.invoiceNumber}</p>
                <p><strong>Date:</strong> {client.date}</p>
            </div>

            {/* Items Table */}
            <table className="w-full border-collapse border mb-6">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">Description</th>
                        <th className="border p-2">Qty</th>
                        <th className="border p-2">Rate</th>
                        <th className="border p-2">Amount</th>
                    </tr>
                </thead>

                <tbody>
                    {items.map((item, index) => (
                        <tr key={index}>
                            <td className="border p-2">
                                {item.description || "-"}
                            </td>
                            <td className="border p-2 text-center">
                                {item.quantity}
                            </td>
                            <td className="border p-2 text-center">
                                ₹{item.rate}
                            </td>
                            <td className="border p-2 text-center">
                                ₹{item.quantity * item.rate}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Totals */}
            <div className="text-right space-y-2">
                <p>
                    <strong>Subtotal:</strong> ₹{subtotal.toFixed(2)}
                </p>

                <p>
                    <strong>Tax ({tax}%):</strong> ₹{taxAmount.toFixed(2)}
                </p>

                <h3 className="text-xl font-bold">
                    Total: ₹{total.toFixed(2)}
                </h3>
            </div>

            <p className="text-center mt-6 text-gray-600 italic">
                Thanks for shopping with Namma Kadai!
            </p>

            {/* Download Button */}
            <div className="mt-6 text-center">
                <button
                    onClick={downloadPDF}
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg"
                >
                    Download Invoice
                </button>
            </div>
        </div>
    );
};

export default InvoicePreview;