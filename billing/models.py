from decimal import Decimal, InvalidOperation

from django.db import models
from cases.models import Case


class Invoice(models.Model):
    case = models.ForeignKey(
        Case,
        on_delete=models.CASCADE,
        related_name="invoices"
    )

    bill_number = models.CharField(max_length=50, unique=True)
    bill_date = models.DateField()

    advocate_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    initial_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    balance_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    misc_charges = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    certify_copy_charges = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    court_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    clerical_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    other_charges = models.DecimalField(max_digits=12, decimal_places=2, default=0)

    custom_charges = models.JSONField(default=list, blank=True)

    total_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)

    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def calculate_total(self):
        fields = [
            self.advocate_fee,
            self.initial_fee,
            self.balance_fee,
            self.misc_charges,
            self.certify_copy_charges,
            self.court_fee,
            self.clerical_fee,
            self.other_charges,
        ]

        custom_total = Decimal("0.00")

        for charge in self.custom_charges or []:
            if isinstance(charge, dict):
                try:
                    amount = Decimal(str(charge.get("amount", "0") or "0"))
                    custom_total += amount
                except (InvalidOperation, TypeError, ValueError):
                    continue

        self.total_amount = sum(fields, Decimal("0.00")) + custom_total
        return self.total_amount

    def save(self, *args, **kwargs):
        self.calculate_total()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.bill_number