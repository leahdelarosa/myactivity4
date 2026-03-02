import { useState, useEffect } from "react";
import ProductDetails from "./ProductDetails";
import BillingDetails from "./BillingDetails";

function PriceChecker() {

  const [product, setProduct] = useState(null);

  useEffect(() => {
    document.title = "Price Checker";
  }, []);

  return (
    <div className="container">
      <h1>Price Checker</h1>

      <div className="form-row">
        <ProductDetails setProduct={setProduct} />
        {product && <BillingDetails product={product} />}
      </div>
    </div>
  );
}

export default PriceChecker;
