# French / English (Quebec) – how the language switch works

- The page contains BOTH languages. A FR/EN button in the header flips between them instantly (no reload).
- Default language is set in `site.config.json` > `defaultLang` ("fr" or "en"). It is "fr" because Quebec businesses must offer French (Charter of the French language). A visitor's choice is remembered in their browser. `?lang=en` or `?lang=fr` in the URL forces a language (useful for sharing links).
- WhatsApp links and the booking message switch language too (`waHelloFr`, `waCorpFr` in site.config.json).

## Editing text
In content.json a bilingual text looks like:
```json
"title": { "full": "English text", "short": "English phone text (optional)",
           "fr": { "full": "Texte français", "short": "Texte français mobile (optionnel)" } }
```
or simply `"title": { "full": "English", "fr": "Français" }`.
Plain strings (e.g. client reviews) show in both languages. Client reviews are kept in the language they were written.

## To do before launch
- Have a French speaker read the French text (written to be natural Quebec French, vouvoiement).
- Replace the [PLACEHOLDERS] in BOTH languages.
- This is not legal advice: for the exact rules on French on commercial websites, check the OQLF (Office québécois de la langue française) or ask a lawyer.
