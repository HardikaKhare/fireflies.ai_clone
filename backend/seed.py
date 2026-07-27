from app.core.database import SessionLocal, Base, engine
from app.services.seed_data import seed_database

if __name__ == "__main__":
    print("Creating tables...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    print("Seeding database...")
    seed_database(db)
    db.close()
    print("Database seeding completed successfully!")
