
import { useCountryDispatch, useCountrySelector } from "../app/hooks"
import { setContinent } from "../features/countriesSlice";

export default function ContinentFilters() {

    const dispatch = useCountryDispatch();
    const { selectedContinent } = useCountrySelector((state) => state.countriesReducer);

    const availableContinents: string[] = [
        "All",
        "Asia",
        "Europe",
        "Oceania",
    ]

    return <div className="flex space-x-4 justify-center items-center">
        {availableContinents.map((c) => {
            return <h6 className={
                `${selectedContinent === c ? "text-blue-800 border-b-2 border-blue-800"
                    : "text-primary text-sm"} cursor-pointer`
            }
                key={c}
                onClick={() => dispatch(setContinent(c))}
            >{c}</h6>
        })}
    </div>
}