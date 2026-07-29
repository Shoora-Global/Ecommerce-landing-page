import React from "react";
import { Star } from "lucide-react";


const testimonials = [
  {
    name: "Sarah Johnson",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    review:
      "Amazing shopping experience! The products are high quality and delivery was super fast."
  },

  {
    name: "Michael Smith",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    review:
      "Great prices, excellent customer support, and the product quality exceeded my expectations."
  },

  {
    name: "Emily Davis",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 4,
    review:
      "I love the variety of products available. Easy ordering process and smooth returns."
  }
];


const Testimonials = () => {
  return (
    <section className="py-16 bg-gray-50">


      <div className="max-w-7xl mx-auto px-6 lg:px-8">


        {/* Heading */}
        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Our Customers Say
          </h2>

          <p className="mt-3 text-gray-600">
            Trusted by thousands of happy customers worldwide.
          </p>

        </div>



        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">


          {testimonials.map((testimonial, index) => (

            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition duration-300"
            >


              {/* Customer Image */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-blue-100"
              />



              {/* Customer Name */}
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                {testimonial.name}
              </h3>



              {/* Rating */}
              <div className="flex justify-center mt-3">

                {[...Array(testimonial.rating)].map((_, i) => (

                  <Star
                    key={i}
                    size={20}
                    className="text-yellow-400 fill-yellow-400"
                  />

                ))}

              </div>



              {/* Review */}
              <p className="mt-4 text-gray-600 leading-relaxed">
                "{testimonial.review}"
              </p>


            </div>

          ))}


        </div>


      </div>


    </section>
  );
};


export default Testimonials;