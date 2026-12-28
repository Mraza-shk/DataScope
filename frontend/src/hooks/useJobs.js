import { useEffect, useState, useCallback, useRef } from "react";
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
    const loadingRef = useRef(true);

    const fetchJobs = useCallback(async (pageNumber = page, searchTerm = search, filters = {}) => {
        setLoading(true);

        try {
            const data = await getJobs({
                page: pageNumber,
                search: searchTerm,
                city: filters.city ?? city,
                state: filters.state ?? state,
                country: filters.country ?? country,
                sort: filters.sort ?? sort
            });

            setJobs(data.jobs);
            setPage(data.page);
            setTotalPages(data.total_pages);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            loadingRef.current = false;
        }
    }, [page, search, city, state, country, sort]);

    useEffect(() => {
        fetchJobs(1, "");
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const loadJobs = useCallback((pageNumber = page, searchTerm = search) => {
        fetchJobs(pageNumber, searchTerm);
    }, [fetchJobs]);

    function nextPage() {
        if (page < totalPages) {
            fetchJobs(page + 1, search);
        }
    }

    function prevPage() {
        if (page > 1) {
            fetchJobs(page - 1, search);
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
