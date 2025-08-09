from fastapi import FastAPI

# Create an instance of the FastAPI class
app = FastAPI(title="Smart Study Scheduler API")

# Define a route for the root URL
@app.get("/")
def read_root():
    """A simple endpoint to confirm the API is running."""
    return {"message": "Welcome to the Smart Study Scheduler API!"}