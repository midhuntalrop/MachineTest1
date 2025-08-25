import React from "react";
import ProjectSection from "../Components/ProjectSection";
import ShopThings from "../Components/ShopThings";
import BestInplum from "../Components/BestInplum";
import Footer from "../Components/Footer";
import TendingOnTiktok from "../Components/TendingOnTiktok";
import FeaturedIn from "../Components/FeaturedIn";
import ProvenProducts from "../Components/ProvenProducts";
import Review from "../Components/Review";
import Plumpingkits from "../Components/Plumpingkits";
import BestProduct from "../Components/BestProduct";

const MainPage = () => {
    return (
        <div className="pt-6  px-6 flex flex-col  gap-20 ">
            <ProjectSection />
            <ShopThings />
            <BestInplum />
            <ProvenProducts />
            <TendingOnTiktok />
            <FeaturedIn />
            <Plumpingkits />
            <BestProduct/>
            <Review />
            <Footer />
        </div>
    );
};

export default MainPage;
