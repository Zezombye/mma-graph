# mma-graph

An MMA fight as a finite directed graph, built as a memory aid: every situation and every action is a node, and an arrow means "can be followed by". Open `index.html` in Firefox (double-click works, no server needed; Vue is loaded from jsDelivr, so the first load needs internet).

`index.html?q=kimura` opens with the search filled in; `index.html?q=kimura&open=kimura,kimura.finish` also opens those nodes (how-to, id, pose, YouTube search).

## Status

| Phase | What | State |
|---|---|---|
| 1 | Page + full node list | done (614 nodes), one adversarial review pass applied; "or" nodes split on owner feedback |
| 1.5 | Extended descriptions (how-tos) for complicated nodes | done: 289 nodes, see "Extended descriptions" for what is covered; one adversarial review pass applied to the first 244, the 45 added after it are unreviewed |
| 2 | Arrows (`data/edges-*.js`) + Graph tab | not started |
| 3 | Graphics: two-figure pose rig, one pose per node | not started |

## Model

- **Everything is a node**: a position ("closed guard"), an action ("throws a jab"), a response ("slips the jab outside"), an ending ("knockout"). Arrows carry no label and no data.
- **Two fixed fighters, Red and Blue**, like White and Black in chess. Red is the one who throws first. Every non-symmetric node therefore exists twice on the graph: once with Red as its subject, once with Blue. Nodes are written **once**, with placeholders: `{S}` is the fighter the node is about (the one acting, or holding the named position), `{O}` is the other. The page generates both copies.
- **One node per situation, whatever the entry.** A flying armbar and an armbar reached after a takedown end in the same armbar node. Stages are colour regions, not a pipeline.
- **Start layer** = 3 distances × 2 stance matchups (closed = same stance, open = opposite stances) × 3 cage states (centre, Red's back to the cage, Blue's back to the cage) = 18 nodes on the graph. Only this layer is multiplied by stance and cage; actions are shared, and an option that exists only in one stance or on the cage gets its own node.
- **Submissions are split into stages** (grip → locked/isolated → finishing). Each stage has its own defenses.

### Granularity rules

- A new node only when the available options change.
- Never split on left/right. Split on lead/rear, and on target height when the defense differs (low / body / head kick).
- A response that is specific to one attack is its own node, nested under it (`jab.slip-outside` is not `cross.slip-outside`). A response that looks the same against anything is one shared node (`step-back`, `side-step`, `lean-back`, `duck-strike`, `cover-up`, `elbow-block-body`, `forearm-block-body`, `punch-on-kick`, `sprawl`, `re-guard`, `base-out`, `slam`, `leg-lock-strikes`), so an attack can have few or no nested responses in the list; its full set of answers appears once the arrows exist.
- Striking descriptions name the hand or leg for closed stance; in open stance lead and rear usually swap. Never tie a target to the stance matchup when it depends on left/right (the liver is on the right: only left-side strikes reach it).
- Two techniques joined by "or" in one description are two nodes whenever what can follow differs (`elbow-block-body` keeps the hand on the chin and allows an immediate counter; `forearm-block-body` does not). Alternatives that only change the grip, the target or the entry stay in one node.
- The position a response ends in is always a shared node.
- Same submission from several positions = one node. A variant gets its own node only if its mechanics or defenses differ (`armbar` with the defender on the back vs `armbar-guard` with the attacker underneath).
- No-gi only. Rules = Unified Rules of MMA including the 2024 revision.

## Data format

Data files are classic scripts so the page works from `file://` (Firefox blocks JSON module imports between local files). Each call wraps pure JSON:

```js
MMA.load("nodes", { /* defaults for this block */ "stage": "striking", "group": "punches", "kind": "action", "tier": 1, "pose": "stand/stand/front/punch" }, [
  { "id": "jab", "name": "Jab", "aliases": ["lead straight"], "desc": "{S} snaps the lead hand straight at {O}'s head…" },
  { "id": "jab.slip-outside", "name": "Slip outside the jab", "desc": "{S} moves the head just outside {O}'s jabbing arm…" }
]);
```

| Field | Meaning |
|---|---|
| `id` | kebab-case, unique. A dot nests the node under its parent: `kimura.isolated.roll` belongs under `kimura.isolated`, which belongs under `kimura`. Parent and child share stage and group. |
| `name`, `aliases` | Display name and other names for the same thing (searchable; also used to spot duplicates). |
| `stage`, `group` | Must exist in `data/stages.js`, which also fixes display order and colours. |
| `kind` | `position` (stable), `action` (something a fighter does, including submission stages), `terminal` (fight over). |
| `tier` | 1 fundamental, 2 common, 3 rare or exotic. |
| `pose` | Coarse body-state signature: `subject posture / other posture / facing / contact`. Postures: stand, crouch, kneel, quad, sit, supine, side, prone, invert, air. Facing: front, behind, ahead, flank, flanked, ns, beside. Contact: out, kick, punch, clinch, attached, apart. Used to find duplicates and gaps, and later as base pose for the graphics. A nested node without its own `pose` takes its parent's, seen from the other side for a response (postures exchanged, facing reversed); the block default does not apply to nested nodes. |
| `desc` | One or two sentences with `{S}` and `{O}`. |
| `symmetric` | `true` when the node is identical for both fighters (one copy on the graph). No `{S}`/`{O}` in `desc`. |
| `same` | Nested nodes only. `true` = done by the same fighter as the parent (a finish or a later stage). Without it a nested node is a response by the **other** fighter, so its `{S}` is the parent's `{O}`. |
| `legal` | Rule note for fouls and rule-dependent techniques. |

The page validates everything at load (unknown field, duplicate id, missing parent, unknown stage/group, bad pose…) and shows a full-page error instead of rendering.

## Extended descriptions (Phase 1.5)

How-tos live in their own files, keyed by node id, so the node list stays one line per node:

```js
MMA.load("details", [
  { "id": "guillotine",
    "steps": ["Wrap one arm around the neck so their head sits under that armpit…"],
    "keys": ["Wrist under the chin, not forearm across the face."],
    "mistakes": ["Jumping to guard on a loose grip: you gave away top position…"],
    "safety": "Release at the tap." }
]);
```

| Field | Meaning |
|---|---|
| `steps` | Ordered how-to. |
| `keys` | What makes it work. On a position node: what `{S}` wants there. |
| `other` | The other fighter's side. On a position node: what `{O}` wants there. Not allowed on symmetric nodes. |
| `mistakes` | Common errors and what they cost. |
| `safety` | Training warning (neck, spine, knee, shoulder). |

At least one of the four lists is required. The text is written in the second person, not with `{S}`/`{O}`: "you" is the node's `{S}`, "they" is `{O}`, and inside `other` it is the reverse. The page prints who "you" is, in the right colour.

Coverage is deliberate, not complete: every multi-stage submission and its defenses, the main takedowns and their defenses, the main positions (what each fighter wants), passes, sweeps, escapes, and the basic strikes and their mechanics. Simple blocks, catches and slips whose one-line description says everything have none, and neither do most tier 3 nodes, except the ones that need a training warning (throws onto the neck, jumping entries, knee attacks). Nodes with a how-to carry a `how-to` tag; the "with how-to only" and "how-tos open" boxes turn the page into a study sheet.

## Files

```
index.html                     page: CSS, loader/validator and Vue app inline
data/stages.js                 stages, groups, order, colours
data/nodes-striking-base.js    start layer, footwork, generic defenses, standing states
data/nodes-striking-punches.js
data/nodes-striking-kicks.js   kicks, knees and elbows at range, spinning and flying strikes
data/nodes-clinch.js
data/nodes-takedown.js
data/nodes-ground-positions.js
data/nodes-ground-actions.js   passes, sweeps, escapes, transitions, ground strikes
data/nodes-submission-chokes.js
data/nodes-submission-joints.js
data/nodes-meta.js             resets, hurt states, fouls, endings
data/details-*.js              how-tos, same split as the node files (striking, clinch, takedown, ground-positions, ground-actions, submission-chokes, submission-joints, meta)
```

A new data file needs a `<script src>` line in `index.html`.

## Checking a change

- The loader and validator live in `<script id="model">` in `index.html` and do not touch the DOM, so they can be run under Node (`vm`) over the data files to get counts and errors without a browser.
- Rendering can be checked without opening a window:
  `firefox.exe --headless --no-remote --wait-for-browser --profile <empty dir> --window-size=1280,1500 --screenshot <out.png> "file:///D:/repos/mma-graph/index.html?q=kimura"`.
  On Windows the profile and screenshot paths must be written with backslashes, otherwise no file is produced.
- Without a browser: the two inline scripts can be run in a Node `vm` context with a local copy of Vue (`createSSRApp` + `@vue/server-renderer`, templates taken from the `text/x-template` blocks) to render the app to a string.

## Phase 2 notes

Arrows will be plain pairs. `"~id"` means the other fighter's copy of that node:

```js
MMA.load("edges", [ ["jab", "~jab.slip-outside"], ["jab.slip-outside", "cross"], ["jab.slip-outside", "~cross"] ]);
```

The nesting already implies one arrow per nested node: parent → child, to the other fighter's copy unless the child has `same`.

**Proposed, not yet decided by the owner: draw the folded graph.** The data is already written once per node; only the drawing would duplicate it. The Red and Blue copies form a two-sheet cover of the 614-node graph, and the `~` on an arrow is exactly the bit that says "change sheet". So the graph can be drawn with 614 nodes instead of 1208, provided an arrow shows that one bit: for example solid = the same fighter continues, dashed = the other fighter acts. Clicking a node would colour its neighbourhood Red/Blue relative to it. Without that bit on the arrow, and without the duplication, the drawing could not say who does the next thing (a fight has no strict turn order, unlike chess).

## Accuracy

Descriptions were written by an AI and reviewed once by a second AI pass (rule texts checked against the ABC Unified Rules; most technique descriptions checked against no source). They have not been checked by a coach. The how-tos (Phase 1.5) carry more mechanical detail than the descriptions and therefore more room for error. The first 244 were reviewed once by a second AI pass that checked about 40 of them against web sources (instructional sites, mostly through search summaries): 33 findings, 32 applied, 1 kept as a soft spot. The 45 how-tos added after that review (the gaps it listed) have not been reviewed. Known soft spots: heel-hook defenses (direction of the heel slip left out on purpose, sources conflict), `crucifix-escape`, `kneebar.lock-legs`, `darce.locked.hand-to-thigh` (no how-to on purpose), the nodes split late (`omoplata.step-over`, `kesa-escape-back`, `rear-foot-block`), and directions the review could not confirm: `anaconda.roll` (which shoulder goes down), `cage-pin.underhook-reverse` (which foot steps out), `front-headlock-escape` (which side to circle to), `side-control-reguard` (far forearm on the neck is the majority convention; some sources teach the reverse), `guillotine-arm-in.drive-pass` (one source dissents). The name "Victor roll" is also used for a rolling kneebar entered from a two-on-one in front; here it is an alias of the rear-body-lock version. Treat the page as a study map and confirm details before drilling, especially submissions and anything involving the neck or spine.
