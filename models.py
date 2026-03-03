from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    age = models.IntegerField()
    gender = models.CharField(max_length=20, choices=[('Male', 'Male'), ('Female', 'Female'), ('Other', 'Other')])
    city_native = models.CharField(max_length=100)
    city_study = models.CharField(max_length=100)
    college_name = models.CharField(max_length=200)
    academic_level = models.CharField(max_length=100)
    branch = models.CharField(max_length=100)
    ssc_percentage = models.FloatField()
    intermediate_percentage = models.FloatField()
    current_cgpa = models.FloatField()
    current_semester = models.IntegerField()
    technical_skills = models.TextField()  # Comma-separated values
    soft_skills = models.TextField()  # Comma-separated values
    languages_known = models.TextField()  # Comma-separated values
    fields_of_interest = models.TextField()  # Comma-separated values
    future_goals = models.TextField()  # Comma-separated values
    projects = models.TextField()  # Comma-separated project names
    resume = models.FileField(upload_to='resumes/', null=True, blank=True)

    def __str__(self):
        return self.name
