const API_URL = "https://datascope-mwhs.onrender.com";

export async function getJobs({
    page = 1,
    search = "",
    city = "",
    state = "",
    country = "",
    sort = "newest"
} = {}) {

    const params = new URLSearchParams();

    params.append("page", page);

    if (search) params.append("search", search);
    if (city) params.append("city", city);
    if (state) params.append("state", state);
    if (country) params.append("country", country);
    if (sort) params.append("sort", sort);

    const response = await fetch(
        `${API_URL}/jobs?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch jobs");
    }

    return await response.json();
}

export async function getJob(jobId) {

    const response = await fetch(
        `${API_URL}/jobs/${jobId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch job");
    }

    return response.json();

}