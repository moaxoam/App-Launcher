# Learn app: package schema (v1.0)

Output ONE valid JSON object and nothing else. Do not add fields that are not listed here.

## Top level
{ "schemaVersion": "1.0", "package": {...}, "objectives": [...], "modules": [...], "concepts": [...], "questions": [...] }

## IDs
Letters, digits, "-", "_", "." only (max 80 chars). Unique within each list. Stable: never rename an ID when expanding a package. Questions and concepts are scoped to the package id.

## package
id (required), title (required), version, description, language

## objectives[]
id, text, cognitiveLevel (recall | understand | apply | analyze)

## modules[]
id, title (required), summary, order (number, ascending)

## concepts[]
id, moduleId (existing module), name, definition, explanation (all required)
whyItMatters, example, application, analogy: text
misconceptions: [text]
objectiveIds: [objective ids]
relations: [{ "type": "prerequisite" | "related" | "contrasts" | "part-of", "targetId": concept id }]
sources: [{ "ref": text, "note": text }]   (real, checkable sources only)
status: "established" | "interpretation" | "disputed" | "uncertain"

## questions[]
Required: id, type, conceptIds (1+ concept ids), prompt, explanation, answer
Optional: objectiveIds, cognitiveLevel (recall | understand | apply | analyze; default recall), difficulty (1-5; default 3), hint, context (scenario text shown above the prompt), sources
type and answer format:
- mcq: options [{id, text, misconception?}] (2+), answer = one option id. misconception explains what a wrong option reveals.
- multi: options as above, answer = [option ids]
- tf: answer = true | false (no options)
- order: options = the steps, answer = [every option id in the correct order]
- numeric: answer = number, tolerance = number (default 0), unit = text (optional)
- short: answer = model answer text (the learner self-grades against it)
Use scenario, comparison, error-identification and cause-and-effect formats by writing them as mcq/multi/short with a "context" field.

## Importing
- Importing a package whose id already exists ADDS new items and UPDATES items with the same id. Nothing is deleted and progress is kept.
- To expand a package, send only the new concepts/questions (plus any modules they need). They may reference existing ids.
- Large packages can be split into parts; every part repeats "schemaVersion" and "package" with the same id, and no IDs are reused.
- A bundle file {"schemaVersion":"1.0","packages":[ ... ]} is also accepted.
