from http.client import responses
from venv import create

from django.shortcuts import render
from rest_framework import generics
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from new_app.serializer import RegisterSerializer


# Create your views here.

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer

class CustomLoginView(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data,context={'request':request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, created= Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'is_admin': user.is_admin,
            'is_customer':user.is_customer
        })
    


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def ProfileView(request):
    user = request.user
    return Response({
        'username': user.username,
        'email':user.email,
        'is_admin': user.is_admin,
        'is_customer': user.is_customer
    })
    
