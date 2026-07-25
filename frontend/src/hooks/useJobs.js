import { useEffect, useState } from "react";
import { getJobs } from "../services/api";

export default function useJobs() {
    const [jobs, setJobs] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [country, setCountry] = useState("");
    const [sort, setSort] = useState("newest");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


   async function loadJobs(
        pageNumber = page,
        searchTerm = search
    ) {
        setLoading(true);

        try {
            const data = await getJobs({
                page: pageNumber,
                search: searchTerm,
                city,
                state,
                country,
                sort
            });

            setJobs(data.jobs);
            setPage(data.page);
            setTotalPages(data.total_pages);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadJobs(page, search);
    }, [page]);

    function nextPage() {
        if (page < totalPages) {
            setPage(page + 1);
        }
    }

    function prevPage() {
        if (page > 1) {
            setPage(page - 1);
        }
    }

    return {
        jobs,
        page,
        totalPages,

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

        loading,
        error,

        loadJobs,
        nextPage,
        prevPage,
    };
}