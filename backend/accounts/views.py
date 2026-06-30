from django.shortcuts import render

# Create your views here.
from rest_framework.response import Response
from rest_framework.decorators import api_view

from .models import Student

@api_view(['POST'])
def register_user(request):

    name = request.data.get("name")
    email = request.data.get("email")
    password = request.data.get("password")

    if Student.objects.filter(email=email).exists():

        return Response({
            "success": False,
            "message": "Email Already Exists"
        })

    Student.objects.create(
        name=name,
        email=email,
        password=password,
        role="student"
    )

    return Response({
        "success": True,
        "message": "Registration Successful"
    })
    

@api_view(['POST'])
def login_user(request):

    email = request.data.get("email")
    password = request.data.get("password")

    try:

        user = Student.objects.get(
            email=email,
            password=password
        )

        return Response({
            "success": True,
            "message": "Login Successful",
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email
            }
        })

    except Student.DoesNotExist:

        return Response({
            "success": False,
            "message": "Invalid Email or Password"
        })
