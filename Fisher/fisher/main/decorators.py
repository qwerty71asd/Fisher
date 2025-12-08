# main/decorators.py
from django.http import HttpResponseForbidden
from functools import wraps
from .models import UserRole


def editor_required(view_func):
    @wraps(view_func)
    def _wrapped_view(request, *args, **kwargs):
        if not request.user.is_authenticated:
            return HttpResponseForbidden("Требуется авторизация")

        try:
            user_role = UserRole.objects.get(user=request.user)
            if not user_role.can_edit_articles:
                return HttpResponseForbidden("У вас нет прав для редактирования статей")
        except UserRole.DoesNotExist:
            return HttpResponseForbidden("У вас нет прав для редактирования статей")

        return view_func(request, *args, **kwargs)

    return _wrapped_view


def can_publish_required(view_func):
    @wraps(view_func)
    def _wrapped_view(request, *args, **kwargs):
        if not request.user.is_authenticated:
            return HttpResponseForbidden("Требуется авторизация")

        try:
            user_role = UserRole.objects.get(user=request.user)
            if not user_role.can_publish:
                return HttpResponseForbidden("У вас нет прав для публикации")
        except UserRole.DoesNotExist:
            return HttpResponseForbidden("У вас нет прав для публикации")

        return view_func(request, *args, **kwargs)

    return _wrapped_view