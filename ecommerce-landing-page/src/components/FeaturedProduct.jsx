import React from "react";
import { ShoppingCart, Star } from "lucide-react";


const products = [
    {
        id:1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: "$99",
        rating: "4.8",
        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },

    {
        id:2,
        name: "Smart Watch",
        category: "Electronics",
        price: "$149",
        rating: "4.7",
        image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },

    {
        id:3,
        name: "Running Shoes",
        category: "Sports",
        price: "$79",
        rating: "4.6",
        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },

    {
        id:4,
        name: "Leather Jacket",
        category: "Fashion",
        price: "$199",
        rating: "4.9",
        image:
            "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    },

    {
        id:5,
        name: "Modern Sofa",
        category: "Furniture",
        price: "$499",
        rating: "4.5",
        image:
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    },

    {
        id:6,
        name: "Coffee Maker",
        category: "Home Appliances",
        price: "$89",
        rating: "4.4",
        image:
            "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6",
    },

    {
        id:7,
        name: "Beauty Kit",
        category: "Beauty",
        price: "$59",
        rating: "4.7",
        image:
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    },

    {
        id:8,
        name: "Gaming Controller",
        category: "Gaming",
        price: "$69",
        rating: "4.8",
        image:
            "https://images.unsplash.com/photo-1592840496694-26d035b52b48",
    },
];


const FeaturedProduct = () => {

    return (
        <section className="py-15 bg-white">

            <div className="max-w-7xl mx-auto px-6 lg:px-8">


                {/* Heading */}
                <div className="text-center mb-12">

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Featured Products
                    </h2>

                    <p className="text-gray-600 mt-3">
                        Discover our best selling products
                    </p>

                </div>



                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">


                    {products.map((product) => (

                        <div
                            key={product.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group"
                        >

                            {/* Product Image */}
                            <div className="h-56 overflow-hidden">

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                />

                            </div>



                            {/* Product Details */}
                            <div className="p-5">


                                <h3 className="text-lg font-bold text-gray-900">
                                    {product.name}
                                </h3>


                                <p className="text-sm text-gray-500 mt-1">
                                    {product.category}
                                </p>



                                <div className="flex justify-between items-center mt-3">


                                    {/* Price */}
                                    <span className="text-xl font-bold text-blue-600">
                                        {product.price}
                                    </span>



                                    {/* Rating */}
                                    <div className="flex items-center gap-1">

                                        <Star
                                            size={18}
                                            className="fill-yellow-400 text-yellow-400"
                                        />

                                        <span className="text-gray-700">
                                            {product.rating}
                                        </span>

                                    </div>


                                </div>



                                {/* Add Cart Button */}
                                <button
                                    className="mt-5 w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                                >

                                    <ShoppingCart size={20} />

                                    Add to Cart

                                </button>


                            </div>


                        </div>

                    ))}


                </div>
            </div>
        </section>
    );
};
export default FeaturedProduct;