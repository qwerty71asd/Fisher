# main/views.py
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.decorators import login_required
from .models import UserProfile, LessonBooking
from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from .models import Article, UserRole
from .forms import ArticleForm, UserRoleForm, TrialSignupForm
from .decorators import editor_required
from .models import Schedule
import json
from django.http import JsonResponse
from django.contrib.auth.decorators import user_passes_test
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from django.contrib import messages

def index(request):
    success = False
    if request.method == "POST":
        form = TrialSignupForm(request.POST)
        if form.is_valid():
            form.save()
            success = True
            # можно ещё добавить флеш‑сообщение
            messages.success(request, "Ваша заявка успешно отправлена!")
            form = TrialSignupForm()  # очистим форму
    else:
        form = TrialSignupForm()

    return render(request, "main/index.html", {"form": form, "success": success})




def shop(request):
    return render(request, 'main/shop.html')


def schedule(request):
    return render(request, 'main/schedule.html')


def exercises(request):
    return render(request, 'main/exercises.html')


def account_auth(request):
    # Если пользователь уже авторизован, сразу перенаправляем в кабинет
    if request.user.is_authenticated:
        return redirect('account')

    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)

            # Обновляем счетчик посещений
            profile, created = UserProfile.objects.get_or_create(user=user)
            profile.visits_count += 1
            profile.save()

            messages.success(request, f'Добро пожаловать, {user.first_name}!')
            return redirect('account')
        else:
            messages.error(request, 'Неверное имя пользователя или пароль')

    return render(request, 'main/account_auth.html')


@login_required(login_url='/account/auth/')
@login_required(login_url='/account/auth/')
def account(request):
    # Получаем профиль пользователя
    try:
        profile = UserProfile.objects.get(user=request.user)
    except UserProfile.DoesNotExist:
        # Если профиля нет, создаем его
        profile = UserProfile.objects.create(user=request.user)

    user_stats = {
        'level': profile.level,
        'completed_tasks': profile.completed_tasks,
        'visits_count': profile.visits_count,
    }

    if request.method == 'POST':
        # Сохранение настроек профиля
        if 'save_settings' in request.POST:
            user = request.user
            user.first_name = request.POST.get('first_name', '')
            user.last_name = request.POST.get('last_name', '')
            user.email = request.POST.get('email', '')
            user.save()

            profile.phone = request.POST.get('phone', '')
            profile.save()

            messages.success(request, 'Настройки успешно сохранены!')
            return redirect('account')

        # Запись на занятие
        elif 'book_lesson' in request.POST:
            lesson_type = request.POST.get('lesson_type')
            date_time = request.POST.get('date_time')
            trainer = request.POST.get('trainer')
            lesson_format = request.POST.get('lesson_format', 'individual')

            if lesson_type and date_time and trainer:
                LessonBooking.objects.create(
                    user=request.user,
                    lesson_type=lesson_type,
                    date_time=date_time,
                    trainer=trainer,
                    lesson_format=lesson_format
                )
                messages.success(request, 'Вы успешно записаны на занятие!')
            else:
                messages.error(request, 'Пожалуйста, заполните все обязательные поля')

            return redirect('account')

    # Получаем историю записей пользователя
    user_bookings = LessonBooking.objects.filter(user=request.user).order_by('-date_time')

    context = {
        'user_stats': user_stats,
        'user_bookings': user_bookings,
    }

    return render(request, 'main/account.html', context)


def logout_view(request):
    logout(request)
    messages.info(request, 'Вы успешно вышли из системы')
    return redirect('home')


@editor_required
def article_list(request):
    articles = Article.objects.all().order_by('-created_at')
    return render(request, 'main/article_list.html', {'articles': articles})


# Создание новой статьи
@editor_required
def article_create(request):
    if request.method == 'POST':
        form = ArticleForm(request.POST)
        if form.is_valid():
            article = form.save(commit=False)
            article.author = request.user
            article.save()
            messages.success(request, 'Статья успешно создана!')
            return redirect('article_list')
    else:
        form = ArticleForm()

    return render(request, 'main/article_edit.html', {'form': form, 'title': 'Создание статьи'})


# Редактирование статьи
@editor_required
def article_edit(request, article_id):
    article = get_object_or_404(Article, id=article_id)

    if request.method == 'POST':
        form = ArticleForm(request.POST, instance=article)
        if form.is_valid():
            form.save()
            messages.success(request, 'Статья успешно обновлена!')
            return redirect('article_list')
    else:
        form = ArticleForm(instance=article)

    return render(request, 'main/article_edit.html',
                  {'form': form, 'title': 'Редактирование статьи', 'article': article})


# Удаление статьи
@editor_required
def article_delete(request, article_id):
    article = get_object_or_404(Article, id=article_id)

    if request.method == 'POST':
        article.delete()
        messages.success(request, 'Статья успешно удалена!')
        return redirect('article_list')

    return render(request, 'main/article_confirm_delete.html', {'article': article})


# Панель управления для администраторов
@editor_required
def admin_panel(request):
    users_with_roles = UserRole.objects.select_related('user').all()
    return render(request, 'main/admin_panel.html', {'users_with_roles': users_with_roles})


# Изменение ролей пользователей
@editor_required
def edit_user_role(request, user_id):
    from django.contrib.auth.models import User
    user = get_object_or_404(User, id=user_id)
    user_role, created = UserRole.objects.get_or_create(user=user)

    if request.method == 'POST':
        form = UserRoleForm(request.POST, instance=user_role)
        if form.is_valid():
            form.save()
            messages.success(request, f'Роль пользователя {user.username} обновлена!')
            return redirect('admin_panel')
    else:
        form = UserRoleForm(instance=user_role)

    return render(request, 'main/edit_user_role.html', {'form': form, 'user': user})

def trial_success_view(request):
    return render(request, "main/trial_success.html")


def staff_required(user):
    return user.is_staff


def schedule(request):
    return render(request, 'main/schedule.html')


@require_POST
@user_passes_test(staff_required)
@csrf_exempt
def update_schedule(request):
    try:
        data = json.loads(request.body)
        action = data.get('action')

        if action == 'create':
            # Создаем новое занятие
            schedule_item = Schedule(
                day=data['day'],
                time=data['time'],
                name=data['name'],
                trainer=data['trainer'],
                type=data['type']
            )
            schedule_item.save()
            return JsonResponse({'success': True, 'id': schedule_item.id})

        elif action == 'update':
            # Обновляем существующее занятие
            schedule_item = Schedule.objects.get(id=data['id'])
            schedule_item.day = data['day']
            schedule_item.time = data['time']
            schedule_item.name = data['name']
            schedule_item.trainer = data['trainer']
            schedule_item.type = data['type']
            schedule_item.save()
            return JsonResponse({'success': True})

        elif action == 'delete':
            # Удаляем занятие
            Schedule.objects.get(id=data['id']).delete()
            return JsonResponse({'success': True})

        return JsonResponse({'success': False, 'error': 'Неизвестное действие'})

    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})


def get_schedule_data(request):
    """API для получения данных расписания"""
    try:
        # Получаем все занятия и группируем их
        all_schedules = Schedule.objects.all()

        online_data = []
        offline_data = []

        # Создаем структуру для каждого дня
        days_order = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']

        for day in days_order:
            online_classes = all_schedules.filter(type='online', day=day).order_by('order', 'time')
            offline_classes = all_schedules.filter(type='offline', day=day).order_by('order', 'time')

            online_data.append({
                'day': day,
                'classes': [{
                    'id': item.id,
                    'time': item.time,
                    'name': item.name,
                    'trainer': item.trainer,
                    'type': item.type
                } for item in online_classes]
            })

            offline_data.append({
                'day': day,
                'classes': [{
                    'id': item.id,
                    'time': item.time,
                    'name': item.name,
                    'trainer': item.trainer,
                    'type': item.type
                } for item in offline_classes]
            })

        schedule_data = {
            'online': online_data,
            'offline': offline_data
        }

        return JsonResponse(schedule_data)

    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})