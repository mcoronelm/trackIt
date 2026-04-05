from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Count

from .models import Company, JobPosting, Application, Contact
from .serializers import (
    CompanySerializer,
    JobSerializer,
    ApplicationSerializer,
    ContactSerializer
)


# =========================
# COMPANY
# =========================
class CompanyViewSet(ModelViewSet):
    queryset = Company.objects.all()
    serializer_class = CompanySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Company.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# =========================
# JOB
# =========================
class JobViewSet(ModelViewSet):
    queryset = JobPosting.objects.all()
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return JobPosting.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# =========================
# APPLICATION
# =========================
class ApplicationViewSet(ModelViewSet):
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Application.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
        
    from django_filters.rest_framework import DjangoFilterBackend

    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['status', 'job_posting__company']


# =========================
# CONTACT
# =========================
class ContactViewSet(ModelViewSet):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Contact.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# =========================
# STATS (REAL)
# =========================
class StatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = (
            Application.objects
            .filter(user=request.user)
            .values('status')
            .annotate(total=Count('id'))
        )

        return Response(data)