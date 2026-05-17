from django.contrib import admin
from django.utils.html import format_html
from .models import Ticket


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    """
    Admin interface for managing support tickets.
    """
    list_display = ('ticket_id', 'customer_name', 'customer_email', 'subject', 'category', 'priority', 'status', 'status_badge', 'assigned_to', 'created_at')
    search_fields = ('ticket_id', 'customer_name', 'customer_email', 'subject', 'assigned_to__username')
    list_filter = ('category', 'priority', 'status', 'created_at', 'assigned_to')
    ordering = ('-created_at',)
    readonly_fields = ('ticket_id', 'created_at', 'updated_at', 'ai_response')
    list_editable = ('assigned_to', 'status')

    def status_badge(self, obj):
        colors = {
            'open': 'green',
            'in_progress': 'orange',
            'waiting_customer': 'blue',
            'resolved': 'purple',
            'closed': 'gray',
        }
        color = colors.get(obj.status, 'gray')
        return format_html('<span style="color: {};">{}</span>', color, obj.get_status_display())
    status_badge.short_description = 'Status'
