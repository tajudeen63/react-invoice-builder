const ClientForm = ({ client, setClient }) => {
  const handleChange = (e) => {
    setClient({
      ...client,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

      {/* Client Name */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Client Name
        </label>
        <input
          type="text"
          name="name"
          value={client.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
      </div>

      {/* Address */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Address
        </label>
        <input
          type="text"
          name="address"
          value={client.address}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
      </div>

      {/* Invoice Number */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Invoice Number
        </label>
        <input
          type="text"
          name="invoiceNumber"
          value={client.invoiceNumber}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
      </div>

      {/* Invoice Date */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Invoice Date
        </label>
        <input
          type="date"
          name="date"
          value={client.date}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
      </div>

    </div>
  );
};

export default ClientForm;