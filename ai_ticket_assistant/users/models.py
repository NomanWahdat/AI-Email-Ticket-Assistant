from django.contrib.auth.models import User
from django.db import models


class UserPreference(models.Model):
	user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preferences')
	email_alerts = models.BooleanField(default=True)
	ai_suggestions = models.BooleanField(default=True)
	compact_mode = models.BooleanField(default=False)
	dark_mode = models.BooleanField(default=True)
	sound_notifications = models.BooleanField(default=False)
	updated_at = models.DateTimeField(auto_now=True)

	def __str__(self):
		return f"Preferences for {self.user.username}"
