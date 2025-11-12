#!/bin/bash
set -e

# Default values
BRANCH=""
PROJECT_ROOT=""
USER_HOME=$(eval echo "~$USER")  # Current user's home directory

# Parse command-line arguments
while getopts ":dp" opt; do
  case ${opt} in
    d )
      BRANCH="Development"
      PROJECT_ROOT="$USER_HOME/AXINORSEC"
      ;;
    p )
      BRANCH="Production"
      PROJECT_ROOT="$USER_HOME/AXINORSEC"
      ;;
    \? )
      echo "❌ Invalid option: -$OPTARG" >&2
      exit 1
      ;;
  esac
done

if [[ -z "$BRANCH" || -z "$PROJECT_ROOT" ]]; then
  echo "❌ Usage: $0 -d (dev) or -p (prod)"
  exit 1
fi

echo "🚀 Starting deployment for $BRANCH environment..."
echo "📁 Project root: $PROJECT_ROOT"

# Check if project path exists
if [[ ! -d "$PROJECT_ROOT" ]]; then
  echo "❌ Project path not found: $PROJECT_ROOT"
  exit 1
fi

cd "$PROJECT_ROOT"
echo "🔄 Syncing latest code from $BRANCH branch..."
git fetch origin
git reset --hard "origin/$BRANCH"

# Choose Docker Compose file
DOCKER_FILE="$PROJECT_ROOT/docker-compose.prod.yml"
if [[ "$BRANCH" == "Development" ]]; then
  DOCKER_FILE="$PROJECT_ROOT/docker-compose.dev.yml"
fi

if [[ ! -f "$DOCKER_FILE" ]]; then
  echo "❌ $DOCKER_FILE not found!"
  exit 1
fi

echo "🔧 Stopping any running containers..."
docker compose -f "$DOCKER_FILE" down -v

echo "🐳 Rebuilding and starting containers..."
docker compose -f "$DOCKER_FILE" up --pull always --build -d

echo "⏳ Waiting for containers to initialize..."

sleep 10

echo "✅ $BRANCH deployment completed successfully at $(date)"
