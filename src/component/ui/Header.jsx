import { MdClose } from "react-icons/md";
import { useState } from "react";

const Header = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <>
      {showBanner && (
        <div className="w-full h-10 flex items-center justify-between text-white text-[14px] p-5 bg-gradient-to-r from-[#9938ca] via-[#c05a8a] to-[#e0724a]">
          <p>Get 20% OFF on Your First Order!</p>

          <button onClick={() => setShowBanner(false)}>
            <MdClose size={19} />
          </button>
        </div>
      )}

      <div className="w-full flex items-center justify-between py-[12px] px-[20px]">
        <div className="flex items-center font-bold relative">
          <span className="text-tx-100 text-[36px]">go</span>
          <p className="text-[36px] text-tx-200">cart</p>
          <span className="text-[40px] text-tx-100">.</span>
          <p className="w-[45px] h-[20px] bg-tx-300 text-white rounded-[20px] flex justify-center text-[12px] absolute top-2 left-28">
            plus
          </p>
        </div>

        <button className="w-[90px] h-[32px] rounded-[15px] bg-bg-100 flex justify-center items-center text-white">
          Login
        </button>
      </div>

      <div className="w-full h-[1px] bg-gray-300"></div>
    </>
  );
};

export default Header;
