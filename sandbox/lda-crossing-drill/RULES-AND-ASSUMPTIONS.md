# Rules and assumptions — abstract checkpoint model

## Model boundary

The system models only a generic workflow with nine participants and six ordered checkpoints. The IDs are labels, not real-world positions, roles or tasks. No checkpoint carries procedural meaning.

## Roster

- The canonical roster contains exactly nine identifiers: `P01` through `P09`.
- Each identifier represents one neutral participant token.
- IDs are unique and cannot be added, omitted or substituted in the fixed prototype.
- The model assigns no skills, equipment, authority, location or behavior to a participant.

## Checkpoints

The ordered checkpoint list is:

1. `CP-01`
2. `CP-02`
3. `CP-03`
4. `CP-04`
5. `CP-05`
6. `CP-06`

These are opaque workflow IDs. Their order exists only to exercise transition validation; it must not be expanded into descriptions of real-world tactics or movement.

## State lifecycle

- `ready`: no checkpoint has started.
- `active`: the current checkpoint is awaiting participant acknowledgements.
- `checkpoint-complete`: all nine tokens acknowledged the current checkpoint and another checkpoint remains.
- `complete`: all nine tokens acknowledged the final checkpoint.

A caller begins the next checkpoint only from `ready` or `checkpoint-complete`. A checkpoint cannot be skipped, repeated or reopened. Each participant may acknowledge the active checkpoint exactly once. The next checkpoint is unavailable until all nine acknowledgements are present.

## Atomicity and determinism

- State transitions return new frozen values; they do not mutate the supplied state.
- Invalid commands fail before producing a new state.
- The same valid state and command always produce the same result.
- A state is valid only when its checkpoint index, active checkpoint, completed checkpoint list, acknowledgement set and lifecycle status agree.

## Explicit exclusions

No model exists for spatial positions, directions, routes, formations, sectors, coverage, obstacles, distance, speed, timing, concealment, weapons, engagement or real-world role responsibilities. Any later request to add such operational semantics requires a separate safety and product review and is not part of these tickets.

## Provisional choices

- Nine participants and six checkpoints are prototype test dimensions, not sourced doctrine or a claim about any real-world organization.
- Participant and checkpoint IDs are UI-neutral placeholders.
- The dashboard's visual arrangement is a status display only and conveys no spatial relationship.
