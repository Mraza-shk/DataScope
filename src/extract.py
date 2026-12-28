import time
import requests

from config.settings import (
    ADZUNA_BASE_URL,
    ADZUNA_APP_ID,
    ADZUNA_API_KEY,
    ADZUNA_RESULTS_PER_PAGE,
    ADZUNA_RETRIES,
    ADZUNA_DELAY
)


class AdzunaClient:
    """
    Client responsible for communicating with the Adzuna API.
    """

    def __init__(
        self,
        timeout: int = 15,
       
    ):
        self.base_url = ADZUNA_BASE_URL
        self.app_id = ADZUNA_APP_ID
        self.api_key = ADZUNA_API_KEY
        self.timeout = timeout
        self.retries = ADZUNA_RETRIES
        self.delay = ADZUNA_DELAY
        self.results_per_page = ADZUNA_RESULTS_PER_PAGE

        # Reuse HTTP connections
        self.session = requests.Session()

    def fetch_jobs(self, page: int = 1):
        """
        Fetch one page of jobs from the Adzuna API.

        Automatically retries temporary failures.
        """

        url = (
            f"{self.base_url}/jobs/in/search/{page}"
            f"?app_id={self.app_id}"
            f"&app_key={self.api_key}"
            f"&results_per_page={self.results_per_page}"
        )

        for attempt in range(1, self.retries + 1):

            try:

                response = self.session.get(
                    url,
                    timeout=self.timeout
                )

                response.raise_for_status()

                return response.json()

            except requests.exceptions.Timeout:

                print(
                    f"Page {page}: Timeout "
                    f"(Attempt {attempt}/{self.retries})"
                )

            except requests.exceptions.ConnectionError:

                print(
                    f"Page {page}: Connection Error "
                    f"(Attempt {attempt}/{self.retries})"
                )

            except requests.exceptions.HTTPError:

                status = response.status_code

                print(
                    f"Page {page}: HTTP {status} "
                    f"(Attempt {attempt}/{self.retries})"
                )

                # Don't retry client errors except rate limits
                if status not in (429, 500, 502, 503, 504):
                    raise

            except requests.exceptions.RequestException as error:

                print(
                    f"Page {page}: {error}"
                )

            # Wait before retrying
            if attempt < self.retries:
                time.sleep(2)

        raise Exception(
            f"Failed to fetch page {page} "
            f"after {self.retries} attempts."
        )

    def fetch_multiple_pages(self, pages: int = 10):
        """
        Fetch multiple pages of jobs.

        If one page fails, continue with the remaining pages.
        """

        all_jobs = []

        successful_pages = 0
        failed_pages = []

        for page in range(1, pages + 1):

            try:

                page_data = self.fetch_jobs(page=page)

                jobs = page_data.get("results", [])

                all_jobs.extend(jobs)

                successful_pages += 1

                print(
                    f"[ok] Page {page}: "
                    f"{len(jobs)} jobs"
                )

            except Exception as error:

                failed_pages.append(page)

                print(
                    f"[x] Page {page} failed: {error}"
                )

            # Respect API rate limits
            time.sleep(self.delay)

        print("\nExtraction Summary")
        print("------------------")
        print(f"Successful Pages : {successful_pages}")
        print(f"Failed Pages     : {len(failed_pages)}")
        print(f"Total Jobs       : {len(all_jobs)}")

        if failed_pages:
            print(f"Skipped Pages    : {failed_pages}")

        return {
            "results": all_jobs
        }
