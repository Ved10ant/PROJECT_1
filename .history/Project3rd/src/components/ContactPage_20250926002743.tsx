import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ContactPage: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",    // Animation starts when section is near bottom of viewport
        end: "top 30%",      // Animation ends when section scrolls up
        scrub: true,         // Smooth scrubbing, animation tied to scroll progress
        toggleActions: "play reverse play reverse",
        // markers: true      // Uncomment to debug scroll positions
      }
    });

    tl.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );
    
    return () => {
      if (ScrollTrigger.getById("contactFade")) ScrollTrigger.getById("contactFade").kill();
      tl.kill();
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill all fields.");
      return;
    }
    setStatus("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div
      ref={sectionRef}
      className="min-h-screen bg-gray-100 flex items-center justify-center px-4 opacity-0"
    >
      <div className="w-full max-w-2xl bg-white/90 rounded-3xl shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-2">
          Contact Us
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Reach out with your questions or comments. Our team is ready to help!
        </p>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-gray-400 outline-none bg-gray-50"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-gray-400 outline-none bg-gray-50"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 min-h-[100px] focus:ring-2 focus:ring-gray-400 outline-none bg-gray-50"
              placeholder="How can we help you?"
            />
          </div>
          {status && (
            <div className="text-center text-sm text-gray-500 mb-2">
              {status}
            </div>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-semibold text-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
