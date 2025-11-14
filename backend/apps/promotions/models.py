from django.db import models

class Coupon(models.Model):
    code = models.CharField(max_length=40, unique=True)
    type = models.CharField(max_length=10, choices=(("percent", "Percent"), ("fixed", "Fixed")))
    value = models.DecimalField(max_digits=10, decimal_places=2)
    min_order = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    start_at = models.DateTimeField(null=True, blank=True)
    end_at = models.DateTimeField(null=True, blank=True)
    max_uses = models.IntegerField(default=0)
    per_user_limit = models.IntegerField(default=0)