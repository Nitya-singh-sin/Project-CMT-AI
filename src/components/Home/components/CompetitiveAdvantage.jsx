import React from "react";

// Import images from assets
import earth from "../../../assets/Empire Blue - For Health Conscious People_files/earth.png";
import heart from "../../../assets/Empire Blue - For Health Conscious People_files/heart(1).png";
import star from "../../../assets/Empire Blue - For Health Conscious People_files/star1.png";
import right from "../../../assets/Empire Blue - For Health Conscious People_files/right1.png";
import setting from "../../../assets/Empire Blue - For Health Conscious People_files/setting1.png";
import breaker from "../../../assets/Empire Blue - For Health Conscious People_files/beaker1.png";

const CompetitiveAdvantage = () => {
  const featuresTop = [
    {
      img: earth,
      title: "World's first non-expiry water",
      desc: "Our revolutionary water that never expires, ensuring unmatched quality and freshness for decades, making it a unique choice in the modern world today.",
    },
    {
      img: heart,
      title: "Health benefits",
      desc: "Unique water formulation helps prevent major health risks such as cancer and heart attacks while boosting the immune system for long-term vitality and daily wellness.",
    },
    {
      img: star,
      title: "Premium mineral enrichment",
      desc: "Infused with essential minerals Newtro-X provides superior nourishment compared to regular bottled water, promoting overall health and energy all day long every day.",
    },
  ];

  const featuresBottom = [
    {
      img: right,
      title: "Bacteria free",
      desc: "Ensure that never release microplastic or harmful bacteria, keeping the water clean and perfectly safe for everyone, anywhere, with consistent purity at every single sip.",
    },
    {
      img: setting,
      title: "Technology",
      desc: "Utilization of cutting edge - ultra purification and preservation methods to maintain water qualities, offering unmatched performance and innovation in safe hydration.",
    },
    {
      img: breaker,
      title: "Preservation",
      desc: "With no expiry date consumers can store the product indefinitely without the risk of contamination or quality degradation reducing frequent repurchasing cost.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#f4fafd] to-[#d7e0e7] py-16 px-6 sm:px-12 lg:px-20 text-center">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold mb-12">
        Competitive{" "}
        <span className="text-[#0057b8]">Advantage</span>{" "}
        <span className="text-[#23a74b]">Beyond The Ordinary</span>
      </h2>

      {/* Top Features */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto mb-16">
        {featuresTop.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img src={feature.img} alt={feature.title} className="w-14 h-14 mb-4" />
            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
            <p className="text-gray-700 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Timeline Line */}
      <div className="flex items-center justify-between max-w-5xl mx-auto mb-16">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <div key={num} className="relative flex-1 flex justify-center items-center">
            <div className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center bg-white text-gray-700 font-bold">
              {num}
            </div>
            {num !== 6 && <div className="absolute top-1/2 left-full w-full border-t-2 border-gray-300"></div>}
          </div>
        ))}
      </div>

      {/* Bottom Features */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {featuresBottom.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img src={feature.img} alt={feature.title} className="w-14 h-14 mb-4" />
            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
            <p className="text-gray-700 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompetitiveAdvantage;
