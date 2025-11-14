import stripe
from decimal import Decimal
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status
from apps.cart.models import Cart
from apps.orders.models import Order, OrderItem
from apps.orders.views import compute_totals

stripe.api_key = settings.STRIPE_SECRET or None

class CreateIntentView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        cart = Cart.objects.get_or_create(user=request.user)[0]
        totals = compute_totals(cart, request.data.get("coupon"))
        order = Order.objects.create(
            user=request.user,
            subtotal=totals["subtotal"],
            tax=totals["tax"],
            shipping=totals["shipping"],
            discount=totals["discount"],
            total=totals["total"],
        )
        for i in cart.items.select_related("variant"):
            OrderItem.objects.create(order=order, variant=i.variant, quantity=i.quantity, unit_price=i.variant.price)
        amount_cents = int(Decimal(order.total) * 100)
        intent = stripe.PaymentIntent.create(amount=amount_cents, currency=order.currency, metadata={"order_id": str(order.id), "user_id": str(request.user.id)}) if stripe.api_key else {"client_secret": "mock_secret", "id": "pi_mock"}
        order.payment_intent_id = intent.get("id")
        order.save()
        return Response({"order": order.id, "client_secret": intent.get("client_secret")})

class WebhookView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        event = request.data
        t = event.get("type")
        obj = event.get("data", {}).get("object", {})
        if t == "payment_intent.succeeded":
            pid = obj.get("id")
            try:
                order = Order.objects.get(payment_intent_id=pid)
            except Order.DoesNotExist:
                return Response(status=status.HTTP_404_NOT_FOUND)
            order.status = "paid"
            order.save()
            # clear cart
            cart = Cart.objects.filter(user=order.user).first()
            if cart:
                cart.items.all().delete()
            for item in order.items.select_related("variant"):
                v = item.variant
                v.stock = max(0, v.stock - item.quantity)
                v.save()
        return Response({"received": True})