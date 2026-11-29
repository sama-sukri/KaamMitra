# Project memory

## Product intent & audience

- KaamMitra: voice-first web app for daily-wage workers in India to find nearby jobs by speaking rather than typing.
- End-to-end worker flow implemented: speak/type request → extract skill, location, availability, worker count, wage → match against sample jobs → read details aloud → express interest.
- Target users have limited literacy; UI must be simple, large-text, icon-driven, and mobile-friendly.
- Demo job listings are clearly labeled as not verified real vacancies.

## Brand personality & voice

- Friendly, encouraging, accessible, no jargon.
- Tagline: "Work Should Find Workers, Not the Other Way Around."
- Multilingual: English, Kannada, Hindi.

## Visual design & UX direction

- Large touch targets; readable typography; clear iconography via lucide-react.
- Prominent microphone button as primary interaction; text input fallback shown when speech recognition unavailable.
- Single-screen flow, no extra pages; job cards show title, location, daily wage, duration, contact.
- Action buttons per job: Interested, Next Job, Repeat.
- On-screen display of recognized speech and extracted intent fields for transparency.

## Decisions, constraints & rationale

- Framework: Vite + React + TypeScript; build and typecheck must pass.
- Browser-native SpeechRecognition and SpeechSynthesis used; no paid APIs or `.env` required.
- Request parsing done in JavaScript: extracts skill, location, worker count, availability, and daily wage from free-form spoken input.
- Parser now supports English, Hindi (Devanagari), and Kannada terms — maps spoken words (e.g. "प्लंबर" → Plumber, "बेंगलुरु" → Bengaluru, "इंदिरा नगर" → Indiranagar, "एक दिन" → 1 day, "₹500" → ₹500 daily wage) to structured fields.
- Hindi/Kannada availability terms and spoken number words handled.
- Sample dataset: 10 listings across Indiranagar, Whitefield, Koramangala, Jayanagar for five skill categories (plumber, painter, electrician, cleaner, construction helper).
- TTS reads job details in selected language; confirmation message shown on Interested.
- Error handling for blocked mic / unsupported browser with clear instructions.
- Code organized into: job data, translations, speech hooks, request parser, UI components. `@/` path alias maps to `src/`.
- Build verified clean after parser updates.

## Open questions & assumptions

- Browser speech recognition reliability varies; text fallback is the safety net.
- Intent parser uses keyword matching; more robust NLP not in scope.
- Job listings are static sample data; no backend or persistent interest tracking.
- Language selection before speaking improves recognition accuracy.