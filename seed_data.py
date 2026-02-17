from django.contrib.auth.models import User
from finance.models import Invoice, Expense, FinancialGoal
from analytics.models import Insight
from datetime import date, timedelta
import random

def seed():
    # Create Demo User
    user, created = User.objects.get_or_create(username='demo_user')
    if created:
        user.set_password('password123')
        user.save()
    
    # Create Expenses
    categories = ["Technology", "Operations", "Marketing", "Travel", "Payroll", "Rent"]
    titles = ["AWS Hosting", "Cloudflare Pro", "Facebook Ads", "Office Supplies", "WeWork Rent", "Intercom Subscription"]
    descriptions = ["Monthly infrastructure costs", "Annual subscription", "Ad campaign for Q1", "Staples & Paper", "Coworking space monthly fee", "Customer support tool"]
    
    for i in range(20):
        Expense.objects.create(
            user=user,
            title=random.choice(titles),
            amount=random.uniform(50, 2000),
            category=random.choice(categories),
            date=date.today() - timedelta(days=random.randint(0, 60)),
            description=random.choice(descriptions)
        )
    
    # Create Invoices
    customers = ["Acme Corp", "Globex", "Initech", "Soylent Corp", "Hooli", "Umbrella Corp"]
    for i in range(10):
        Invoice.objects.create(
            user=user,
            customer_name=random.choice(customers),
            amount=random.uniform(500, 10000),
            status=random.choice(['paid', 'pending', 'pending', 'overdue']),
            date=date.today() - timedelta(days=random.randint(0, 30)),
            due_date=date.today() + timedelta(days=random.randint(1, 30))
        )

    # Create Financial Goals
    goal_titles = ["Expansion Fund", "New Product R&D", "Tax Reserve", "Emergency Buffer"]
    for gt in goal_titles:
        target = random.uniform(5000, 50000)
        FinancialGoal.objects.create(
            user=user,
            title=gt,
            target_amount=target,
            current_amount=target * random.uniform(0.1, 0.9),
            deadline=date.today() + timedelta(days=random.randint(90, 365))
        )

    # Create Initial Insights
    Insight.objects.create(
        user=user,
        message="Revenue is up by 12.4% compared to last month. Consider increasing marketing spend.",
        insight_type="info"
    )

    print("Successfully seeded demo data for user 'demo_user'")

if __name__ == "__main__":
    seed()
