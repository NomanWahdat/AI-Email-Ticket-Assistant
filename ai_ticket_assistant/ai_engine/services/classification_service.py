from .ai_service import get_ai_response

# Category keywords
PAYMENT_KEYWORDS = ['payment', 'pay', 'charge', 'bill', 'invoice', 'money', 'card', 'billing']
TECHNICAL_KEYWORDS = ['error', 'bug', 'crash', 'not working', 'technical', 'issue', 'problem', 'broken', 'fail']
REFUND_KEYWORDS = ['refund', 'return', 'money back', 'reimbursement', 'cancel']
ACCOUNT_KEYWORDS = ['login', 'password', 'account', 'sign up', 'register', 'forgot', 'access']
GENERAL_KEYWORDS = ['how', 'what', 'feature', 'question', 'general', 'inquiry']

# Priority keywords
HIGH_PRIORITY_KEYWORDS = ['failed', 'hacked', 'urgent', 'cannot', 'not received', 'emergency', 'critical', 'stolen']
MEDIUM_PRIORITY_KEYWORDS = ['forgot', 'help', 'problem', 'issue', 'trouble']
LOW_PRIORITY_KEYWORDS = ['how', 'what', 'feature', 'question', 'general', 'inquiry', 'suggest']


def detect_category(message: str) -> str:
    """
    Detect the category of the ticket message using keyword matching first, then AI fallback.
    """
    message_lower = message.lower()

    if any(kw in message_lower for kw in PAYMENT_KEYWORDS):
        return 'payment'
    if any(kw in message_lower for kw in TECHNICAL_KEYWORDS):
        return 'technical'
    if any(kw in message_lower for kw in REFUND_KEYWORDS):
        return 'refund'
    if any(kw in message_lower for kw in ACCOUNT_KEYWORDS):
        return 'account'

    # AI fallback
    prompt = f"Classify this customer message into one of these categories: payment, technical, refund, account, general. Respond with only the category name. Message: {message}"
    ai_response = get_ai_response(prompt).strip().lower()
    if ai_response in ['payment', 'technical', 'refund', 'account', 'general']:
        return ai_response

    return 'general'


def detect_priority(message: str) -> str:
    """
    Detect the priority of the ticket message using keyword matching first, then AI fallback.
    """
    message_lower = message.lower()

    if any(kw in message_lower for kw in HIGH_PRIORITY_KEYWORDS):
        return 'high'
    if any(kw in message_lower for kw in MEDIUM_PRIORITY_KEYWORDS):
        return 'medium'
    if any(kw in message_lower for kw in LOW_PRIORITY_KEYWORDS):
        return 'low'

    # AI fallback
    prompt = f"Determine the priority of this support ticket: low, medium, high. Respond with only the priority. Message: {message}"
    ai_response = get_ai_response(prompt).strip().lower()
    if ai_response in ['low', 'medium', 'high']:
        return ai_response

    return 'medium'  # default fallback