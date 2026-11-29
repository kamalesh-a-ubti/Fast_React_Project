from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Text

from app.models.base import BaseModel


class Todo(BaseModel):
    __tablename__ = "todos"

    title = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    is_completed = Column(Boolean, default=False) 
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)