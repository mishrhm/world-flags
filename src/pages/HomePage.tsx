import HeroSlider from "../components/HeroSlider";
import Navbar from "../components/Navbar";
import Welcome from '../components/Welcome';

export default function Home() {
    return <div>
        <Navbar></Navbar>
        <Welcome />
        <HeroSlider />
        {/* <MainGrid /> */}
    </div>
}