from rest_framework import generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Count, Q
from django.utils import timezone
from datetime import timedelta
from .models import Ticket
from .serializers import TicketSerializer, TicketUpdateSerializer
from .permissions import IsOwnerOrStaff, IsStaff, IsAdmin


class TicketListCreateView(generics.ListCreateAPIView):
    """
    API view to list and create support tickets.
    """
    serializer_class = TicketSerializer
    filterset_fields = ['category', 'priority', 'status']
    search_fields = ['customer_name', 'customer_email', 'subject', 'message', 'ticket_id']
    ordering_fields = ['created_at', 'updated_at', 'priority']
    ordering = ['-created_at']

    def get_queryset(self):
        if self.request.user.is_staff:
            return Ticket.objects.all()
        return Ticket.objects.filter(customer_email=self.request.user.email)

    def get_permissions(self):
        if self.request.method == 'POST':
            return [AllowAny()]
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        ticket = serializer.save()
        # Process ticket with AI after creation
        from ai_engine.services.ticket_automation_service import process_ticket
        process_ticket(ticket)


class TicketDetailView(generics.RetrieveAPIView):
    """
    API view to retrieve a single ticket by UUID.
    """
    queryset = Ticket.objects.all()
    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated, IsOwnerOrStaff]
    lookup_field = 'ticket_id'
    lookup_url_kwarg = 'ticket_id'


class TicketUpdateView(generics.UpdateAPIView):
    """
    API view to update a ticket (status, priority, category).
    """
    queryset = Ticket.objects.all()
    serializer_class = TicketUpdateSerializer
    permission_classes = [IsStaff]
    lookup_field = 'ticket_id'
    lookup_url_kwarg = 'ticket_id'


class TicketDeleteView(generics.DestroyAPIView):
    """
    API view to delete a ticket.
    """
    queryset = Ticket.objects.all()
    serializer_class = TicketSerializer
    permission_classes = [IsAdmin]
    lookup_field = 'ticket_id'
    lookup_url_kwarg = 'ticket_id'


class TicketRegenerateAIView(generics.GenericAPIView):
    """
    API view to regenerate AI response for a ticket.
    """
    permission_classes = [IsStaff]
    lookup_field = 'ticket_id'
    lookup_url_kwarg = 'ticket_id'

    def get_queryset(self):
        return Ticket.objects.all()

    def post(self, request, ticket_id):
        ticket = self.get_object()
        from ai_engine.services.ai_service import get_ai_response
        prompt = f"Generate a professional, concise, and customer-friendly support reply for this ticket. Customer name: {ticket.customer_name}. Issue: {ticket.subject} - {ticket.message}"
        ticket.ai_response = get_ai_response(prompt)
        ticket.save()
        serializer = TicketSerializer(ticket)
        return Response(serializer.data, status=status.HTTP_200_OK)


class TicketAnalyticsView(generics.GenericAPIView):
    """
    API view to get ticket analytics.
    """
    permission_classes = [IsStaff]

    def get(self, request):
        analytics = Ticket.objects.aggregate(
            total_tickets=Count('id'),
            open_tickets=Count('id', filter=Q(status='open')),
            resolved_tickets=Count('id', filter=Q(status='resolved')),
            high_priority_tickets=Count('id', filter=Q(priority='high')),
            payment_issues=Count('id', filter=Q(category='payment')),
            technical_issues=Count('id', filter=Q(category='technical')),
            refund_issues=Count('id', filter=Q(category='refund')),
            account_issues=Count('id', filter=Q(category='account')),
        )

        # Additional analytics
        recent_tickets = Ticket.objects.filter(created_at__gte=timezone.now() - timedelta(days=7)).count()
        high_priority_open = Ticket.objects.filter(priority='high', status__in=['open', 'in_progress']).count()

        analytics.update({
            'recent_tickets': recent_tickets,
            'high_priority_open': high_priority_open,
        })

        return Response(analytics)


class DashboardRecentActivityView(generics.GenericAPIView):
    """
    API view to get recent activity for dashboard.
    """
    permission_classes = [IsStaff]

    def get(self, request):
        # Latest tickets
        latest_tickets = Ticket.objects.order_by('-created_at')[:5]
        # Recently resolved
        recently_resolved = Ticket.objects.filter(status='resolved').order_by('-updated_at')[:5]
        # Recently updated
        recently_updated = Ticket.objects.order_by('-updated_at')[:5]

        data = {
            'latest_tickets': TicketSerializer(latest_tickets, many=True).data,
            'recently_resolved': TicketSerializer(recently_resolved, many=True).data,
            'recently_updated': TicketSerializer(recently_updated, many=True).data,
        }
        return Response(data)
