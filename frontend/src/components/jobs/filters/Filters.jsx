import "./filters.css";

export default function Filters({
    city,
    setCity,
    state,
    setState,
    country,
    setCountry,
    sort,
    setSort
}) {
    return (

        <section className="filters">

            <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <input
                type="text"
                placeholder="State"
                value={state}
                onChange={(e) => setState(e.target.value)}
            />

            <input
                type="text"
                placeholder="Country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
            />

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
            >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
            </select>

        </section>

    );
}