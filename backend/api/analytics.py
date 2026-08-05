from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from backend.database.session import get_db
from backend.schemas.employee import AnalyticsResponse, AskRequest, AskResponse, DashboardResponse
from backend.services.analytics_service import AnalyticsService
from backend.services.ask_service import AskService

router = APIRouter(tags=["analytics"])


@router.get("/dashboard", response_model=DashboardResponse)
def get_dashboard(db: Session = Depends(get_db)):
    return AnalyticsService(db).get_dashboard()


@router.get("/analytics", response_model=AnalyticsResponse)
def get_analytics(db: Session = Depends(get_db)):
    return AnalyticsService(db).get_analytics()


@router.post("/ask", response_model=AskResponse)
def ask_question(payload: AskRequest, db: Session = Depends(get_db)):
    return AskService(db).ask(payload.question)
