from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer

def get_cart(user):
    cart, _ = Cart.objects.get_or_create(user=user)
    return cart

class CartView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        cart = get_cart(request.user)
        return Response(CartSerializer(cart).data)

class CartItemsView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        cart = get_cart(request.user)
        serializer = CartItemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        item = CartItem.objects.create(cart=cart, variant=serializer.validated_data["variant"], quantity=serializer.validated_data.get("quantity", 1))
        return Response(CartItemSerializer(item).data, status=status.HTTP_201_CREATED)

class CartItemDetailView(APIView):
    permission_classes = [IsAuthenticated]
    def put(self, request, pk):
        cart = get_cart(request.user)
        try:
            item = cart.items.get(pk=pk)
        except CartItem.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        item.quantity = int(request.data.get("quantity", item.quantity))
        item.save()
        return Response(CartItemSerializer(item).data)
    def delete(self, request, pk):
        cart = get_cart(request.user)
        try:
            item = cart.items.get(pk=pk)
        except CartItem.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)