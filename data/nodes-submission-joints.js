// {S} = the fighter applying the submission. Roots and "…: stage" children are successive depths of the same hold.
// Children marked "(defending)" are done by the other fighter at that depth; there {S} is the defender and {O} the attacker.

MMA.load("nodes", {"stage":"submission","group":"elbow-locks","kind":"action","tier":1,"pose":"sit/supine/flank/attached"}, [
{"id":"armbar","name":"Armbar from the top: arm isolated","aliases":["juji gatame","straight armbar","spiderweb"],"desc":"{S} sits beside {O}'s shoulder with both legs across {O}'s chest and face and {O}'s arm hugged to the chest between the thighs. {O} is on the back, hands still clasped together."},
{"id":"armbar.clasp","name":"Clasp the hands","pose":"supine/sit/flanked/attached","desc":"{S} (defending) locks the hands together or grabs the own opposite biceps so the arm cannot be straightened."},
{"id":"armbar.grip-break","same":true,"name":"Armbar: breaking the grip","desc":"{S} threads an arm through the crook of {O}'s elbow and leans back and toward {O}'s head, or kicks {O}'s far arm away with a foot, pulling the hands apart."},
{"id":"armbar.grip-break.hitchhiker","name":"Hitchhiker escape","tier":2,"pose":"prone/sit/flanked/attached","desc":"{S} (defending) turns the thumb down, rotates the elbow out of line and runs the legs around toward {O}'s legs, ending on the knees facing {O}."},
{"id":"armbar.clear-leg","name":"Clear the leg and sit up","tier":2,"pose":"kneel/supine/front/attached","desc":"{S} (defending) pushes {O}'s leg off the face, slips the head under it and sits up into {O}'s guard with the elbow pulled free."},
{"id":"armbar.finish","same":true,"name":"Armbar: extended","desc":"{S} has {O}'s arm straight with the thumb up and the elbow against the hips, and lifts the hips while pulling the wrist to the chest. The elbow hyperextends."},

{"id":"armbar-guard","name":"Armbar from guard: arm isolated","pose":"supine/kneel/front/attached","desc":"{S}, on the back, has pivoted perpendicular to {O} with one leg across {O}'s back and the other over {O}'s head, holding {O}'s arm to the chest. {O} is above, on the knees or feet. A flying armbar lands here."},
{"id":"armbar-guard.stack","name":"Stack and pull the elbow out","pose":"kneel/invert/front/attached","desc":"{S} (defending) drives forward, folding {O} onto the shoulders, and pulls the elbow back past {O}'s hips."},
{"id":"armbar-guard.belly-down","same":true,"name":"Armbar: belly-down","tier":3,"pose":"prone/kneel/flank/attached","desc":"{S} rolls face-down while keeping the arm between the legs, finishing as {O} tries to pull out and stand."},
{"id":"armbar-guard.finish","same":true,"name":"Armbar from guard: extended","desc":"{S} squeezes the knees, pulls {O}'s wrist to the chest with the thumb up and lifts the hips into the elbow."},

{"id":"straight-armlock","name":"Straight armlock on the shoulder","tier":3,"pose":"supine/kneel/front/attached","aliases":["ude gatame","cutting armbar"],"desc":"{S} traps {O}'s straight arm with the wrist on {S}'s shoulder or neck and clasps both hands above {O}'s elbow, pulling it inward."},
{"id":"scarf-hold-armlock","name":"Scarf-hold armlock","tier":3,"desc":"{S}, in the scarf hold, pushes {O}'s near arm down between the own legs and bridges the hips into the straight elbow, or bends it back with the legs."},
{"id":"bicep-slicer","name":"Biceps slicer","tier":3,"desc":"{S} wedges a forearm or shin into the crook of {O}'s bent elbow and folds the arm over it, crushing the biceps and prying the joint."},
{"id":"wrist-lock","name":"Wrist lock","tier":3,"legal":"Legal: the wrist is not a small joint.","desc":"{S} bends {O}'s wrist past its range, usually when {O} posts a hand or defends another lock."}
]);

MMA.load("nodes", {"stage":"submission","group":"shoulder-locks","kind":"action","tier":1,"pose":"supine/kneel/front/attached"}, [
{"id":"kimura","name":"Kimura: grip locked","aliases":["double wristlock","gyaku ude garami","reverse keylock"],"desc":"{S} holds {O}'s wrist with one hand and has threaded the other arm over {O}'s upper arm to grab the own wrist (figure-four). {O}'s elbow is bent. Available from guard, side control, north-south, half guard and standing."},
{"id":"kimura.clasp","name":"Grab the own hand, shorts or thigh","legal":"Holding your own shorts or gloves is legal; holding the opponent's is a foul.","desc":"{S} (defending) locks the trapped hand onto something solid on the own body so the arm cannot be pulled away from it."},
{"id":"kimura.elbow-in","name":"Pull the elbow back to the ribs","desc":"{S} (defending) drives forward or postures up and glues the elbow to the own side, taking away the lever."},
{"id":"kimura.isolated","same":true,"name":"Kimura: arm isolated","desc":"{S} has broken the defensive grip and pulled {O}'s bent arm away from the body, with {O}'s shoulder pinned by {S}'s legs, chest or the mat so {O} cannot roll with it."},
{"id":"kimura.isolated.roll","name":"Roll with it","tier":2,"desc":"{S} (defending) rolls forward over the trapped shoulder in the direction of the rotation to unwind the lock. Usually ends in a scramble or underneath."},
{"id":"kimura.finish","same":true,"name":"Kimura: finishing","desc":"{S} lifts {O}'s elbow and drives {O}'s wrist up the back toward the shoulder blades. The shoulder rotates past its range."},

{"id":"americana","name":"Americana: wrist pinned","pose":"prone/supine/flank/attached","aliases":["keylock","ude garami","paintbrush"],"desc":"{S}, from mount or side control, pins {O}'s wrist to the mat beside {O}'s head with the elbow bent 90 degrees and threads the other hand under {O}'s upper arm to the own wrist."},
{"id":"americana.clasp-turn","name":"Grab the hand and turn into it","pose":"supine/prone/flanked/attached","desc":"{S} (defending) grabs the trapped hand with the free one and turns toward the trapped arm, bringing the elbow back to the ribs."},
{"id":"americana.finish","same":true,"name":"Americana: finishing","desc":"{S} slides {O}'s wrist along the mat toward {O}'s hip while lifting the elbow."},

{"id":"omoplata","name":"Omoplata: leg over the shoulder","tier":2,"aliases":["ashi sankaku garami"],"desc":"{S}, from guard, has swung a leg over {O}'s shoulder and around the arm, which is bent behind {O}'s back against {S}'s hip. {O} is bent face-down beside {S}."},
{"id":"omoplata.posture","name":"Posture up and pull the arm out","desc":"{S} (defending) drives the head up, straightens the back and pulls the trapped arm straight out before {O} can sit up and control the hips."},
{"id":"omoplata.step-over","name":"Step over to the other side","tier":3,"desc":"{S} (defending) steps or jumps over {O}'s body to the far side, which unwinds the shoulder, and lands on top beside {O}."},
{"id":"omoplata.roll","name":"Forward roll","desc":"{S} (defending) rolls forward over the trapped shoulder to unwind it. Usually ends on the back with {O} coming on top."},
{"id":"omoplata.sit-up","same":true,"name":"Omoplata: sat up, hips controlled","pose":"sit/prone/beside/attached","desc":"{S} sits up beside {O} with an arm across {O}'s lower back or far hip. {O} is flattened and cannot roll."},
{"id":"omoplata.finish","same":true,"name":"Omoplata: finishing","pose":"sit/prone/beside/attached","desc":"{S} leans the chest forward toward {O}'s head, rotating {O}'s shoulder with the leg."},

{"id":"monoplata","name":"Monoplata","tier":3,"pose":"kneel/supine/front/attached","desc":"{S}, from mount or S-mount, steps a leg over {O}'s bent arm and sits back, rotating the shoulder with the thigh."},
{"id":"baratoplata","name":"Baratoplata","tier":3,"desc":"{S} threads an arm under {O}'s bent arm, locks it to the own thigh or shin and extends the hips, rotating {O}'s shoulder like a kimura done with a leg."},
{"id":"tarikoplata","name":"Tarikoplata","tier":3,"desc":"{S} keeps a kimura grip, steps a leg over {O}'s shoulder and upper arm and uses the leg to finish the rotation."}
]);

MMA.load("nodes", {"stage":"submission","group":"leg-locks","kind":"action","tier":2,"pose":"sit/sit/front/attached"}, [
{"id":"straight-ankle-lock","name":"Straight ankle lock: foot caught","aliases":["Achilles lock","straight footlock"],"desc":"{S}, in ashi garami, has {O}'s foot in the armpit with the blade of the forearm under the Achilles tendon."},
{"id":"straight-ankle-lock.boot","name":"Put the boot on","desc":"{S} (defending) flexes the foot hard, toes toward the shin, and drives it deeper past {O}'s armpit."},
{"id":"straight-ankle-lock.come-up","name":"Sit up and come on top","desc":"{S} (defending) sits up, grabs {O}'s head or wrists, pushes {O}'s foot off the hip and stands or drives over {O}."},
{"id":"straight-ankle-lock.finish","same":true,"name":"Straight ankle lock: finishing","desc":"{S} arches the back, drives the hips forward and lifts the forearm into the tendon."},
{"id":"leg-lock-strikes","name":"Strike the leg-locker","tier":1,"desc":"{S}, whose leg is being attacked, sits up or stands and punches {O}'s face, which is unguarded while both of {O}'s arms hold the leg. The MMA-specific cost of every leg lock."},

{"id":"heel-hook-outside","name":"Outside heel hook: heel caught","aliases":["regular heel hook"],"legal":"Legal in MMA. Banned or restricted in many grappling rule sets.","desc":"{S}, from ashi garami or outside ashi, has {O}'s toes behind the armpit and the heel cupped in the crook of the elbow, with {O}'s knee line trapped."},
{"id":"heel-hook-outside.hide-heel","name":"Hide the heel","desc":"{S} (defending) fights {O}'s hands and turns the foot so the heel slips out of {O}'s elbow, before the grip is locked deep. Once {O} is rotating, do not twist against it: tap."},
{"id":"heel-hook-outside.roll","name":"Roll with the rotation","desc":"{S} (defending) spins in the direction of the twist to relieve the knee while kicking {O}'s hips away with the free leg."},
{"id":"heel-hook-outside.finish","same":true,"name":"Outside heel hook: finishing","desc":"{S} bridges and turns the torso, rotating {O}'s heel while the knee is held still. Damage comes before pain: tap early."},

{"id":"heel-hook-inside","name":"Inside heel hook: heel caught","aliases":["inverted heel hook"],"legal":"Legal in MMA. Banned or restricted in many grappling rule sets.","desc":"{S}, from the saddle or 50/50, has {O}'s heel cupped in the crook of the elbow with {O}'s knee pointing inward across {S}'s body."},
{"id":"heel-hook-inside.hand-fight","name":"Strip the grip and hide the heel","desc":"{S} (defending) peels {O}'s hands apart with both hands and turns the foot so the heel slips out of {O}'s elbow, before the grip is locked deep. Once {O} is rotating, do not twist against it: tap."},
{"id":"heel-hook-inside.finish","same":true,"name":"Inside heel hook: finishing","desc":"{S} turns the shoulders and hips together, rotating {O}'s heel outward. The most damaging leg lock: ligaments tear with little warning."},

{"id":"kneebar","name":"Kneebar: leg isolated","pose":"side/side/ns/attached","aliases":["hiza juji gatame"],"desc":"{S} hugs {O}'s leg to the chest with the hips just above {O}'s knee and the legs pinched around {O}'s thigh, lying on a side."},
{"id":"kneebar.lock-legs","name":"Lock the legs together","desc":"{S} (defending) bends the attacked leg and tucks its foot behind the knee of the free leg, the free leg crossing over the attacked shin, so the leg cannot be straightened."},
{"id":"kneebar.sit-up","name":"Sit up and grab","desc":"{S} (defending) sits up and grabs {O}'s back or head, taking the back if {O} keeps holding the leg."},
{"id":"kneebar.finish","same":true,"name":"Kneebar: finishing","desc":"{S} pulls {O}'s heel to the shoulder and drives the hips forward into the knee."},

{"id":"toe-hold","name":"Toe hold","aliases":["ashi dori garami"],"desc":"{S} grips the outer edge of {O}'s foot with one hand and figure-fours the own wrist behind {O}'s Achilles, twisting the foot toward {O}'s buttock."},
{"id":"toe-hold.kick-straight","name":"Kick the leg straight","desc":"{S} (defending) straightens the leg hard and turns the knee to follow the twist."},

{"id":"calf-slicer","name":"Calf slicer","tier":3,"pose":"side/prone/behind/attached","desc":"{S} places a shin behind {O}'s knee and folds {O}'s lower leg over it, crushing the calf and prying the knee."},
{"id":"estima-lock","name":"Estima lock","tier":3,"desc":"{S} traps {O}'s foot against the belly with a rear-naked-style grip and rotates it inward, a quick foot lock on a careless hook."},
{"id":"aoki-lock","name":"Aoki lock","tier":3,"desc":"{S} holds a straight ankle lock grip and turns the shoulders so the foot rotates outward, twisting the knee like a heel hook."},
{"id":"electric-chair","name":"Electric chair","tier":3,"pose":"supine/kneel/front/attached","desc":"{S}, from the lockdown, underhooks {O}'s free leg and stretches {O}'s legs apart, a groin stretch that mostly produces a sweep."},
{"id":"banana-split","name":"Banana split","tier":3,"pose":"sit/sit/behind/attached","desc":"{S}, behind {O}, traps one of {O}'s legs with the own legs and pulls the other away with the arms, splitting the hips."},
{"id":"suloev-stretch","name":"Suloev stretch","tier":3,"pose":"kneel/quad/behind/attached","desc":"{S}, on the back of a turtled or standing {O}, reaches down, grabs {O}'s foot and pulls the straight leg up toward {O}'s head, stretching the hamstring."}
]);

MMA.load("nodes", {"stage":"submission","group":"cranks","kind":"action","tier":3,"pose":"sit/sit/behind/attached"}, [
{"id":"rear-neck-crank","name":"Neck crank from the back","tier":2,"aliases":["face crank","jaw crank"],"legal":"Legal in MMA. Banned or restricted in many grappling rule sets.","desc":"{S}, unable to get under {O}'s chin, squeezes the forearm across the jaw or face and twists {O}'s head."},
{"id":"can-opener","name":"Can opener","pose":"kneel/supine/front/attached","legal":"Legal in MMA. Banned or restricted in many grappling rule sets.","desc":"{S}, inside {O}'s closed guard, clasps both hands behind {O}'s head and pulls it toward {O}'s chest. Mostly forces the guard open."},
{"id":"twister","name":"Twister","pose":"side/side/behind/attached","legal":"Legal in MMA. Banned or restricted in many grappling rule sets.","desc":"{S}, from the truck, holds one of {O}'s legs with the legs and pulls {O}'s head and far arm the other way, twisting the spine."},
{"id":"crucifix-neck-crank","name":"Crucifix neck crank","pose":"sit/supine/behind/attached","desc":"{S}, in the crucifix under {O}'s shoulders, bridges the hips up into the back of {O}'s head, folding the neck forward."},
{"id":"body-triangle-squeeze","name":"Body-triangle squeeze","desc":"{S} tightens the body triangle across {O}'s lower ribs and belly. Makes breathing hard and occasionally forces a tap."}
]);
