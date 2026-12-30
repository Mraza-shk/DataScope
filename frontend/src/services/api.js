const API_URL = import.meta.env.VITE_API_URL || "/api";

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

    return response.json();
}

export async function getJob(jobId) {
    const response = await fetch(`${API_URL}/jobs/${jobId}`);
    if (!response.ok) {
        throw new Error("Failed to fetch job");
    }
    return response.json();
}

export async function matchResume(file) {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch(`${API_URL}/match-resume`, {
        method: "POST",
        body: formData,
    });
    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.detail || "Failed to match resume");
    }
    return response.json();
}
