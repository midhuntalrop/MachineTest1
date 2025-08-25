import React from "react";
import ArrowCircleRightOutlinedIcon from "@mui/icons-material/ArrowCircleRightOutlined";
import Image from "../../public/images/hi.jpeg";
import product1 from "../../public/images/product1.jpeg";
import product2 from "../../public/images/product2.jpeg";
import product3 from "../../public/images/product3.jpeg";

const BestInplum = () => {
    const products = [
        {
            title: "PLUMP JUICE",
            description: "Plumping & hydrating lip oil",
            price: "£18.00",
            img: product1,
        },
        {
            title: "EXTREME MATTE PLUMPING PRIMER",
            description: "Extreme plumping lip primer",
            price: "£16.00",
            img: product2,
        },
        {
            title: "PLUMP & FILL",
            description: "Plumping lip liner",
            price: "£16.00",
            img: product3,
        },
    ];

    return (
        <div>
            <div className="flex justify-between items-center">
                <h1 className=" text-[#ff5000] text-[60px] font-extrabold">
                    BEST IN PLUM
                </h1>
                <ArrowCircleRightOutlinedIcon
                    sx={{ fontSize: 50, color: "#ff5000" }}
                />
            </div>

            <div className="mt-6">
                <div className="grid grid-cols-4 gap-6">
                    <div
                        className="min-h-[80dvh] rounded-[35px] bg-cover bg-center flex items-end justify-center"
                        style={{
                            backgroundImage: `url(${Image})`,
                        }}
                    >
                        <div className="border-[1px] border-white w-[250px] rounded-3xl mb-8">
                            <p className="text-center text-[26px] text-white font-bold py-3">
                                SHOP ALL
                            </p>
                        </div>
                    </div>

                    {products.map((item, index) => (
                        <div key={index} className=" ">
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-[100] h-[600px] object-contain border border-[#ff5000] rounded-[20px]"
                            />
                            <h2 className="mt-4 text-xl font-extrabold">
                                {item.title}
                            </h2>
                            <p className="text-gray-600 text-sm mt-1 text-[15px]">
                                {item.description}
                            </p>
                            <p className="mt-2 font-bold text-[18px]">
                                {item.price}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BestInplum;
