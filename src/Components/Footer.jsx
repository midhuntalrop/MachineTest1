import React from "react";
import InstagramIcon from "@mui/icons-material/Instagram";
import TikTokIcon from "@mui/icons-material/MusicNote";
import AllInclusiveIcon from "@mui/icons-material/AllInclusive";

const Footer = () => {
    return (
        <div className="relative mt-32 mx-[-24px]">
            <div className="bg-[#ff5000] text-white pt-40 px-8 relative rounded-t-2xl">
                <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[90%] max-w-[1400px]">
                    <div className="grid grid-cols-2 border bg-white border-[#ff5000] p-10 rounded-2xl shadow-lg">
                        <div>
                            <h2 className="text-[45px] text-[#ff5000] font-extrabold mb-2">
                                GET ON THE VIP LIST
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Sign up for 15% off and be the first to know
                                about our latest offers & news
                            </p>
                        </div>
                        <div className="w-full">
                            <div className="flex flex-row gap-4 mb-4">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="flex-1 border text-black border-[#ff5000] rounded-full px-5 py-3 outline-none"
                                />
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 border text-black border-[#ff5000] rounded-full px-5 py-3 outline-none"
                                />
                            </div>

                            <div className="w-full flex">
                                <button className="w-full bg-[#ff5000] text-white font-bold rounded-full px-12 py-3">
                                    SIGN UP
                                </button>
                            </div>

                            <p className="text-xs text-gray-600 mt-2 text-center">
                                *By signing up, you agree to our Privacy Policy.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-16 mt-16 ">
                    <div>
                        <h3 className="font-bold mb-3 text-[25px]">SHOP</h3>
                        <ul className="space-y-2">
                            <li className="text-[18px]">Lip</li>
                            <li className="text-[18px]">Face</li>
                            <li className="text-[18px]">Kits</li>
                            <li className="text-[18px]">Shop All</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-3 text-[25px]">ABOUT</h3>
                        <ul className="space-y-2">
                            <li className="text-[18px]">Our Story</li>
                            <li className="text-[18px]">Clinically Proven</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-3 text-[25px]">HELP</h3>
                        <ul className="space-y-2">
                            <li className="text-[18px]">Contact Us</li>
                            <li className="text-[18px]">FAQs</li>
                        </ul>
                    </div>
                    <div className="flex gap-20 text-3xl">
                        <AllInclusiveIcon fontSize="inherit" />
                        <InstagramIcon fontSize="inherit" />
                        <TikTokIcon fontSize="inherit" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
