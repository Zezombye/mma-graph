// {S} = the fighter applying the submission. Roots and "…: stage" children are successive depths of the same hold.
// Children marked "(defending)" are done by the other fighter at that depth; there {S} is the defender and {O} the attacker.

MMA.load("nodes", {"stage":"submission","group":"chokes-back","kind":"action","tier":1,"pose":"sit/sit/behind/attached"}, [
{"id":"rnc","name":"Rear naked choke: arm under the chin","aliases":["RNC","mata leão","hadaka jime"],"desc":"{S}, on {O}'s back, has slid the choking forearm across the front of {O}'s neck with the elbow under the chin. The hands are not locked yet."},
{"id":"rnc.fight-hands","name":"Two hands on the choking arm","desc":"{S} (defending) grabs {O}'s choking wrist and forearm with both hands, pulls it down off the neck, tucks the chin and shrugs the shoulders."},
{"id":"rnc.block-second-hand","name":"Catch the second hand","tier":2,"desc":"{S} (defending) grabs {O}'s free hand or wrist before that arm comes up behind the head, so the choking hand has no biceps to lock onto."},
{"id":"rnc.locked","same":true,"name":"Rear naked choke: locked","desc":"{S} grips the own opposite biceps with the choking hand and places the other hand behind {O}'s head, elbows squeezing together."},
{"id":"rnc.locked.pull-elbow","name":"Last resort: pull the elbow and turn in","tier":2,"desc":"{S} (defending) pulls down on the choking elbow with both hands, turns the chin toward it and tries to get the shoulders to the mat. Seconds remain."},
{"id":"rnc.finish","same":true,"name":"Rear naked choke: finishing","desc":"{S} expands the chest, draws the elbows back and squeezes both sides of {O}'s neck. {O} taps or goes unconscious within a few seconds."},
{"id":"rnc-palm-to-palm","name":"Short choke","tier":2,"aliases":["palm-to-palm choke","gable-grip choke"],"desc":"{S} cannot reach the biceps, so clasps the hands palm to palm and pulls the wrist bone back into {O}'s neck."},
{"id":"rnc-one-arm","name":"One-arm rear choke","tier":3,"desc":"{S} finishes with the choking arm alone, the hand gripping the own shoulder or {O}'s far shoulder, because the second hand is trapped or busy."}
]);

MMA.load("nodes", {"stage":"submission","group":"chokes-front","kind":"action","tier":1,"pose":"stand/crouch/front/clinch"}, [
{"id":"guillotine","name":"Guillotine: neck wrapped","aliases":["arm-out guillotine","front choke"],"desc":"{S} has an arm around {O}'s neck from the front with the wrist under the chin and the hands locked. {O}'s head is under {S}'s armpit and both of {O}'s arms are outside the loop."},
{"id":"guillotine.hand-fight","name":"Fight the hands and posture","desc":"{S} (defending) pulls down on {O}'s choking wrist with both hands, tucks the chin and drives the head up into {O}'s chest."},
{"id":"guillotine.arm-over","name":"Arm over the far shoulder","desc":"{S} (defending) throws an arm over {O}'s shoulder on the side opposite the trapped head and drives the own shoulder into {O}'s neck, taking the stretch out of the choke."},
{"id":"guillotine.guard","same":true,"name":"Guillotine: guard closed","pose":"supine/kneel/front/attached","desc":"{S} has sat or jumped to closed guard (or half guard) with the neck still wrapped. {S}'s legs hold {O}'s hips so {O} cannot follow the pull."},
{"id":"guillotine.guard.pass-away","name":"Pass to the side away from the choke","pose":"kneel/supine/front/attached","desc":"{S} (defending), with an arm over {O}'s shoulder, opens or steps out of {O}'s guard and walks the legs around to side control on the side opposite {O}'s choking arm. The choke loses its angle."},
{"id":"guillotine.finish","same":true,"name":"Guillotine: finishing","pose":"supine/kneel/front/attached","desc":"{S} curls the wrist up into the throat, arches the back and extends the hips, the legs pushing {O}'s body away while the arms pull the neck."},
{"id":"guillotine-arm-in","name":"Arm-in guillotine","tier":2,"desc":"{S} wraps {O}'s neck together with one of {O}'s arms inside the loop. Harder to finish, but {O}'s trapped arm cannot go over the shoulder to defend."},
{"id":"guillotine-arm-in.drive-pass","name":"Drive in and pass on the arm side","tier":3,"pose":"kneel/supine/front/attached","desc":"{S} (defending) keeps the trapped elbow tight, drives forward and passes toward the side of the trapped arm."},
{"id":"guillotine-high-elbow","name":"High-elbow guillotine","tier":2,"aliases":["Marcelotine"],"desc":"{S} sets the choking wrist under {O}'s chin, grips that hand with the other hand and lifts the elbow of that other, non-choking arm high over {O}'s shoulder. This drives the wrist up into the throat and blocks {O}'s shoulder pressure. {S} falls onto the hip on the choking-arm side."},
{"id":"guillotine-mounted","name":"Mounted guillotine","tier":3,"pose":"kneel/supine/front/attached","desc":"{S} keeps the guillotine grip while coming on top into mount and finishes by driving the hips forward."},

{"id":"darce","name":"D'Arce choke: arm threaded","tier":2,"pose":"prone/side/front/attached","aliases":["brabo choke"],"desc":"{S}, from the front headlock or top half guard, has threaded an arm under {O}'s near armpit and across the front of the neck, the hand emerging beside the far side of {O}'s neck."},
{"id":"darce.elbow-tight","name":"Elbow to the ribs and sit tall","desc":"{S} (defending) pulls the near elbow tight to the ribs, grabs {O}'s threading wrist and sits up tall before {O}'s hands meet."},
{"id":"darce.locked","same":true,"name":"D'Arce choke: locked","desc":"{S} locks the threading hand onto the own other biceps, with that second arm over the back of {O}'s neck."},
{"id":"darce.locked.hand-to-thigh","name":"Hook the own thigh and turn in","desc":"{S} (defending) hooks the trapped arm around the own thigh to hold the shoulder away from the neck and turns in toward {O}."},
{"id":"darce.finish","same":true,"name":"D'Arce choke: finishing","desc":"{S} drops the hips, walks toward {O}'s legs and squeezes, closing {O}'s own shoulder against one side of the neck and the forearm against the other."},

{"id":"anaconda","name":"Anaconda choke: arm threaded","tier":2,"pose":"prone/quad/front/attached","desc":"{S}, from the front headlock, has threaded an arm under {O}'s neck and out under the armpit on the other side, so that the loop encloses the neck and that arm."},
{"id":"anaconda.flatten","name":"Flatten out and block the roll","desc":"{S} (defending) sprawls the hips flat, posts wide and grabs {O}'s wrist so {O} cannot roll {S} onto a side."},
{"id":"anaconda.roll","same":true,"name":"Anaconda choke: gator roll","pose":"side/side/front/attached","desc":"{S} locks the threading hand onto the own other biceps, then rolls under and through, pulling {O} onto a side so the loop tightens around the neck and arm."},
{"id":"anaconda.finish","same":true,"name":"Anaconda choke: finishing","pose":"side/side/front/attached","desc":"{S} walks the hips toward {O}'s hips and squeezes the elbows together."},

{"id":"ninja-choke","name":"Ninja choke","tier":3,"desc":"{S} wraps {O}'s neck from the front as for a guillotine but locks the choking hand on the own biceps, with the other elbow pointing up."},
{"id":"peruvian-necktie","name":"Peruvian necktie","tier":3,"pose":"sit/quad/front/attached","desc":"{S}, from the front headlock, clasps the hands under {O}'s neck and near armpit, steps one leg over the back of {O}'s head and the other over the back, and sits backward."},
{"id":"japanese-necktie","name":"Japanese necktie","tier":3,"pose":"prone/side/front/attached","desc":"{S}, from top half guard or the side of a front headlock, clasps the hands around {O}'s neck and arm, puts the chest on the back of {O}'s head and drives the hips forward."}
]);

MMA.load("nodes", {"stage":"submission","group":"chokes-arm","kind":"action","tier":1,"pose":"prone/supine/flank/attached"}, [
{"id":"arm-triangle","name":"Arm triangle: head and arm trapped","pose":"kneel/supine/front/attached","aliases":["kata gatame","head-and-arm choke"],"desc":"{S}, from mount or top half guard, has pushed {O}'s arm across {O}'s own neck and wrapped the head and that arm together, ear to ear."},
{"id":"arm-triangle.answer-phone","name":"Answer the phone","pose":"supine/kneel/front/attached","desc":"{S} (defending) puts the trapped hand on the own ear and flares the elbow, keeping the shoulder off the neck."},
{"id":"arm-triangle.trap-leg","name":"Trap a leg","pose":"supine/kneel/front/attached","desc":"{S} (defending) catches one of {O}'s legs in half guard so {O} cannot step off to the choking side."},
{"id":"arm-triangle.dismount","same":true,"name":"Arm triangle: dismounted","pose":"prone/supine/flank/attached","desc":"{S} has stepped off to the side of the trapped arm, hips low to the mat, driving the shoulder into {O}'s neck."},
{"id":"arm-triangle.dismount.roll-back","name":"Late escape: backward roll","tier":3,"pose":"supine/prone/flanked/attached","desc":"{S} (defending) swings the legs up and rolls backward over the trapped shoulder to change the angle. Low percentage."},
{"id":"arm-triangle.finish","same":true,"name":"Arm triangle: finishing","pose":"prone/supine/flank/attached","desc":"{S} walks the hips up toward {O}'s head and squeezes, pressing {O}'s own shoulder into one side of the neck and the biceps into the other."},
{"id":"von-flue","name":"Von Flue choke","tier":2,"desc":"{S}, in side control on the side opposite {O}'s choking arm while {O} keeps holding a guillotine grip, drives the shoulder into the side of {O}'s neck. {O}'s own arm closes the other side."},
{"id":"von-flue.let-go","name":"Let go of the guillotine","pose":"supine/prone/flanked/attached","desc":"{S} (defending) releases the neck and frames. The choke exists only while {S} keeps holding on."},
{"id":"north-south-choke","name":"North-south choke","tier":2,"pose":"prone/supine/ns/attached","desc":"{S}, in north-south, wraps an arm around {O}'s neck with the biceps on one side and the ribs on the other, then sinks the chest and slides back."},
{"id":"north-south-choke.frame-turn","name":"Frame the hip and turn the chin away","pose":"supine/prone/ns/attached","desc":"{S} (defending) frames on {O}'s hip, turns the chin away from the choking arm and shrimps before {O} sinks the weight."},
{"id":"ezekiel","name":"Ezekiel choke","tier":3,"pose":"kneel/supine/front/attached","desc":"{S}, from mount or even from inside {O}'s guard, wraps one arm behind {O}'s head, grips the own other forearm and drives that fist across the throat."}
]);

MMA.load("nodes", {"stage":"submission","group":"chokes-legs","kind":"action","tier":1,"pose":"supine/kneel/front/attached"}, [
{"id":"triangle","name":"Triangle: one arm in, one arm out","aliases":["triangle choke","sankaku jime"],"desc":"{S}, on the back, has one leg over {O}'s shoulder and neck and {O}'s other arm trapped between the legs, ankles crossed behind {O}'s back. Not yet locked."},
{"id":"triangle.posture-stack","name":"Posture and stack","pose":"kneel/supine/front/attached","desc":"{S} (defending) looks up, straightens the back and drives {O}'s knees toward {O}'s face before the legs lock."},
{"id":"triangle.elbow-back","name":"Hide the trapped elbow","pose":"kneel/supine/front/attached","desc":"{S} (defending) drives the trapped elbow back and down to the own hip so the arm cannot be pulled across the neck."},
{"id":"triangle.locked","same":true,"name":"Triangle: locked","desc":"{S} turns the hips to an angle and locks one shin under the other knee, with {O}'s trapped arm pulled across {O}'s own neck."},
{"id":"triangle.locked.square-up","name":"Stack and undo the angle","tier":2,"pose":"stand/invert/front/attached","desc":"{S} (defending) stacks {O}'s hips over {O}'s head and circles back to face {O} squarely, removing the angle the choke needs, while working the head free."},
{"id":"triangle.finish","same":true,"name":"Triangle: finishing","desc":"{S} pulls {O}'s head down with both hands, squeezes the knees together and lifts the hips."},
{"id":"rear-triangle","name":"Rear triangle","tier":2,"pose":"sit/sit/behind/attached","aliases":["back triangle"],"desc":"{S}, on {O}'s back, has triangled the legs around {O}'s neck and one arm from behind."},
{"id":"mounted-triangle","name":"Mounted triangle","tier":3,"pose":"kneel/supine/front/attached","desc":"{S} locks the triangle from mount, sitting on {O}'s chest with a shin behind {O}'s neck."},
{"id":"side-triangle","name":"Side triangle","tier":3,"pose":"side/supine/flank/attached","aliases":["yoko sankaku"],"desc":"{S} triangles the legs around {O}'s neck and arm from the side, perpendicular to {O}."},
{"id":"inverted-triangle","name":"Inverted triangle","tier":3,"pose":"supine/prone/ns/attached","aliases":["reverse triangle"],"desc":"{S} triangles the legs around {O}'s neck and arm with the bodies pointing in opposite directions, typically from the bottom of north-south or side control."}
]);

MMA.load("nodes", {"stage":"submission","group":"chokes-other","kind":"action","tier":3,"pose":"supine/kneel/front/attached"}, [
{"id":"bulldog-choke","name":"Bulldog choke","tier":2,"pose":"kneel/quad/beside/attached","desc":"{S} wraps {O}'s neck from the side with {O}'s head beside {S}'s hip, clasps the hands and squeezes while driving the hips forward."},
{"id":"gogoplata","name":"Gogoplata","desc":"{S}, from rubber guard, slides a shin across {O}'s throat and pulls {O}'s head down onto it."},
{"id":"buggy-choke","name":"Buggy choke","pose":"supine/prone/flanked/attached","desc":"{S}, pinned under side control, threads an arm under the own leg and locks a triangle of leg and arm around {O}'s neck and shoulder."},
{"id":"crucifix-choke","name":"Crucifix choke","pose":"sit/supine/behind/attached","desc":"{S}, from the crucifix, wraps the free arm around {O}'s neck and finishes a one-arm rear choke while {O}'s arms are trapped."}
]);
