from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Coupon
from .serializers import CouponSerializer

class ValidateCouponView(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        code = request.GET.get("code", "")
        try:
            c = Coupon.objects.get(code=code)
        except Coupon.DoesNotExist:
            return Response({"valid": False})
        return Response({"valid": True, "coupon": CouponSerializer(c).data})