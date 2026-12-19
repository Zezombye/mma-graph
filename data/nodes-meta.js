// Fight-state nodes: where sequences start, pause and end. Rule references are to the Unified Rules of MMA including the 2024 revision; athletic commissions can differ.

MMA.load("nodes", {"stage":"meta","group":"flow","kind":"position","tier":1,"pose":"stand/stand/front/out"}, [
{"id":"round-start","name":"Start of a round","symmetric":true,"desc":"Both fighters leave their corners and meet near the centre, out of range. Every sequence begins from one of the out-of-range nodes."},
{"id":"referee-break","name":"Referee break","tier":2,"symmetric":true,"desc":"The referee separates a clinch in which nobody is working. Both restart standing, apart, in the centre."},
{"id":"referee-stand-up","name":"Referee stand-up","tier":2,"symmetric":true,"desc":"The referee stops ground fighting in which nobody is advancing or striking and restarts both fighters on the feet."},
{"id":"referee-pause","name":"Time-out","tier":2,"symmetric":true,"desc":"The referee halts the fight for a foul, a lost mouthpiece or an equipment problem. A fouled fighter gets recovery time (up to five minutes for a groin strike or an eye poke). The fight resumes standing or, at the referee's discretion, in the same position."},
{"id":"point-deduction","name":"Point deduction","tier":2,"desc":"After a foul by {S} the referee calls time and takes a point from {S}'s score for the round (two if the foul was intentional and injured {O}). The fight resumes."},
{"id":"round-end","name":"End of a round","tier":2,"symmetric":true,"desc":"The horn sounds. Whatever position the fighters were in is abandoned; after one minute the next round starts standing."}
]);

MMA.load("nodes", {"stage":"meta","group":"hurt","kind":"position","tier":1,"pose":"stand/stand/front/punch"}, [
{"id":"rocked","name":"Rocked","aliases":["hurt on the feet","wobbled"],"desc":"{S} has been hit clean: the legs are unsteady, the guard is loose and reactions are slow. {O} is moving in to finish."},
{"id":"rocked.tie-up","same":true,"kind":"action","name":"Tie up to recover","desc":"{S} grabs {O} and holds on in the clinch until the head clears."},
{"id":"rocked.shoot","same":true,"kind":"action","name":"Shoot to survive","desc":"{S} dives on {O}'s legs to stop the strikes and buy time on the mat."},
{"id":"knockdown","name":"Knocked down","pose":"supine/stand/front/punch","desc":"{S} has been dropped by a strike and is on the mat, conscious but dazed. {O} is following up with strikes."},
{"id":"knockdown.recover-guard","same":true,"kind":"action","name":"Get the legs in and hold","desc":"{S} puts the legs between the bodies, grabs {O}'s head or wrists and holds on until the head clears."},
{"id":"knockdown.grab-leg","same":true,"kind":"action","name":"Grab a leg","pose":"kneel/stand/front/attached","desc":"{S} clings to one of {O}'s legs from the knees to smother the follow-up strikes."},
{"id":"body-hurt","name":"Hurt to the body","tier":2,"desc":"{S} has taken a liver or solar-plexus shot: the body folds, breathing stops for a moment and the hands drop to the ribs."},
{"id":"leg-damaged","name":"Lead leg compromised","tier":2,"desc":"{S}'s lead leg has been deadened by kicks. It buckles under weight; {S} cannot step, check or push off it and often switches stance to hide it."},
{"id":"covering-on-ground","name":"Covering up on the ground","tier":2,"pose":"quad/kneel/ahead/attached","desc":"{S} is on the mat covering the head and not improving position while {O} strikes. The referee stops the fight unless {S} moves."}
]);

MMA.load("nodes", {"stage":"meta","group":"fouls","kind":"action","tier":3,"pose":"stand/stand/front/punch"}, [
{"id":"foul-eye-poke","name":"Eye poke","tier":2,"legal":"Foul. Extending open fingers toward the opponent's face is itself penalised. The fouled fighter gets up to five minutes to recover.","desc":"{S}'s outstretched fingers go into {O}'s eye, usually while measuring distance or pawing with an open hand."},
{"id":"foul-groin","name":"Groin strike","tier":2,"legal":"Foul. The fouled fighter gets up to five minutes to recover.","desc":"{S}'s kick or knee lands on {O}'s groin, most often an inside low kick that rides up."},
{"id":"foul-headbutt","name":"Headbutt","pose":"stand/stand/front/clinch","legal":"Foul, whether intentional or not.","desc":"{S}'s head strikes {O}'s face, usually in the clinch or when both duck at once."},
{"id":"foul-back-of-head","name":"Strike to the back of the head or spine","tier":2,"legal":"Foul. The side of the head and the ears are legal targets.","desc":"{S} hits the strip an inch either side of the centre line from the crown down the back of {O}'s skull, the back of the neck, or the spine down to the tailbone, typically when {O} turns away or turtles."},
{"id":"foul-grounded-head","name":"Knee or kick to the head of a grounded opponent","tier":2,"pose":"stand/quad/front/punch","legal":"Foul under the Unified Rules. Since the 2024 revision a fighter is grounded when any part of the body other than the hands and feet touches the mat. Legal in some other rule sets.","desc":"{S} knees or kicks the head of {O}, who has a knee, the back or the buttocks on the mat."},
{"id":"foul-stomp-grounded","name":"Stomp on a grounded opponent","tier":2,"pose":"stand/supine/front/apart","legal":"Foul wherever it lands, not only to the head. Kicks to a grounded opponent's body and legs are legal; stomping the feet of a standing opponent is legal.","desc":"{S}, standing, lifts a knee and drives the sole or heel down onto the body, legs or head of {O}, who is grounded."},
{"id":"foul-fence-grab","name":"Fence grab","tier":2,"pose":"stand/crouch/front/clinch","legal":"Foul when fingers or toes grip the fence to control either fighter's position. Pushing off the fence with hands or feet is allowed, and fingers or toes may pass through the mesh without gripping.","desc":"{S} grips the cage with fingers or toes to stop a takedown or to pull up from the mat."},
{"id":"foul-glove-shorts","name":"Holding gloves or shorts","pose":"stand/stand/front/clinch","legal":"Foul.","desc":"{S} grips {O}'s glove or shorts to control {O}."},
{"id":"foul-small-joint","name":"Small-joint manipulation","pose":"sit/sit/behind/attached","legal":"Foul. Wrists, ankles and whole hands are legal; single fingers and toes are not.","desc":"{S} bends back individual fingers or toes of {O}, typically to break a grip."},
{"id":"foul-throat","name":"Throat strike or trachea grab","legal":"Foul when directed: pulling the head back to expose the throat for a strike, or gouging fingers or a thumb into the neck or windpipe. A strike thrown in a normal stand-up exchange that happens to land on the throat is legal. Chokes are legal.","desc":"{S} pulls {O}'s head back to strike the exposed throat, or digs fingers or a thumb into the windpipe."},
{"id":"foul-spike","name":"Spiking on the head","pose":"stand/invert/front/attached","aliases":["piledriver"],"legal":"Foul. Exception: a fighter caught in a submission may slam the attacker in any fashion.","desc":"{S} lifts {O} and drives {O} head-first into the mat."},
{"id":"twelve-six-elbow","name":"12-to-6 elbow","pose":"kneel/supine/front/attached","legal":"Legal under the Unified Rules since the 2024 revision; a foul before that. Commissions adopted the change at different times.","desc":"{S} drops the point of the elbow straight down, from twelve o'clock to six, onto {O}."}
]);

MMA.load("nodes", {"stage":"meta","group":"endings","kind":"terminal","tier":1,"pose":"stand/supine/front/apart"}, [
{"id":"ko","name":"Knockout","desc":"{O} is unconscious from a strike by {S}. The fight is over."},
{"id":"tko","name":"TKO by strikes","desc":"{O} is taking {S}'s strikes without intelligently defending and the referee stops the fight."},
{"id":"tap","name":"Submission","pose":"sit/sit/front/attached","aliases":["tap-out"],"desc":"{O}, caught in {S}'s submission, taps {S} or the mat, says stop, or cries out in pain."},
{"id":"technical-submission","name":"Technical submission","pose":"sit/sit/front/attached","desc":"{O} goes unconscious in {S}'s choke, or a joint gives way, without {O} tapping. The referee stops the fight."},
{"id":"doctor-stoppage","name":"TKO by doctor stoppage","tier":2,"desc":"The ringside doctor rules that {O} cannot continue because of a cut or injury caused by {S}'s legal strikes."},
{"id":"corner-stoppage","name":"TKO by corner stoppage","tier":2,"pose":"stand/sit/front/apart","desc":"{O}'s corner, or {O}, refuses to continue, usually between rounds. {S} wins."},
{"id":"tko-injury","name":"TKO by injury","tier":3,"desc":"{O} is hurt without a foul by {S} (a shin broken on {S}'s check, a knee that gives way) and cannot continue. The referee stops the fight; {S} wins."},
{"id":"disqualification","name":"Disqualification","tier":2,"desc":"{S} commits an intentional or repeated foul that leaves {O} unable to continue. {S} loses."},
{"id":"decision","name":"Decision","symmetric":true,"pose":"stand/stand/front/out","desc":"Time runs out. Three judges have scored each round 10-9 or wider (10-10 for a rare dead-even round), first on effective striking and grappling, then aggression, then cage control. The result is a win for one fighter or a draw."},
{"id":"technical-decision","name":"Technical decision","tier":3,"symmetric":true,"pose":"stand/stand/front/out","desc":"An accidental foul stops the fight after two of three rounds (or three of five) are complete. The scorecards are read, partial round included, and the fighter ahead wins."},
{"id":"no-contest","name":"No contest","tier":3,"symmetric":true,"pose":"stand/stand/front/out","desc":"An accidental foul ends the fight before enough rounds are complete to go to the scorecards. Nobody wins."}
]);
