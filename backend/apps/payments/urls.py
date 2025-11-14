from django.urls import path
from .views import CreateIntentView, WebhookView

urlpatterns = [
    path("payments/create-intent", CreateIntentView.as_view()),
    path("payments/webhook", WebhookView.as_view()),
]