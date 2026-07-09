import { useParams } from "react-router-dom";
import { FaEarthAmericas } from "react-icons/fa6";
import { FiCreditCard } from "react-icons/fi";
import { IoPersonSharp } from "react-icons/io5";
import { FaArrowRight, FaStar } from "react-icons/fa6";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import { useContext, useEffect, useState } from "react";
import MainLayout from "../component/layout/MainLayout";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const getProduct = async () => {
      const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
      const data = await res.json();
      setProduct(data);
    };

    getProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-md mx-auto p-4 bg-white">
        <p className="text-xs text-gray-500 mb-3">
          Home / Products / {product.title}
        </p>

        <div className="bg-gray-100 rounded-xl p-6 flex justify-center">
          <img src={product.images?.[0]} className="w-48 h-48 object-contain" />
        </div>

        
        <div className="flex gap-2 mt-3">
          {product.images?.slice(0, 3).map((img, i) => (
            <img
              key={i}
              src={img}
              className="w-12 h-12 object-cover rounded-md border"
            />
          ))}
        </div>

        <h1 className="text-lg font-bold mt-4">{product.title}</h1>

        <div className="flex items-center gap-2 mt-1">
          <div className="text-green-500">★★★★☆</div>
          <span className="text-[14px] text-gray-500">12 Reviews</span>
        </div>

        <div className="mt-3">
          <span className="text-xl font-bold">${product.price}</span>
          <span className="text-gray-400 line-through ml-2">
            ${product.price + 20}
          </span>
        </div>

        <p className="text-tx-500 text-green-600 mt-1 text-[16px] mb-[20px] mt-[20px]">
          Save 40% right now
        </p>

        <div className="flex items-center gap-3 mt-5">
          {!addedToCart ? (
            <button
              onClick={() => {
                addToCart(product);
                setAddedToCart(true);
              }}
              className="w-[152px] h-[44px] bg-slate-800 text-white py-3 rounded-lg"
            >
              Add to Cart
            </button>
          ) : (
            <>
              <button
                className=" w-[152px] h-[44px] bg-slate-800 text-white py-3 rounded-lg"
                onClick={() => navigate("/cart")}
              >
                View Cart
              </button>

              <div className="flex items-center border border-gray-300 rounded-lg h-[30px] w-[60px]">
                <button
                  onClick={() => {
                    if (quantity === 1) {
                      setAddedToCart(false);
                      setQuantity(1);
                    } else {
                      setQuantity(quantity - 1);
                    }
                  }}
                  className="w-10 h-full text-lg"
                >
                  −
                </button>

                <span className="w-10 text-center">{quantity}</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-full text-lg"
                >
                  +
                </button>
              </div>
            </>
          )}
        </div>
        <hr className=" my-5 border-gray-300 w-full" />
        <div className="flex flex-col gap-4 mb-15">
          <div className="flex text-tx-600 text-[16px] gap-4">
            <FaEarthAmericas size={20} />
            <p> Free shipping worldwide </p>
          </div>
          <div className="flex text-tx-600 text-[16px] gap-4">
            <FiCreditCard size={20} />
            <p> 100% Secured Payment </p>
          </div>
          <div className="flex text-tx-600 text-[16px] gap-4">
            <IoPersonSharp size={20} />
            <p> Trusted by top brands </p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-gray-700 font-semibold cursor-pointer">
            Description
          </p>

          <p className="text-gray-500 text-sm leading-6 mt-3">
            {product.description}
          </p>
        </div>
        <div className="flex mt-14 gap-3.5">
          <img
            src="/public/happy-img.webp"
            className="w-[44px] h-[44px] border rounded-full"
          />
          <div>
            <p className="text-[14px] text-tx-500">Product by Happy Shop</p>
            <p className="text-tx-300 flex gap-1.5 items-center text-[14px]">
              View more <FaArrowRight />
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductDetail;
