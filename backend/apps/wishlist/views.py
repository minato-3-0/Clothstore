from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from apps.catalog.models import Product
from .models import Wishlist, WishlistItem
from .serializers import WishlistSerializer, WishlistItemSerializer

def get_wishlist(user):
    wl, _ = Wishlist.objects.get_or_create(user=user)
    return wl

class WishlistView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        wl = get_wishlist(request.user)
        return Response(WishlistSerializer(wl).data)

class WishlistItemsView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        wl = get_wishlist(request.user)
        serializer = WishlistItemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        product = Product.objects.get(pk=serializer.validated_data["product_id"])
        item, _ = WishlistItem.objects.get_or_create(wishlist=wl, product=product)
        return Response(WishlistItemSerializer(item).data, status=status.HTTP_201_CREATED)
    def delete(self, request):
        wl = get_wishlist(request.user)
        pid = int(request.data.get("product_id"))
        try:
            item = wl.items.get(product_id=pid)
        except WishlistItem.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)