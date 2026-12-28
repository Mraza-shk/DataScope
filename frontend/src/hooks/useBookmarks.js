import { useEffect, useState } from "react";

const STORAGE_KEY = "datascope_bookmarks";
const STATUS_KEY = "datascope_job_status";

export default function useBookmarks() {
    const [bookmarks, setBookmarks] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [jobStatus, setJobStatus] = useState(() => {
        try {
            const saved = localStorage.getItem(STATUS_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    });

    // Persist bookmarks to localStorage on change
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
        } catch {}
    }, [bookmarks]);

    // Persist job statuses to localStorage on change
    useEffect(() => {
        try {
            localStorage.setItem(STATUS_KEY, JSON.stringify(jobStatus));
        } catch {}
    }, [jobStatus]);

    function toggleBookmark(job) {
        setBookmarks(prev => {
            const exists = prev.some(item => item.job_id === job.job_id);
            let updated;

            if (exists) {
                updated = prev.filter(item => item.job_id !== job.job_id);
            } else {
                updated = [...prev, job];
            }

            // Sync jobStatus with bookmarks
            setJobStatus(statusPrev => {
                const nextStatus = { ...statusPrev };
                if (exists) {
                    delete nextStatus[job.job_id];
                } else {
                    nextStatus[job.job_id] = "saved";
                }
                return nextStatus;
            });

            return updated;
        });
    }

    function isBookmarked(jobId) {
        return bookmarks.some(item => item.job_id === jobId);
    }

    function moveJobStatus(jobId, newStatus) {
        setJobStatus(prev => ({ ...prev, [jobId]: newStatus }));
    }

    return {
        bookmarks,
        jobStatus,
        toggleBookmark,
        moveJobStatus,
        isBookmarked
    };
}
