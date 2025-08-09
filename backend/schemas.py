from pydantic import BaseModel

# Schema for creating a new user (input)
class UserCreate(BaseModel):
    email: str
    password: str

# Schema for reading user data (output)
# We don't want to ever return the password, even the hash.
class User(BaseModel):
    id: int
    email: str

    class Config:
        from_attributes = True # Pydantic V2
        # orm_mode = True # Pydantic V1