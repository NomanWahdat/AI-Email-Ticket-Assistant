from django.contrib.auth.models import User
from rest_framework.test import APITestCase, APIClient


class UserPreferencesTests(APITestCase):
	def setUp(self):
		self.user = User.objects.create_user(
			username='agent',
			email='agent@example.com',
			password='old-password-123',
		)
		self.client = APIClient()
		self.client.force_authenticate(user=self.user)

	def test_preferences_are_returned_and_saved(self):
		response = self.client.get('/api/auth/preferences/')
		self.assertEqual(response.status_code, 200)
		self.assertTrue(response.data['email_alerts'])
		self.assertTrue(response.data['ai_suggestions'])

		update_response = self.client.put(
			'/api/auth/preferences/',
			{
				'email_alerts': False,
				'ai_suggestions': False,
				'compact_mode': True,
			},
			format='json',
		)

		self.assertEqual(update_response.status_code, 200)
		self.assertFalse(update_response.data['email_alerts'])
		self.assertFalse(update_response.data['ai_suggestions'])
		self.assertTrue(update_response.data['compact_mode'])

	def test_change_password_updates_user_password(self):
		response = self.client.post(
			'/api/auth/change-password/',
			{
				'current_password': 'old-password-123',
				'new_password': 'new-password-123',
				'confirm_password': 'new-password-123',
			},
			format='json',
		)

		self.assertEqual(response.status_code, 200)
		self.user.refresh_from_db()
		self.assertTrue(self.user.check_password('new-password-123'))

	def test_change_password_rejects_wrong_current_password(self):
		response = self.client.post(
			'/api/auth/change-password/',
			{
				'current_password': 'wrong-password',
				'new_password': 'new-password-123',
				'confirm_password': 'new-password-123',
			},
			format='json',
		)

		self.assertEqual(response.status_code, 400)

