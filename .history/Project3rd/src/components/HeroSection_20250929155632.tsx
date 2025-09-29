import { BrowserRouter, Link } from "react-router-dom";
import heroImage from "../../src/assets/Images/heroPageImage.png";
import heroVideo from "../../src/assets/Video/backgorundVideoproj3rd.mp4";
import image1 from "../../src/assets/Images/image1.jpg";
import image2 from "../../src/assets/Images/image2.jpg";
import image3 from "../../src/assets/Images/image3.jpg";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

const HeroSection = () => {
  const heroImgRef = useRef<HTMLImageElement>(null);
  const btnGroupRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const navRefrightprt = useRef<HTMLDivElement>(null);
  const navRefleftprt = useRef<HTMLDivElement>(null);
  const bottomsecref = useRef<HTMLHeadingElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const middlesecref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "words" });
      gsap.from(split.words, {
        y: 10,
        opacity: 0,
        stagger: 0.09,
        duration: 0.9,
        delay: 1,
        ease: "bounce.in",
      });
    }
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();
    // heroimage
    tl.fromTo(
      heroImgRef.current,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        y: 150,
        duration: 0.5,
        ease: "power1.in",
      }
    );
    // btns
    tl.fromTo(
      ".btn1",
      {
        opacity: 0,
        x: -20,
      },
      {
        opacity: 1,
        x: 20,
        ease: "power4.in",
      }
    ).fromTo(
      ".btn2",
      {
        opacity: 0,
        x: 30,
      },
      {
        opacity: 1,
        x: -10,
        ease: "power4.in",
      },
      "<"
    );
    // avatar and video
    tl.fromTo(
      avatarRef.current,
      {
        opacity: 0,
        y: 0,
      },
      { opacity: 1, y: -20 },
      "<"
    );
    tl.fromTo(
      videoRef.current,
      {
        opacity: 0,
        y: 0,
      },
      { opacity: 1, y: -20 },
      "<"
    );
    // navbar
    tl.fromTo(
      navRefrightprt.current,
      {
        opacity: 0,
      },
      { opacity: 1, y: 20 },
      "<"
    ).fromTo(
      navRefleftprt.current,
      {
        opacity: 0,
      },
      { opacity: 1, y: 20 },
      "<"
    );

    // bottomsectionref
    if (!bottomsecref.current) return;
    gsap.fromTo(
      bottomsecref.current,
      { opacity: 1 },
      {
        opacity: 0,
        scrollTrigger: {
          trigger: bottomsecref.current,
          start: "top 20%",
          end: "bottom 30%",
          scrub: 1,
          toggleActions: "play reverse play reverse",
        },
      }
    );
    // middlesectionref
    if (!middlesecref.current) return;
    gsap.fromTo(
      middlesecref.current,
      { opacity: 1 },
      {
        opacity: 0,
        scrollTrigger: {
          trigger: middlesecref.current,
          start: "top 20%",
          end: "bottom 30%",
          scrub: 1,
          toggleActions: "play reverse play reverse",
        },
      }
    );
  }, []);

  return (
    <div className="min-h-screen rounded-3xl overflow-hidden mb-10 bg-gray-200 px-8 py-10 mt-3 mr-3 ml-3 flex flex-col">
      {/* Navbar */}
      <BrowserRouter>
        <nav className="navbar flex justify-between items-center mb-12">
          <div className="flex space-x-8 text-lg" ref={navRefrightprt}>
            <Link to="/shopsec" className="cursor-pointer">
              SHOP
            </Link>
            <Link to="/mensec" className="cursor-pointer">
              MEN
            </Link>
            <Link to="/womensec" className="cursor-pointer">
              WOMEN
            </Link>
            <Link to="/trendingsec" className="cursor-pointer">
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
      </BrowserRouter>

      {/* Main Header */}
      <div ref={middlesecref} className="flex flex-col items-center">
        <h1
          ref={headingRef}
          className="text-center font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-snug mb-8"
        >
          GEAR UP EVERY SEASON
          <br />
          EVERY WORKOUT
        </h1>

        {/* Button Section */}
        <div
          className="flex flex-col sm:flex-row sm:space-x-6 mb-12 space-y-4 sm:space-y-0"
          ref={btnGroupRef}
        >
          <button className="btn1 bg-black text-white transition-transform hover:scale-105 duration-300 cursor-pointer rounded-l-full px-12 sm:px-20 py-3 sm:py-5 text-lg sm:text-xl font-semibold shadow">
            SHOP NOW
          </button>
          <button className="btn2 bg-white text-black transition-transform hover:scale-105 duration-300 border-none cursor-pointer rounded-r-full px-12 sm:px-20 py-3 sm:py-5 text-lg sm:text-xl font-semibold shadow border">
            EXPLORE ALL
          </button>
        </div>
      </div>

      {/* Bottom section */}
      <div
        ref={bottomsecref}
        className="flex mt-10 justify-between items-center relative w-full"
      >
        <div className="flex-col" ref={avatarRef}>
          {/* Avatars */}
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
              alt="User2"
              className="w-9 h-9 rounded-full border-2 border-white -ml-3"
            />
          </div>
          {/* Description */}
          <div className="text-gray-600 w-96 text-lg text-left mx-4">
            Stay cozy without compromising your range of motion. Our women's
            winter range is perfect for those chilly outdoor workouts.
          </div>
        </div>
        {/* Hero Image */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -mt-48 sm:-mt-65">
          <img
            ref={heroImgRef}
            src={heroImage}
            alt="Product Model"
            className="w-64 sm:w-80 md:w-96 lg:w-[540px] rounded-2xl object-cover"
          />
        </div>

        <div
          className="rounded-xl overflow-hidden w-48 h-32 sm:w-60 sm:h-40 flex items-center justify-center mr-0 sm:mr-16 mt-6 sm:mt-0"
          ref={videoRef}
        >
          <video
            src={heroVideo}
            loop
            autoPlay
            muted
            className="w-full h-full object-cover"
          ></video>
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
