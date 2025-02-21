import React from "react";
import { Banner } from "../components/systems/pages/home/Banner";
import { Content1 } from "../components/systems/pages/home/Content1";
import { Content2 } from "../components/systems/pages/home/Content2";
import Payment from "../components/systems/pages/home/Payment";
import Content5 from "../components/systems/pages/home/Content5";
import Content3 from "../components/systems/pages/home/Content3";
import Content4 from "../components/systems/pages/home/Content4";

export function Home() {
    return (
        <>
            <Banner />
            <Content1 />
            <Content2 />
            <Content3 />
            <Content4 />
            <Payment />
            <Content5 />
        </>
    );
}

export default Home;
