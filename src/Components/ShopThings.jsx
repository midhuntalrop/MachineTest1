import React from "react";
import kit from "../../public/images/kit.png";
import face from "../../public/images/face.png";
import Lip from "../../public/images/Lip.png";

const ShopThings = () => {
    const cardItemns = [
        { src: Lip, text: "LIP" },
        { src: face, text: "FACE" },
        { src: kit, text: "KIT" },
    ];
    const features = [
        "CLINICALLY PROVEN TO PLUMP",
        "100% NATURAL",
        "VEGAN",
        "CRUELTY-FREE",
    ];
    return (
        <div>
            <div className="grid grid-cols-3 gap-10">
                {cardItemns.map((i) => (
                    <div
                        className="min-h-[80dvh] rounded-[35px] bg-cover"
                        style={{
                            backgroundImage: `url(${i.src})`,
                        }}
                    >
                        <div>
                            <p className="text-[40px] font-medium pt-4 px-4 text-white">
                                SHOP
                            </p>
                            <p className="text-[60px] font-extrabold px-4 mt-[-15px] text-white">
                                {i?.text}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-5">
                <div className="flex justify-between gap-3 text-[#ff5000] font-bold ">
                    {features.map((item, index) => (
                        <div key={index} className="items-center flex gap-3">
                            <span className="text-[30px]">•</span>
                            <span className="text-[25px]">{item}</span>
                            {index !== features.length - 1}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShopThings;
