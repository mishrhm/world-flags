import { useEffect } from "react";
import HeroSlider from "../components/HeroSlider";
import MainGrid from "../components/MainGrid";
import Navbar from "../components/Navbar";
import Welcome from '../components/Welcome';
import { useDispatch } from "react-redux";
import type { CountriesDispatch } from "../app/store";
import { fetchCountries } from "../features/countriesSlice";

export default function Home() {

    const dispatch = useDispatch<CountriesDispatch>();
    useEffect(() => {
        dispatch(fetchCountries());
    }, [dispatch])

    return <div>
        <Navbar></Navbar>
        <Welcome />
        <HeroSlider />
        <MainGrid />
        <div className="h-20"></div>
        <div className="mx-10">
            <hr className="border-zinc-300 max-w-6xl mx-auto" />
        </div>
    </div>
}