import React from "react";
import innovationImg from "../../../assets/Empire Blue - For Health Conscious People_files/innovation.png";

const InnovationSection = () => {
  return (
    <section className="bg-gradient-to-r from-[#e9f6fd] to-[#f5fbff] py-12 px-6 sm:px-12 lg:px-20 flex items-center justify-center">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 items-center">
        {/* Left Text Section */}
        <div className="space-y-4">
          {/* Small Tag */}
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium">
            • Water Innovation
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            Revolutionizing{" "}
            <span className="text-blue-600">Water</span> Technology
          </h2>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed text-base">
            We’re pioneering the future of water technology with our
            groundbreaking innovation that eliminates expiration dates from
            bottled water, ensuring pure and safe drinking water for
            generations to come.
          </p>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg shadow-md transition">
              Explore Technology
            </button>
            <button className="border border-blue-700 text-blue-700 hover:bg-blue-50 px-5 py-2.5 rounded-lg transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <div className="bg-white shadow-md rounded-2xl p-4">
            <img
              src={innovationImg}
              alt="Innovation"
              className="w-[300px] h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;
