from rest_framework import serializers
from .models import Wishlist, WishlistItem
from apps.catalog.serializers import ProductSerializer

class WishlistItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.IntegerField(write_only=True)
    class Meta:
        model = WishlistItem
        fields = ["id", "product", "product_id", "created_at"]

class WishlistSerializer(serializers.ModelSerializer):
    items = WishlistItemSerializer(many=True, read_only=True)
    class Meta:
        model = Wishlist
        fields = ["id", "items"]