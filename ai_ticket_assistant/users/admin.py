from django.contrib import admin
from .models import UserPreference


@admin.register(UserPreference)
class UserPreferenceAdmin(admin.ModelAdmin):
	list_display = ('user', 'email_alerts', 'ai_suggestions', 'compact_mode', 'dark_mode', 'sound_notifications', 'updated_at')
	search_fields = ('user__username', 'user__email')
