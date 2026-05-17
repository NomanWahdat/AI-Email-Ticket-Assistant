import logging
from .classification_service import detect_category, detect_priority
from .ai_service import get_ai_response

logger = logging.getLogger(__name__)


def process_ticket(ticket):
    """
    Process a ticket with AI: detect category, priority, generate response, and save.
    Handles errors gracefully without crashing.
    """
    try:
        ticket.category = detect_category(ticket.message)
        ticket.priority = detect_priority(ticket.message)

        prompt = f"Generate a professional, concise, and customer-friendly support reply for this ticket. Customer name: {ticket.customer_name}. Issue: {ticket.subject} - {ticket.message}"
        ticket.ai_response = get_ai_response(prompt)

        ticket.save()
        logger.info(f"Ticket {ticket.ticket_id} processed successfully")
    except Exception as e:
        logger.error(f"Failed to process ticket {ticket.ticket_id}: {e}")
        # Save with defaults if possible
        try:
            ticket.save()
        except:
            pass