import React from "react";

const categories = [
  {
    id:1,
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661",
  },
  {
    id:2,
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050",
  },
  {
    id:3,
    name: "Furniture",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
  },
  {
    id:4,
    name: "Groceries",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e",
  },
  {
    id:5,
    name: "Sports",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
  },
  {
    id:6,
    name: "Beauty",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
  },
];


const FeaturedCategories = () => {
  return (
    <section className="py-16 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">


        {/* Section Heading */}
        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Featured Categories
          </h2>

          <p className="mt-3 text-gray-600">
            Explore our wide range of premium products
          </p>

        </div>



        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">


          {categories.map((category) => (

            <div
              key={category.id}
              className="bg-white rounded-xl shadow-md overflow-hidden group cursor-pointer hover:shadow-xl transition duration-300"
            >

              {/* Image */}
              <div className="h-40 overflow-hidden">

                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

              </div>


              {/* Category Name */}
              <div className="p-4 text-center">

                <h3 className="text-lg font-semibold text-gray-800">
                  {category.name}
                </h3>

              </div>


            </div>

          ))}


        </div>

      </div>

    </section>
  );
};

export default FeaturedCategories;