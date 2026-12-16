# Gemini landing page assistant

Set GEMINI_API_KEY in Vercel project Settings > Environment Variables (Production and Preview as needed). Optionally set GEMINI_MODEL to an available generateContent model; default gemini-3.5-flash. Redeploy. Never commit the key.

Test the widget on mobile and desktop, ask for pricing, follow up, clear chat, and verify the contact link. Without a key the API returns 503. Conversation history is held in browser memory and sent to Google for each request. The contact form uses the existing mailto flow.

Before public rollout configure Vercel Firewall rate limiting for POST /api/chat and Google API quotas/budget alerts. Same-origin checks and message limits are not a substitute for rate limiting. Review privacy disclosures and update the assistant's business context whenever pricing changes.
