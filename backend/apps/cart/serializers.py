from rest_framework import serializers
from .models import Cart, CartItem
from apps.catalog.serializers import ProductVariantSerializer
from apps.catalog.models import ProductVariant

class CartItemSerializer(serializers.ModelSerializer):
    variant = ProductVariantSerializer(read_only=True)
    variant_id = serializers.PrimaryKeyRelatedField(source="variant", queryset=ProductVariant.objects.all(), write_only=True)
    class Meta:
        model = CartItem
        fields = ["id", "variant", "variant_id", "quantity"]

class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    class Meta:
        model = Cart
        fields = ["id", "items", "updated_at"]