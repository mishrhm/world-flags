import ContinentFilters from "./ContinentFilters";

export default
    function NavBar() {
    return (
        <div className="flex m-4 mx-6 px-4 justify-between items-center">
            <h4 className="font-semibold">Countries</h4>
            <ContinentFilters />
        </div>
    )
}