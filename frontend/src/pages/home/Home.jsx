import Navbar from "../../components/layout/navbar/Navbar";
import Hero from "../../components/jobs/hero/Hero";
import SearchBar from "../../components/jobs/searchbar/SearchBar";
import Filters from "../../components/jobs/filters/Filters";
import JobList from "../../components/jobs/joblist/JobList";
import Pagination from "../../components/jobs/pagination/Pagination";
import ResumeMatch from "../../components/jobs/resumematch/ResumeMatch";
import Footer from "../../components/layout/footer/Footer";
import useJobs from "../../hooks/useJobs";
import { useState } from "react";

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

    const [isExpanded, setIsExpanded] = useState(false);
    const [matchedJobs, setMatchedJobs] = useState(null);

    const handleQuickFilter = (tech) => {
        setSearch(tech);
        loadJobs(1, tech);
        setIsExpanded(false);
    };

    const techStacks = [
        { name: "Python", icon: "💻" },
        { name: "JavaScript", icon: "🟨" },
        { name: "React", icon: "⚛️" },
        { name: "SQL", icon: "🗄️" },
        { name: "Machine Learning", icon: "🤖" },
        { name: "Java", icon: "☕" },
        { name: "Node.js", icon: "🟢" },
        { name: "AWS", icon: "☁️" }
    ];

    return (
        <div className="home-container">
            <Navbar />

            <main>
                <Hero />

                <div className="quick-filters-section">
                    <div className="top-actions">
                        <ResumeMatch onResults={(data) => setMatchedJobs(data.jobs)} />
                        <button
                            className="expand-toggle-btn"
                            onClick={() => setIsExpanded(!isExpanded)}
                        >
                        <span>🔍 Select Tech Stack</span>
                        <span className={`arrow ${isExpanded ? 'open' : ''}`}>▼</span>
                    </button>
                    </div>

                    {isExpanded && (
                        <div className="quick-filters-grid push-out">
                            {techStacks.map((tech) => (
                                <button
                                    key={tech.name}
                                    className="quick-filter-btn"
                                    onClick={() => handleQuickFilter(tech.name)}
                                >
                                    <span className="tech-icon">{tech.icon}</span>
                                    <span className="tech-name">{tech.name}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="search-section">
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
                </div>

                <JobList
                    jobs={matchedJobs || jobs}
                    loading={loading}
                    error={error}
                />

                <Pagination
                    page={page}
                    totalPages={totalPages}
                    nextPage={nextPage}
                    prevPage={prevPage}
                />
            </main>

            <Footer />
        </div>
    );
}

export default Home;
