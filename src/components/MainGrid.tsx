export default
    function MainGrid() {

    const countries = [1, 2, 3, 4, 5, 6, 7, 8]

    return (
        <div className="mx-4">
            <div className="grid sm:grid-cols-2 gap-4 mx-auto max-w-6xl">
                {countries.map((e) => {
                    return (
                        <div key={e}
                            className="mx-1 bg-card border-2 text-center h-[10vh]
                           shadow-3xl
                            "
                        >{e}</div>
                    );
                })}
            </div>
        </div>
    )
}