# The Factory and the missing fourth badge

Sam asks. His agent tests. Watch the example muted at `/site/?sample` first. A viewer should be able to tell who did the work.

## Picture direction for the six scenes

This replaces the older staging with arms, fingers and cuffs in the reference boards. Use faces, chat, moving controls and light instead. Keep the signed captions, spoken lines, cuts and four-note timing. The three short messages in scene 5 are on-screen dialogue only.

1. **The missing note.** Jo’s agent runs the four-badge example. Three rings light. Turn the phone upright and let the star slip out of view. The test light finds empty glass at 3.50. Let the hollow sound hang.
2. **The task.** Pull back to “Example”. Put Jo’s stripes on her portrait. She chooses the task and sends it to her agent. Let a highlight and the movement of the card show her choices.
3. **The handoff.** Keep the account link, copy and send steps. Show the private line as a folded strip stamped with the star. Show only blank paper inside, even between frames.
4. **The fix.** Jo’s agent proposes a change. The phones in the comparison are equally wide. Keep the star the same size as it drops below the circle. “Checks passed” leaves it dark.
5. **The test.** Dots identify Sam. He asks “Try a smaller screen.” His agent replies “On it!” and flies into the preview. Its two lights pull in the sides. Its scan lights the first three rings at 42, 43 and 44 seconds. The star balances on the rim from 43 to 44, then drops below the circle. Light it at 45. The agent replies “All four fit!” Hold all four lit rings with the high bell alone until 47.
6. **The result.** Match the star to Jo’s card. Keep acceptance, grading and approval separate. Leave Claim untouched. Rotate the phone to face us. Hold the address on a single line from 54 to 58.

## Reuse the art

- `scene.json` gives the complete movement for 36–47 seconds. Copy it to scene 5 and match the entrance and exit to the adjacent shots. Keep the caption band clear.
- `parts.json` has 16 editable drawings. Start a copy at the target scene time by changing the first number of every key, including nested groups. The starting value is zero. Animate the outer group.
- Place `sky` at the origin. Centre `phone` by its body. Keep the badges and agent at their own scale when the phone narrows.
- `sam`, `agent`, `test`, `signal`, `reply` and `spark` are Sam’s portrait, the moving character’s resting pose, the Test label, the scan light, the result message and the gold star.
- Use `circle`, `triangle`, `square` and `star` in that order. Their matching Lit versions show the result of a successful test.

`audio-cues.json` gives the studio timing. Supply timed sound directions with the picture. HANS finishes the narration and sound.
