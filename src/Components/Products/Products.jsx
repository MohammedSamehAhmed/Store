import "./Products.css";
import Line from "../Line/Line";
import arrow from "../../assets/imgs/Arrow.png";
import { useEffect, useState } from "react";
import axios from "axios";
import ChromaGrid from "../ChromaGrid/ChromaGrid";
import { Skeleton } from "primereact/skeleton";
import { Paginator } from "primereact/paginator";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [first, setFirst] = useState(0);

  const rows = 6;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://api.escuelajs.co/api/v1/products");
        setProducts(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const visibleProducts = products.slice(first, first + rows);

  const chromaItems = visibleProducts.map((product) => ({
    image: product.images?.[0],
    title: product.title,
    subtitle: `$${product.price}`,
    handle: "View Product",
    borderColor: "#06b6d4",
    gradient: "linear-gradient(145deg, #06b6d4, #000)",
    url: `/item/${product.id}`,
  }));

  return (
    <div>
      <Line />

      <div className="head">
        <p>Home</p>
        <img src={arrow} alt="arrow" />
        <span>Casual</span>
      </div>

      <div className="products-container">
        <h2 className="products-title">Casual</h2>

        {loading ? <ProductsSkeleton /> : <ChromaGrid items={chromaItems} />}

        {!loading && (
          <Paginator
            first={first}
            rows={rows}
            totalRecords={products.length}
            onPageChange={(e) => setFirst(e.first)}
            className="products-paginator"
          />
        )}
      </div>
    </div>
  );
}

function ProductsSkeleton() {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="skeleton-card" key={index}>
          <Skeleton className="w-full h-10rem mb-3" />
          <Skeleton className="w-8rem h-1rem mb-2" />
          <Skeleton className="w-6rem h-1rem" />
        </div>
      ))}
    </div>
  );
}
