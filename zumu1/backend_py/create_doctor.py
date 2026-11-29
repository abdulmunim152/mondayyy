"""Create a doctor account locally; public signup is patient-only."""
from getpass import getpass
from app import SessionLocal, User, hash_password


def main() -> None:
    username = input("Doctor username: ").strip()
    full_name = input("Doctor full name: ").strip()
    password = getpass("Doctor password (minimum 8 characters): ")
    if len(username) < 3:
        raise SystemExit("Username must contain at least 3 characters.")
    if len(password) < 8:
        raise SystemExit("Password must contain at least 8 characters.")

    with SessionLocal() as session:
        if session.query(User).filter_by(username=username).first():
            raise SystemExit("That username already exists.")
        doctor = User(
            username=username,
            password=hash_password(password),
            role="doctor",
            patientId="",
            fullName=full_name,
            email="",
            age=0,
            gender="",
        )
        session.add(doctor)
        session.commit()
    print(f"Doctor account '{username}' created successfully.")


if __name__ == "__main__":
    main()
