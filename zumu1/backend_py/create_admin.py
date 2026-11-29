"""Create the first local administrator account for doctor-application approvals."""
from getpass import getpass
from app import SessionLocal, User, hash_password


def main():
    username = input("Admin username: ").strip()
    full_name = input("Admin full name: ").strip()
    password = getpass("Admin password (minimum 12 characters): ")
    if len(username) < 3 or len(password) < 12:
        raise SystemExit("Use a username of at least 3 characters and password of at least 12 characters.")
    with SessionLocal() as session:
        if session.query(User).filter_by(username=username).first():
            raise SystemExit("That username already exists.")
        session.add(User(username=username, password=hash_password(password), role="admin", patientId="", fullName=full_name,
                         email="", age=0, gender="", approvalStatus="approved"))
        session.commit()
    print(f"Administrator '{username}' created.")

if __name__ == "__main__":
    main()
