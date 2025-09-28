import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import heroImage from "../../src/assets/Images/heroPageImage.png";
import heroVideo from "../../src/assets/Video/backgorundVideoproj3rd.mp4";
import image1 from "../../src/assets/Images/image1.jpg";
import image2 from "../../src/assets/Images/image2.jpg";
import image3 from "../../src/assets/Images/image3.jpg";
import ShopSectionSS from "./ShopSection/ShopSectionSS";
import MenSectionSS from "./ShopSection/MenSectionSS";
import WomenSectionSS from "./ShopSection/WomenSectionSS";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

// Register GSAP Plugins
gsap.registerPlugin(SplitText, ScrollTrigger);

const HeroSection = () => {
  const heroImgRef = useRef<HTMLImageElement>(null);
  const btnGroupRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const navRefrightprt = useRef<HTMLDivElement>(null);
  const navRefleftprt = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Text Animation (SplitText)
  useEffect(() => {
    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "words" });
      gsap.from(split.words, {
        y: 10,
        opacity: 0,
        stagger: 0.09,
        duration: 0.9,
        delay: 0.7,
        ease: "bounce.in",
      });
    }
  }, []);

  // ScrollTrigger Animations
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top 80%", // when top of the section hits 80% of the viewport
        end: "bottom 20%", // when bottom of the section hits 20% of the viewport
        scrub: true, // smooth scroll animation (works both up & down)
        markers: true, // DEBUG: shows start & end markers
      },
    });

    // Hero image
    tl.fromTo(
      heroImgRef.current,
      { opacity: 0, y: 150 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );

    // Buttons
    tl.fromTo(
      ".btn1",
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
      "<"
    ).fromTo(
      ".btn2",
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
      "<"
    );

    // Avatar Section
    tl.fromTo(
      avatarRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "<"
    );

    // Video Section
    tl.fromTo(
      videoRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "<"
    );

    // Navbar Animation
    tl.fromTo(
      navRefrightprt.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.5 },
      "<"
    ).fromTo(
      navRefleftprt.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.5 },
      "<"
    );
  }, []);

  return (
    <div className="hero-section min-h-screen rounded-3xl overflow-hidden bg-gray-200 px-8 py-10 mt-3 mr-3 ml-3 mb-3 flex flex-col">
      {/* Navbar */}
      <BrowserRouter>
        <nav className="navbar flex justify-between items-center mb-12">
          <div className="flex space-x-8 text-lg" ref={navRefrightprt}>
            <Link to="/shop" className="cursor-pointer">
              SHOP
            </Link>
            <Link to="/men" className="cursor-pointer">
              MEN
            </Link>
            <Link to="/women" className="cursor-pointer">
              WOMEN
            </Link>
            <Link to="/trending" className="cursor-pointer">
              TRENDING
            </Link>
          </div>
          <div className="flex-1 text-center">
            <Link to="/" className="font-extrabold text-2xl tracking-widest">
              ATHLO
            </Link>
          </div>
          <div className="flex items-center space-x-8" ref={navRefleftprt}>
            <Link to="/accessories" className="cursor-pointer">
              ACCESSORIES
            </Link>
            <button className="bg-black text-white cursor-pointer rounded-xl px-6 py-2 text-base font-semibold mr-2">
              SIGN IN / UP
            </button>
            <span className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 17c1.65 0 3-1.35 3-3v-2c0-1.65-1.35-3-3-3s-3 1.35-3 3v2c0 1.65 1.35 3 3 3zm6.7-4a6.7 6.7 0 10-13.4 0c0 3.28 2.55 6.13 6.7 7.77 4.15-1.64 6.7-4.49 6.7-7.77z" />
              </svg>
            </span>
          </div>
        </nav>
        <Routes>
          <Route path="/shop" element={<ShopSectionSS />} />
          <Route path="/men" element={<MenSectionSS />} />
          <Route path="/women" element={<WomenSectionSS />} />
          <Route path="/trending" element={<ShopSectionSS />} />
        </Routes>
      </BrowserRouter>

      {/* Main Header */}
      <div className="flex flex-col items-center">
        <h1
          ref={headingRef}
          className="text-center font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight mb-8"
        >
          GEAR UP EVERY SEASON
          <br />
          EVERY WORKOUT!!
        </h1>

        {/* Button Section */}
        <div className="flex space-x-20 mb-12" ref={btnGroupRef}>
          <button className="btn1 bg-black text-white transition-transform hover:scale-104 duration-300 cursor-pointer rounded-l-full px-20 py-5 text-xl font-semibold shadow">
            SHOP NOW
          </button>
          <button className="btn2 bg-white text-black transition-transform hover:scale-104 duration-300 border-none cursor-pointer rounded-r-full px-20 py-5 text-xl font-semibold shadow border">
            EXPLORE ALL
          </button>
        </div>
      </div>

      {/* Bottom section */}
      <div className="flex mt-10 justify-between items-center relative w-full">
        {/* Avatars */}
        <div className="flex-col" ref={avatarRef}>
          <div className="flex pb-4">
            <img
              src={image1}
              alt="User1"
              className="w-9 h-9 rounded-full border-2 border-white -ml-2"
            />
            <img
              src={image2}
              alt="User2"
              className="w-9 h-9 rounded-full border-2 border-white -ml-3"
            />
            <img
              src={image3}
              alt="User3"
              className="w-9 h-9 rounded-full border-2 border-white -ml-3"
            />
          </div>
          <div className="text-gray-600 w-96 text-lg text-left mx-4">
            Stay cozy without compromising your range of motion. Our women's
            winter range is perfect for those chilly outdoor workouts.
          </div>
        </div>

        {/* Hero Image */}
        <div className="absolute left-1/2 -mt-65 transform -translate-x-1/2">
          <img
            ref={heroImgRef}
            src={heroImage}
            alt="Product Model"
            className="w-80 md:w-135 rounded-2xl object-cover"
          />
        </div>

        {/* Video */}
        <div
          className="rounded-xl overflow-hidden w-60 h-40 flex mr-16 items-center justify-center"
          ref={videoRef}
        >
          <video src={heroVideo} loop autoPlay muted></video>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
