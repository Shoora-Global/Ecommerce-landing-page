import React from "react";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 via-white to-blue-100 pt-5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 min-h-[500px]">

          {/* Left Content */}
          <div className="space-y-4">

            {/* Promotional Banner */}
            <div className="inline-block bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
               Limited Time Offer - Up to 50% OFF
            </div>


            {/* Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              Discover the 
              <span className="text-blue-600">
                {" "}Latest Collection
              </span>
            </h1>


            {/* Description */}
            <p className="text-gray-600 text-lg max-w-xl">
              Upgrade your lifestyle with premium products at amazing prices.
              Explore our exclusive collection designed for modern living.
            </p>


            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">

              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
                Shop Now
              </button>


              <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-300">
                Explore Products
              </button>

            </div>


            {/* Small Stats */}
            <div className="flex gap-10 pt-5">

              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  10K+
                </h3>
                <p className="text-gray-500">
                  Happy Customers
                </p>
              </div>


              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  500+
                </h3>
                <p className="text-gray-500">
                  Premium Products
                </p>
              </div>

            </div>

          </div>



          {/* Right Image */}
          <div className="relative">

            {/* Background Circle */}
            <div className="absolute inset-0 bg-blue-200 rounded-full blur-3xl opacity-40">
            </div>


            {/* Hero Image */}
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              alt="Latest Collection"
              className="relative w-full max-w-lg mx-auto rounded-2xl shadow-2xl object-cover"
            />

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;