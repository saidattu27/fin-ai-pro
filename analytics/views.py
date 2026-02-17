from rest_framework import viewsets, views, response
from .models import Insight
from .serializers import InsightSerializer
from finance.models import Expense, Invoice, FinancialGoal
from django.db.models import Sum
from django.contrib.auth.models import User
import random

def get_demo_user(request):
    user = request.user
    if user.is_anonymous:
        return User.objects.filter(username='demo_user').first() or User.objects.first()
    return user

class InsightViewSet(viewsets.ModelViewSet):
    queryset = Insight.objects.all()
    serializer_class = InsightSerializer
    
    def get_queryset(self):
        user = get_demo_user(self.request)
        if not user:
            return Insight.objects.none()
        return Insight.objects.filter(user=user).order_by('-created_at')

class DashboardStatsView(views.APIView):
    def get(self, request):
        user = get_demo_user(request)
        expenses = Expense.objects.filter(user=user)
        invoices = Invoice.objects.filter(user=user)
        
        total_exp = float(expenses.aggregate(Sum('amount'))['amount__sum'] or 0)
        total_inc = float(invoices.filter(status='paid').aggregate(Sum('amount'))['amount__sum'] or 0)
        
        chart_data = [
            {"name": "Sep", "revenue": 4500, "expenses": 3200},
            {"name": "Oct", "revenue": 5200, "expenses": 3800},
            {"name": "Nov", "revenue": 4800, "expenses": 4100},
            {"name": "Dec", "revenue": 6100, "expenses": 4200},
            {"name": "Jan", "revenue": 5900, "expenses": 3900},
            {"name": "Feb", "revenue": total_inc, "expenses": total_exp},
        ]
        
        return response.Response({
            "total_inc": total_inc,
            "total_exp": total_exp,
            "chart_data": chart_data
        })

class GenerateInsightView(views.APIView):
    def post(self, request):
        user = get_demo_user(request)
        expenses = Expense.objects.filter(user=user)
        invoices = Invoice.objects.filter(user=user)
        
        total_exp = float(expenses.aggregate(Sum('amount'))['amount__sum'] or 0)
        total_inc = float(invoices.filter(status='paid').aggregate(Sum('amount'))['amount__sum'] or 0)
        
        potential_insights = []
        if total_inc > total_exp:
            potential_insights.append({
                "message": f"Capital efficiency is high. Current net liquidity of ${total_inc - total_exp:,.2f} suggests an opportunity for reinvestment or debt reduction.",
                "insight_type": "info"
            })
        if total_exp > total_inc * 1.5:
             potential_insights.append({
                "message": f"Critical burn rate detected. Operating expenses are 150%+ of realized revenue. Immediate audit of 'Variable' cost categories recommended.",
                "insight_type": "warning"
            })
        
        tech_costs = float(expenses.filter(category__icontains='Technology').aggregate(Sum('amount'))['amount__sum'] or 0)
        if tech_costs > total_exp * 0.4:
            potential_insights.append({
                "message": "Technology stack consolidation suggested. Digital infrastructure currently accounts for over 40% of total burn.",
                "insight_type": "tip"
            })
            
        pending = invoices.filter(status='pending').count()
        if pending > 3:
            potential_insights.append({
                "message": f"Receivables velocity is slowing. {pending} high-value invoices are currently in 'Pending' state, impacting monthly cash cycles.",
                "insight_type": "warning"
            })

        if not potential_insights:
            potential_insights.append({
                "message": "Strategic baseline healthy. No immediate anomalies detected in current accounting period.",
                "insight_type": "info"
            })

        selected = random.choice(potential_insights)
        insight = Insight.objects.create(user=user, **selected)
        
        return response.Response(InsightSerializer(insight).data)
