# main/forms.py
from django import forms
from .models import Article, UserRole
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User
from .models import LessonBooking, TrialSignup


class ArticleForm(forms.ModelForm):
    class Meta:
        model = Article
        fields = ['title', 'slug', 'content', 'article_type', 'is_published', 'order']
        widgets = {
            'title': forms.TextInput(attrs={'class': 'form-control'}),
            'slug': forms.TextInput(attrs={'class': 'form-control'}),
            'content': forms.Textarea(attrs={'class': 'form-control', 'rows': 20}),
            'article_type': forms.Select(attrs={'class': 'form-control'}),
            'order': forms.NumberInput(attrs={'class': 'form-control'}),
        }

class UserRoleForm(forms.ModelForm):
    class Meta:
        model = UserRole
        fields = ['role', 'can_edit_articles', 'can_publish']
        widgets = {
            'role': forms.Select(attrs={'class': 'form-control'}),
        }

class CustomUserCreationForm(UserCreationForm):
    email = forms.EmailField(
        required=True,
        widget=forms.EmailInput(attrs={'class': 'form-control', 'placeholder': 'Введите email'})
    )
    first_name = forms.CharField(
        required=True,
        max_length=30,
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Введите имя'})
    )
    last_name = forms.CharField(
        required=True,
        max_length=30,
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Введите фамилию'})
    )
    phone = forms.CharField(
        required=True,
        max_length=20,
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Введите телефон'})
    )

    class Meta:
        model = User
        fields = ('username', 'email', 'first_name', 'last_name', 'password1', 'password2')

    def save(self, commit=True):
        user = super().save(commit=False)
        user.email = self.cleaned_data['email']
        user.first_name = self.cleaned_data['first_name']
        user.last_name = self.cleaned_data['last_name']
        if commit:
            user.save()
            # Профиль будет создан автоматически через сигнал
            from .models import UserProfile
            profile = UserProfile.objects.get(user=user)
            profile.phone = self.cleaned_data['phone']
            profile.save()
        return user


class UserUpdateForm(forms.ModelForm):
    phone = forms.CharField(max_length=20, required=False)

    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'email']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if hasattr(self.instance, 'profile'):
            self.fields['phone'].initial = self.instance.profile.phone

    def save(self, commit=True):
        user = super().save(commit=commit)
        if commit and hasattr(user, 'profile'):
            user.profile.phone = self.cleaned_data['phone']
            user.profile.save()
        return user


class LessonBookingForm(forms.ModelForm):
    class Meta:
        model = LessonBooking
        fields = ['lesson_type', 'date_time', 'trainer', 'lesson_format']
        widgets = {
            'date_time': forms.DateTimeInput(attrs={'type': 'datetime-local', 'class': 'form-control'}),
        }


class TrialSignupForm(forms.ModelForm):
    class Meta:
        model = TrialSignup
        fields = ["full_name", "phone", "email", "preferred_date", "message"]
        widgets = {
            "full_name": forms.TextInput(attrs={"class": "form-control", "placeholder": "Введите ФИО"}),
            "phone": forms.TextInput(attrs={"class": "form-control", "placeholder": "Введите телефон"}),
            "email": forms.EmailInput(attrs={"class": "form-control", "placeholder": "Введите email"}),
            "preferred_date": forms.DateInput(attrs={"type": "date", "class": "form-control"}),
            "message": forms.Textarea(attrs={"class": "form-control", "rows": 3, "placeholder": "Комментарий"}),
        }

