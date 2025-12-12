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
    'payments',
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
    "offline": []
}
STRIPE_PUBLIC_KEY = 'pk_test_51SdYxMQz5QDq5aFaJrUZgU17LmPrlfPS30o5pRbvr4sxFeScO2c640V3m5YTE1qN62q0dTQN6gdtf8hXNdXKFV8I00wOrulX22'  # получите на stripe.com
STRIPE_SECRET_KEY = 'sk_test_51SdYxMQz5QDq5aFafURRY29258Od9qDB0SQ6i29e525JUSCN8akIhgikvC8or2Uy85lqwRjt7NH4A7VJMRgMpHu000w07WRzHp'  # получите на stripe.com
STRIPE_CURRENCY = 'byn'  # белорусские рубли

# Для локальной разработки
STRIPE_TEST_PUBLIC_KEY = STRIPE_PUBLIC_KEY
STRIPE_TEST_SECRET_KEY = STRIPE_SECRET_KEY

STRIPE_DEMO_MODE = True
PAYMENT_SYSTEM = 'demo'

# Если хотите принимать платежи в рублях
STRIPE_CURRENCY = 'byn'

# для корректного отображения времени записи в админке
USE_TZ = True
TIME_ZONE = 'Europe/Minsk'
USE_L10N = True

