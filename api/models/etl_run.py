from datetime import datetime

from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from api.models.base import Base


class ETLRun(Base):
    __tablename__ = "etl_runs"

    run_id: Mapped[int] = mapped_column(primary_key=True)

    start_time: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False,
    )

    end_time: Mapped[datetime | None] = mapped_column(DateTime)

    status: Mapped[str | None] = mapped_column(String(20))

    records_extracted: Mapped[int] = mapped_column(
        Integer,
        default=0,
    )

    records_loaded: Mapped[int] = mapped_column(
        Integer,
        default=0,
    )

    error_message: Mapped[str | None] = mapped_column(Text)