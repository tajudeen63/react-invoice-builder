const InvoiceSummary = ({ subtotal, taxAmount, total }) => {
  return (
    <div className="mt-6 text-right">
      <p>Subtotal: ₹{subtotal}</p>
      <p>Tax: ₹{taxAmount}</p>
      <h2 className="font-bold">Total: ₹{total}</h2>
    </div>
  );
};

export default InvoiceSummary;