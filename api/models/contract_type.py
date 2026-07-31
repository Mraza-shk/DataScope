from datetime import datetime

from sqlalchemy import DateTime, String, func
from sqlalchemy.orm import Mapped, mapped_column

from api.models.base import Base


class ContractType(Base):
    __tablename__ = "contract_types"

    contract_type_id: Mapped[int] = mapped_column(primary_key=True)

    contract_type: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        nullable=False,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.now()
    )