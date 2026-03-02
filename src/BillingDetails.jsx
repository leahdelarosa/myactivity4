

function BillingDetails({ product }) {


  return (
    <div className="panel panel--wide mt-4">
      <div className="panel-header">
        <strong>Billing Details</strong>
      </div>
      <p><strong>Product Name:</strong> {product.name}</p>
      <p><strong>Quantity:</strong> {product.quantity}</p>
      <p><strong>Unit Price:</strong> {product.price}</p>
      <h3>Total: {product.total}</h3>
    </div>
  );
}

export default BillingDetails;