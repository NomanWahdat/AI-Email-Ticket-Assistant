from django.urls import path
from .views import (
    UserRegistrationView,
    UserLoginView,
    CurrentUserView,
    UserPreferenceView,
    ChangePasswordView,
)

app_name = 'users'

urlpatterns = [
    path('register/', UserRegistrationView.as_view(), name='user-register'),
    path('login/', UserLoginView.as_view(), name='user-login'),
    path('me/', CurrentUserView.as_view(), name='user-me'),
    path('preferences/', UserPreferenceView.as_view(), name='user-preferences'),
    path('change-password/', ChangePasswordView.as_view(), name='change-password'),
]