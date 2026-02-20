"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useState } from "react";

export default function Home() {
const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    service: "",
    details: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
  e.preventDefault();

  const res = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (res.ok) {
    setMessage("Request submitted successfully ✅");
    setFormData({
      name: "",
      email: "",
      mobile: "",
      service: "",
      details: "",
    });
  } else {
    setMessage("Something went wrong ❌");
  }
};

  return (
    <div>

      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-blue-700">
          FinTrust Bank
        </div>

        <div className="space-x-6 font-medium text-gray-700 hidden md:block">
          <a href="#">Menu</a>
          <a href="#">Quick Links</a>
          <a href="#">Apply Now</a>
          <a href="#">Contact</a>
        </div>
      </nav>
<nav className="fixed top-0 w-full backdrop-blur-md bg-white/10 border-b border-white/20 z-50">
  <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 text-white">
    <h1 className="text-xl font-bold">SBI Bank</h1>

    <div className="hidden md:flex gap-8">
      <a href="#" className="hover:text-blue-300">Home</a>
      <a href="#" className="hover:text-blue-300">Cards</a>
      <a href="#" className="hover:text-blue-300">Loans</a>
      <a href="#" className="hover:text-blue-300">Contact</a>
    </div>

    <button className="bg-white text-blue-900 px-5 py-2 rounded-full font-semibold shadow-md hover:scale-105 transition">
      Login
    </button>
  </div>
</nav>

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 2500 }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-[450px]"
      >

        {/* Slide 1 */}
        <SwiperSlide>
          <div className="h-full bg-gradient-to-r from-blue-900 via-blue-700 to-blue-400 flex items-center px-6 md:px-16 relative overflow-hidden">

            <div className="text-white max-w-xl z-10">
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                MAKE EVERYDAY <br /> MORE REWARDING
              </h1>
              <p className="text-lg opacity-90">
                Premium Credit Cards for Smart Banking Experience
              </p>
            </div>

            <div className="ml-auto hidden md:block z-10">
              <div className="transform rotate-6 hover:rotate-0 transition duration-500 hover:scale-105 drop-shadow-2xl">
                <Image
                  src="/card1.png"
                  alt="Card"
                  width={400}
                  height={250}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="absolute right-[-100px] top-[-100px] w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"></div>

          </div>
        </SwiperSlide>

        {/* Slide 2 */}
<SwiperSlide>
  <div className="h-full bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 flex items-center px-6 md:px-16 relative overflow-hidden">



    {/* Left Content */}
    <div className="text-white max-w-xl z-10">
      <h1 className="text-4xl font-extrabold mb-6 leading-tight">
        FAST. SECURE. <br /> DIGITAL BANKING
      </h1>

      <p className="text-lg opacity-90 mb-8">
        Experience seamless payments and powerful rewards.
      </p>

      <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300">
        Get Started
      </button>
    </div>

    {/* Card Image */}
    
  <div className="relative w-[420px] h-[300px] ml-auto hidden md:block">

      <Image
        src="/card1.png"
        alt="Card1"
        width={400}
        height={250}
        className="absolute top-8 left-8 rotate-[-12deg] rounded-xl shadow-2xl"
      />

      <Image
        src="/card2.png"
        alt="Card2"
        width={400}
        height={250}
        className="absolute top-0 left-0 rotate-[-6deg] rounded-xl shadow-2xl animate-float"
      />

    </div>
    {/* Decorative Circle */}
    <div className="absolute right-[-120px] top-[-120px] w-[550px] h-[550px] bg-white/10 rounded-full blur-3xl"></div>
  </div>
</SwiperSlide>


      </Swiper>
<section className="bg-white py-16 px-6 md:px-20">
        <div className="max-w-4xl mx-auto bg-gray-50 shadow-xl rounded-2xl p-10">

          <h2 className="text-3xl font-bold text-center mb-8">
            Request Credit Card Service
          </h2>

          {message && (
            <p className="text-center mb-4 text-blue-600 font-semibold">
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="p-4 rounded-lg border border-gray-300"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="p-4 rounded-lg border border-gray-300"
            />

            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Mobile Number"
              className="p-4 rounded-lg border border-gray-300"
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="p-4 rounded-lg border border-gray-300"
            >
              <option value="">Select Service</option>
              <option>Credit Card Block</option>
              <option>Card Activation</option>
              <option>Card to Card Transfer</option>
              <option>Redeem Rewards</option>
              <option>CPP Activation</option>
              <option>CPP Cancellation</option>
              <option>Limit Increase</option>
            </select>

            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              placeholder="Additional Details"
              rows={4}
              className="md:col-span-2 p-4 rounded-lg border border-gray-300"
            />

            <button
              type="submit"
              className="md:col-span-2 bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Submit Request
            </button>

          </form>
        </div>
      </section>    </div>
  );
}
