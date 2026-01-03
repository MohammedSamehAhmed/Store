import axios from "axios";
import "./Suggestion.css";
import { useState, useEffect } from "react";

export default function Suggestion() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "https://api.escuelajs.co/api/v1/products"
        );
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <h2 className="suggestion-title">You might also like</h2>

      <div className="cart-container">
        {products.slice(0, 4).map((x) => (
          <div className="cart" key={x.id}>
            <img src={x.images?.[0]} alt={x.title} />
            <p>{x.title}</p>
            <p>${x.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
