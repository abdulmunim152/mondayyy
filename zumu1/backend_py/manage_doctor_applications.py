"""Locally review pending doctor applications. Requires an existing admin account."""
from getpass import getpass
from app import SessionLocal, User, verify_password


def main():
    username = input("Administrator username: ").strip()
    password = getpass("Administrator password: ")
    with SessionLocal() as session:
        admin = session.query(User).filter_by(username=username, role="admin").first()
        if not admin or not verify_password(password, admin.password):
            raise SystemExit("Administrator authentication failed.")
        pending = session.query(User).filter_by(role="doctor", approvalStatus="pending").order_by(User.id.asc()).all()
        if not pending:
            print("No pending doctor applications.")
            return
        for doctor in pending:
            print("\n------------------------------")
            print(f"ID: {doctor.id}\nName: {doctor.fullName}\nUsername: {doctor.username}\nEmail: {doctor.email}")
            print(f"Registration number: {doctor.registrationNumber}\nSpecialization: {doctor.specialization}\nClinic: {doctor.clinic or 'Not provided'}")
            choice = input("Approve, reject, or skip? [a/r/s]: ").strip().lower()
            if choice == "a":
                doctor.approvalStatus = "approved"
                print("Approved.")
            elif choice == "r":
                doctor.approvalStatus = "rejected"
                print("Rejected.")
            else:
                print("Skipped.")
        session.commit()

if __name__ == "__main__":
    main()
