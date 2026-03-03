import React from "react";

const Products = () => {
  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      name: "Nike Air Max",
      price: "$149",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      name: "iwatch pro",
      price: "$149",
    },
     {
    id: 4,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    name: "Galaxy Phone",
    price: "$899",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
    name: "Laptop Pro",
    price: "$1199",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500",
    name: "Iphone 12",
    price: "$749",
  },
  {
  id: 7,
  image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500",
  name: "Bluetooth Speaker",
  price: "$129",
},
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-5xl mx-auto px-4">

        {/* <h2 className="text-2xl font-semibold text-center mb-12">
           Featured Products
        </h2> */}

        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h2>
          <p className="mt-4 text-gray-600">
            Discover our best-selling items with exclusive deals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
          {products.map((item) => (
            <div
              key={item.id}
              className="w-64 bg-white rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="h-52 overflow-hidden rounded-t-xl">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-sm font-medium text-gray-700">
                  {item.name}
                </h3>

                <p className="text-base font-semibold mt-1">
                  {item.price}
                </p>
                <button className="mt-3 w-full bg-orange-600 text-white py-2 text-sm rounded-lg hover:bg-orange-700 transition">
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

export default Products;