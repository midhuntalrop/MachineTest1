import React from "react";
import Projectimage from "../../public/images/project-logo-wordmark-orangeHi-Res.png";
import Backgroundimage from "../../public/images/backgroundimage.png";

const ProjectSection = () => {
    return (
        <div
            className="border-[1px] border-[#ff5000] border-solid min-h-[100dvh] rounded-[35px] p-5 bg-cover bg-center"
            style={{
                backgroundImage: `url(${Backgroundimage})`,
            }}
        >
            <div className="h-[100%]">
                <div>
                    <div className="mt-5 border-[1px] text-center border-[#ff5000] border-solid bg-[#ff5000] p-1 rounded-[20px]">
                        <p className="text-white text-xl font-bold">
                            FREE UK SHIPPING ON ORDER 40
                        </p>
                    </div>

                    <div className="mt-4 grid grid-cols-3 px-3">
                        <div>
                            <div className="flex gap-2 justify-between border-[1px] border-[#ff5000] border-solid w-[400px] p-3 px-4 rounded-[20px]">
                                <button className="text-[20px] font-bold hover:cursor-pointer">
                                    SHOP
                                </button>
                                <button className="text-[20px] font-bold hover:cursor-pointer">
                                    ABOUT
                                </button>
                                <button className="text-[20px] font-bold hover:cursor-pointer">
                                    LEARN
                                </button>
                            </div>
                        </div>

                        <div className="text-center flex justify-center">
                            <div className="mt-2">
                                <img
                                    src={Projectimage}
                                    alt="Logo"
                                    className="w-[300px] h-[30px]"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex gap-3 justify-end">
                                <div className="flex gap-2 justify-between border-[1px] border-[#ff5000] border-solid w-fit p-3 px-4 rounded-[20px]">
                                    <button className="text-[20px] font-bold hover:cursor-pointer">
                                        SEARCH
                                    </button>
                                </div>
                                <div className="flex gap-2 justify-between border-[1px] border-[#ff5000] border-solid w-[100px] p-3 px-4 rounded-[20px]">
                                    <button className="text-[20px] font-bold hover:cursor-pointer">
                                        CART
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col justify-end h-[80dvh]">
                    <div className="">
                        <p className="text-[60px] font-bold text-[#ff5000] ">
                            BIG LIPS,
                        </p>
                        <p className="text-[60px] mt-[-20px] font-bold text-[#ff5000] ">
                            BIGGER ENERGY
                        </p>
                        <div className="mt-3">
                            <p className="text-[20px] font-medium">
                                Our famous lip liner lines, fills and plumps so
                                you can cheat
                            </p>
                            <p className="text-[20px] font-medium">
                                your way to an instant lip lift.
                            </p>
                        </div>
                        <button className=" border-[1px] border-solid border-[#ff5000] w-fit mt-3 rounded-[20px] px-5  hover:cursor-pointer">
                            <p className="text-[30px] text-[#ff5000] font-bold  ">
                                SHOP PLUM & FILL
                            </p>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectSection;
