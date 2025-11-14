from rest_framework import viewsets, mixins
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAdminUser
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter
from django.core.files.storage import default_storage
from django.conf import settings
from .models import Category, Product, ProductVariant, ProductImage
from .serializers import CategorySerializer, ProductSerializer, ProductVariantSerializer, ProductImageSerializer

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by("-created_at")
    serializer_class = ProductSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ["category", "brand", "status"]
    search_fields = ["name", "description", "brand"]
    def get_permissions(self):
        if self.action in ["create", "update", "partial_update", "destroy"]:
            return [IsAdminUser()]
        return [AllowAny()]

    @action(detail=True, methods=["post"], url_path="upload")
    def upload(self, request, pk=None):
        try:
            product = Product.objects.get(pk=pk)
        except Product.DoesNotExist:
            return Response(status=404)
        f = request.FILES.get("file")
        if not f:
            return Response({"error": "file required"}, status=400)
        url = None
        if settings.CLOUDINARY_URL:
            import cloudinary.uploader
            up = cloudinary.uploader.upload(f)
            url = up.get("secure_url") or up.get("url")
        else:
            path = default_storage.save(f"products/{f.name}", f)
            url = settings.MEDIA_URL + path
        img = ProductImage.objects.create(product=product, url=url)
        return Response(ProductImageSerializer(img).data)

class VariantViewSet(viewsets.ModelViewSet):
    queryset = ProductVariant.objects.all()
    serializer_class = ProductVariantSerializer
    def get_permissions(self):
        if self.action in ["create", "update", "partial_update", "destroy"]:
            return [IsAdminUser()]
        return [AllowAny()]