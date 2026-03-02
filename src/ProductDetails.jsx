import { useState } from "react";

function ProductDetails({ setProduct }) {

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [success, setSuccess] = useState(false);


  const handleCalculate = () => {
    const total = quantity * price;

    setProduct({
      name,
      quantity,
      price,
      total
    });
    setSuccess(true);
  };

  const handleReset = () => {
    setName("");
    setQuantity("");
    setPrice("");
    setProduct(null);
    setSuccess(false);
  };

  return (
    <div className="panel panel--wide">
      <div className="panel-header">
        <strong>Product Details</strong>
      </div>

      <input
        className="input"
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => { setName(e.target.value); setSuccess(false); }}
      />

      <input
        className="input"
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <input
        className="input"
        type="number"
        placeholder="Unit Price"
        value={price}
        onChange={(e) => { setPrice(e.target.value); setSuccess(false); }}
      />

      <div className="actions">
        <button className="btn btn-primary" onClick={handleCalculate}>Calculate</button>
        <button className="btn btn-ghost" onClick={handleReset}>Reset</button>
      </div>
      {success && <p className="text-success" style={{ marginTop: 8 }}>Calculation successful!</p>}
    </div>
  );
}

export default ProductDetails;
