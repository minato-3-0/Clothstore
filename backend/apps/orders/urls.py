from django.urls import path
from .views import CheckoutSummaryView, OrdersView, OrderDetailView

urlpatterns = [
    path("checkout/summary", CheckoutSummaryView.as_view()),
    path("orders", OrdersView.as_view()),
    path("orders/<int:pk>", OrderDetailView.as_view()),
]