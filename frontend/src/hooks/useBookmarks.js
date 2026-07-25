import { useEffect, useState } from "react";

export default function useBookmarks() {

    const [bookmarks, setBookmarks] = useState([]);

    useEffect(() => {

        const saved = JSON.parse(
            localStorage.getItem("bookmarks") || "[]"
        );

        setBookmarks(saved);

    }, []);

    function toggleBookmark(job) {

        const exists = bookmarks.some(
            item => item.job_id === job.job_id
        );

        let updated;

        if (exists) {

            updated = bookmarks.filter(
                item => item.job_id !== job.job_id
            );

        } else {

            updated = [...bookmarks, job];

        }

        setBookmarks(updated);

        localStorage.setItem(
            "bookmarks",
            JSON.stringify(updated)
        );

    }

    function isBookmarked(jobId) {

        return bookmarks.some(
            item => item.job_id === jobId
        );

    }

    return {

        bookmarks,

        toggleBookmark,

        isBookmarked

    };

}