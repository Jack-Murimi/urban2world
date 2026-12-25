---
description: Repository workflow rules for Urban 2 World — always verify and push completed changes to GitHub main so Vercel deploys live results.
---

# Urban 2 World Agent Rules

## Always Push Completed Changes to GitHub `main`

Whenever you make changes to this repository, always push them to `origin main` before finishing your turn so Vercel deploys the updated site to `https://urban2world.vercel.app/`.

1. **Verify first:**
   - Run `npm run typecheck`, `npm run lint`, and `npm test`.
   - For UI, layout, or route changes, also run `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/google-chrome npm run test:e2e`.
2. **Check working tree:**
   - Run `git status --short` and make sure no stray temporary files or build artifacts are staged.
3. **Commit and push:**
   - Stage the intended changes, commit with a concise descriptive message, and run `git push origin main`.
   - Include the commit hash in your final response so the user knows the change is live for deployment.
4. **Exception:**
   - Do not leave finished work only as unpushed local commits unless the user explicitly asks not to push or verification checks are failing.
