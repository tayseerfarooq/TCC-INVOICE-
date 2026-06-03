#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# restore-backup.sh — Restore a backup into the running Docker database
# Usage: ./restore-backup.sh backups/backup_2026-06-03_11-00.sql
# ─────────────────────────────────────────────────────────────────────────────

set -e

if [ -z "$1" ]; then
  echo "❌ Usage: $0 <backup_file.sql>"
  echo ""
  echo "Available backups:"
  ls -lt "$(dirname "$0")/backups/"*.sql 2>/dev/null | head -10 || echo "  (none yet)"
  exit 1
fi

BACKUP_FILE="$1"

if [ ! -f "$BACKUP_FILE" ]; then
  echo "❌ File not found: $BACKUP_FILE"
  exit 1
fi

echo "⚠️  This will restore data from: $BACKUP_FILE"
echo "   Existing data will be MERGED (not deleted)."
read -p "   Continue? (y/N): " CONFIRM

if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
  echo "Aborted."
  exit 0
fi

# Copy file into container and restore
docker cp "$BACKUP_FILE" checklistco_db:/tmp/restore_input.sql
docker exec checklistco_db psql -U checklistco_user -d checklistco -f /tmp/restore_input.sql

echo "✅ Restore complete."
