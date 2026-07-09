import React from 'react'
import { MdKeyboardArrowRight } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";



const Hero = () => {
  return (
    <>
      <section className="w-full px-6 py-10">
        <div className="w-full bg-bg-200  pt-[20px] px-[20px] rounded-3xl">
          <div className="w-full h-[32px] bg-bg-300 rounded-2xl flex items-center p-2 justify-between ">
            <button className="bg-green-600 w-[57px] h-[23px] rounded-[20px] text-white text-[12px] flex items-center justify-center">
              News
            </button>
            <p className="text-[13px] text-tx-100">
              Free Shipping on Orders Above $50!
            </p>
            <MdKeyboardArrowRight className="text-tx-100" />
          </div>
          <h2 className="font-medium bg-gradient-to-r from-slate-600 to-[#A0FF74] bg-clip-text text-transparent text-[30px] mt-1.5">
            Gadgets you'll love.
            <br />
            Prices you'll trust.
          </h2>
          <p className="text-tx-400 text-[14px] font-bold mt-[10px]">
            Starts from
          </p>
          <p className="text-3xl text-tx-400 font-bold font-sans">$4.90</p>
          <button className="w-[142px] h-[42px] flex justify-center items-center bg-tx-400 text-white mt-4 rounded-[6px] text-[14px]">
            LEARN MORE
          </button>
          <img
            className="bg-bg-200 rounded-b-3xl"
            src="/public/heroo_img..png"
            alt=""
          />
        </div>
        <div className="w-full p-6 px-8 bg-bg-400 rounded-3xl flex justify-between mt-8">
          <div className="left">
            <p className="bg-gradient-to-r from-slate-800 to-[#FFAD51] bg-clip-text text-transparent  text-3xl  ">
              Best
              <br /> products
            </p>
            <div className="flex mt-[16px] items-center gap-1.5 text-tx-200">
              <p>View more </p>
              <FaArrowRight />
            </div>
          </div>
          <img
            className="w-[140px] h-[140px]"
            src="/public/hero_img.png"
            alt=""
          />
        </div>
        <div className="w-full p-6 px-8 bg-bg-500 rounded-3xl flex justify-between mt-8">
          <div className="left">
            <p className="bg-gradient-to-r from-slate-800 to-[#78B2FF] bg-clip-text text-transparent  text-3xl  ">
              20%
              <br />
              discounts
            </p>
            <div className="flex mt-[16px] items-center gap-1.5 text-tx-200">
              <p>View more </p>
              <FaArrowRight />
            </div>
          </div>
          <img
            className="w-[140px] h-[164px]"
            src="/public/hero_img2.png"
            alt=""
          />
        </div>
      </section>
    </>
  );
}

export default Hero