from django.urls import path
from .views import WishlistView, WishlistItemsView

urlpatterns = [
    path("wishlist", WishlistView.as_view()),
    path("wishlist/items", WishlistItemsView.as_view()),
]