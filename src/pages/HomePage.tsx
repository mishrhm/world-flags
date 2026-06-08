import HeroSlider from "../components/HeroSlider";
import MainGrid from "../components/MainGrid";
import Navbar from "../components/Navbar";
import Welcome from '../components/Welcome';

export default function Home() {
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