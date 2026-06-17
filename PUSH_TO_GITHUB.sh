#!/bin/bash

# Quick GitHub Push Script
# AI Collections Strategy Optimizer

echo "🚀 GitHub Push Helper"
echo "===================="
echo ""
echo "Your git is configured as:"
echo "  Name: KAYDEEP"
echo "  Email: kay.deep73@gmail.com"
echo ""
echo "📝 STEP 1: Create GitHub Repository"
echo "-----------------------------------"
echo "Go to: https://github.com/new"
echo ""
echo "Repository name: ai-collections-strategy-optimizer"
echo "Description: AI-powered collections strategy optimizer with borrower segmentation"
echo "Visibility: Public (recommended) or Private"
echo ""
echo "⚠️  IMPORTANT: Do NOT check:"
echo "   - Add README"
echo "   - Add .gitignore"
echo "   - Add license"
echo ""
echo "Click 'Create repository'"
echo ""
echo "Press Enter when you've created the repository..."
read

echo ""
echo "📝 STEP 2: What's Your GitHub Username?"
echo "--------------------------------------"
echo -n "Enter your GitHub username: "
read GITHUB_USERNAME

echo ""
echo "🔗 STEP 3: Adding Remote Connection"
echo "-----------------------------------"

# Remove origin if it exists
git remote remove origin 2>/dev/null

# Add new origin
REPO_URL="https://github.com/${GITHUB_USERNAME}/ai-collections-strategy-optimizer.git"
echo "Adding remote: $REPO_URL"
git remote add origin "$REPO_URL"

echo ""
echo "📤 STEP 4: Pushing to GitHub"
echo "----------------------------"
echo "This will push all your code to GitHub..."
echo ""

# Push to GitHub
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code is on GitHub!"
    echo "=================================="
    echo ""
    echo "🔗 Repository URL:"
    echo "   https://github.com/${GITHUB_USERNAME}/ai-collections-strategy-optimizer"
    echo ""
    echo "📧 Share with Interviewer:"
    echo "   Repository: https://github.com/${GITHUB_USERNAME}/ai-collections-strategy-optimizer"
    echo "   Token: lw_dROFyXFUyIZ4FXMIqxUs3RFcOPOyUoS8hnZWzqXtHlI"
    echo ""
    echo "✨ Next Steps:"
    echo "   1. Visit your repository and verify all files uploaded"
    echo "   2. Send the repository link to your interviewer"
    echo "   3. Review the demo script in STATUS.md"
    echo ""
else
    echo ""
    echo "❌ Push failed!"
    echo ""
    echo "Common Issues:"
    echo ""
    echo "1. Authentication Error?"
    echo "   - Go to: https://github.com/settings/tokens"
    echo "   - Generate new token (classic)"
    echo "   - Select 'repo' scope"
    echo "   - When prompted for password, use the token instead"
    echo ""
    echo "2. Repository doesn't exist?"
    echo "   - Make sure you created it on GitHub first"
    echo "   - Check the repository name is exactly: ai-collections-strategy-optimizer"
    echo ""
    echo "3. Need help?"
    echo "   - See GITHUB_SETUP.md for detailed instructions"
    echo ""
fi
