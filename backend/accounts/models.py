from django.db import models

class Student(models.Model):

    ROLE_CHOICES = (
        ("superadmin", "Super Admin"),
        ("student", "Student"),
    )

    name = models.CharField(max_length=100)

    email = models.EmailField(unique=True)

    password = models.CharField(max_length=255)

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="student"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.name
