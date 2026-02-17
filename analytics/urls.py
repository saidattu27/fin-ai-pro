from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import InsightViewSet, GenerateInsightView, DashboardStatsView
from .ocr_views import OCRReceiptView

router = DefaultRouter()
router.register(r'insights', InsightViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('generate/', GenerateInsightView.as_view(), name='generate-insight'),
    path('stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('scan-receipt/', OCRReceiptView.as_view(), name='scan-receipt'),
]
