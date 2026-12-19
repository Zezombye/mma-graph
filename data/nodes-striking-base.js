// {S} = the fighter the node is about (the one acting, or holding the named position). {O} = the other fighter.
// Every non-symmetric node exists twice on the graph: once with Red as {S}, once with Blue.

MMA.load("nodes", {"stage":"striking","group":"neutral","kind":"position","tier":1,"pose":"stand/stand/front/out"}, [
{"id":"out-closed-centre","name":"Out of range · closed stance · centre","symmetric":true,"desc":"Both fighters stand in the same stance in open mat, too far apart to hit without a step. Nothing lands from here: someone has to close the distance."},
{"id":"out-open-centre","name":"Out of range · open stance · centre","symmetric":true,"desc":"Opposite stances (orthodox against southpaw, lead feet on the same line) in open mat, out of range. The fight for the outside lead-foot position starts here."},
{"id":"kick-closed-centre","name":"Kicking range · closed stance · centre","symmetric":true,"pose":"stand/stand/front/kick","desc":"Same stance, long range: kicks, teeps and a stepping jab reach, short punches do not. The lead leg is the nearest target."},
{"id":"kick-open-centre","name":"Kicking range · open stance · centre","symmetric":true,"pose":"stand/stand/front/kick","desc":"Opposite stances at kicking range. Rear-side kicks have an open lane to the belly (and, for the southpaw's left leg, to the liver); the lead hands clash and jabs are harder to land."},
{"id":"punch-closed-centre","name":"Punching range · closed stance · centre","symmetric":true,"pose":"stand/stand/front/punch","desc":"Same stance, in the pocket: every punch, elbow and knee reaches, and so do clinch and takedown entries. Decisions are fastest here."},
{"id":"punch-open-centre","name":"Punching range · open stance · centre","symmetric":true,"pose":"stand/stand/front/punch","desc":"Opposite stances in the pocket. Whoever has the lead foot outside the other's has the straight line for the rear hand; heads clash easily."},
{"id":"out-closed-cage","name":"Out of range · closed stance · back to cage","desc":"{S} stands near the fence with {O} holding the centre, same stance, out of range. {S} cannot retreat any further and must circle or come forward."},
{"id":"out-open-cage","name":"Out of range · open stance · back to cage","desc":"{S} stands near the fence with {O} holding the centre, opposite stances, out of range. {S} must circle out, usually away from {O}'s rear side."},
{"id":"kick-closed-cage","name":"Kicking range · closed stance · back to cage","pose":"stand/stand/front/kick","desc":"{S} has the back near the fence and {O} is at kicking range in the same stance. {O} can kick freely; {S} has no room to step back from kicks."},
{"id":"kick-open-cage","name":"Kicking range · open stance · back to cage","pose":"stand/stand/front/kick","desc":"{S} has the back near the fence and {O} is at kicking range in the opposite stance. {O}'s rear body kick cuts off the exit on that side."},
{"id":"punch-closed-cage","name":"Punching range · closed stance · back to cage","pose":"stand/stand/front/punch","desc":"{S} has the back on or near the fence with {O} in punching range, same stance. {S} cannot pull back from punches and is one step from being pinned or taken down."},
{"id":"punch-open-cage","name":"Punching range · open stance · back to cage","pose":"stand/stand/front/punch","desc":"{S} has the back on or near the fence with {O} in punching range, opposite stances. {O}'s rear kick and rear straight close the exit on {O}'s rear side; the lead hook closes the other."}
]);

MMA.load("nodes", {"stage":"striking","group":"movement","kind":"action","tier":1,"pose":"stand/stand/front/kick"}, [
{"id":"step-in","name":"Step in","desc":"{S} advances to close one range (out of range to kicking range, or kicking to punching), usually behind a jab or a feint so the step is not free for {O} to counter."},
{"id":"angle-step","name":"Angle step / pivot","desc":"{S} steps the lead foot outside {O}'s lead foot or pivots on it, leaving the centre line, so {S} faces {O}'s side while {O} still faces where {S} was."},
{"id":"switch-stance","name":"Switch stance","tier":2,"desc":"{S} swaps the lead foot, turning a closed-stance matchup into an open one or back. Changes which targets and weapons line up."},
{"id":"feint-hand","name":"Hand feint","desc":"{S} shows the first inches of a jab or cross without committing, to read or draw {O}'s reaction (a parry, a flinch, a counter) and hit the opening it creates."},
{"id":"feint-level","name":"Level-change feint","desc":"{S} dips the knees and shoulders as if shooting for the legs. {O}'s hands and hips drop to defend the takedown, which opens the head."},
{"id":"feint-kick","name":"Kick feint","tier":2,"desc":"{S} lifts the knee or twitches the hip as if kicking, making {O} lift a leg to check or drop a hand to block."},
{"id":"level-change","name":"Level change","desc":"{S} bends the knees and drops the hips so the head is at {O}'s chest or lower, with the back straight. The first movement of every leg attack."},
{"id":"blitz","name":"Blitz","desc":"{S} explodes forward across two ranges with a chain of straight punches, covering distance faster than {O} can back up in a straight line."},
{"id":"blitz.check-hook","name":"Check hook","desc":"{S} throws a lead hook while pivoting on the lead foot out of {O}'s path, so {O} runs past and onto the punch."},
{"id":"blitz.duck-shoot","name":"Duck under the blitz and shoot","tier":2,"desc":"{S} changes level under {O}'s punches and catches the legs while {O}'s weight is travelling forward."},
{"id":"cage-cut","name":"Cut off the cage","desc":"{S} steps sideways to mirror {O}'s circling instead of following, shrinking the space until {O}'s back is on the fence."},
{"id":"circle-off-cage","name":"Circle off the cage","desc":"{S}, back near the fence, moves laterally along it and out toward the centre, ideally away from {O}'s power side and behind a jab or frame."},
{"id":"hand-fight-lead","name":"Lead-hand fight (open stance)","tier":2,"desc":"{S} pats down, covers or pulls {O}'s lead hand with the own lead hand, blocking {O}'s jab and clearing the lane for {S}'s rear straight."},
{"id":"outside-foot","name":"Take the outside foot position (open stance)","tier":2,"desc":"{S} steps the lead foot outside {O}'s lead foot. {S}'s rear hand and rear kick now point at {O}'s centre line while {O}'s point past {S}."},
{"id":"shifting-step","name":"Shift (step through while punching)","tier":3,"desc":"{S} lets the rear foot step forward past the lead foot during a punch, ending in the opposite stance and one step closer, with a fresh power hand."},
{"id":"draw","name":"Draw / bait","tier":3,"desc":"{S} deliberately shows an opening (a low hand, a lazy jab) so that {O} throws the strike {S} is already prepared to counter."}
]);

MMA.load("nodes", {"stage":"striking","group":"defense","kind":"action","tier":1,"pose":"stand/stand/front/punch"}, [
{"id":"step-back","name":"Step back out of range","aliases":["retreat"],"desc":"{S} steps straight back so {O}'s strike falls short. Works against anything once or twice; more steps in a straight line end on the fence."},
{"id":"circle-away","name":"Circle away","desc":"{S} moves laterally away from the side the strike comes from, staying off the centre line and off the fence."},
{"id":"side-step","name":"Side-step","desc":"{S} steps off the line of a straight-line attack (teep, side kick, spinning back kick, flying knee, blitz). {O} lands past {S}, off balance or side-on."},
{"id":"lean-back","name":"Lean back","aliases":["sway back"],"desc":"{S} takes the head back over the rear leg with the feet in place, so a strike aimed at the head passes in front of the face. Does nothing against body or leg attacks and leaves {S} on the heels for the next strike."},
{"id":"duck-strike","name":"Duck under a head-height strike","tier":2,"desc":"{S} bends the knees and drops the head under a strike travelling sideways at head height (spinning backfist or elbow, high kick, wheel kick), eyes on {O}. {O} follows through and may show the back."},
{"id":"cover-up","name":"High-guard block","aliases":["cover up"],"desc":"{S} brings both gloves to the forehead and the forearms tight in front of the face, elbows in, and takes the strike on the arms. Small MMA gloves let shots leak through."},
{"id":"elbow-block-body","name":"Elbow block to the body","desc":"{S} tucks the elbow down over the short ribs, crunching slightly to that side, with the glove still at the cheek, and takes a hook or round kick to the body on the elbow and upper arm. The hand never leaves the guard, so {S} can answer at once with a cross or hook."},
{"id":"forearm-block-body","name":"Forearm block across the body","tier":2,"desc":"{S} drops a forearm across the midsection to stop a straight attack to the belly: a body jab, a teep, a front kick, a knee. That hand has left the chin, so the head is open on that side and the counter comes later than from an elbow block."},
{"id":"smother-clinch","name":"Smother into the clinch","desc":"{S} steps forward inside the arc of {O}'s strike and ties up {O}'s arms or head before the next one comes."},
{"id":"long-guard","name":"Long guard / stiff-arm frame","tier":2,"desc":"{S} extends the lead arm to {O}'s forehead, shoulder or biceps, rear hand by the own chin, to keep {O} at arm's length and jam punches where they start."},
{"id":"punch-on-kick","name":"Straight punch as they kick","tier":1,"desc":"{S} steps in with a straight punch down the middle the moment {O} kicks. {O} is on one leg, leaning back, with the hands away from the chin; against a round kick the punch travels inside the arc."},
{"id":"eat-and-trade","name":"Take it and fire back","tier":2,"desc":"{S} accepts {O}'s strike without defending it in order to land an own strike at the same moment or immediately after."}
]);

MMA.load("nodes", {"stage":"striking","group":"states","kind":"position","tier":2,"pose":"stand/stand/front/punch"}, [
{"id":"angle-outside","name":"Dominant outside angle","tier":1,"pose":"stand/stand/flank/punch","desc":"{S} stands at 45 to 90 degrees on the outside of {O}'s lead shoulder. {S}'s strikes have a direct lane; {O} has to turn before anything of {O}'s can land."},
{"id":"shell","name":"Shelled up under fire","tier":1,"desc":"{S} is covering behind a high guard and not answering while {O} throws combinations. Staying here invites body shots, a takedown or a referee stoppage."},
{"id":"pocket-exchange","name":"Pocket exchange","symmetric":true,"desc":"Both fighters plant their feet in punching range and throw at the same time. The outcome depends on who lands cleaner and who takes it better."},
{"id":"philly-shell","name":"Philly shell stance","tier":3,"aliases":["shoulder-roll stance"],"desc":"{S} stands side-on with the lead arm across the belly and the rear hand by the chin, defending the head with the lead shoulder. Exposes the lead leg to kicks."},
{"id":"back-exposed","name":"Behind the opponent after their missed spin","pose":"stand/stand/behind/punch","aliases":["back exposed"],"desc":"{O} has spun or over-rotated on a missed strike and shows the back for a moment. {S} stands behind {O}, not yet attached."},
{"id":"kick-caught","name":"Holding a caught kick","tier":1,"pose":"stand/stand/front/clinch","aliases":["kick caught"],"desc":"{S} has trapped {O}'s kicking leg against the ribs or under the armpit. {O} is balancing on one leg."},
{"id":"kick-caught.strike","same":true,"kind":"action","name":"Punch while holding the leg","desc":"{S} keeps the caught leg and throws the free hand at {O}'s head."},
{"id":"kick-caught.frame-pull","kind":"action","name":"Frame and rip the leg out","tier":1,"desc":"{S} (the kicker) posts a hand on {O}'s head or shoulder, hops to keep balance, turns the knee downward and pulls the leg free."},
{"id":"kick-caught.clinch-up","kind":"action","name":"Hop in and clinch","desc":"{S} (the kicker) hops toward {O} and takes a collar tie or overhook, so the leg cannot be lifted and {S} cannot be tipped over."},
{"id":"kick-caught.jump-attack","kind":"action","name":"Jump off the caught leg","tier":3,"desc":"{S} (the kicker) uses {O}'s grip as a support and jumps into a knee, a switch kick or a guillotine."}
]);
