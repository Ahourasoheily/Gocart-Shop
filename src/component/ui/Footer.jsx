import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdOutlineMessage } from "react-icons/md";
import { CiPhone } from "react-icons/ci";
import { FiMapPin } from "react-icons/fi";


const Footer = () => {
  return (
    <>
      <div className="w-full py-10 px-6">
        <div className="flex items-center font-bold relative">
          <span className="text-tx-100 text-[36px]">go</span>
          <p className="text-[36px] text-tx-200">cart</p>
          <span className="text-[40px] text-tx-100">.</span>
          <p className="w-[45px] h-[20px] bg-tx-300 text-white rounded-[20px] flex justify-center text-[12px] absolute top-2 left-28">
            plus
          </p>
        </div>
        <p className="max-w-[410px] mt-6 text-sm text-slate-700">
          Welcome to gocart, your ultimate destination for the latest and
          smartest gadgets. From smartphones and smartwatches to essential
          accessories, we bring you the best in innovation — all in one place.
        </p>
        <div className="flex gap-2">
          <div className="bg-[#f9f3f4] rounded-full w-[40px] h-[40px] flex justify-center items-center mt-[20px]">
            <FaFacebookF />
          </div>
          <a
            href="https://www.instagram.com/Ahourasoheily"
            target="_blank"
            rel="noopener noreferrer"
          >
              <div className="bg-[#f9f3f4] rounded-full w-[40px] h-[40px] flex justify-center items-center mt-[20px]">
            <FaInstagram />
          </div>
          </a>
        
          <div className="bg-[#f9f3f4] rounded-full w-[40px] h-[40px] flex justify-center items-center mt-[20px]">
            <FaTwitter />
          </div>
          <div className="bg-[#f9f3f4] rounded-full w-[40px] h-[40px] flex justify-center items-center mt-[20px]">
            <FaLinkedinIn />
          </div>
        </div>
        <div className="flex mt-5 justify-between">
          <div className="left">
            <a href="/">
              <h3 className="font-medium text-slate-700 md:mb-5 mb-3 text-[14px]">
                PRODUCTS
              </h3>
            </a>
            <ul className="space-y-2.5 text-[14px] text-tx-600">
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/">
                  Earphones
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/">
                  Headphones
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/">
                  Smartphones
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/">
                  Laptops
                </a>
              </li>
            </ul>
          </div>
          <div className="right">
            <a href="/">
              <h3 className="font-medium text-slate-700 md:mb-5 mb-3 text-[14px]">
                WEBSITE?
              </h3>
            </a>
            <ul className="space-y-2.5 text-[14px] text-tx-600">
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/">
                  Home
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/">
                  privacy policy
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/">
                  Become plus Member
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a className="hover:underline transition" href="/create-store">
                  Create your Store
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 mt-3">
          <h3 className="text-[14px] mb-1.5">CONTACT</h3>
          <div className="flex gap-2 text-tx-600">
            <MdOutlineMessage />
            <p className="text-[14px]">+1-212-456-7890</p>
          </div>
          <div className="flex gap-2 text-tx-600">
            <CiPhone />

            <p className="text-[14px]">contact@example.com</p>
          </div>
          <div className="flex gap-2 text-tx-600">
            <FiMapPin />

            <p className="text-[14px] mb-8">794 Francisco, 94102</p>
          </div>
        </div>
        <hr className="text-slate-400" />
        <p className="py-4 text-sm text-slate-500 text-center">
          Copyright 2025 © gocart All Right Reserved.
        </p>
      </div>
    </>
  );
};

export default Footer;
