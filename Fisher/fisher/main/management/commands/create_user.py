# main/management/commands/create_users.py
from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from main.models import UserProfile


class Command(BaseCommand):
    help = 'Создает тестовых пользователей для шахматного клуба'

    def handle(self, *args, **options):
        users_data = [
            {
                'username': 'ivanov',
                'password': 'chess123',
                'first_name': 'Иван',
                'last_name': 'Иванов',
                'email': 'ivanov@example.com',
                'phone': '+79991234567',
                'level': 3
            },
            {
                'username': 'petrov',
                'password': 'chess123',
                'first_name': 'Петр',
                'last_name': 'Петров',
                'email': 'petrov@example.com',
                'phone': '+79992345678',
                'level': 4
            },
            {
                'username': 'sidorova',
                'password': 'chess123',
                'first_name': 'Мария',
                'last_name': 'Сидорова',
                'email': 'sidorova@example.com',
                'phone': '+79993456789',
                'level': 5
            }
        ]

        for user_data in users_data:
            if not User.objects.filter(username=user_data['username']).exists():
                user = User.objects.create_user(
                    username=user_data['username'],
                    password=user_data['password'],
                    first_name=user_data['first_name'],
                    last_name=user_data['last_name'],
                    email=user_data['email']
                )

                profile = UserProfile.objects.create(
                    user=user,
                    phone=user_data['phone'],
                    level=user_data['level']
                )

                self.stdout.write(
                    self.style.SUCCESS(
                        f'Создан пользователь: {user.first_name} {user.last_name} (логин: {user.username}, пароль: {user_data["password"]})')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Пользователь {user_data["username"]} уже существует')
                )