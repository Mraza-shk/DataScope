import io
import math
import re
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session

from api.dependencies import get_db

router = APIRouter()

STOPWORDS = {
    "the","a","an","and","or","but","in","on","at","to","for","of","with","by","from",
    "as","is","was","are","were","be","been","being","have","has","had","do","does","did",
    "will","would","could","should","may","might","must","can","shall","i","you","he","she",
    "it","we","they","me","him","her","us","them","my","your","his","its","our","their",
    "this","that","these","those","not","no","nor","so","if","then","else","when","where",
    "why","how","all","any","both","each","few","more","most","other","some","such","only",
    "own","same","than","too","very","just","also","now","here","there","what","which","who",
    "whom","whose","am","about","into","through","during","before","after","above","below",
    "between","out","off","over","under","again","further","once","up","down",
    "resume","cv","curriculum","vitae",
}

def extract_text(file_bytes: bytes, filename: str) -> str:
    name = (filename or "").lower()
    if name.endswith(".pdf"):
        from pypdf import PdfReader
        reader = PdfReader(io.BytesIO(file_bytes))
        return "\n".join(p.extract_text() or "" for p in reader.pages)
    if name.endswith(".docx"):
        from docx import Document
        doc = Document(io.BytesIO(file_bytes))
        return "\n".join(p.text for p in doc.paragraphs)
    return file_bytes.decode("utf-8", errors="ignore")

def tokenize(text: str) -> set[str]:
    words = re.findall(r"[a-zA-Z][a-zA-Z0-9+#.\-]{1,}", text.lower())
    return {w for w in words if w not in STOPWORDS and len(w) > 2}

@router.post("/match-resume")
async def match_resume(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Empty file")

    text_content = extract_text(content, file.filename)
    if not text_content.strip():
        raise HTTPException(status_code=400, detail="Could not extract text from file")

    resume_tokens = tokenize(text_content)
    if not resume_tokens:
        raise HTTPException(status_code=400, detail="No readable keywords found in resume")

    rows = db.execute(text("""
        SELECT j.job_id, j.title, j.description, c.company_name,
               l.city, l.state, l.country, cat.category_name, ct.contract_type
        FROM jobs j
        LEFT JOIN companies c ON j.company_id = c.company_id
        LEFT JOIN locations l ON j.location_id = l.location_id
        LEFT JOIN categories cat ON j.category_id = cat.category_id
        LEFT JOIN contract_types ct ON j.contract_type_id = ct.contract_type_id
    """)).mappings().all()

    results = []
    for r in rows:
        job_text = " ".join(filter(None, [
            r["title"], r["description"], r["category_name"], r["company_name"]
        ]))
        job_tokens = tokenize(job_text)
        if not job_tokens:
            continue
        overlap = resume_tokens & job_tokens
        score = min(100.0, round(len(overlap) / math.sqrt(len(job_tokens)) * 10, 1))
        if score > 0:
            results.append({
                "job_id": r["job_id"],
                "title": r["title"],
                "company_name": r["company_name"],
                "city": r["city"],
                "state": r["state"],
                "country": r["country"],
                "category_name": r["category_name"],
                "contract_type": r["contract_type"],
                "description": r["description"],
                "match_score": score,
                "matched_keywords": sorted(overlap)[:8],
            })

    results.sort(key=lambda x: x["match_score"], reverse=True)
    return {
        "total": len(results),
        "jobs": results[:20],
        "resume_keywords": sorted(resume_tokens)[:30],
    }