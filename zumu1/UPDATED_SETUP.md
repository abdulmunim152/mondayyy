# Smart Health Monitoring - Updated Portal Build

## What changed
- Connected the existing landing page to the application entry point.
- Added separate Patient and Doctor portal selection.
- Patient sign-in is restricted to patient accounts; patient signup remains patient-only.
- Added doctor application form connected to `POST /api/v1/auth/doctor-application`.
- Doctor login displays backend pending/rejected approval errors.
- Existing patient and doctor dashboards and backend API routes are retained.
- Backend startup performs additive SQLite migrations for BP and doctor-approval columns.

## Run locally (Windows PowerShell)

### Backend
```powershell
cd .\backend_py
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8000 --reload
```

On first startup, the backend creates missing tables and adds missing columns to the existing SQLite database. Keep a backup of `smarthealth.db` before upgrading an existing installation.

### Create an administrator (one time)
Open a second terminal:
```powershell
cd .\backend_py
.\.venv\Scripts\Activate.ps1
python create_admin.py
```
Choose a unique username and a password of at least 12 characters.

### Review doctor applications
Use the local administrator review script:
```powershell
python manage_doctor_applications.py
```
Enter the administrator credentials. For each pending application, enter:
- `a` to approve
- `r` to reject
- `s` to skip

Doctor login is allowed only after approval.

### Frontend
Open a third terminal:
```powershell
cd .\frontend
npm install
npm.cmd run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Important
- The ZIP intentionally excludes `.venv`, `node_modules`, build output, Git internals, environment secrets and local SQLite database files.
- Existing local data is not included in this source ZIP. Keep your own `backend_py\smarthealth.db` and back it up before running the updated backend.
- Do not deploy with the development JWT secret. Set `SMART_HEALTH_SECRET` to a long random secret in the server environment before deployment.
- This is a local/demo application; validate access control, clinical thresholds, privacy and deployment security before real patient use.
