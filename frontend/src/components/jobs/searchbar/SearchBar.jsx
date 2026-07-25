import "./searchbar.css";

export default function SearchBar({
    search,
    setSearch,
    onSearch
}) {

    function handleSubmit(e) {
        e.preventDefault();
        onSearch();
    }

    return (

        <section className="search-section">

            <form
                className="search-container"
                onSubmit={handleSubmit}
            >

                <input
                    type="text"
                    placeholder="Search jobs, companies, keywords..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">
                    Search
                </button>

            </form>

        </section>

    );

}