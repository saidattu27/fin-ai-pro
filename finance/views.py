from rest_framework import viewsets
from .models import Invoice, Expense, FinancialGoal
from .serializers import InvoiceSerializer, ExpenseSerializer, FinancialGoalSerializer

from django.contrib.auth.models import User

class PersonalDataMixin:
    def get_demo_user(self):
        user = self.request.user
        if user.is_anonymous:
            # Fallback to demo_user created by seed script, or first user
            user = User.objects.filter(username='demo_user').first() or User.objects.first()
        return user

    def get_queryset(self):
        user = self.get_demo_user()
        if not user:
            return self.queryset.none()
        return self.queryset.filter(user=user)
    
    def perform_create(self, serializer):
        user = self.get_demo_user()
        serializer.save(user=user)

class InvoiceViewSet(PersonalDataMixin, viewsets.ModelViewSet):
    queryset = Invoice.objects.all().order_by('-created_at')
    serializer_class = InvoiceSerializer

    def get_serializer(self, *args, **kwargs):
        # Ensure user isn't required in POST body since we set it in perform_create
        if self.action == 'create':
            data = kwargs.get('data')
            if data:
                data = data.copy()
                data['user'] = self.get_demo_user().id
                kwargs['data'] = data
        return super().get_serializer(*args, **kwargs)

class ExpenseViewSet(PersonalDataMixin, viewsets.ModelViewSet):
    queryset = Expense.objects.all().order_by('-date')
    serializer_class = ExpenseSerializer

class FinancialGoalViewSet(PersonalDataMixin, viewsets.ModelViewSet):
    queryset = FinancialGoal.objects.all()
    serializer_class = FinancialGoalSerializer
