import React from "react";
import aboutImage from "../../../assets/about.webp";

const AboutSection = () => {
  return (
    <section
      className="bg-[#d7e0e7] py-12 sm:py-16 px-6 sm:px-12 lg:px-20 flex items-center"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="text-center md:text-left md:ml-45">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-[#03009b]">About</span>{" "}
            <span className="bg-gradient-to-r from-[#4284FF] to-[#1a56db] bg-clip-text text-transparent">
              Us
            </span>
          </h2>

          <p className="text-gray-700 font-semibold leading-relaxed text-base sm:text-lg md:text-xl">
            Empire Blue Pvt. Ltd. Established July 2025 Based on Chhindwara
            Madhya Pradesh is a pioneering company in the bottled water
            industry recognized as the world's first manufacturer of non-expiry
            bacteria free water bottles.
            <br />
            <br />
            Our mission is to revolutionize the way people consume water by
            ensuring purity, longevity, and health benefits in every drop.
          </p>

          <button className="mt-8 bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-full text-base font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center mx-auto md:mx-0">
            Learn More
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              ></path>
            </svg>
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <div className="rounded-xl overflow-hidden shadow-xl border-8 border-white w-[220px] sm:w-[260px] md:w-[300px]">
            <img
              src={aboutImage}
              alt="About Empire Blue"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
