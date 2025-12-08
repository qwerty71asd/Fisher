# settings.py
from pathlib import Path

# Настройки аутентификации
LOGIN_URL = '/account/auth/'
LOGIN_REDIRECT_URL = '/account/'
LOGOUT_REDIRECT_URL = '/account/auth/'
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'ckeditor',
    'main',
]
CKEDITOR_UPLOAD_PATH = "uploads/"
CKEDITOR_IMAGE_BACKEND = "pillow"
CKEDITOR_JQUERY_URL = '//ajax.googleapis.com/ajax/libs/jquery/2.1.1/jquery.min.js'

CKEDITOR_CONFIGS = {
    'default': {
        'toolbar': 'full',
        'height': 300,
        'width': '100%',
    },
}
BASE_DIR = Path(__file__).resolve(strict=True).parent.parent

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
SCHEDULE_DATA = {
    "online": [
        {
            "day": "Понедельник",
            "classes": [
                {"id": 1, "time": "16:00-17:30", "name": "Основы шахмат для начинающих", "trainer": "Александр Петров", "type": "online"},

            ]
        },
    ],
    "offline": [ ]
}


USE_TZ = True
TIME_ZONE = 'Europe/Minsk'
USE_L10N = True

