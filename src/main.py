from src.extract import AdzunaClient
from src.transform import transform_jobs
from src.load import load_jobs, cleanup_old_jobs


def main():
    print("=" * 40)
    print("      DataScope ETL Pipeline")
    print("=" * 40)
    print()

    # -------------------------
    # Cleanup old jobs (> 15 days)
    # -------------------------
    print("Cleaning up jobs older than 15 days...")
    deleted = cleanup_old_jobs(days=15)
    print(f"[ok] Deleted {deleted} old jobs")
    print()

    # -------------------------
    # Extract
    # -------------------------
    print("Starting extraction...")

    client = AdzunaClient()

    raw_data = client.fetch_multiple_pages(pages=10)

    total_jobs = len(raw_data["results"])

    print(f"[ok] Extracted {total_jobs} jobs")
    print()

    # -------------------------
    # Transform
    # -------------------------
    print("Starting transformation...")

    transformed_jobs = transform_jobs(raw_data)

    print(f"[ok] Transformed {len(transformed_jobs)} jobs")
    print()

    # -------------------------
    # Load
    # -------------------------
    print("Starting load...")

    loaded = load_jobs(transformed_jobs)

    print(f"[ok] Loaded {loaded} jobs")
    print()

    print("=" * 40)
    print("ETL Pipeline Completed Successfully")
    print("=" * 40)


if __name__ == "__main__":
    main()
