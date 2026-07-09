import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import MainLayout from "../component/layout/MainLayout";
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";

const Cart = () => {
   

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    placeOrder,
    } = useContext(CartContext);
   
const navigate = useNavigate();
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
    

  return (
    <MainLayout>
      <div className="min-h-screen mx-6 text-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="my-6">
            <h2 className="text-2xl font-semibold">My Cart</h2>

            <div className="flex items-center gap-3">
              <p className="text-slate-600">{cart.length} items in your cart</p>
            </div>
          </div>

          <div className="flex items-start justify-between gap-5 max-lg:flex-col">
            <table className="w-full max-w-4xl text-slate-600">
              <thead>
                <tr className="text-sm">
                  <th className="text-left">Product</th>

                  <th>Quantity</th>

                  <th>Total Price</th>

                  <th>Remove</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td className="flex gap-3 my-4">
                      <div
                        className="
                      flex 
                      items-center 
                      justify-center 
                      bg-slate-100 
                      w-18 
                      h-18 
                      rounded-md
                      "
                      >
                        <img
                          src={item.images?.[0]}
                          className="h-14 object-contain"
                        />
                      </div>

                      <div>
                        <p className="text-sm">{item.title}</p>

                        <p className="text-xs text-slate-500">
                          {item.category?.name}
                        </p>

                        <p>${item.price}</p>
                      </div>
                    </td>

                    <td className="text-center">
                      <div
                        className="
                      inline-flex
                      items-center
                      gap-3
                      px-3
                      py-1
                      rounded
                      border
                      "
                      >
                        <button onClick={() => decreaseQuantity(item.id)}>
                          -
                        </button>

                        <p>{item.quantity}</p>

                        <button onClick={() => increaseQuantity(item.id)}>
                          +
                        </button>
                      </div>
                    </td>

                    <td className="text-center">
                      ${item.price * item.quantity}
                    </td>

                    <td className="text-center">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              className="
            w-full 
            max-w-lg 
            lg:max-w-[340px]
            bg-slate-50/30
            border
            border-slate-200
            rounded-xl
            p-7
            "
            >
              <h2 className="text-[20px] text-[#45556c]">Payment Summary</h2>
              <p className="text-[12px] m-[16px]">peyment Meyhod</p>
              <div
                className="
              my-4
              py-4
              border-y
              border-slate-200
              "
              >
                <p className="text-slate-400 text-[14px]">Adress</p>
                <select className="border border-slate-400 p-2 w-full my-3 outline-none rounded">
                  <option className="text-tx-600" value="">
                    Select Address
                  </option>
                  <option value="0">John Doe, New York, NY, 10001</option>
                </select>
                <button className="flex items-center gap-1 text-slate-600 mt-1 mb-2.5">
                  Add Address
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokewidth="2"
                    strokelinecap="round"
                    strokelinejoin="round"
                    className="lucide lucide-plus"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </button>
                <hr className="border-gray-300 m-2" />
                <div className="flex justify-between">
                  <p className="text-tx-600">Subtotal:</p>

                  <p className="font-medium text-tx-600">${total}</p>
                </div>

                <div className="flex justify-between mt-2">
                  <p className="text-tx-600">Shipping:</p>

                  <p>Free</p>
                </div>
              </div>
              <div className="flex justify-between py-4">
                <p>Total:</p>

                <p className="font-medium">${total}</p>
              </div>
             
              <button
                onClick={() => {
                  placeOrder();
                  navigate("/Myor");
                }}
                className="w-full bg-slate-700 text-white py-2.5 rounded"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Cart;
