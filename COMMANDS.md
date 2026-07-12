# AI Patanisho — Developer Command Guide

## Starting the dev server
```bash
cd ~/hackathon/ai-patanisho
npm run dev
# Opens at http://localhost:3000
```

## Building for production
```bash
npm run build
# Check for errors before deploying
```

## Deploying to Vercel
```bash
npx vercel --prod
# Deploys to https://ai-patanisho.vercel.app
```

## Deploying with a message
```bash
npx vercel --prod --yes -m "Fixed login bug"
```

## Checking what changed
```bash
git status          # See which files changed
git diff            # See exact changes line by line
git log --oneline   # See recent commits
```

## Committing changes
```bash
git add .
git commit -m "Added admin signup flow"
git push
```

## Running the app locally
```bash
npm run dev         # Start dev server
# Press Ctrl+C to stop
```

## Installing packages
```bash
npm install package-name
# Example: npm install date-fns
```

## Searching code
```bash
grep -r "search term" src/
# Find where a word appears in your code
```

## Environment variables
```bash
# Check what's in your .env.local
cat .env.local

# NEVER commit .env.local — it has secrets
```

## Supabase CLI (if installed)
```bash
npx supabase status     # Check local Supabase
npx supabase db push    # Push schema changes
```

## Quick file operations
```bash
touch src/file.js       # Create empty file
mkdir src/new-folder    # Create folder
rm src/file.js          # Delete file
mv old.js new.js        # Rename file
cp file.js backup.js    # Copy file
```

## Checking running processes
```bash
lsof -i :3000          # What's using port 3000
kill $(lsof -t -i:3000) # Kill process on port 3000
```
