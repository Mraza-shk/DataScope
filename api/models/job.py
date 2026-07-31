from datetime import datetime

from sqlalchemy import (
    DateTime,
    ForeignKey,
    Numeric,
    String,
    Text,
    func,
)

from sqlalchemy.orm import Mapped, mapped_column, relationship

from api.models.base import Base


class Job(Base):
    __tablename__ = "jobs"

    job_id: Mapped[int] = mapped_column(primary_key=True)

    adzuna_job_id: Mapped[str] = mapped_column(
        String(100),
        unique=True,
        nullable=False,
    )

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    description: Mapped[str | None] = mapped_column(Text)

    redirect_url: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    salary_min: Mapped[float | None] = mapped_column(
        Numeric(12, 2)
    )

    salary_max: Mapped[float | None] = mapped_column(
        Numeric(12, 2)
    )

    salary_currency: Mapped[str | None] = mapped_column(
        String(10)
    )

    company_id: Mapped[int] = mapped_column(
        ForeignKey("companies.company_id"),
        nullable=False,
    )

    location_id: Mapped[int] = mapped_column(
        ForeignKey("locations.location_id"),
        nullable=False,
    )

    category_id: Mapped[int] = mapped_column(
        ForeignKey("categories.category_id"),
        nullable=False,
    )

    contract_type_id: Mapped[int | None] = mapped_column(
        ForeignKey("contract_types.contract_type_id")
    )

    source: Mapped[str | None] = mapped_column(
        String(50)
    )

    created_date: Mapped[datetime | None] = mapped_column(
        DateTime
    )

    last_seen: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.now(),
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.now(),
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.now(),
    )

    company = relationship("Company")

    location = relationship("Location")

    category = relationship("Category")

    contract_type = relationship("ContractType")