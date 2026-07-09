import React, { useContext } from "react";
import MainLayout from "../component/layout/MainLayout";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import { CartContext } from "../context/CartContext";

function Myor() {
  const { orders } = useContext(CartContext);
 

  return (
    <MainLayout>
      <div className="w-full px-3.5 py-8">
        <h2 className="text-2xl font-semibold">My Orders</h2>

        <div className="flex gap-2.5">
          <p className="text-slate-600">Showing total {orders.length} orders</p>

          <Link to="/">
            <p className="flex items-center text-green-500 text-sm gap-3">
              Go to home
              <FaArrowRight />
            </p>
          </Link>
        </div>

        {orders.map((item) => (
          <div key={item.id} className="flex gap-5 mt-6 border-b pb-5">
            <div className="left">
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="w-24 h-24 object-contain"
              />
            </div>

            <div className="right">
              <p>{item.title}</p>

              <p>${item.price}</p>

              <p>Quantity: {item.quantity}</p>

              <p className="mb-1">{new Date().toDateString()}</p>

              <button className="text-green-500 hover:bg-green-50 transition">
                Rate Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}

export default Myor;
