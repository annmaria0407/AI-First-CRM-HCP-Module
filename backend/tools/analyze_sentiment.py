from langchain_core.tools import tool
from typing import Optional

@tool
def analyze_sentiment(text: str) -> str:
    """Analyzes the sentiment of a given text (interaction notes). Returns a score from 0.0 to 1.0."""
    # A simple heuristic-based mock for sentiment analysis
    positive_words = ['good', 'great', 'excellent', 'interested', 'positive', 'agreed', 'happy', 'successful']
    negative_words = ['bad', 'poor', 'disinterested', 'negative', 'declined', 'unhappy', 'failed', 'issue']
    
    words = text.lower().split()
    pos_count = sum(1 for w in words if w in positive_words)
    neg_count = sum(1 for w in words if w in negative_words)
    
    total = pos_count + neg_count
    if total == 0:
        return "0.5" # Neutral
    
    score = pos_count / total
    return str(round(score, 2))
