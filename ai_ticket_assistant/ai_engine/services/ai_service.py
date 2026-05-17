import requests
import logging
from django.conf import settings

logger = logging.getLogger(__name__)


def get_ai_response(prompt: str) -> str:
    """
    Get AI response from available providers in priority order.
    Returns empty string if all providers fail.
    """
    providers = []

    if settings.USE_LOCAL_AI:
        providers.append('ollama')
    if settings.USE_GROQ and settings.GROQ_API_KEY:
        providers.append('groq')
    if settings.USE_GEMINI and settings.GEMINI_API_KEY:
        providers.append('gemini')

    for provider in providers:
        try:
            if provider == 'ollama':
                return _call_ollama(prompt)
            elif provider == 'groq':
                return _call_groq(prompt)
            elif provider == 'gemini':
                return _call_gemini(prompt)
        except Exception as e:
            logger.warning(f"AI provider {provider} failed: {e}")
            continue

    logger.error("All AI providers failed")
    return ""


def _call_ollama(prompt: str) -> str:
    """Call local Ollama API."""
    url = f"{settings.OLLAMA_BASE_URL}/api/generate"
    payload = {
        "model": "llama2",  # Default model, can be configured
        "prompt": prompt,
        "stream": False
    }
    response = requests.post(url, json=payload, timeout=30)
    response.raise_for_status()
    return response.json().get('response', '')


def _call_groq(prompt: str) -> str:
    """Call Groq API."""
    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {settings.GROQ_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": "mixtral-8x7b-32768",
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 500
    }
    response = requests.post(url, headers=headers, json=payload, timeout=30)
    response.raise_for_status()
    return response.json()['choices'][0]['message']['content']


def _call_gemini(prompt: str) -> str:
    """Call Gemini API."""
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key={settings.GEMINI_API_KEY}"
    payload = {
        "contents": [{"parts": [{"text": prompt}]}]
    }
    response = requests.post(url, json=payload, timeout=30)
    response.raise_for_status()
    result = response.json()
    return result['candidates'][0]['content']['parts'][0]['text']