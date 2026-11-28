
from django.contrib import admin
from .models import Invoice


@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = (
        'bill_number',
        'case',
        'bill_date',
        'total_amount'
    )
    search_fields = ('bill_number', 'case__case_number')
    list_filter = ('bill_date',)
