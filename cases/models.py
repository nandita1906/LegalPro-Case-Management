from django.db import models
from clients.models import Client
from advocates.models import Advocate


class Case(models.Model):

    CASE_TYPES = [
        ('Civil', 'Civil'),
        ('Criminal', 'Criminal'),
        ('Consumer', 'Consumer'),
        ('Corporate', 'Corporate'),
        ('Labour', 'Labour'),
        ('Other', 'Other'),
    ]

    CASE_STAGES = [
        ('Pre-litigation', 'Pre-litigation'),
        ('Filing', 'Filing'),
        ('Notice', 'Notice'),
        ('Evidence', 'Evidence'),
        ('Arguments', 'Arguments'),
        ('Judgement', 'Judgement'),
    ]

    STATUS_CHOICES = [
        ('Ongoing', 'Ongoing'),
        ('Disposed', 'Disposed'),
    ]

    CONTEST_CHOICES = [
        ('Contest', 'Contest'),
        ('Settlement', 'Settlement'),
    ]

    ASSIGNMENT_CHOICES = [
        ('Fresh', 'Fresh'),
        ('Reassign', 'Reassign'),
    ]

    client = models.ForeignKey(Client, on_delete=models.PROTECT)
    advocate = models.ForeignKey(Advocate, on_delete=models.PROTECT)

    case_type = models.CharField(max_length=50, choices=CASE_TYPES)
    case_sub_type = models.CharField(max_length=100, blank=True)
    case_number = models.CharField(max_length=100)
    case_year = models.PositiveIntegerField(default=2026)

    complainant = models.CharField(max_length=150, blank=True)
    opposite_party = models.CharField(max_length=150, blank=True)

    state = models.CharField(max_length=100)
    city = models.CharField(max_length=100, blank=True)
    court = models.CharField(max_length=150)

    case_stage = models.CharField(
        max_length=50,
        choices=CASE_STAGES,
        blank=True
    )

    advocate_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    case_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    allocated_on = models.DateField(null=True, blank=True)
    previous_hearing = models.DateField(null=True, blank=True)
    next_hearing = models.DateField(null=True, blank=True)

    policy_number = models.CharField(max_length=100, blank=True)
    documents_notes = models.TextField(blank=True)

    case_manager = models.CharField(max_length=150, blank=True)

    contest_settlement = models.CharField(
        max_length=20,
        choices=CONTEST_CHOICES,
        blank=True
    )

    case_assignment = models.CharField(
        max_length=20,
        choices=ASSIGNMENT_CHOICES,
        default='Fresh'
    )

    complaint_copy_required = models.BooleanField(default=False)
    policy_number_required = models.BooleanField(default=False)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Ongoing'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.case_number}/{self.case_year}"