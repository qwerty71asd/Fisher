from django.contrib import admin
from django.utils.html import format_html
from django.utils.functional import SimpleLazyObject
from django.urls import reverse
from .models import TrialSignup
from .models import Schedule
from django.utils.timezone import localtime

admin.site.site_header = SimpleLazyObject(lambda: format_html(
    '<a href="{}" style="color: inherit; text-decoration: none;">Админ-панель</a> | '
    '<a href="{}" style="color: #ffd700;">Назад в личный кабинет</a>',
    reverse('admin:index'),
    reverse('account')
))


@admin.register(TrialSignup)
class TrialSignupAdmin(admin.ModelAdmin):
    list_display = ("full_name", "phone", "preferred_date", "created_local")
    search_fields = ("full_name", "phone", "email")
    list_filter = ("preferred_date", "created_at")

    def created_local(self, obj):
        return localtime(obj.created_at).strftime('%d.%m.%Y %H:%M')

    created_local.short_description = "Дата создания"


@admin.register(Schedule)
class ScheduleAdmin(admin.ModelAdmin):
    list_display = ['day', 'time', 'name', 'trainer', 'type', 'order']
    list_filter = ['type', 'day']
    search_fields = ['name', 'trainer']
    list_editable = ['order']
    fieldsets = [
        (None, {
            'fields': ['type', 'day', 'time', 'name', 'trainer', 'order']
        }),
    ]