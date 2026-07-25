import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJob } from "../../services/api";
import "./jobdetails.css";

export default function JobDetails() {

    const { jobId } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        async function loadJob() {

            try {

                const data = await getJob(jobId);

                setJob(data);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }

        }

        loadJob();

    }, [jobId]);

    if (loading) {

        return (
            <div className="job-details">
                <h2>Loading...</h2>
            </div>
        );

    }

    if (error) {

        return (
            <div className="job-details">
                <h2>{error}</h2>
            </div>
        );

    }

    return (

        <div className="job-details">

            <h1>{job.title}</h1>

            <h3>{job.company_name}</h3>

            <div className="job-meta">

                <span>
                    📍 {job.city}, {job.state}, {job.country}
                </span>

                <span>
                    💼 {job.contract_type}
                </span>

                <span>
                    🏷 {job.category_name}
                </span>

                <span>

                    💰

                    {
                        job.salary_min && job.salary_max
                            ? ` ₹${job.salary_min} - ₹${job.salary_max}`
                            : " Salary Not Disclosed"
                    }

                </span>

            </div>

            <hr />

            <h2>Description</h2>

            <p className="job-description">

                {
                    job.description
                        ? job.description
                        : "No description available."
                }

            </p>

            <a
                href={job.redirect_url}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-btn"
            >
                Apply via Employer Site →
            </a>

        </div>

    );

}