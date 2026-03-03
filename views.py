from django.shortcuts import render, redirect
from .forms import StudentForm
from django.http import HttpResponse

def student_registration(request):
    if request.method == "POST":
        form = StudentForm(request.POST, request.FILES)  # Handle file upload
        if form.is_valid():
            form.save()
            return HttpResponse("Registration successful!")  # Simple success response
    else:
        form = StudentForm()

    return render(request, 'student_form.html', {'form': form})
