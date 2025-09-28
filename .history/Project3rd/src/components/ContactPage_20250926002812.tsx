import React, { useState } from "react";

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill in all fields.");
      return;
    }
    setStatus("Thanks for contacting us! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen rounded-3xl overflow-hidden  bg-gray-200 px-8 py-10 justify-center items-center  mt-10 mr-3 ml-3 flex flex-col">
      <div className="w-full max-w-2xl bg-white/90 rounded-3xl shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-2">
          Contact Us
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Reach out with your questions or comments.<br />
          Our team is ready to help!
        </p>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Name
            </label>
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
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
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
            <label className="block text-gray-700 font-medium mb-1">
              Message
            </label>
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
        <div className="mt-10 text-center text-gray-400 text-sm">
          Or reach us directly at <span className="underline"><a href="https://www.linkedin.com/in/vedant-dighe/">vedant-dighe</a></span>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
