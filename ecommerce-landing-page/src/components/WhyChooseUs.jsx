import React from "react";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones
} from "lucide-react";


const features = [
  {
    id:1,
    icon: <Truck size={40} />,
    title: "Fast Delivery",
    description:
      "Get your orders delivered quickly and safely right to your doorstep."
  },

  {
    id:2,
    icon: <ShieldCheck size={40} />,
    title: "Secure Payment",
    description:
      "Your payments are protected with secure and trusted payment methods."
  },

  {
    id:3,
    icon: <RotateCcw size={40} />,
    title: "Easy Returns",
    description:
      "Enjoy hassle-free returns and exchanges within our return policy."
  },

  {
    id:4,
    icon: <Headphones size={40} />,
    title: "24/7 Customer Support",
    description:
      "Our support team is always available to help you with your queries."
  }
];
const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">


        {/* Section Heading */}
        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose Us
          </h2>

          <p className="mt-3 text-gray-600">
            We provide the best shopping experience with quality service.
          </p>

        </div>



        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">


          {features.map((feature) => (

            <div
              key={feature.id}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-blue-100 text-blue-600 mb-5">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};
export default WhyChooseUs;