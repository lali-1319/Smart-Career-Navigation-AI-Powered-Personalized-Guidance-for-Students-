from django.contrib import admin
from .models import Student

class StudentAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'age', 'branch', 'current_cgpa')  # Visible fields
    search_fields = ('name', 'email', 'branch')  # Search bar
    list_filter = ('branch', 'gender', 'academic_level')  # Filter options
    ordering = ('name',)  # Order by name
    fieldsets = (
        ("Personal Information", {"fields": ("name", "email", "phone", "age", "gender")}),
        ("Education", {"fields": ("college_name", "academic_level", "branch", "current_semester", "current_cgpa")}),
        ("Skills & Interests", {"fields": ("technical_skills", "soft_skills", "languages_known", "fields_of_interest")}),
        ("Additional Info", {"fields": ("future_goals", "projects", "resume")}),
    )

admin.site.register(Student, StudentAdmin)



