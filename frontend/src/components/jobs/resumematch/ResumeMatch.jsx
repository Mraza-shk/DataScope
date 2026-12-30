import { useRef, useState } from "react";
import { matchResume } from "../../../services/api";
import "./resumematch.css";

export default function ResumeMatch({ onResults }) {
    const inputRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [fileName, setFileName] = useState("");

    const handleFile = async (file) => {
        if (!file) return;
        setFileName(file.name);
        setLoading(true);
        setError(null);
        try {
            const data = await matchResume(file);
            onResults(data);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = () => {
        setFileName("");
        setError(null);
        onResults(null);
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="resume-match">
            <input
                ref={inputRef}
                type="file"
                accept=".pdf,.docx,.txt"
                style={{ display: "none" }}
                onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
                className="resume-match-btn"
                onClick={() => inputRef.current?.click()}
                disabled={loading}
            >
                {loading ? "Analyzing resume..." : "📄 Upload Resume & Find Matches"}
            </button>
            {fileName && !loading && (
                <>
                    <span className="resume-match-file">{fileName}</span>
                    <button
                        className="resume-match-remove"
                        onClick={handleRemove}
                        title="Remove resume"
                    >
                        ✕ Remove
                    </button>
                </>
            )}
            {error && <p className="resume-match-error">{error}</p>}
        </div>
    );
}