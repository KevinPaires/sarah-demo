#!/bin/bash

echo "🚀 Sarah Demo - GitHub Pages Deployment"
echo "========================================"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Check if files are committed
if ! git rev-parse HEAD >/dev/null 2>&1; then
    echo "📝 Creating initial commit..."
    git add .
    git commit -m "Initial commit: Sarah AI Dental Receptionist Demo"
fi

# Check if remote exists
if ! git remote | grep -q origin; then
    echo ""
    echo "🔗 GitHub Setup Required"
    echo "========================"
    echo ""
    echo "1. Go to: https://github.com/new"
    echo "2. Repository name: sarah-demo"
    echo "3. Make it PUBLIC (required for free GitHub Pages)"
    echo "4. Don't initialize with README"
    echo "5. Click 'Create repository'"
    echo ""
    read -p "Enter your GitHub username: " username

    if [ -z "$username" ]; then
        echo "❌ Username required. Exiting."
        exit 1
    fi

    echo ""
    echo "Adding remote: https://github.com/$username/sarah-demo.git"
    git remote add origin "https://github.com/$username/sarah-demo.git"

    echo ""
    echo "📤 Pushing to GitHub..."
    git branch -M main
    git push -u origin main

    if [ $? -ne 0 ]; then
        echo ""
        echo "❌ Push failed. Make sure:"
        echo "   1. You created the repository on GitHub"
        echo "   2. You're logged in to GitHub"
        echo "   3. You have git credentials configured"
        echo ""
        echo "Run this to configure git:"
        echo "   git config --global user.name 'Your Name'"
        echo "   git config --global user.email 'your@email.com'"
        exit 1
    fi
fi

echo ""
echo "🏗️  Building and deploying to GitHub Pages..."
npm run deploy

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Deployment successful!"
    echo ""
    echo "Your demo will be live at:"
    echo "https://$(git remote get-url origin | sed 's/.*github.com[:/]\\(.*\\)\\/\\(.*\\).git/\\1.github.io\\/\\2/')"
    echo ""
    echo "Note: It may take 1-2 minutes to go live."
    echo ""
    echo "🎉 Done!"
else
    echo ""
    echo "❌ Deployment failed. Check the errors above."
    exit 1
fi
