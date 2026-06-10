import { useCountrySelector } from "../app/hooks";
import type { CountriesState } from "../app/types";


export default function MainGrid() {

    const { countries, error, status, selectedContinent }: CountriesState = useCountrySelector((state) => state.countriesReducer);

    if (error) {
        return <div>{error}</div>
    }

    if (status === 'failed') {
        return <div>API Response failed</div>
    }

    if (status === 'loading') {
        return <div>Loading...</div>
    }

    if (status === 'idle') {
        return <div>Currently idle</div>
    }

    const filteredCountries = selectedContinent === 'All' ? countries : countries.filter((c) => c.region === selectedContinent);

    return (
        <div className="mx-4">
            <div className="grid sm:grid-cols-2 gap-4 mx-auto max-w-6xl">
                {filteredCountries.map((e) => {
                    return (
                        <div key={e.flag}
                            className="mx-1 bg-card border-2 text-center h-[10vh]
                           shadow-3xl
                            "
                        >
                            <img src={e.flag}
                                className="w-40"
                                alt={`${e.name}'s Flag`} />
                        </div>
                    );
                })}
            </div>
        </div>
    )
}