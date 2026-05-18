"""AgroYield farming assistant chatbot.

This module is intentionally self-contained to avoid any imports from the
`backend` package. It can be imported as:

    from chatbot import get_chatbot_response

or via the Flask app:

    from backend.chatbot import get_chatbot_response

Both should work as long as Python's module search path can resolve this file.
"""

from __future__ import annotations

import os
from typing import Any, Dict

from deep_translator import GoogleTranslator
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

GROQ_KEY = os.getenv("GROQ_API_KEY")


SYSTEM_PROMPT = """You are AgroBot, an expert AI farming assistant for Indian farmers.
Answer only farming-related questions. Be practical and concise.
Use 3-4 sentences max."""


_groq_client: Groq | None = Groq(api_key=GROQ_KEY) if GROQ_KEY else None


def _translate(text: str, source: str, target: str) -> str:
    """Translate text using Google Translate.

    If translation fails, the original text is returned.
    """

    try:
        return GoogleTranslator(source=source, target=target).translate(text)
    except Exception:
        return text


def get_chatbot_response(message: str, language_code: str = "en") -> Dict[str, Any]:
    """Get chatbot response.

    Args:
        message: User message.
        language_code: Target language code (e.g., "en", "hi").

    Returns:
        A JSON-serializable dict with keys:
            - reply: assistant response text
            - language: language_code passed into the function
    """

    message = (message or "").strip()
    language_code = (language_code or "en").strip() or "en"

    if not message:
        return {"reply": "Please enter a message.", "language": language_code}

    if not GROQ_KEY or _groq_client is None:
        return {
            "reply": "Chatbot is not configured (GROQ_API_KEY missing).",
            "language": language_code,
        }

    try:
        # Translate input to English if needed.
        message_en = message
        if language_code != "en":
            message_en = _translate(message, source="auto", target="en")

        response = _groq_client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": message_en},
            ],
        )

        result = response.choices[0].message.content or ""

        # Translate assistant output back to requested language.
        # Keep generation in English, then translate into the user's language.
        if language_code != "en" and result:
            translated = _translate(result, source="en", target=language_code)
            result = translated if translated else result

        return {"reply": result, "language": language_code}


    except Exception as e:
        return {"reply": f"Error: {str(e)}", "language": language_code}

