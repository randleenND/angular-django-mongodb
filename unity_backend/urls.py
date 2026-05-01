from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # This sends the main website (home, map, profile) to your core app
    path('', include('core.urls')), 
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# This ensures your images and PDFs are accessible in the browser
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)