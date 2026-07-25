import Navbar from "../../components/layout/navbar/Navbar";
import Footer from "../../components/layout/footer/Footer";
import JobCard from "../../components/jobs/jobcard/JobCard";
import useBookmarks from "../../hooks/useBookmarks";

export default function SavedJobs() {

    const { bookmarks } = useBookmarks();

    return (

        <>
            <Navbar />

            <main className="saved-jobs">

                <div className="saved-header">

                    <h1>📚 Saved Jobs</h1>

                    <p>
                        Your bookmarked opportunities in one place.
                    </p>

                </div>

                {
                    bookmarks.length === 0 ?

                    (

                        <div className="empty-bookmarks">

                            <h2>No saved jobs yet</h2>

                            <p>

                                Bookmark jobs by clicking the ❤️ icon.

                            </p>

                        </div>

                    )

                    :

                    (

                        <div className="saved-grid">

                            {bookmarks.map(job => (

                                <JobCard
                                    key={job.job_id}
                                    job={job}
                                />

                            ))}

                        </div>

                    )

                }

            </main>

            <Footer />
        </>

    );

}