import "./jobcard.css";
import { Link } from "react-router-dom";
import useBookmarks from "../../../hooks/useBookmarks";

function JobCard({ job }) {

    const { toggleBookmark, isBookmarked } = useBookmarks();

    // Real match score from resume matching; falls back to none
    const matchScore = job.match_score ?? null;

    return (

        <Link
            to={`/jobs/${job.job_id}`}
            className="job-card-link"
        >

            <div className="jobcard">

                <div className="jobcard-top">

                    <div>

                        {matchScore != null && (
                            <div className="match-badge">
                                Match {matchScore}%
                            </div>
                        )}
                        {job.matched_keywords?.length > 0 && (
                            <div className="match-keywords">
                                {job.matched_keywords.join(", ")}
                            </div>
                        )}

                        <h2>{job.title}</h2>

                        <p className="company">
                            {job.company_name || "Company Not Available"}
                        </p>

                    </div>

                    <div className="jobcard-actions">

                        <button
                            className="bookmark-btn"
                            onClick={(e) => {

                                e.preventDefault();
                                e.stopPropagation();

                                toggleBookmark(job);

                            }}
                        >

                            {isBookmarked(job.job_id) ? "❤️" : "🤍"}

                        </button>

                    </div>

                </div>

                <div className="jobcard-details">

                    <span>
                        📍 {job.city || "Location N/A"}
                    </span>

                    <span>
                        💼 {job.contract_type || "N/A"}
                    </span>

                    <span>
                        🏷 {job.category_name || "N/A"}
                    </span>

                </div>

                <p className="description">

                    {
                        job.description
                            ? job.description.slice(0, 140) + "..."
                            : "No description available."
                    }

                </p>

            </div>

        </Link>

    );

}

export default JobCard;
