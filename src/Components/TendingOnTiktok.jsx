import React from "react";
import Backgroundimage from "../../public/images/tending.png";
import Plum from "../../public/images/plum-removebg-preview.png";

const TendingOnTiktok = () => {
    return (
        <div>
            <div className="grid grid-cols-2 gap-10 mt-10">
                <div
                    className=" min-h-[80dvh] rounded-[35px] p-5 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${Backgroundimage})`,
                    }}
                >
                    <div className="mt-3 ">
                        <div className="rounded-[20px]  bg-[#ff5000] w-fit px-3 py-2">
                            <p className="text-white text-4 font-bold">
                                TRENDING ON TIKTOK
                            </p>
                        </div>
                    </div>
                    <div>
                        <p className="text-[60px] text-white font-bold">
                            YOUR LIPS
                        </p>
                        <p className="text-[60px] text-white font-bold mt-[-10px]">
                            BUT JUICIER
                        </p>
                    </div>
                </div>
                <div>
                    <div className="">
                        <div className="w-full flex justify-center">
                            <img src={Plum} alt="" className="w-[500px]" />
                        </div>
                    </div>
                    <div className="px-4 mt-4">
                        <div>
                            <p className="text-[24px] font-bold">PLUM JUICE</p>
                            <p className="text-[20px] ">Coconut • Clear</p>
                            <p className="text-[20px] ">£18.00</p>
                        </div>
                        <button className="rounded-[20px] cursor-pointer  border-[1px] border-solid border-[#ff5000] bg-[white] w-fit mt-4 px-3 py-2">
                            <p className="text-[#ff5000] text-4 font-bold">
                                ADD TO CART
                            </p>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TendingOnTiktok;
