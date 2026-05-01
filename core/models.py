from django.db import models
from django_mongodb_backend.fields import ObjectIdAutoField

class UserProfile(models.Model):
    id = ObjectIdAutoField(primary_key=True)
    full_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)
    role = models.CharField(max_length=20, choices=[('Admin', 'Admin'), ('Volunteer', 'Volunteer'), ('User', 'User')])
    profile_image = models.ImageField(upload_to='profiles/', null=True, blank=True)

class ReliefCenter(models.Model):
    id = ObjectIdAutoField(primary_key=True)
    center_name = models.CharField(max_length=200)
    location = models.CharField(max_length=255)
    category = models.CharField(max_length=50)
    capacity = models.IntegerField()
    contact_number = models.CharField(max_length=20)
    operating_manual = models.FileField(upload_to='manuals/', null=True, blank=True)
    # ADD THIS LINE TO SUPPORT IMAGES:
    center_image = models.ImageField(upload_to='centers/', null=True, blank=True)

class Volunteer(models.Model):
    id = ObjectIdAutoField(primary_key=True)
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    specialty = models.CharField(max_length=100)
    availability_date = models.DateField()
    assigned_centers = models.ManyToManyField(ReliefCenter)

class AidRequest(models.Model):
    id = ObjectIdAutoField(primary_key=True)
    name = models.CharField(max_length=100)
    description = models.TextField()
    center = models.ForeignKey(ReliefCenter, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True, null=True)