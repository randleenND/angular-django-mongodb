# from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter

# --- ADD THESE IMPORTS ---
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from . import views 

# 1. API Router for MongoDB Data (Used by Angular)
router = DefaultRouter()

# Registering ViewSets with basenames for clear URL patterns
router.register(r'users', views.UserViewSet, basename='user')
router.register(r'centers', views.CenterViewSet, basename='center')
router.register(r'volunteers', views.VolunteerViewSet, basename='volunteer')
router.register(r'requests', views.RequestViewSet, basename='request')

urlpatterns = [
    # Admin Interface
    # path('admin/', admin.site.urls),

    # API Routes for Angular Frontend
    path('api/', include(router.urls)),

    # HTML Web Pages for Demo/Presentation
    path('', views.home, name='home'),
    path('map/', views.relief_map, name='relief_map'),
    path('volunteer-hub/', views.volunteer_hub, name='volunteer_hub'),
    path('me/', views.profile_dashboard, name='profile'),
    path('request-aid/', views.request_aid, name='request_aid'),
    path('api/profile-data/', views.get_profile_data, name='get_profile_data'),
    # User Profile & Authentication
    path('api/profile-data/', views.get_profile_data, name='profile-data'),
    path('api/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

# 2. Serve Media (Images/PDFs) and Static files
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)