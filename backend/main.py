from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

import models, schemas, crud
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Job Application Tracker API")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# CREATE
@app.post("/applications", response_model=schemas.ApplicationResponse)
def create_application(app_data: schemas.ApplicationCreate, db: Session = Depends(get_db)):
    return crud.create_application(db, app_data)

# READ ALL
@app.get("/applications", response_model=list[schemas.ApplicationResponse])
def read_applications(db: Session = Depends(get_db)):
    return crud.get_all_applications(db)

# READ ONE
@app.get("/applications/{app_id}", response_model=schemas.ApplicationResponse)
def read_application(app_id: int, db: Session = Depends(get_db)):
    app = crud.get_application(db, app_id)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return app

# UPDATE STATUS
@app.put("/applications/{app_id}/status", response_model=schemas.ApplicationResponse)
def update_application_status(
    app_id: int,
    status_data: schemas.ApplicationUpdateStatus,
    db: Session = Depends(get_db)
):
    app = crud.update_status(db, app_id, status_data.status)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return app

# DELETE
@app.delete("/applications/{app_id}")
def delete_application(app_id: int, db: Session = Depends(get_db)):
    app = crud.delete_application(db, app_id)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return {"message": "Application deleted successfully"}


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

