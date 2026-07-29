import React from "react";
import { ArrowRight } from "lucide-react";

const Banner = () => {
  return (
    <section className="py-16">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 md:p-14">


          {/* Background Design */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/20 rounded-full">
          </div>

          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/10 rounded-full">
          </div>



          {/* Content */}
          <div className="relative z-10 max-w-2xl text-white">
            {/* Discount Offer */}
            <span className="inline-block bg-white/20 px-5 py-2 rounded-full text-sm font-semibold mb-5">
               Summer Sale
            </span>



            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Up to 50% OFF
              <br />
              on Selected Products
            </h2>



            {/* Description */}
            <p className="mt-5 text-lg text-white/90">
              Upgrade your shopping experience with exclusive deals on
              premium products. Limited time offer, grab your favorites now.
            </p>



            {/* Button */}
            <button
              className="mt-8 flex items-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Shop Now
              <ArrowRight size={20}/>
            </button>


          </div>


        </div>

      </div>

    </section>
  );
};

export default Banner;