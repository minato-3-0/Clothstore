from rest_framework import serializers
from .models import Coupon

class CouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coupon
        fields = ["id", "code", "type", "value", "min_order", "start_at", "end_at", "max_uses", "per_user_limit"]