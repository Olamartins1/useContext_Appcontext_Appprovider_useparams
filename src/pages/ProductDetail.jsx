import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { IoCartOutline } from "react-icons/io5";
import { useParams } from "react-router-dom";
import "../styles/productDetail.css";
import { YourContext } from "../utils/AppContext";

const ProductDetail = () => {
  const [product, setProduct] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const { updateCart } = useContext(YourContext);

  const { productId } = useParams();
  const BASE_URL = "https://api.escuelajs.co/api/v1/products";

  const getOneProduct = async () => {
    const response = await axios.get(`${BASE_URL}/${productId}`, product);
    try {
      setProduct(response.data);
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getOneProduct();
  }, []);

  const handleIncrement = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  const handleDecreament = () => {
    setQuantity((prevQuantity) => prevQuantity - 1);
  };

  return (
    <div className="product-detail">
      <div className="product-wrapper">
        <div className="product-image-section">
          <div className="product-image-wrapper">
            <div className="product-image">
              <img
                src={product?.category?.image}
                alt="Main product"
                className="image"
              />
            </div>
          </div>
        </div>

        <div className="product-info-section">
          <p className="product-title">{product?.title}</p>
          <h1 className="product-heading">{}</h1>
          <p className="product-description">{product?.description}</p>

          <div className="price-row">
            <div className="price-left">
              <span className="price">${product?.price}.00</span>
              <span className="discount">50%</span>
            </div>
            <p className="old-price-mobile">$250.00</p>
          </div>

          <p className="old-price-desktop">$250.00</p>

          <div className="add-section">
            <div className="quantity-box">
              <button onClick={handleDecreament} className="qty-btn">
                -
              </button>
              <span className="qty-value">{quantity}</span>
              <button onClick={handleIncrement} className="qty-btn">
                +
              </button>
            </div>

            <button
              onClick={() => updateCart({ ...product, quantity })}
              className="add-to-cart"
            >
              <IoCartOutline className="cart-icon" />
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
