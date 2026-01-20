from pydantic import BaseModel
from enum import Enum

class StatusEnum(str, Enum):
    Applied = "Applied"
    Interview = "Interview"
    Rejected = "Rejected"

class ApplicationCreate(BaseModel):
    candidate_name: str
    company: str
    role: str

class ApplicationUpdateStatus(BaseModel):
    status: StatusEnum

class ApplicationResponse(BaseModel):
    id: int
    candidate_name: str
    company: str
    role: str
    status: StatusEnum

    class Config:
        orm_mode = True
