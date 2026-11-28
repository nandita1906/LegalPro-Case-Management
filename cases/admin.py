
from django.contrib import admin
from .models import Case


@admin.register(Case)
class CaseAdmin(admin.ModelAdmin):
    list_display = (
        'case_number',
        'case_year',
        'client',
        'advocate',
        'case_type',
        'status'
    )
    search_fields = (
        'case_number',
        'client__name',
        'complainant',
        'opposite_party'
    )
    list_filter = ('case_type', 'case_stage', 'status', 'state')
