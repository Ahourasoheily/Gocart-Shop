import React, { useEffect, useState } from "react";
import { FaArrowRight, FaStar } from "react-icons/fa6";
import { RiSendPlaneFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { BsClockHistory } from "react-icons/bs";
import { TfiHeadphoneAlt } from "react-icons/tfi";

const Allprodacts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch("https://api.escuelajs.co/api/v1/products");
        const data = await res.json();

        const cleanData = data.filter(
          (item) =>
            item?.id &&
            Array.isArray(item.images) &&
            item.images.length > 0 &&
            item.title,
        );

        setProducts(cleanData);
      } catch (err) {
        console.log("Fetch error:", err);
      }
    };

    getData();
  }, []);

  return (
    <>

      <section className="my-30 px-6">
        <h2 className="flex justify-center text-[24px] text-tx-400 font-bold">
          Latest Products
        </h2>

        <div className="flex justify-center gap-5 mt-[8px] text-[14px]">
          <p className="text-tx-500">Showing 4 products</p>

          <Link to="/Shop">
            <p className="text-tx-300 flex gap-1.5 items-center">
              View more <FaArrowRight />
            </p>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 mt-[50px]">
          {products.slice(0, 4).map((product) => (
            <Link
              to={`/product/${product.id}`} // ✅ safe now
              key={product.id}
              className="flex flex-col"
            >
              <div className="bg-bg-600 h-40 w-[160px] flex items-center justify-center rounded-[10px]">
                <img
                  className="w-[80px] h-[120px] object-contain"
                  src={product.images?.[0]}
                  alt={product.title}
                />
              </div>

              <div className="flex flex-col pt-[8px] gap-1">
                <div className="flex justify-between text-[14px] text-tx-400">
                  <p className="line-clamp-1">{product.title}</p>
                  <p>${product.price}</p>
                </div>

                <div className="flex text-tx-300">
                  <FaStar size={13} />
                  <FaStar size={13} />
                  <FaStar size={13} />
                  <FaStar size={13} />
                  <FaStar size={13} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      
      <section className="my-30 px-[24px]">
        <h2 className="flex justify-center text-[24px] text-tx-400 font-bold">
          Best Selling
        </h2>

        <div className="flex justify-center gap-5 mt-[8px] text-[14px]">
          <p className="text-tx-500">Showing 8 of 12 products</p>

          <Link to="/Shop">
            <p className="text-tx-300 flex gap-1.5 items-center">
              View more <FaArrowRight />
            </p>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 mt-[50px]">
          {products.slice(4, 12).map((product) => (
            <Link
              to={`/product/${product.id}`} //
              key={product.id}
              className="flex flex-col"
            >
              <div className="bg-bg-600 h-40 w-[160px] flex items-center justify-center rounded-[10px]">
                <img
                  className="w-[80px] h-[120px] object-contain"
                  src={product.images?.[0]}
                  alt={product.title}
                />
              </div>

              <div className="flex flex-col pt-[8px] gap-1">
                <div className="flex justify-between text-[14px] text-tx-400">
                  <p className="line-clamp-1">{product.title}</p>
                  <p>${product.price}</p>
                </div>

                <div className="flex text-tx-300">
                  <FaStar size={13} />
                  <FaStar size={13} />
                  <FaStar size={13} />
                  <FaStar size={13} />
                  <FaStar size={13} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="my-20 px-6 flex  flex-col ">
        <h2 className="text-[24px] flex justify-center font-semibold mb-2">
          Our Specifications{" "}
        </h2>
        <p className="text-center text-[14px] text-tx-500 mb-20">
          We offer top-tier service and convenience to ensure your shopping
          experience is smooth, secure and completely hassle-free.
        </p>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col justify-center h-44 pb-10 border-[#05DF7230] rounded-[10px] border    bg-bg-700">
            <div className="bg-[#05DF72] w-[40px] relative left-44 bottom-8     rounded-[5px] text-white flex justify-center items-center h-[40px] ">
              <RiSendPlaneFill size={20} />
            </div>
            <h3 className="text-slate-800 font-medium flex justify-center">
              Free Shipping
            </h3>
            <p className="text-slate-800 mt-3 text-[14px] text-center">
              Enjoy fast, free delivery on every order no conditions, just
              reliable doorstep.
            </p>
          </div>
          <div className="flex flex-col justify-center h-44 pb-10 border-[#FF890430] rounded-[10px] border    bg-bg-800">
            <div className="bg-[#FF8904] w-[40px] relative left-44 bottom-8     rounded-[5px] text-white flex justify-center items-center h-[40px] ">
              <BsClockHistory size={20} />
            </div>
            <h3 className="text-slate-800 font-medium flex justify-center">
              7 Days easy Return
            </h3>
            <p className="text-slate-800 mt-3 text-[14px] text-center">
              Change your mind? No worries. Return any item within 7 days.
            </p>
          </div>
          <div className="flex flex-col justify-center h-44 pb-10 border-[#A684FF30] rounded-[10px] border    bg-bg-900">
            <div className="bg-[#A684FF] w-[40px] relative left-44 bottom-8     rounded-[5px] text-white flex justify-center items-center h-[40px] ">
              <TfiHeadphoneAlt size={20} />
            </div>
            <h3 className="text-slate-800 font-medium flex justify-center">
              24/7 Customer Support
            </h3>
            <p className="text-slate-800 mt-3 text-[14px] text-center">
              We're here for you. Get expert help with our customer support.
            </p>
          </div>
        </div>
      </section>
      <div className="my-36 flex flex-col items-center">
        <h2 className="text-2xl font-semibold text-slate-800">
          Join Newsletter
        </h2>
        <p className="max-w-lg text-[14px]  mt-2 text-slate-600  text-center">
          Subscribe to get exclusive deals, new arrivals, and insider updates
          delivered straight to your inbox every week.
        </p>
        <div className="bg-slate-100 w-full ring ring-slate-200 border-2 flex border-white my-10 justify-between rounded-full">
          <input
            type="text"
            placeholder="Enter your email address"
            className="flex pl-5 outline-none"
          />
          <button class="font-medium bg-green-500 text-white px-7 py-3 rounded-full hover:scale-103 active:scale-95 transition">
            Get Updates
          </button>
        </div>
      </div>
    </>
  );
};

export default Allprodacts;