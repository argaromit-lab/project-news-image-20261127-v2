# Verification checkpoint

The rebuilt artifact is `entry.png`. It is a locally verified candidate, not a claimed leaderboard improvement. No submission or push was performed during this rebuild.

## Contract and rendering

| Check | Observed result |
| --- | --- |
| Complete PNG, all chunk CRCs and decoded scanlines | Pass |
| Dimensions | 1024 × 1024 |
| File size | 266,771 bytes, below both the 900 KiB design ceiling and the 1 MiB bounty ceiling |
| SHA-256 | `c679714cc16066a0f84eb1cbbd20fdf3e88db65a9dae8eda36e8b163c3037707` |
| Independent Chromium renders | Byte-identical |
| Node 22.23.4 Linux executions | Two runs, byte-identical to the committed image |
| Sandbox restrictions | 1 CPU, 512 MiB, 64 processes, no network, read-only source |
| Container wall times | 554 ms and 564 ms; these include container startup and are not CPU benchmarks |
| Runtime rejection checks | Missing image, bad signature, oversize image and wrong dimensions rejected |
| Focused local stress harness | 16 checks pass |
| Render-time HTTP requests / JavaScript errors | 0 / 0 |
| Horizontal text overflows / collisions between distinct text nodes | 0 / 0 |
| Footer bottom | y = 1019, inside the 1024-pixel canvas |
| Minimum visible type | 11 px labels; 13 px narrative and brief text |
| Final lead / supporting headlines | 34 px / 21 px |

Text rectangles from consecutive lines of the same text node are one text flow. The geometry harness does not incorrectly count their overlapping font em-boxes as separate objects. Distinct-node collisions, canvas fit and screenshots are checked separately.

## Blind reading

Gemini 3.1 Flash Lite transcribed 188 of 188 unique visible strings after normalization of case, punctuation and Unicode presentation. The model received the image and a transcription request, not the expected wording. The exact returned transcription, expected strings and coverage method are kept in the local audit artifacts.

Shown only the 300-pixel image, it identified Friday 27 November 2026 and the three lead stories, noticing the ship story first. It explicitly found the briefs, detailed labels and small consequence summaries too small at that scale. This is evidence of thumbnail hierarchy, not a claim that all 32 stories can be read at 300 pixels.

Groq's second-provider OCR attempt returned HTTP 429. No successful second-provider OCR result is claimed.

## Evolutionary passes and reference comparison

| Phase | What was tested | Outcome |
| --- | --- | --- |
| H0 | Original 3-lead, 8-support, 21-brief composition | Valid baseline after layout repairs: 814,832 bytes and no overlaps |
| H1 | Larger brief copy, explicit brief sources and type corrections | Label floor raised from 10 to 11 px; brief text raised from 12 to 13 px; repaired after automatic leading changes caused overlap |
| H2 | Ukraine and hunger promoted into the lead tier; distinct supporting illustrations | Tested, with no demonstrated head-to-head win over reference 1; not selected as the final lead order |
| H3 | Initial lead order, larger 34 px headings, separate statistics, clearer callouts and smaller deterministic image encoding | Final technically valid candidate; 67.3% smaller than H0 and native OCR coverage of 100% |

The observed official artifact size for reference 1 was 408,491 bytes. This candidate is 34.7% smaller. That storage difference does not establish visual superiority or a contest score.

Two-provider H3 criticism against reference 1 returned 52/100 (Groq) and 65/100 (Gemini); the required decisive-superiority threshold was not met. Against reference 2, Gemini returned 40/100 and Groq was rate-limited. These are local design-critic scores, not win rates, official make.fun grades or final placements. The comparison image preceded only the final brief wording clarifications; its layout and art were the H3 design.

Each critique was reviewed against the actual image. Several claims were not supported: the date was not clipped, consequence labels were present, the composition was not monochrome, and map pins had geographic colors. The concerns about small secondary copy and map context remain useful limitations. Four focused review phases were completed; no winning pairwise proof is claimed.

## Deterministic style detector

**Verdict: SLOP (initial severity 10) → PASS after fixes (severity 0).** The final scan has zero gating findings, six advisories and zero external stylesheets.

| Guard | Reported hits | Action | Why it matters |
| --- | ---: | --- | --- |
| `redundant-border` | 1 | Deterministic fixer removed the duplicate filled-element border | Avoids unnecessary visual framing |
| `crushed-tracking` | 1 | Deterministic fixer normalized the headline tracking | Preserves letter separation |
| `tight-line-height` | 5 initially, 2 in the later scan | Deterministic fixes applied; supporting headline size and container then redesigned and geometry rechecked | Prevents colliding text |
| `tiny-body-text` | 7 | Deterministic fixes applied; final labels and body sizes verified in the browser | Keeps the rendered edition readable |
| `multiline-row-meta` | 6 advisories | Retained as the source's six statistic captions; final JavaScript renders them as single lines | A static-source advisory, not a collision in the final image |

## Local evidence

The ignored `.makefun-kit/` directory holds the phase images, rendered 300-pixel image, geometry reports, source evidence references, critic output, blind OCR, runtime checks and Linux results. `EDITORIAL.md` explains the selection and date rules; `stories.js` is the per-story source ledger. These local measurements are not a substitute for make.fun's server checks or final judging.
