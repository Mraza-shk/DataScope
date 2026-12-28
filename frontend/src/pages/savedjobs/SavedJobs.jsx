import Navbar from "../../components/layout/navbar/Navbar";
import Footer from "../../components/layout/footer/Footer";
import JobCard from "../../components/jobs/jobcard/JobCard";
import useBookmarks from "../../hooks/useBookmarks";
import "./savedjobs.css";

const COLUMN_ORDER = ["saved", "applied", "interviewing", "offers"];

const COLUMN_TITLES = {
    saved: "Saved",
    applied: "Applied",
    interviewing: "Interviewing",
    offers: "Offers"
};

export default function SavedJobs() {

    const { bookmarks, jobStatus, moveJobStatus } = useBookmarks();

    // Build columns from jobStatus
    const columns = COLUMN_ORDER.map(colId => {
        const colJobs = bookmarks.filter(job => jobStatus[job.job_id] === colId);
        return { id: colId, title: COLUMN_TITLES[colId], jobs: colJobs };
    });

    return (
        <div className="saved-jobs-page">
            <Navbar />

            <main className="saved-jobs">

                <div className="saved-header">
                    <h1>💼 Application Tracker</h1>
                    <p>
                        Manage your job search pipeline using this Kanban board.
                    </p>
                </div>

                {
                    bookmarks.length === 0 ?
                    (
                        <div className="empty-bookmarks">
                            <h2>No jobs saved yet</h2>
                            <p>
                                Bookmark jobs while browsing to see them here in your pipeline.
                            </p>
                        </div>
                    )
                    :
                    (
                        <div className="kanban-board">
                            {columns.map(column => (
                                <div key={column.id} className="kanban-column">
                                    <div className="column-header">
                                        <h3>{column.title}</h3>
                                        <span className="count">{column.jobs.length}</span>
                                    </div>

                                    <div className="column-content">
                                        {column.jobs.map(job => {
                                            const currentStatus = jobStatus[job.job_id] || "saved";

                                            return (
                                                <div key={job.job_id} className="kanban-item">
                                                    <JobCard job={job} />

                                                    <select
                                                        className="status-select"
                                                        value={currentStatus}
                                                        onChange={(e) => moveJobStatus(job.job_id, e.target.value)}
                                                    >
                                                        {COLUMN_ORDER.map(stage => (
                                                            <option key={stage} value={stage}>
                                                                {COLUMN_TITLES[stage]}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            );
                                        })}
                                        {column.jobs.length === 0 && (
                                            <div className="column-empty">
                                                No jobs in this stage yet
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                }

            </main>

            <Footer />
        </div>
    );
}
