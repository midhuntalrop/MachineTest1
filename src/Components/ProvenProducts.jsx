import React from "react";
import ProvenProduct from "../../public/images/ProvenProducts.jpeg";

const ProvenProducts = () => {
    return (
        <div
            className="min-h-[100dvh] rounded-[35px] p-5 bg-cover bg-center"
            style={{
                backgroundImage: `url(${ProvenProduct})`,
            }}
        >
            <div className="text-center">
                <div className="flex flex-col justify-end h-[90dvh]">
                    <p className="text-[60px] font-bold text-[#ff5000]">
                        PRODUCTS PROVEN TO PLUMP
                    </p>
                    <p className="text-[18px]">
                        Clean, conscious and clinically proven, our plumpers
                        deliver real results so you can plump{" "}
                    </p>
                    <p className="text-[18px]">up your beauty, naturally.</p>
                    <div className="mt-5">
                        <button className="bg-white px-4 py-2 border-[1px] border-solid border-[#ff5000] text-[20px] font-bold rounded-3xl hover:cursor-pointer text-[#ff5000]">
                            SEE THE RESULT
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProvenProducts;
