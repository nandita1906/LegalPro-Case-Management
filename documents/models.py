from django.db import models
from cases.models import Case


class CaseDocument(models.Model):

    DOCUMENT_TYPES = [
        ('Petition', 'Petition'),
        ('Agreement', 'Agreement'),
        ('Evidence', 'Evidence'),
        ('Court Order', 'Court Order'),
        ('Identity Proof', 'Identity Proof'),
        ('Other', 'Other'),
    ]

    case = models.ForeignKey(
        Case,
        on_delete=models.CASCADE,
        related_name='documents'
    )

    title = models.CharField(max_length=200)
    document_type = models.CharField(
        max_length=50,
        choices=DOCUMENT_TYPES,
        default='Other'
    )

    file = models.FileField(upload_to='case_documents/')
    description = models.TextField(blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title