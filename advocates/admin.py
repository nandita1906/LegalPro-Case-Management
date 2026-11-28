
from django.contrib import admin
from .models import Advocate


@admin.register(Advocate)
class AdvocateAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'specialization')
    search_fields = ('name', 'email', 'phone')
