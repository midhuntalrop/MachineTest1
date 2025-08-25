import React from "react";
import face from "../../public/images/face.jpeg";

const BestProduct = () => {
    return (
        <div>
            <div className="grid grid-cols-2 gap-10 mt-10">
                <div
                    className="relative min-h-[80dvh] rounded-[35px] p-5 bg-cover bg-center overflow-hidden"
                    style={{
                        backgroundImage: `url(${face})`,
                    }}
                >
                    <div className="absolute top-0 right-0 h-full w-12 bg-[#ff5000] flex justify-center overflow-hidden">
                        <div className="animate-marquee-vertical text-white text-sm font-bold tracking-widest writing-vertical whitespace-nowrap">
                            YOU ARE YOUR BEST PROJECT {"      "}YOU ARE YOUR
                            BEST PROJECT {"      "}YOU ARE YOUR BEST PROJECT
                            {"      "} YOU ARE YOUR BEST PROJECT
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-center">
                    <h2 className="text-5xl font-extrabold text-[#ff5000] leading-tight">
                        MADE TO PLUMP, <br /> MADE FOR EVERYONE
                    </h2>
                    <p className="mt-4 text-gray-700 text-[23px]">
                        We’re here to empower you to celebrate your natural
                        beauty and have fun while doing it. That’s why we’ve
                        created derm-approved, clean and conscious plumpers that
                        you feel the obsessing over.
                    </p>
                    <button className="rounded-[20px] cursor-pointer border-[1px] border-solid border-[#ff5000] bg-[white] w-fit mt-4 px-3 py-2">
                        <p className="text-[#ff5000] text-4 font-bold">
                            DISCOVER MORE
                        </p>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BestProduct;
