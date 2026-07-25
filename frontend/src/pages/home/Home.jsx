import Navbar from "../../components/layout/navbar/Navbar";
import Hero from "../../components/jobs/hero/Hero";
import SearchBar from "../../components/jobs/searchbar/SearchBar";
import Filters from "../../components/jobs/filters/Filters";
import JobList from "../../components/jobs/joblist/JobList";
import Pagination from "../../components/jobs/pagination/Pagination";
import Footer from "../../components/layout/footer/Footer";
import useJobs from "../../hooks/useJobs";


function Home() {

    const {
        jobs,
        page,
        totalPages,
        loading,
        error,

        search,
        setSearch,

        city,
        setCity,

        state,
        setState,

        country,
        setCountry,

        sort,
        setSort,

        loadJobs,
        nextPage,
        prevPage
    } = useJobs(); 

    return (
        <>
            <Navbar />

            <Hero />

            <SearchBar
                search={search}
                setSearch={setSearch}
                onSearch={() => loadJobs(1, search)}
            />

            <Filters
                city={city}
                setCity={setCity}

                state={state}
                setState={setState}

                country={country}
                setCountry={setCountry}

                sort={sort}
                setSort={setSort}

                onApply={() => loadJobs(1)}
            />

            <JobList
                jobs={jobs}
                loading={loading}
                error={error}
            />

            <Pagination
                page={page}
                totalPages={totalPages}
                nextPage={nextPage}
                prevPage={prevPage}
            />

            <Footer />
        </>
    );
}

export default Home;