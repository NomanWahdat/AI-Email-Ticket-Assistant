from rest_framework.permissions import BasePermission


class IsOwnerOrStaff(BasePermission):
    """
    Custom permission to allow owners of an object or staff to access it.
    """
    def has_object_permission(self, request, view, obj):
        # Allow if user is staff or the owner (assuming ticket has customer_email matching user email)
        return request.user.is_staff or obj.customer_email == request.user.email


class IsStaff(BasePermission):
    """
    Custom permission to allow only staff users.
    """
    def has_permission(self, request, view):
        return request.user.is_staff


class IsAdmin(BasePermission):
    """
    Custom permission to allow only admin users.
    """
    def has_permission(self, request, view):
        return request.user.is_superuser