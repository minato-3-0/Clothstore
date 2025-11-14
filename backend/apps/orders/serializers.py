from rest_framework import serializers
from .models import Order, OrderItem
from apps.catalog.serializers import ProductVariantSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    variant = ProductVariantSerializer(read_only=True)
    class Meta:
        model = OrderItem
        fields = ["id", "variant", "quantity", "unit_price"]

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    class Meta:
        model = Order
        fields = ["id", "status", "subtotal", "tax", "shipping", "discount", "total", "currency", "payment_intent_id", "placed_at", "items"]