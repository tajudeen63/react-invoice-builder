const InvoiceTable = ({ items, setItems }) => {
  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const addItem = () => {
    setItems([
      ...items,
      { description: "", quantity: 1, rate: 0 }
    ]);
  };

  const deleteItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  return (
    <div className="mt-6">

      <h2 className="text-xl font-bold mb-4">
        Invoice Items
      </h2>

      {items.map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 border p-4 rounded-lg"
        >

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Description
            </label>
            <input
              type="text"
              value={item.description}
              onChange={(e) =>
                handleChange(index, "description", e.target.value)
              }
              className="w-full border rounded-lg p-2"
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Quantity
            </label>
            <input
              type="number"
              value={item.quantity}
              onChange={(e) =>
                handleChange(index, "quantity", Number(e.target.value))
              }
              className="w-full border rounded-lg p-2"
            />
          </div>

          {/* Unit Rate */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Unit Rate
            </label>
            <input
              type="number"
              value={item.rate}
              onChange={(e) =>
                handleChange(index, "rate", Number(e.target.value))
              }
              className="w-full border rounded-lg p-2"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Amount
            </label>
            <input
              type="text"
              value={item.quantity * item.rate}
              readOnly
              className="w-full border rounded-lg p-2 bg-gray-100"
            />
          </div>

          {/* Delete */}
          <div className="flex items-end">
            <button
              onClick={() => deleteItem(index)}
              className="w-full bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Delete
            </button>
          </div>

        </div>
      ))}

      <button
        onClick={addItem}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg"
      >
        Add Item
      </button>
    </div>
  );
};

export default InvoiceTable;