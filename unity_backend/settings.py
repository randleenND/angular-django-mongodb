import os
from pathlib import Path
from django.db.models.signals import post_migrate

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = 'django-insecure-b)&ixm6#y09!aoamepo#w#8!*@!dgxs!qzp+0kb*)$p$3)w)4w'

DEBUG = True

ALLOWED_HOSTS = ['*']

# Application definition
INSTALLED_APPS = [
    'django.contrib.auth',           
    'django.contrib.contenttypes',   
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'django.contrib.admin', 

    'rest_framework',
    'rest_framework_simplejwt',      
    'corsheaders',

    'core',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware', 
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware', 
    'django.contrib.messages.middleware.MessageMiddleware',       
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'unity_backend.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.contrib.auth.context_processors.auth', 
                'django.contrib.messages.context_processors.messages',
                'django.template.context_processors.request',
                'django.template.context_processors.media',
            ],
        },
    },
]

WSGI_APPLICATION = 'unity_backend.wsgi.application'

# Database - MongoDB Configuration
DATABASES = {
    'default': {
        'ENGINE': 'django_mongodb_backend',
        'NAME': 'UnityReliefDB',
        'CLIENT': {
            'host': '127.0.0.1',
            'port': 27017,
        }
    }
}

# Internationalization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# Static & Media Files
STATIC_URL = 'static/'
MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

# --- CUSTOM CONFIGURATIONS ---

# settings.py
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ]
}

CORS_ALLOW_ALL_ORIGINS = True
APPEND_SLASH = False

# --- MONGODB COMPATIBILITY FIXES ---
# 1. Use ObjectId for ALL models, including built-in Auth models
DEFAULT_AUTO_FIELD = 'django_mongodb_backend.fields.ObjectIdAutoField'

# 2. Silence the specific warning that causes the ID mismatch error
SILENCED_SYSTEM_CHECKS = [
    "mongodb.fields.auto.E001",
    "models.W042" # This silences the AutoField warning for built-in apps
]

# 3. Disconnect permissions to prevent crashes on non-relational DB
from django.contrib.auth.management import create_permissions
post_migrate.disconnect(create_permissions, dispatch_uid="django.contrib.auth.management.create_permissions")