import { useState, } from "react"

export default function HeroSlider() {

    const [activeSlide, setActiveSlide] = useState(0);

    const slides: string[] = [
        'India',
        'UAE',
        'Singapore',
        'Kashmir',
        'Saudi Arabia'
    ]

    function handlePrevSlide(): void {
        setActiveSlide((activeSlide - 1) % slides.length)
    }
    function handleNextSlide(): void {
        setActiveSlide((activeSlide + 1) % slides.length)
    }

    return (
        <div className=" my-5
        flex flex-col sm:flex-row gap-1
        mx-auto max-w-6xl">
            <div className="bg-card sm:h-[25vh] h-[20vh] mx-4 lg:m-10 sm:m-4 m-2
            border-2
            sm:flex-2 relative">
                <div className="flex justify-center items-center">
                    <div className="bg-white h-5 w-40 absolute bottom-0 my-4">
                        <div className="flex justify-center items-center h-5 gap-1.5">
                            {/* Left Arrow */}
                            <button onClick={handlePrevSlide} className="m-2 cursor-pointer font-bold">←</button>
                            {/* Slides */}
                            {slides.map((e) => {
                                return (
                                    <div key={e} onClick={() => setActiveSlide(slides.indexOf(e))}
                                        className={`rounded-full h-2 w-2 cursor-pointer
                                        ${activeSlide === slides.indexOf(e) ? "bg-zinc-700" : "bg-zinc-400"}
                                        `}></div>
                                )
                            })}
                            {/* Right Arrow */}
                            <button onClick={handleNextSlide} className="m-2 cursor-pointer font-bold">→</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-card sm:h-[25vh] h-[10vh] mx-4 lg:m-10 sm:m-4 m-2
            border-2
            sm:flex-1 order-first sm:order-1"></div>
        </div>
    )
}