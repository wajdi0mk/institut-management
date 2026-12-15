# Institut Management

A prototype built during an 8-hour hackathon. The UI is titled "AI Agent Institute" and has three role screens: Manager, Formateur and Student. The Manager and Student screens talk to a small FastAPI backend.

## What works

**Manager: CV screening**
- Upload a PDF CV and enter comma-separated keywords.
- The backend (`POST /analyze_cv`) extracts the PDF text with PyPDF2 and matches each keyword as a whole word, ignoring case.
- The result shows Accepted or Rejected (accepted when at least one keyword matches), how many keywords matched, a preview made of the first three sentences, and a short summary.
- Keyword sets can be saved as named profiles. Profiles are stored in the browser's `localStorage`.

**Student**
- Generate CV text from a form (name, skills, education, goals, experience) with `POST /student_generate_cv`.
- Upload a project file with `POST /student_upload_project`.

## Limits

- The "AI" labels are placeholders. There is no machine-learning model: screening is keyword matching, and the generated CV is a text template.
- Uploaded projects are kept in a Python list in memory. Only the student name and file name are recorded, and everything is lost when the server restarts. The `GET /get_projects` endpoint exists but the frontend does not use it.
- The Formateur screen is a static mock-up with hard-coded text. Its button does nothing.
- There is no database, authentication, or tests. Student records, courses, schedules and attendance are not implemented.
- The frontend calls `http://127.0.0.1:8000` directly, and the backend allows requests from any origin.

## Structure

```text
institut-management/
├── manager-backend/   # FastAPI app (main.py)
└── my-react-app/      # React + Vite frontend
```

## Run locally

The repository has no `requirements.txt`. The backend imports `fastapi`, `uvicorn`, `PyPDF2` and `reportlab`, and FastAPI form and file handling needs `python-multipart`.

```bash
# Backend (http://127.0.0.1:8000)
cd manager-backend
pip install fastapi uvicorn PyPDF2 reportlab python-multipart
python main.py

# Frontend (in a second terminal)
cd my-react-app
npm install
npm run dev
```

## Author

Wajdi, [@wajdi0mk](https://github.com/wajdi0mk)
