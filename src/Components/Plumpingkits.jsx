import React from "react";
import product1 from "../../public/images/bp1.jpeg";
import product2 from "../../public/images/bp2.jpeg";
import product3 from "../../public/images/bp3.jpeg";

const Plumpingkits = () => {
  const products = [
    {
      id: 1,
      img: product1,
      discount: "22% OFF",
      title: "THE FULL WORKS",
      desc: "Buff, prep & plump kit",
      price: "£42.00",
      oldPrice: "£54.00",
    },
    {
      id: 2,
      img: product2,
      discount: "16% OFF",
      title: "FILTER FREE",
      desc: "Smooth, plump & prep kit",
      price: "£35.00",
      oldPrice: "£42.00",
    },
    {
      id: 3,
      img: product3,
      discount: "27% OFF",
      title: "PLUMP & FILL LINER BUNDLES",
      desc: "Plumping lip liner kit",
      price: "£35.00",
      oldPrice: "£48.00",
    },
    {
      id: 4,
      img: product2,
      discount: "20% OFF",
      title: "PREP & PLUMP",
      desc: "Prime, hydrate & plump kit",
      price: "£24.00",
      oldPrice: "£30.00",
    },
  ];

  return (
    <div className="mt-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[40px] font-bold text-[#ff5000]">PLUMPING KITS</h2>
        <button className="text-[20px] font-bold text-[#ff5000] border hover:cursor-pointer border-[#ff5000] px-6 py-2 rounded-3xl">
          SHOP ALL KITS
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="flex flex-col ">
            <div
              className="relative w-full h-[500px] rounded-2xl border-2 border-[#ff5000] bg-cover bg-center"
              style={{ backgroundImage: `url(${product.img})` }}
            >
              <div className="absolute top-3 left-3 bg-[#ff5000] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                {product.discount}
              </div>
            </div>

            <div className=" mt-3">
              <h3 className="text-[20px] font-extrabold text-gray-900">
                {product.title}
              </h3>
              <p className="text-[16px] text-gray-600">{product.desc}</p>
              <div className="mt-1">
                <span className="text-[#ff5000] font-bold text-lg mr-2">
                  {product.price}
                </span>
                <span className="line-through text-gray-500">
                  {product.oldPrice}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plumpingkits;
