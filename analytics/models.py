from django.db import models
from django.contrib.auth.models import User

class Insight(models.Model):
    TYPE_CHOICES = [
        ('info', 'Info'),
        ('warning', 'Warning'),
        ('tip', 'Tip'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='insights')
    message = models.TextField()
    insight_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='info')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.insight_type}: {self.message[:50]}"
