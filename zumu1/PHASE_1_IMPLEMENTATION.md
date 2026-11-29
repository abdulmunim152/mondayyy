# Phase 1 implementation notes

This update starts the Phase 1 implementation while keeping the existing React + FastAPI + SQLite architecture.

## Included
- Patient self-registration only. The backend enforces the role even if a client submits `role: doctor`.
- Passwords are stored using salted scrypt hashes. Existing legacy plaintext passwords are upgraded to hashes after a successful login.
- Passwords are no longer written to `user_data.txt` or returned by the admin users endpoint.
- Blood pressure fields (`systolicBP` and `diastolicBP`) are added to vital readings and returned by latest/recent/report APIs.
- Existing SQLite databases are upgraded additively at startup; historical readings remain valid and have null BP values.
- The doctor patient list includes registered patients who have not submitted a reading yet.
- The AI self-call to the same backend port is removed from the Phase 1 risk calculation. Transparent threshold rules are used.
- The simulator no longer starts automatically. It remains manually opt-in from the dashboard.
- A local CLI script provisions doctor accounts without exposing doctor registration publicly.

## Apply the update
Copy the changed files into the matching locations in your existing project. Keep your existing `backend_py/smarthealth.db` file in place; the startup migration adds the BP columns without deleting historical records.

## Run the backend
From the `backend_py` folder:

```powershell
python -m pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8000 --reload
```

## Create a doctor account (only when needed)
Stop the backend first, then from `backend_py` run:

```powershell
python create_doctor.py
```

The script prompts for the username, full name and password. Do not share the password or database file.

## Run the frontend
In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

## Important
- Log in again after applying this update because the development signing secret/token configuration may invalidate existing browser sessions.
- Legacy passwords are upgraded when their owner next logs in. Users who have not logged in yet still have their old stored password until then; do not commit or share the database.
- The risk labels are basic screening indicators, not a diagnosis or substitute for professional medical care.
