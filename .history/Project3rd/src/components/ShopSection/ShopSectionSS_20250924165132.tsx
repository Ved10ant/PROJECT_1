import image1shop from "../../assets/Images/image1shop.jpg";
import image2shop from "../../assets/Images/image2shop.jpg";
import image3shop from "../../assets/Images/image3shop.jpg";
import image4shop from "../../assets/Images/image4shop.jpg";
import image5shop from "../../assets/Images/image5shop.jpg";
import image6shop from "../../assets/Images/image6shop.jpg";
import image7shop from "../../assets/Images/image7shop.jpg";
import image8shop from "../../assets/Images/image8shop.jpg";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

const ShopSectionSS = () => {
  const word1 = "FIT";
  const word2 = "NEXT";

  const [displayText1, setDisplayText1] = useState("");
  const [index1, setIndex1] = useState(0);

  const [displayText2, setDisplayText2] = useState("");
  const [index2, setIndex2] = useState(0);

  // Typing effect for first word (NEXT)

  useEffect(() => {
    let typingInterval: NodeJS.Timeout;

    if (index1 < word1.length) {
      typingInterval = setInterval(() => {
        setDisplayText1((prev) => prev + word1[index1]);
        setIndex1((prevIndex) => prevIndex + 1);
      }, 200);
    } else {
      // Reset after 1 second
      const resetTimeout = setTimeout(() => {
        setDisplayText1("");
        setIndex1(0);
      }, 1000);
      return () => clearTimeout(resetTimeout);
    }

    // return () => clearInterval(typingInterval);
  }, [index1, word1]);

  // Typing effect for second word (NEXT)
  useEffect(() => {
    let typingInterval: NodeJS.Timeout;

    if (index2 < word2.length) {
      typingInterval = setInterval(() => {
        setDisplayText2((prev) => prev + word2[index2]);
        setIndex2((prevIndex) => prevIndex + 1);
      }, 200);
    } else {
      // Reset after 1 second
      const resetTimeout = setTimeout(() => {
        setDisplayText2("");
        setIndex2(0);
      }, 1000);
      return () => clearTimeout(resetTimeout);
    }

    return () => clearInterval(typingInterval);
  }, [index2, word2]);

  useEffect(() => {
    if (headingref.current) {
      const split = new SplitText(headingref.current, { type: "lines" });
      gsap.from(split.lines, {
        y: 60,
        opacity: 0,
        stagger: 0.09,
        duration: 1,
        ease: "power4.inOut",
      });
    }
  }, []);

  const headingref = useRef<HTMLDivElement>(null);
  const products = [
    {
      id: 1,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image1shop,
      tag: "Winter",
    },
    {
      id: 2,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image2shop,
      tag: "Winter",
    },
    {
      id: 3,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image3shop,
      tag: "Winter",
    },
    {
      id: 4,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image4shop,
      tag: "Winter",
    },
    {
      id: 5,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image5shop,
      tag: "Winter",
    },
    {
      id: 6,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image8shop,
      tag: "Winter",
    },
    {
      id: 7,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image7shop,
      tag: "Winter",
    },
    {
      id: 8,
      title: "ASRV x Equinox Lycra",
      price: "USD 116.00",
      image: image6shop,
      tag: "Winter",
    },
  ];
  return (
    <div className="bg-[#EAF0F3] px-6 md:px-12 lg:px-20 py-12 mt-3 mr-3 ml-3 rounded-3xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        {/* Left Label */}
        <span className="text-gray-500 text-sm tracking-wide uppercase">
          NEW ARRIVAL
        </span>

        {/* Center Heading */}
        <h2 className="text-center text-3xl md:text-4xl font-bold text-black">
          FRESH
          <span
            className="animatingword text-4xl ml-1 mr-1 font-bold text-center text-gray-800"
            style={{ minWidth: "100px", display: "inline-block" }}
          >
            {displayText1}
          </span>
          FOR YOUR
          <br />
          <span
            className="animatingword text-4xl mr-2 font-bold text-center text-gray-800"
            style={{ minWidth: "144px", display: "inline-block" }}
          >
            {displayText2}
          </span>
          WORKOUT
        </h2>

        {/* Right Label */}
        <span className="text-gray-500 text-sm tracking-wide uppercase">
          ALL BRANDS
        </span>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 relative"
          >
            {/* Tag */}
            <div className="absolute top-3 right-3 bg-black text-white text-xs px-3 py-1 rounded-full">
              {product.tag}
            </div>

            {/* Product Image */}
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-72 object-cover "
            />

            {/* Product Info */}
            <div className="flex justify-between items-center p-4">
              <div>
                <p className="text-sm text-gray-600">{product.title}</p>
                <p className="text-gray-800 font-semibold">{product.price}</p>
              </div>
              <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                <span className="text-lg text-gray-700">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopSectionSS;
