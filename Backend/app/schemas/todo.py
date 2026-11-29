from datetime import datetime
from typing import Annotated, Optional

from pydantic import BaseModel, Field

TodoTitle = Annotated[str, Field(max_length=255)]

# Base Todo schema with common attributes
class TodoBase(BaseModel):
    title: TodoTitle
    description: Optional[str] = None
    is_completed: bool = False

# Schema for creating a new Todo
class TodoCreate(TodoBase):
    pass

# Schema for updating an existing Todo
class TodoUpdate(BaseModel):
    title: Optional[TodoTitle] = None
    description: Optional[str] = None
    is_completed: Optional[bool] = None

# Schema for returning a Todo from the API
class TodoResponse(TodoBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True 