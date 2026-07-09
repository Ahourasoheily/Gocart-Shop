import React, { useEffect, useState } from "react";
import MainLayout from "../component/layout/MainLayout";
import { FaStar } from "react-icons/fa";

const Shop = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const res = await fetch(
        "https://api.escuelajs.co/api/v1/products?offset=0&limit=12",
      );
      const data = await res.json();
      setProducts(data);
    };

    getData();
  }, []);

  return (
    <MainLayout>
      <section className="my-20 px-6">
      

        <p className=" text-tx-500 mt-2">ALL <span>Procus</span></p>

        <div className="grid grid-cols-2 gap-5 mt-10">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col">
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
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
};

export default Shop;
