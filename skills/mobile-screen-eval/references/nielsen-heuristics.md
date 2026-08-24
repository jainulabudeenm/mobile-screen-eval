# Nielsen's 10 Usability Heuristics — Mobile Lens

Each heuristic includes: what it means, what violations look like on mobile specifically, and concrete red flags to look for.

---

## H1 — Visibility of system status

Keep users informed about what is going on, through appropriate feedback within reasonable time.

**What it means on mobile:** Every tap that changes state must have immediate, unambiguous feedback. Mobile users on unreliable networks especially need to know whether their action registered.

**Red flags:**
- No loading indicator during network calls
- Submit button doesn't disable after tap — double-submission risk
- Action confirmed with no visible state change
- Background processes (syncing, uploading) with no progress indicator
- Status changes that take 2+ seconds with no interim feedback

**One-line definition for reports:** *The app should always tell users what is happening, immediately and clearly.*

---

## H2 — Match between system and the real world

Speak the users' language. Use words, phrases, and concepts familiar to them, not system or engineering terminology.

**What it means on mobile:** Vocabulary, icons, and metaphors should match how users naturally think about the task — not how the backend categorises it.

**Red flags:**
- Tech jargon in user-facing strings ("sync failed", "null value", "HTTP 403")
- Business or internal jargon that users don't recognise
- Icons whose meaning requires learning (abstract glyphs vs recognisable objects)
- Date/time formats not matching the user's locale
- Abbreviations that aren't universally understood

**One-line definition for reports:** *The app should speak the user's language — words, icons, and concepts they already know.*

---

## H3 — User control and freedom

Users need a clearly marked emergency exit to leave unwanted states without going through an extended dialogue.

**What it means on mobile:** Accidental taps happen constantly — small targets, moving environments, interruptions. Recovery must be immediate and obvious.

**Red flags:**
- No back button or unclear back navigation behaviour
- Irreversible destructive actions with no confirmation
- Confirmation dialogs where the default button is the destructive action
- Getting trapped in a state (no back, no close, no cancel)
- Modals and bottom sheets without a visible close affordance
- No undo for actions that could reasonably be reversed

**One-line definition for reports:** *Users need a clear way out of any state they didn't intend to reach.*

---

## H4 — Consistency and standards

Follow platform conventions. Don't make users wonder whether different words, situations, or actions mean the same thing.

**What it means on mobile:** Muscle memory is real. Inconsistency breaks it and forces users to re-learn patterns they thought they knew.

**Red flags:**
- Same action in different positions across similar screens
- Same colour carrying different meanings in different contexts
- Bottom sheet, modal, and full-screen used inconsistently for similar-priority content
- Icon styles mixed (filled + outlined) with no system logic
- Inconsistent terminology for the same concept across screens
- Non-standard platform patterns (custom back behaviour, non-native form controls)

**One-line definition for reports:** *Consistent design lets users rely on learned patterns. Inconsistency forces them to re-learn.*

---

## H5 — Error prevention

Good error messages are important, but the best designs prevent problems from occurring in the first place.

**What it means on mobile:** Mobile users tap imprecisely, in motion, with distractions. Guard rails and confirmations prevent costly mistakes before they happen.

**Red flags:**
- Destructive actions with no confirmation step
- Forms that accept invalid input (wrong keyboard type, no format constraint)
- Primary and secondary actions indistinguishable in visual weight
- No safeguard against accidental double-tap on high-stakes actions
- Required fields not indicated until after submission attempt
- No offline protection for actions that require connectivity

**One-line definition for reports:** *The best defence is not letting errors happen — constraints, confirmations, and clear affordances.*

---

## H6 — Recognition rather than recall

Minimise memory load. Make objects, actions, and options visible. Users shouldn't have to remember information from one screen to use another.

**What it means on mobile:** Small screens and constant context-switching mean users can't hold app state in working memory. Everything they need to make a decision must be visible.

**Red flags:**
- Confirmation screen that omits the thing being confirmed
- Forms where the user must remember a value from a previous step
- Icons without labels where the meaning isn't universally obvious
- Navigation that requires remembering where a feature lives
- Search results with no indication of what was searched
- "Previous selections" not shown when returning to a flow

**One-line definition for reports:** *The app should show users what they need — not make them remember it.*

---

## H7 — Flexibility and efficiency of use

Accelerators may speed up expert users. Both novices and experts should be well-served.

**What it means on mobile:** First-time users need guidance; daily users need shortcuts. Designing only for one group penalises the other.

**Red flags:**
- No way to dismiss onboarding tooltips permanently after first use
- Repetitive confirmation flows for actions experts perform constantly
- Forms that re-ask for information the system already knows
- No smart defaults based on prior behaviour
- Novice-focused hints cluttering expert flows
- Expert shortcuts requiring non-obvious gestures with no fallback

**One-line definition for reports:** *Novices need guidance; experts need shortcuts. Good design serves both.*

---

## H8 — Aesthetic and minimalist design

Every extra element competes with the elements that matter. Remove what doesn't earn its place.

**What it means on mobile:** Screen real estate is the most constrained it can be. Clutter on a 6-inch screen isn't decoration — it's signal loss.

**Red flags:**
- Multiple competing primary CTAs on the same screen
- Decorative elements taking space from content
- Copy that repeats the same information in different forms
- Promotional content on task-critical screens
- Dense text blocks that could be progressive disclosure
- Animations that delay comprehension without adding meaning

**One-line definition for reports:** *Every element on screen competes for attention. Remove anything that doesn't earn its place.*

---

## H9 — Help users recognise, diagnose, and recover from errors

Error messages should be expressed in plain language, precisely indicate the problem, and constructively suggest a solution.

**What it means on mobile:** A user hitting an error is already frustrated. The message must be instantly understandable and tell them what to do next — not describe what the system did.

**Red flags:**
- Error codes shown to users ("Error 4012", "500 Internal Server Error")
- Generic messages with no specifics ("Something went wrong, try again")
- Error messages that state the problem but not the solution
- No recovery action offered — just an "OK" button
- Technical language in error copy (server, API, timeout, database)
- Errors that blame the user without clear guidance ("Invalid input")
- Error states not localised to the user's language

**One-line definition for reports:** *Error messages should name what went wrong in plain language and tell the user exactly what to do next.*

---

## H10 — Help and documentation

Even the best systems sometimes need documentation. When help is needed, it should be easy to find and focused on the user's task.

**What it means on mobile:** Users on mobile rarely read documentation. In-context help (tooltips, coach marks, inline hints) is the only form of help that actually reaches them. Dedicated help screens are for support teams, not users.

**Red flags:**
- Complex features with no first-use coach mark or tooltip
- "Help" or "Learn more" links that open generic FAQs
- Help content written in product or policy language rather than user language
- Support entry points buried deep in navigation
- No visible path to human support when self-service fails
- Help content not localised

**One-line definition for reports:** *Help should appear where users need it, in the language they use — not in a manual they'll never read.*
