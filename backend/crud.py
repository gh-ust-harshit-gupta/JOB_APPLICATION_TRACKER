from sqlalchemy.orm import Session
import models, schemas

def create_application(db: Session, app: schemas.ApplicationCreate):
    new_app = models.Application(
        candidate_name=app.candidate_name,
        company=app.company,
        role=app.role
    )
    db.add(new_app)
    db.commit()
    db.refresh(new_app)
    return new_app

def get_all_applications(db: Session):
    return db.query(models.Application).all()

def get_application(db: Session, app_id: int):
    return db.query(models.Application).filter(models.Application.id == app_id).first()

def update_status(db: Session, app_id: int, status: str):
    app = get_application(db, app_id)
    if app:
        app.status = status
        db.commit()
        db.refresh(app)
    return app

def delete_application(db: Session, app_id: int):
    app = get_application(db, app_id)
    if app:
        db.delete(app)
        db.commit()
    return app
