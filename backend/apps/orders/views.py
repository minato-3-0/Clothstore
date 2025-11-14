from decimal import Decimal
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from apps.cart.models import Cart
from apps.cart.serializers import CartSerializer
from .models import Order, OrderItem
from .serializers import OrderSerializer

def compute_totals(cart, coupon_code=None):
    subtotal = Decimal(sum(Decimal(i.variant.price) * i.quantity for i in cart.items.select_related("variant")))
    discount = Decimal(0)
    if coupon_code == "SAVE10":
        discount = subtotal * Decimal("0.10")
    shipping = Decimal(5 if cart.items.exists() else 0)
    tax = (subtotal - discount) * Decimal("0.07")
    total = subtotal - discount + shipping + tax
    return {
        "subtotal": subtotal.quantize(Decimal("0.01")),
        "discount": discount.quantize(Decimal("0.01")),
        "shipping": shipping.quantize(Decimal("0.01")),
        "tax": tax.quantize(Decimal("0.01")),
        "total": total.quantize(Decimal("0.01")),
    }

class CheckoutSummaryView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        cart = Cart.objects.get_or_create(user=request.user)[0]
        coupon = request.data.get("coupon")
        totals = compute_totals(cart, coupon)
        return Response({"cart": CartSerializer(cart).data, "totals": totals})

class OrdersView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        orders = Order.objects.filter(user=request.user).order_by("-placed_at")
        return Response([OrderSerializer(o).data for o in orders])

class OrderDetailView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request, pk):
        try:
            o = Order.objects.get(pk=pk, user=request.user)
        except Order.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        return Response(OrderSerializer(o).data)