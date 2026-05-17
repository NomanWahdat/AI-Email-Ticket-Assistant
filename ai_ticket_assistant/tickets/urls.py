from django.urls import path
from .views import (
    TicketListCreateView,
    TicketDetailView,
    TicketUpdateView,
    TicketDeleteView,
    TicketRegenerateAIView,
    TicketAnalyticsView,
    DashboardRecentActivityView,
)

app_name = 'tickets'

urlpatterns = [
    path('', TicketListCreateView.as_view(), name='ticket-list-create'),
    path('<uuid:ticket_id>/', TicketDetailView.as_view(), name='ticket-detail'),
    path('<uuid:ticket_id>/update/', TicketUpdateView.as_view(), name='ticket-update'),
    path('<uuid:ticket_id>/delete/', TicketDeleteView.as_view(), name='ticket-delete'),
    path('<uuid:ticket_id>/regenerate-ai-response/', TicketRegenerateAIView.as_view(), name='ticket-regenerate-ai'),
    path('analytics/', TicketAnalyticsView.as_view(), name='ticket-analytics'),
    path('dashboard/recent-activity/', DashboardRecentActivityView.as_view(), name='dashboard-recent-activity'),
]