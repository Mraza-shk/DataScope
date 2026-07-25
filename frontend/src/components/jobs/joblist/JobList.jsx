import "./joblist.css";
import JobCard from "../jobcard/JobCard";

function JobList({ jobs, loading, error }) {

    if (loading) {

        return (

            <section className="joblist">

                <div className="joblist-container">

                    <div className="loading-state">

                        <div className="loader"></div>

                        <p>Loading jobs...</p>

                    </div>

                </div>

            </section>

        );

    }

    if (error) {

        return (

            <section className="joblist">

                <div className="joblist-container">

                    <div className="error-state">

                        <h2>DataScope is temporarily unavailable

                        We're having trouble connecting to the server.
                        Please try again in a few moments.</h2>

                        <p>
                            We couldn't connect to the DataScope server.
                            Please try again in a few moments.
                        </p>

                    </div>

                </div>

            </section>

        );

    }

    if (!jobs || jobs.length === 0) {

        return (

            <section className="joblist">

                <div className="joblist-container">

                    <div className="empty-state">

                        <h2>🔍 No jobs found</h2>

                        <p>
                            Try another search keyword or adjust your filters.
                        </p>

                    </div>

                </div>

            </section>

        );

    }

    return (

        <section className="joblist">

            <div className="joblist-container">

                {jobs.map((job) => (

                    <JobCard
                        key={job.job_id}
                        job={job}
                    />

                ))}

            </div>

        </section>

    );

}

export default JobList;