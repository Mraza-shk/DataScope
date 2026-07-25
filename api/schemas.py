from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class JobResponse(BaseModel):

    job_id: int

    title: str

    description: Optional[str] = None

    redirect_url: str

    salary_min: Optional[float] = None
    salary_max: Optional[float] = None

    created_date: datetime

    company_name: Optional[str] = None

    city: Optional[str] = None
    state: Optional[str] = None
    country: Optional[str] = None

    category_name: Optional[str] = None

    contract_type: Optional[str] = None


class PaginatedJobsResponse(BaseModel):

    page: int

    limit: int

    total_jobs: int

    total_pages: int

    jobs: list[JobResponse]