from django.urls import path
from .views import CartView, CartItemsView, CartItemDetailView

urlpatterns = [
    path("cart", CartView.as_view()),
    path("cart/items", CartItemsView.as_view()),
    path("cart/items/<int:pk>", CartItemDetailView.as_view()),
]