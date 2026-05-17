from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Ticket


class TicketSerializer(serializers.ModelSerializer):
    """
    Serializer for the Ticket model.
    """
    assigned_to = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Ticket
        fields = '__all__'
        read_only_fields = ('ticket_id', 'created_at', 'updated_at', 'ai_response')


class TicketUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for updating tickets (limited fields).
    """
    assigned_to = serializers.PrimaryKeyRelatedField(
        queryset=get_user_model().objects.all(),
        required=False,
        allow_null=True
    )

    class Meta:
        model = Ticket
        fields = ('status', 'priority', 'category', 'assigned_to')

    def validate_status(self, value):
        """
        Validate status transitions.
        """
        instance = self.instance
        if instance:
            current_status = instance.status
            if current_status == 'resolved' and value == 'open':
                raise serializers.ValidationError("Cannot reopen a resolved ticket directly.")
            if value == 'closed' and current_status != 'resolved':
                raise serializers.ValidationError("Can only close resolved tickets.")
        return value