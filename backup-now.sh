#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# backup-now.sh — Take an immediate backup of the Docker database
# Usage: ./backup-now.sh
# ─────────────────────────────────────────────────────────────────────────────

set -e

BACKUP_DIR="$(dirname "$0")/backups"
mkdir -p "$BACKUP_DIR"

FILE="$BACKUP_DIR/manual_backup_$(date +%Y-%m-%d_%H-%M).sql"

echo "📦 Taking backup..."
docker exec checklistco_db pg_dump \
  -U checklistco_user \
  -d checklistco \
  > "$FILE"

echo "✅ Backup saved to: $FILE"
echo "   Size: $(du -sh "$FILE" | cut -f1)"
