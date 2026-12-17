# Project Intent Interview

Use a Project Intent Interview when a maintainer asks to start, resume, or extend [Project Intent](format.md#6-project-intent) in a repository that already uses Symbiospec. The interview is optional and repeatable. One confirmed principle or statement of purpose is a useful result. Use [Initialization](workflow_initialize.md) when the project needs to establish Symbiospec first.

## 1. Prepare from existing sources

Follow the shared [format check](versioning.md) and receiving repository instructions. Read the project overview, maintained purpose or principles, existing Project Intent, and a small set of relevant specification documents or decisions. Check the [proposal index](proposal_resolution.md#2-verify-the-active-index) for a saved interview before starting a new draft. If more than one draft might match the request, identify which draft the maintainer wants to resume before editing.

State what the sources establish, what the maintainer already answered, and which question remains open. Link to a maintained project brief when that brief already expresses the purpose. Use observed software behaviour to identify questions. Establish intent from the maintainer or confirmed project sources. If no reliable founding account is available, mark the gap and start with another useful topic.

## 2. Ask one question and keep a draft

Ask one focused question at a time. Start with the problem that made the project worth creating, who the project serves today, or a real choice that reveals a project priority. When exploring a principle, ask which of two reasonable choices the maintainer would favour and why. Use a later question to learn when the principle would stop applying. Use earlier answers instead of repeating questions.

When a maintainer's phrase could lead to different project decisions, ask one focused question about what they mean before proposing a rule or presenting a trade-off. In the FastBrowser trial, “a way I control” could have meant several things. Ask “What do you want to control when the agent uses a website?” before asking about approval for each website change. The maintainer meant that the tool should carry out the requested task and report the outcome.

Once there are useful source notes or a first question, write or update a Markdown proposal under `docs/symbio_spec/proposals/`, such as `project-intent-interview.md`, and link the draft from `proposals/index.md` with its open question. Reuse an existing draft for the same interview. Follow the repository's document conventions. Keep the saved draft available to the maintainer and show the current wording on request.

Give each candidate a stable heading. Keep the maintainer's account, conclusions supported by cited project sources, and the interviewer's proposed wording distinct. Carry corrections through every affected passage. A correction that changes previously confirmed wording goes back for confirmation before replacing the current Project Intent.

Keep names and concrete examples when they explain who does what. In the FastBrowser trial, LinkedIn CLI, Twitter CLI, and WhatsApp CLI named the command-line tools the agent calls directly. A list of actions such as posting and reading messages loses that relationship.

When the maintainer is uncertain about a factual claim that affects the wording, check the relevant implementation or run the relevant command before drafting the claim. Save a link to the evidence or record what was checked and what the check showed. In the FastBrowser trial, the tools could render structured results in several formats. Exporting a JSON Schema that described the result was a future direction, and how callers would access the schema was still open. Keep the observed behaviour, the wording the maintainer approves, and the remaining design choices visible in the saved record. If the check leaves the claim unresolved, keep the claim open.

## 3. Pause and resume

After each substantive exchange, save the state needed to resume without the original conversation. On pause, verify the record and tell the maintainer where to find the draft. Include:

- **Scope and sources.** State the interview topic and link to the source passages or maintainer statements used. Keep enough context to identify what the maintainer said.
- **Draft and review status.** Keep the exact current candidate wording and say which passages still need review or have been deferred. Link to the exact wording and approval evidence for confirmed passages already moved into Project Intent.
- **Next unanswered question.** Save the one question to ask on return. If wording is awaiting confirmation, save the exact wording and the confirmation question. Mark a deferred question and the condition for returning to it if the maintainer gave one.

On resume, open the indexed draft or its supplied path. Read the current candidate wording, source notes, confirmation links, and next question. Check that the question is still open, briefly summarize the saved state, and continue from that question. Use any answers or corrections given since the pause. Surface missing or conflicting evidence as a question for the maintainer.

## 4. Confirm and add one useful part

Show the exact wording for the candidate being reviewed. Ask the maintainer to confirm that wording or specify a correction. Apply corrections and show the revised wording before treating the passage as confirmed. Confirm one passage while other questions can remain open. Record the exact confirmed text, the maintainer's response and its scope through the [existing decision procedure](format.md#42-decisions). Reuse existing approval evidence when it covers the exact wording and scope. Capture the displayed draft and response in the record if the source cannot be linked durably.

To extend a confirmed passage, link to the existing decision, show the exact proposed addition, and ask the maintainer to confirm the added meaning. If the addition requires edits to the existing wording, show those edits and confirm the resulting passage before replacing the current text. In the FastBrowser trial, the interviewer could link to the confirmed principle that frequent individual tasks warrant dedicated commands and show an addition for confirmation: “Regular use of a website warrants maintaining a capability for the whole website.”

Within the authorized scope, add the confirmed passage to `docs/symbio_spec/project_intent/` or revise the existing passage. Link to the approval evidence, maintain the Project Intent index, and add links from the Symbiospec root overview and root index when creating the folder. Follow [proposal resolution](proposal_resolution.md#1-update-a-proposal-after-a-decision) to preserve review evidence, carry unresolved wording and the next question forward, and retire the active draft when nothing remains open. Putting confirmed wording in the project specification does not authorize committing or publishing the repository.

If a candidate conflicts with an approved requirement, record the conflict and the unresolved choice. Continue following the approved requirement. Use [Update](workflow_update.md#use-project-intent-for-an-open-choice) and the existing decision workflow for any change to the requirement.

## 5. Verify the result

Check that the proposal index leads to any remaining draft and that a fresh reader can recover the confirmation status and next question. Check that the project index leads to the confirmed passage and that the approval evidence supports the exact wording and scope.

For a practical pilot, give a contributor or agent who did not take part in the interview the project sources and a real open choice. Ask them to determine which approved requirements govern, find any relevant confirmed Project Intent, and explain their choice. Record the choice, reasoning, and trade-off that still needs judgment. Keep the pilot outcome distinct from a decision approving an implementation.
