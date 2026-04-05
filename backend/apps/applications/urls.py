from rest_framework.routers import DefaultRouter
from django.urls import path
from .views import CompanyViewSet, JobViewSet, ApplicationViewSet, ContactViewSet, StatsView

router = DefaultRouter()
router.register('companies', CompanyViewSet)
router.register('jobs', JobViewSet)
router.register('applications', ApplicationViewSet)
router.register('contacts', ContactViewSet)

urlpatterns = router.urls + [
    path('stats/', StatsView.as_view()),
]