# Project memory

## Product intent & audience

- **CallBook**: contact management + calling app. Core value: safely store contacts (name, phone, email, company, notes, favorites) and enable calling where the recipient needs no app installed.
- Audience: individual users wanting a personal phonebook with reliable calling and persistent, secure storage.

## Brand personality & voice

- Trustworthy, straightforward, personal-assistant-like. Honest about browser/cellular limitations; emphasizes reliability and safety of stored data.

## Visual design & UX direction

- Three-tab structure: **Contacts**, **Keypad (dialer)**, **Recent (call history)**.
- Contacts: list with search, favorites marking, add/edit/delete via form (name, phone, email, company, notes).
- Keypad: dial pad for unsaved numbers; live reverse-lookup showing matching saved contact name as digits are typed; one-tap redial from recents.
- Active-call screen: in-app overlay with call timer and mute toggle during real dialer handoff; "end call" logs the call.
- Tailwind-based styling, lucide-react icons.

## Decisions, constraints & rationale

- Calls hand off to the device's native dialer (`tel:` style handoff): browsers cannot place cellular calls, and handoff keeps recipient-side zero-install and reliability high. In-app call screen is UI-only tracking, not audio.
- Contacts and call history persisted in a database (Supabase), not local storage, so data survives device/app switches.
- Stack: Vite + React, JSX, Tailwind, lucide-react, `@/` path alias; Supabase client + typed data hooks; components for contact form/list, dialer, history, active-call screen.
- Call logging records timestamp and duration into Recent on end-call.

## Open questions & assumptions

- Assumes in-app timer/mute are approximations; actual call state isn't observable from the browser (duration may not match carrier's).
- No real backend auth confirmed yet — "keep contact safe" is interpreted as database persistence; whether user accounts/row-level security are needed is unresolved.
- Email/company/notes fields are optional extras; whether users want SMS, contact import (vCard/phone sync), or voicemail features is unasked.
- "No bugs / perfectly works" expectation may need a caveat that dialer handoff behavior varies by mobile browser/OS.