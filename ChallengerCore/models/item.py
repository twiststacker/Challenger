from sqlalchemy import Column, Integer, String
from src.database import Base

class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(String)
    priority = Column(String, default="HIGH")  # <--- NEW COLUMN
