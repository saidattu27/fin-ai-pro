from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import InvoiceViewSet, ExpenseViewSet, FinancialGoalViewSet

router = DefaultRouter()
router.register(r'invoices', InvoiceViewSet)
router.register(r'expenses', ExpenseViewSet)
router.register(r'goals', FinancialGoalViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
