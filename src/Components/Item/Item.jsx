import { useParams } from "react-router-dom";
import "./Item.css";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import Sign from "../Signup/Sign";
import Nav from "../Nav/Nav";
import Line from "../Line/Line";
import { Rating } from "primereact/rating";
import Colors from "../../assets/imgs/colors.png";
import Comments from "../Comments/Comments";
import Suggestion from "../Suggestion/Suggestion";
import Ads from "../Ads/Ads";
import Footer from "../Footer/Footer";
import { Toast } from "primereact/toast";

export default function Item() {
  const { id } = useParams();
  const [number, setNumber] = useState(1);
  const [products, setProducts] = useState({});
  const toast = useRef(null);

  const showSuccess = () => {
    toast.current.show({
      severity: "success",
      summary: "Success",
      detail: "Added to cart successfully",
      life: 3000,
    });
  };

  function increase() {
    setNumber(number + 1);
  }

  function decrease() {
    if (number > 1) {
      setNumber(number - 1);
    }
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `https://api.escuelajs.co/api/v1/products/${id}`
        );
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, [id]);

  return (
    <>
      <Sign />
      <Nav />
      <Line />
      <div className="item-container">
        <img
          src={products.images?.[0]}
          className="item-img"
          alt={products.title}
        />
        <div className="item-details">
          <h2>{products.title}</h2>
          <p className="price">${products.price}</p>
          <p className="description">{products.description}</p>
          <Line />
          <p className="select-color">Select Colors</p>
          <img src={Colors} alt="colors" className="colors" />
          <Line />
          <p className="choose-size">Choose Size</p>
          <div className="sizes">
            <div className="white">Small</div>
            <div className="white">Medium</div>
            <div className="white black">Large</div>
            <div className="white">X-Large</div>
          </div>
          <Line />
          <div className="addto">
            <div className="counter">
              <span onClick={decrease}>-</span>
              <p className="number">{number}</p>
              <span onClick={increase}>+</span>
            </div>
            <Toast ref={toast} className="custom-toast" />
            <div className="add-to-card" onClick={showSuccess}>
              Add to Cart
            </div>
          </div>
        </div>
      </div>
      <Comments />
      <Suggestion />
      <Ads />
      <Footer />
    </>
  );
}
