import React from "react";
import person1 from "../../public/images/person1.jpeg";
import person3 from "../../public/images/person3.jpeg";
import person4 from "../../public/images/person4.jpeg";

const Review = () => {
    const persons = [person1, person4, person3, person4, person3, person1];
    return (
        <div className="mt-9">
            <div className="flex justify-between">
                <p className="text-[40px] font-bold text-[#ff5000] mb-3">
                    @PROJECT COSMETICS
                </p>
                <button className="text-[25px] font-bold text-[#ff5000] mb-3 border-[1px] border-solid border-[#ff5000] px-4 py-2 rounded-3xl">
                    FOLLOW US
                </button>
            </div>
            <div className="grid grid-cols-6 mt-4 ">
                {persons.map((i) => (
                    <div className="w-[100%] h-[350px]">
                        <img src={i} className="h-[100%] rounded-3xl" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Review;
