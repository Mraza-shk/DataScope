from src.extract import AdzunaClient
from src.transform import transform_jobs
from src.load import load_jobs


def main():
    print("=" * 40)
    print("      DataScope ETL Pipeline")
    print("=" * 40)
    print()

    # -------------------------
    # Extract
    # -------------------------
    print("Starting extraction...")

    client = AdzunaClient()

    raw_data = client.fetch_multiple_pages(pages=10)

    total_jobs = len(raw_data["results"])

    print(f"✓ Extracted {total_jobs} jobs")
    print()

    # -------------------------
    # Transform
    # -------------------------
    print("Starting transformation...")

    transformed_jobs = transform_jobs(raw_data)

    print(f"✓ Transformed {len(transformed_jobs)} jobs")
    print()

    # -------------------------
    # Load
    # -------------------------
    print("Starting load...")

    loaded = load_jobs(transformed_jobs)

    print(f"✓ Loaded {loaded} jobs")
    print()

    print("=" * 40)
    print("ETL Pipeline Completed Successfully")
    print("=" * 40)


if __name__ == "__main__":
    main()