#!/bin/bash

# Auto-commit script for NABHA TELE
# Usage: ./git-auto-commit.sh "Your commit message"

if [ -z "$1" ]; then
    echo "❌ Error: Please provide a commit message"
    echo "Usage: ./git-auto-commit.sh \"Your commit message\""
    exit 1
fi

echo "📝 Staging all changes..."
git add -A

echo "💾 Committing changes..."
git commit -m "$1"

echo "🚀 Pushing to GitHub..."
git push origin main

echo "✅ Done! Changes pushed to GitHub"
