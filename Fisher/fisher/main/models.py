# main/models.py
from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver


class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=20, blank=True, null=True, verbose_name='Телефон')
    level = models.IntegerField(default=1, verbose_name='Уровень')
    completed_tasks = models.IntegerField(default=0, verbose_name='Пройденные задания')
    visits_count = models.IntegerField(default=0, verbose_name='Количество посещений')

    def __str__(self):
        return f"{self.user.first_name} {self.user.last_name}" if self.user.first_name else self.user.username


class LessonBooking(models.Model):
    LESSON_TYPES = [
        ('online', 'Онлайн занятие'),
        ('club', 'Занятие в клубе'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, verbose_name='Пользователь')
    lesson_type = models.CharField(max_length=10, choices=LESSON_TYPES, verbose_name='Тип занятия')
    date_time = models.DateTimeField(verbose_name='Дата и время')
    trainer = models.CharField(max_length=100, verbose_name='Тренер')
    lesson_format = models.CharField(max_length=20, default='individual', verbose_name='Формат занятия')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Дата создания')

    def __str__(self):
        return f"{self.user} - {self.get_lesson_type_display()} - {self.date_time}"


# Сигнал для автоматического создания профиля при создании пользователя
@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)


@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    if hasattr(instance, 'profile'):
        instance.profile.save()


try:
    from ckeditor.fields import RichTextField

    HAS_CKEDITOR = True
except ImportError:
    # Если ckeditor не установлен, используем обычное TextField
    from django.db.models import TextField as RichTextField

    HAS_CKEDITOR = False


class Article(models.Model):
    ARTICLE_TYPES = [
        ('news', 'Новость'),
        ('lesson', 'Урок'),
        ('event', 'Событие'),
        ('about', 'О клубе'),
    ]

    title = models.CharField(max_length=200, verbose_name='Заголовок')
    slug = models.SlugField(unique=True, verbose_name='URL')
    content = RichTextField(verbose_name='Содержание')
    article_type = models.CharField(max_length=20, choices=ARTICLE_TYPES, verbose_name='Тип статьи')
    author = models.ForeignKey(User, on_delete=models.CASCADE, verbose_name='Автор')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Дата создания')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Дата обновления')
    is_published = models.BooleanField(default=True, verbose_name='Опубликовано')
    order = models.IntegerField(default=0, verbose_name='Порядок отображения')

    class Meta:
        verbose_name = 'Статья'
        verbose_name_plural = 'Статьи'
        ordering = ['order', '-created_at']

    def __str__(self):
        return self.title


class UserRole(models.Model):
    ROLE_CHOICES = [
        ('admin', 'Администратор'),
        ('editor', 'Редактор'),
        ('trainer', 'Тренер'),
        ('user', 'Пользователь'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='role')
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='user', verbose_name='Роль')
    can_edit_articles = models.BooleanField(default=False, verbose_name='Может редактировать статьи')
    can_publish = models.BooleanField(default=False, verbose_name='Может публиковать')

    def __str__(self):
        return f"{self.user.username} - {self.get_role_display()}"

class TrialSignup(models.Model):
    full_name = models.CharField(max_length=100, verbose_name="ФИО")
    phone = models.CharField(max_length=20, verbose_name="Телефон")
    email = models.EmailField(verbose_name="Email")
    preferred_date = models.DateField(verbose_name="Желаемая дата")
    message = models.TextField(blank=True, verbose_name="Комментарий")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Запись на пробное занятие"
        verbose_name_plural = "Записи на пробное занятие"

    def __str__(self):
        return f"{self.full_name} ({self.preferred_date})"


class Schedule(models.Model):
    DAY_CHOICES = [
        ('Понедельник', 'Понедельник'),
        ('Вторник', 'Вторник'),
        ('Среда', 'Среда'),
        ('Четверг', 'Четверг'),
        ('Пятница', 'Пятница'),
        ('Суббота', 'Суббота'),
        ('Воскресенье', 'Воскресенье'),
    ]

    TYPE_CHOICES = [
        ('online', 'Онлайн'),
        ('offline', 'Офлайн'),
    ]

    day = models.CharField(max_length=20, choices=DAY_CHOICES, verbose_name="День недели")
    time = models.CharField(max_length=50, verbose_name="Время")
    name = models.TextField(verbose_name="Название занятия")
    trainer = models.CharField(max_length=100, verbose_name="Преподаватель")
    type = models.CharField(max_length=10, choices=TYPE_CHOICES, verbose_name="Тип занятия")
    order = models.IntegerField(default=0, verbose_name="Порядок")

    class Meta:
        verbose_name = "Занятие расписания"
        verbose_name_plural = "Занятия расписания"
        ordering = ['type', 'day', 'order', 'time']

    def __str__(self):
        return f"{self.day} {self.time} - {self.name}"