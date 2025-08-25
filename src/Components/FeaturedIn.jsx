import React from "react";
import closer from "../../public/images/closer.png";
import fabulos from "../../public/images/fabulos.png";
import image3 from "../../public/images/image3.png";

const FeaturedIn = () => {
    const images = [closer, fabulos, image3, closer, fabulos, image3];
    return (
        <div className="mt-6">
            <div className="text-center">
                <p className="text-[24px] font-bold">FEATURED IN</p>
            </div>
            <div className="flex justify-between mt-4">
                {images.map((i) => (
                    <img src={i} />
                ))}
            </div>
        </div>
    );
};

export default FeaturedIn;
