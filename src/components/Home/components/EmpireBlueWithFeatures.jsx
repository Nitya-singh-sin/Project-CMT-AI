import React from "react";
import detailImage from "../../../assets/detail.webp"; // apni correct image path
import { Star, Droplet, ShieldCheck } from "lucide-react";

const EmpireBlueWithFeatures = () => {
  const features = [
    {
      icon: <Star className="w-6 h-6 text-[#03009b]" />,
      title: "Revolutionary Technology",
      description:
        "Groundbreaking invention that eliminates the expiration date on bottled water",
    },
    {
      icon: <Droplet className="w-6 h-6 text-[#03009b]" />,
      title: "Safe & Pure",
      description:
        "Ensuring lifelong freshness and health through advanced purification",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#03009b]" />,
      title: "Sustainable Solution",
      description:
        "Eco-friendly approach to water preservation and distribution",
    },
  ];

  return (
    <section className="bg-[#d7e0e7] py-16 px-6 sm:px-12 lg:px-20" data-aos="fade-up">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Top Card Section */}
        <div className="w-full bg-[#eef3f8] rounded-2xl p-8 grid md:grid-cols-2 gap-8 items-center shadow-xl">
          {/* Left: Image */}
          <div className="flex justify-center">
            <img
              src={detailImage}
              alt="Water Illustration"
              className="w-72 h-auto object-contain"
            />
          </div>

          {/* Right: Text */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#03009b] mb-6">
              Empire Blue Pvt. Ltd.
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify mb-4 text-base">
              Our revolutionary water technology is a groundbreaking invention
              that eliminates the expiration date on bottled water. By using a
              unique combination of innovative ingredients, we prevent reactions
              in bottled water—especially when exposed to sunlight—that produce
              microplastics and harmful bacteria.
            </p>
            <p className="text-gray-700 leading-relaxed text-justify mb-4 text-base">
              This addresses major health risks associated with bottled water,
              including diseases like cancer and heart disease. Our innovation
              not only maintains water purity and freshness for life, but also
              provides health benefits such as cancer prevention, heart attack
              protection, and boosted immunity.
            </p>
            <p className="text-gray-700 leading-relaxed text-justify text-base">
              With a global reach, we aim to transform the water industry and
              provide safe drinking water to the billions of people who
              currently lack access.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#eef3f8] rounded-xl p-5 flex flex-col items-start shadow"
            >
              <div className="mb-4 p-3 bg-white rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-[#03009b] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmpireBlueWithFeatures;
