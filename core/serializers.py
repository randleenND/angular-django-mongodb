from rest_framework import serializers
from .models import UserProfile, ReliefCenter, Volunteer, AidRequest

class UserProfileSerializer(serializers.ModelSerializer):
    # Converts MongoDB ObjectId to a string for the API
    id = serializers.CharField(read_only=True)

    class Meta:
        model = UserProfile
        fields = '__all__'

class ReliefCenterSerializer(serializers.ModelSerializer):
    id = serializers.CharField(read_only=True)

    class Meta:
        model = ReliefCenter
        fields = '__all__'

class VolunteerSerializer(serializers.ModelSerializer):
    id = serializers.CharField(read_only=True)

    class Meta:
        model = Volunteer
        fields = '__all__'


class AidRequestSerializer(serializers.ModelSerializer):
    # 1. Converts the AidRequest's own ObjectId to a string
    id = serializers.CharField(read_only=True)
    center = serializers.PrimaryKeyRelatedField(queryset=ReliefCenter.objects.all())

    class Meta:
        model = AidRequest
        fields = ['id', 'name', 'description', 'center', 'created_at']

    def to_representation(self, instance):
        
        ret = super().to_representation(instance)
        ret['id'] = str(ret['id'])
        ret['center'] = str(ret['center'])
        return ret