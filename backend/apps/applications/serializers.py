from rest_framework import serializers
from .models import Company, JobPosting, Application, Contact


# =========================
# COMPANY
# =========================
class CompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = [
            'id',
            'name',
            'sector',
            'url',
            'created_at',
        ]

    def validate_name(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError("El nombre es muy corto.")
        return value
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


# =========================
# JOB POSTING
# =========================
class JobSerializer(serializers.ModelSerializer):
    company_name = serializers.CharField(source='company.name', read_only=True)

    class Meta:
        model = JobPosting
        fields = [
            'id',
            'title',
            'url',
            'salary_range',
            'source',
            'company',
            'company_name',
            'created_at',
        ]

    def validate_title(self, value):
        if len(value.strip()) < 3:
            raise serializers.ValidationError("El título es muy corto.")
        return value
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


# =========================
# APPLICATION
# =========================
class ApplicationSerializer(serializers.ModelSerializer):
    company_name = serializers.CharField(source='job_posting.company.name', read_only=True)
    job_title = serializers.CharField(source='job_posting.title', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model = Application
        fields = [
            'id',
            'job_posting',
            'job_title',
            'company_name',
            'status',
            'status_display',
            'applied_date',
            'notes',
            'updated_at',
        ]

    def validate_status(self, value):
        valid_status = [choice[0] for choice in Application.STATUS_CHOICES]
        if value not in valid_status:
            raise serializers.ValidationError("Estado inválido.")
        return value
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


# =========================
# CONTACT
# =========================
class ContactSerializer(serializers.ModelSerializer):
    company_name = serializers.CharField(source='company.name', read_only=True)

    class Meta:
        model = Contact
        fields = [
            'id',
            'name',
            'role',
            'email',
            'linkedin',
            'notes',
            'company',
            'company_name',
        ]

    def validate_email(self, value):
        if value and "@" not in value:
            raise serializers.ValidationError("Email inválido.")
        return value
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)