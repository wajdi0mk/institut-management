from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import PyPDF2
import re
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.responses import FileResponse
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
import io
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.post("/analyze_cv")
async def analyze_cv(
    file: UploadFile = File(...),
    keywords: str = Form(...)
):
    content = ""

    # Extract PDF text
    if file.filename.endswith(".pdf"):
        pdf = PyPDF2.PdfReader(file.file)
        for page in pdf.pages:
            text = page.extract_text()
            if text:
                content += text + " "
    else:
        return {"error": "Only PDF files allowed"}

    # Create a small preview (first 3 sentences)
    sentences = re.split(r'(?<=[.!?])\s+', content)
    preview = " ".join(sentences[:3]) if sentences else "No text available"

    # Split keywords
    keyword_list = [k.strip() for k in keywords.split(",") if k.strip()]
    detected_keywords = []
    missing_keywords = []

    # Detect keywords
    for kw in keyword_list:
        if re.search(rf"\b{re.escape(kw)}\b", content, re.IGNORECASE):
            detected_keywords.append(kw)
        else:
            missing_keywords.append(kw)

    # Decision: Accept if at least 1 keyword found
    decision = "Accepted" if detected_keywords else "Rejected"

    ai_suggestion = (
        "AI Suggestion: Candidate matches required skills, consider next step."
        if detected_keywords
        else "AI Suggestion: Candidate missing required skills, review or reject."
    )

    summary = (
        f"Detected keywords: {', '.join(detected_keywords) if detected_keywords else 'None'}.\n"
        f"{'Missing keywords: ' + ', '.join(missing_keywords) if missing_keywords else ''} "
        f"{ai_suggestion}"
    )

    return {
        "filename": file.filename,
        "decision": decision,
        "explanation": f"{len(detected_keywords)} keyword(s) matched out of {len(keyword_list)}",
        "summary": summary,
        "preview": preview  # <-- send 3-line preview
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)



@app.post("/student_generate_cv")
async def student_generate_cv(
    name: str = Form(...),
    skills: str = Form(...),
    education: str = Form(...),
    goals: str = Form(...),
    experience: str = Form(...)
):
    # Simple AI simulation: generate CV text
    cv_text = f"""
    Name: {name}
    Education: {education}
    Skills: {skills}
    Experience: {experience}
    Goals: {goals}
    """
    return {"cv_text": cv_text.strip()}

# Student: Upload Project
student_projects = []  # simple in-memory storage for hackathon

@app.post("/student_upload_project")
async def student_upload_project(
    file: UploadFile = File(...),
    student_name: str = Form(...)
):
    # store in memory for demo
    student_projects.append({"name": student_name, "file_name": file.filename})
    return {"message": f"Project {file.filename} uploaded for {student_name}"}

# Formateur will read from student_projects list
@app.get("/get_projects")
async def get_projects():
    return {"projects": student_projects}