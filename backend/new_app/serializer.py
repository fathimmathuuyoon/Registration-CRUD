from rest_framework import serializers
from new_app.models import User


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)


    class Meta:
        model = User
        fields = ('username','password', 'email', 'is_admin', 'is_customer')

    def create(self, validated_date):
        user = User.objects.create_user(
            username= validated_date['username'],
            email= validated_date.get('email'),
            password= validated_date['password'],
            is_admin= validated_date.get('is_admin', False),
            is_customer= validated_date.get('is_customer', False)
        )
        return user

