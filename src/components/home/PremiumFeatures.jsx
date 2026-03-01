import React from "react";
import { GiTShirt } from "react-icons/gi";
import { FaCouch } from "react-icons/fa";
import { MdConstruction } from "react-icons/md";

const features = [
  {
    icon: <GiTShirt className="text-6xl text-indigo-600" />,  // Premium Fabric - Indigo (trust + luxury)
    title: "Premium Fabric",
    description: "Soft, breathable blend that feels luxurious and looks elevated.",
  },
  {
    icon: <FaCouch className="text-6xl text-teal-600" />,     // Comfort - Teal (calm + fresh comfort)
    title: "All-Day Comfort",
    description: "Relaxed fit with fleece lining — perfect for any occasion.",
  },
  {
    icon: <MdConstruction className="text-6xl text-amber-600" />,  // Durable - Amber (warm, strong, reliable)
    title: "Built to Last",
    description: "Reinforced stitching and durable design that holds up wash after wash.",
  },
];

export default function PremiumFeatures() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 md:mb-16 tracking-tight">
          Why Our Tracksuits?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group flex flex-col items-center"
            >
              {/* Icon – center mein + color + hover scale */}
              <div className="mb-6 transform transition duration-300 group-hover:scale-110">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-base leading-relaxed max-w-xs mx-auto">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}