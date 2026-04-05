from django.db import models
from apps.users.models import User
# applications/models.py

class Company(models.Model):
    user       = models.ForeignKey(User, on_delete=models.CASCADE)
    name       = models.CharField(max_length=200)
    sector     = models.CharField(max_length=100, blank=True)
    url        = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class JobPosting(models.Model):
    user         = models.ForeignKey(User, on_delete=models.CASCADE)
    company      = models.ForeignKey(Company, on_delete=models.SET_NULL, null=True)
    title        = models.CharField(max_length=200)
    url          = models.URLField(blank=True)
    salary_range = models.CharField(max_length=100, blank=True)
    source       = models.CharField(max_length=100, blank=True)  # LinkedIn, Indeed, etc.
    created_at   = models.DateTimeField(auto_now_add=True)

class Application(models.Model):
    STATUS_CHOICES = [
        ('wishlist',    'Por aplicar'),
        ('applied',     'Aplicado'),
        ('interview_1', 'Entrevista 1'),
        ('technical',   'Prueba Técnica'),
        ('offer',       'Oferta'),
        ('rejected',    'Rechazado'),
        ('accepted',    'Aceptado'),
    ]
    user         = models.ForeignKey(User, on_delete=models.CASCADE)
    job_posting  = models.ForeignKey(JobPosting, on_delete=models.CASCADE)
    status       = models.CharField(max_length=20, choices=STATUS_CHOICES, default='wishlist')
    applied_date = models.DateField(null=True, blank=True)
    notes        = models.TextField(blank=True)
    updated_at   = models.DateTimeField(auto_now=True)

class Contact(models.Model):
    user       = models.ForeignKey(User, on_delete=models.CASCADE)
    company    = models.ForeignKey(Company, on_delete=models.SET_NULL, null=True)
    name       = models.CharField(max_length=200)
    role       = models.CharField(max_length=100, blank=True)
    email      = models.EmailField(blank=True)
    linkedin   = models.URLField(blank=True)
    notes      = models.TextField(blank=True)
