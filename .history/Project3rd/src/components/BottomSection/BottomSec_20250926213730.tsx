// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import bottomsecimg3 from "../../assets/Images/bottomsecimg3.png";

import React from "react";
// import your product image, for example:
import productImg from "../assets/Images/your-product-image.jpg";

export default function FeaturedLookSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-[#deeef7] rounded-3xl relative overflow-hidden">
      {/* Huge background word */}
      <span
        className="absolute left-0 top-0 w-full h-full text-[8vw] leading-none text-gray-400 opacity-20 pointer-events-none select-none font-extrabold"
        style={{ zIndex: 1, lineHeight: 1, letterSpacing: "2px" }}
      >
        FOR YOUR NEXT WORKOUT
      </span>

      {/* Centered Card */}
      <div className="relative z-10 mx-auto rounded-[32px] w-[350px] sm:w-[380px] md:w-[420px] overflow-hidden shadow-xl bg-gradient-to-b from-[#25252a] to-[#494952] flex flex-col items-center justify-center pt-12 pb-8 px-8">
        <img
          src={productImg}
          alt="Product"
          className="w-72 md:w-80 rounded-2xl mx-auto mb-6"
          style={{ objectFit: "cover" }}
        />
        {/* Overlayed Details */}
        <div className="absolute top-6 left-6 text-xs text-gray-200">
          T-SHIRT & INNER <br /> THERMAL
        </div>
        <div className="absolute top-6 right-7 text-xs text-gray-200 text-right">
          12/08/2024 <br /> DELIVERY
        </div>
        <div className="absolute left-6 bottom-8 text-xs text-gray-200">
          FALL / WINTER <br /> 2024
        </div>
        <div className="absolute right-7 bottom-8 text-xs text-gray-200 text-right">
          • TROUSER <br /> • SHOE
        </div>
        {/* Large faded text overlayed within the card */}
        <span className="absolute left-0 top-0 w-full h-full text-[4vw] text-center text-gray-200/50 font-bold select-none pointer-events-none" style={{zIndex:0, lineHeight: "1.0"}}>
          UR NEX
        </span>
      </div>
    </section>
  );
}

