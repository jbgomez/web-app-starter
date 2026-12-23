# The first design review

Make it easy for the owner to react to something they can see and try. Use this on a new product or a major new workflow with open design decisions. Run it before investing in a full UI, requesting provider accounts or making a live deployment. A starter demo is an example of code quality. It is not evidence that the owner chose the demo's layout or brand.

## Decide how much to explore

- Open the project's `.agents/skills/design-engineering/SKILL.md` and apply the relevant discovery, experience, craft and verification guidance. Keep core rules, existing accessibility standards and approved direction intact. Consult relevant local web-platform references for browser behavior. If the design files are unavailable, state that limitation and follow this procedure using available tools.
- Work from the conversation, product notes, roadmap, existing flows and real constraints. Identify who opens the product, the immediate decision, the desired outcome, the device and context, a likely failure, the smallest useful version and any confirmed next step. Keep unconfirmed ideas separate. Avoid speculative navigation, future screens and invented research.
- If one ambiguity would change the whole product, ask one plain question or use two directions to make that decision concrete. Do not turn missing visual preferences into a questionnaire. A palette alone doesn't settle the workflow.
- For a precise layout, an accepted direction, a narrow change or a request to follow an existing product, show one implementation or a targeted preview. For unrelated edits, maintenance, deployment and repeated setup skip this review. If explicitly asked to decide and build, choose the best fit and continue. If the owner asks only for proposals, stop at proposals.

## Show alternatives that answer the same question

1. Identify the real tradeoff and pick two structurally distinct, product-specific directions. Add a third only if it represents a consequential choice. Change the first thing people see, the order of actions or how information is grouped. Color, typography and decoration alone do not qualify.
2. Use the same realistic fictional people, content, permissions and constraints. Show the primary screen and at least one consequential interaction or recovery state per direction. Consider empty, crowded, offline and privacy-sensitive states where relevant. Compare on the likely device first. Keep language, contrast, focus and interaction targets usable.
3. Actually create visible mockups. Prefer one lightweight private HTML/CSS comparison with a switch between directions, or labeled side-by-side screenshots from working mockups. Use accessible controls. Keep it legible on a phone. A short list of descriptions or internal sketches does not count. No paid image service, cloud login or live data is necessary. Use a local prototype outside production assets. If the full development setup is blocked, make a self-contained preview first.
4. Exercise each main action and look at the rendered options if possible. Return an accessible preview, attachment or captures the owner can open. Never offer a remote localhost address to someone on another device. If rendering is unavailable, provide a viewable local artifact and identify unverified interactions. If only text is possible, label the visual review outstanding instead of claiming it happened.

## Recommend and keep the choice

Put the best fit first. Give each option a short, memorable name and explain what someone can do faster and what is harder. Recommend one based on the immediate goal, number of steps, clarity, privacy, error recovery and any genuine roadmap constraint. Use one short question, for example “Which feels closer, A, B, or a mix? I’d start with A because you can see the answer as soon as you open it.”

Give the owner an opportunity to respond before committing to a costly direction. For an open decision that materially changes the product, wait for the answer while completing safe shared work. If the owner has delegated the choice, proceed with the recommendation. Don't treat silence as approval. For a reversible choice on an authorized build, keep momentum with a provisional first slice and state the assumption. Do not repeatedly ask for the same decision.

Support feedback like “A, but keep B’s availability control.” Refine the selected version, then build the working slice in both themes. Save a concise handoff with the chosen behavior, reason, open assumptions and next check in the conversation or maintained project notes. Follow the project's approval rules for durable design preferences. On resume, reuse the decision. Keep disposable mockups, invented people and comparison UI out of the deployed app.

## Calibration example

For “Who's free for a call?” first distinguish a clear calendar from willingness to talk. If the agreed signal is calendar status, compare a short list of people with no scheduled conflict now against an all-friends list grouped by availability. Include the same person with stale sync in both. Keep event details private and make unknown distinct from busy. A list of people who explicitly opted into calls is a different product decision. Do not assume messaging, booking, live calling or future calendar visibility. For an unrelated idea, derive a different tradeoff from its actual user journey.
