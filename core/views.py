import logging
from rest_framework.decorators import api_view, permission_classes
from django.shortcuts import render, redirect
from django.contrib import messages
from rest_framework import viewsets, filters 
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.permissions import AllowAny # Ensure AllowAny is imported
from .models import UserProfile, ReliefCenter, Volunteer, AidRequest
from rest_framework.response import Response
from .serializers import (
    UserProfileSerializer, 
    ReliefCenterSerializer, 
    VolunteerSerializer, 
    AidRequestSerializer
)

logger = logging.getLogger(__name__)

# --- 1. API ViewSets (Backend for Angular) ---

class UserViewSet(viewsets.ModelViewSet):
    """API for User Profiles - OPEN ACCESS."""
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileSerializer
    permission_classes = [AllowAny] # Fully open for viewing/editing

class CenterViewSet(viewsets.ModelViewSet):
    queryset = ReliefCenter.objects.all()
    serializer_class = ReliefCenterSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['center_name', 'location', 'category'] 
    ordering_fields = ['capacity', 'center_name', 'category']

class VolunteerViewSet(viewsets.ModelViewSet):
    """API for Volunteers - OPEN ACCESS."""
    queryset = Volunteer.objects.all()
    serializer_class = VolunteerSerializer
    permission_classes = [AllowAny] # Fully open for viewing/editing

class RequestViewSet(viewsets.ModelViewSet):
    """API for Aid Requests - Supports filtering by Center ID."""
    queryset = AidRequest.objects.all()
    serializer_class = AidRequestSerializer 
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = AidRequest.objects.all()
        # Capture the center ID from the URL: /api/requests/?center=ID
        center_id = self.request.query_params.get('center')
        if center_id:
            # Filter by the center foreign key
            queryset = queryset.filter(center_id=center_id)
        return queryset

# --- 2. HTML Page Views (Frontend for Demo) ---

def home(request):
    return render(request, 'core/home.html')

def relief_map(request):
    centers = ReliefCenter.objects.all()
    return render(request, 'core/relief_map.html', {'centers': centers})

def request_aid(request):
    if request.method == "POST":
        full_name = request.POST.get('full_name')
        needs = request.POST.get('needs')
        center_id = request.POST.get('center')
        
        try:
            selected_center = ReliefCenter.objects.get(id=center_id)
            AidRequest.objects.create(
                name=full_name,
                description=needs,
                center=selected_center
            )
            messages.success(request, "Your aid request has been submitted!")
            return redirect('home')
        except ReliefCenter.DoesNotExist:
            messages.error(request, "Selected Relief Center not found.")
        except Exception as e:
            messages.error(request, f"Error: {e}")

    centers = ReliefCenter.objects.all()
    return render(request, 'core/request_aid.html', {'centers': centers})

def volunteer_hub(request):
    volunteers = Volunteer.objects.all().prefetch_related('assigned_centers')
    return render(request, 'core/volunteer_hub.html', {'volunteers': volunteers})

def profile_dashboard(request):
    # This pulls the first user profile for the demo dashboard
    user_profile = UserProfile.objects.first()
    if user_profile:
        user_profile.id_str = str(user_profile.id) 
    return render(request, 'core/profile.html', {'user': user_profile})

@api_view(['GET']) 
@permission_classes([IsAuthenticated])
def get_profile_data(request):
    try:
        # Get the email from the logged-in user's token
        logged_in_email = request.user.username 
        
        # Find the profile for this specific email
        user_profile = UserProfile.objects.filter(email=logged_in_email).first()

        if not user_profile:
            # Note: We return a DRF Response here
            return Response({"error": "Profile not found"}, status=404)

        # Serialize the data from your model
        serializer = UserProfileSerializer(user_profile)
        
        # Format the response for your Angular frontend
        return Response({
            'id': serializer.data.get('id'),
            'username': serializer.data.get('full_name'),
            'email': serializer.data.get('email'),
            'role': serializer.data.get('role')
        })

    except Exception as e:
        return Response({"error": str(e)}, status=500)