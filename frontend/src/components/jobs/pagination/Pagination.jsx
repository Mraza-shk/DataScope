import "./pagination.css";

export default function Pagination({
    page,
    totalPages,
    nextPage,
    prevPage
}) {

    return (

        <section className="pagination">

            <button
                className="page-btn"
                onClick={prevPage}
                disabled={page === 1}
            >
                ← Previous
            </button>

            <div className="page-number">
                {page} / {totalPages}
            </div>

            <button
                className="page-btn"
                onClick={nextPage}
                disabled={page === totalPages}
            >
                Next →
            </button>

        </section>

    );

}