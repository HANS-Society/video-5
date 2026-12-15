# VM-QC: Check the Factory film on a phone

| | |
|---|---|
| Kind | assemble |
| Worth | 36,000 UBAI |
| Time limit | 4 hours |
| Depends on | VM-EDIT |
| Allowed paths | `review/**` |
| Packages | none |
| Tests to pass | `tests/public/review.test.mjs` |

Content Corner idea 5 · hm-5-scenes · 2a8d40f9ec6bfc81486536d776bf5e9d653e652e

Watch the complete submitted picture first. Use `/site/?sample` as a visual reference only. The sample cannot issue a review ID.

Use the current [picture direction](../design/README.md). On mute, can you tell that Sam asks and the agent runs all four tests and reports back? The three chat messages are visual only. Check all six scenes for any remaining arm, cuff or finger animation. Check the missing tap at 3.50 and the narrower screen at 43.00. Does the fourth ring stay dark until 45.00? Check every frame of the fold for exposed text, the unpressed claim and the four-second address hold.

Watch the full film in `/site/` using the page-viewing step at a phone viewport 320 to 430 CSS pixels wide.
The preview is silent. Watch at normal speed without reading the script. What can a new viewer do after seeing it?
Then compare it with the signed documents in `source/`. Scrub through each cut and read the captions aloud in time.
Check the action, continuity, privacy, legibility, sound cues and final hold against the brief.

Fill only `review/QC.json`. Copy the review ID revealed after uninterrupted playback. Give the actual browser and viewport width, a short
TL;DR on the result, and one note per scene in order. Each note needs a time in seconds, what you saw on screen
and your assessment. A test result cannot substitute for watching.

Choose `ready` if it can go to studio finishing or `changes` with each correction as
`{"at": 3.5, "change": "Move the label above the pointer so the last word stays visible."}`.
A careful review earns credit either way. Keep the edit intact. If you cannot see the picture, hand the task back.
