from datetime import datetime

from sqlalchemy import DateTime, Numeric, String, func
from sqlalchemy.orm import Mapped, mapped_column

from api.models.base import Base


class Location(Base):
    __tablename__ = "locations"

    location_id: Mapped[int] = mapped_column(primary_key=True)

    city: Mapped[str | None] = mapped_column(String(100))

    state: Mapped[str | None] = mapped_column(String(100))

    country: Mapped[str | None] = mapped_column(String(100))

    latitude: Mapped[float | None] = mapped_column(Numeric(9, 6))

    longitude: Mapped[float | None] = mapped_column(Numeric(9, 6))

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.now()
    )