#!/bin/bash
# Send a desktop notification with configurable title and message
TITLE="${1:-Claude Code}"
MESSAGE="${2:-Your attention is needed!}"

notify-send "$TITLE" "$MESSAGE"

echo "Notification sent"
