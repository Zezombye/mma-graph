// For positions, {S} is the fighter holding the named control. In children the text says who acts.

MMA.load("nodes", {"stage":"clinch","group":"entries","kind":"action","tier":1,"pose":"stand/stand/front/clinch"}, [
{"id":"clinch-entry","name":"Punch into the clinch","desc":"{S} throws punches to get close and, instead of retracting the hands, slides them to {O}'s head, arms or body."},
{"id":"pummel","name":"Pummel for an underhook","desc":"{S} swims a hand inside {O}'s arm and up under the armpit, turning an overhook into an underhook. The basic contest of the clinch."},
{"id":"pummel.re-pummel","name":"Pummel back","desc":"{S} swims the same side back inside as soon as {O} gets the underhook; the exchange repeats until someone wins both sides or head position."},
{"id":"cage-drive","name":"Drive to the cage","desc":"{S} uses an underhook, body lock or head pressure to walk {O} backward until {O}'s back hits the fence."},
{"id":"clinch-break","name":"Break the clinch","desc":"{S} frames on {O}'s chest, face or biceps, pushes off and steps back to striking range."},
{"id":"break-strike","name":"Strike on the break","tier":2,"desc":"{S} lands an elbow, hook or knee at the instant the two separate, while {O}'s hands are still low from grappling."}
]);

MMA.load("nodes", {"stage":"clinch","group":"ties","kind":"position","tier":1,"pose":"stand/stand/front/clinch"}, [
{"id":"collar-tie","name":"Single collar tie","desc":"{S} cups the back of {O}'s neck with one hand, forearm against the collarbone, and uses the other hand to control an arm or to strike."},
{"id":"collar-tie.clear","kind":"action","name":"Clear the collar tie","tier":2,"desc":"{S} (caught) pushes {O}'s elbow up from underneath, ducks the head out under the arm and straightens up out of the grip."},
{"id":"collar-and-elbow","name":"Collar-and-elbow tie","symmetric":true,"desc":"Each fighter holds the other's neck with one hand and the other's elbow or biceps with the other hand. The neutral wrestling tie-up."},
{"id":"double-collar-tie","name":"Double collar tie","aliases":["Thai plum","plum","Thai clinch"],"desc":"{S} clasps both hands behind the crown of {O}'s head, forearms squeezing the neck with the elbows together, and pulls the head down."},
{"id":"double-collar-tie.steer","same":true,"kind":"action","name":"Steer and turn","tier":2,"desc":"{S} (holding the plum) pulls {O}'s head down and to one side while stepping back, spinning {O} off balance into a knee."},
{"id":"double-collar-tie.posture-frame","kind":"action","name":"Posture up and frame","desc":"{S} (caught) straightens the back, looks up and drives a forearm across {O}'s face or throat to stretch the grip open."},
{"id":"double-collar-tie.swim-inside","kind":"action","name":"Swim inside","desc":"{S} (caught) threads one arm and then the other between {O}'s forearms, taking the inside position and the plum for themselves."},
{"id":"double-collar-tie.hug-hips","kind":"action","name":"Close the hips","desc":"{S} (caught) wraps {O}'s waist and steps hip to hip, removing the space a knee needs."},
{"id":"two-on-one","name":"Two-on-one","tier":2,"aliases":["Russian tie","arm tie"],"desc":"{S} holds {O}'s wrist with one hand and wraps the same arm above the elbow with the other, shoulder pressed to {O}'s shoulder, standing at {O}'s side."},
{"id":"two-on-one.circle-free","kind":"action","name":"Square up and pull the elbow back","desc":"{S} (caught) turns to face {O}, drives the trapped elbow down and back to the own ribs and re-grips."},
{"id":"wrist-control","name":"Wrist control","tier":2,"desc":"{S} grips one or both of {O}'s wrists, stopping {O}'s punches and grips for the moment."},
{"id":"hand-fight","name":"Hand fighting","tier":2,"symmetric":true,"desc":"Both fighters slap, grab and strip each other's hands and wrists at close range, each looking for the first dominant tie."},
{"id":"side-headlock","name":"Standing side headlock","tier":3,"desc":"{S} wraps an arm around {O}'s head from the side with {O}'s head at {S}'s hip. Weak control: {O}'s hips are behind {S}."},
{"id":"side-headlock.back-take","kind":"action","name":"Step behind","desc":"{S} (caught) hugs {O}'s waist, steps behind {O}'s hips and looks up to pop the head free, arriving on {O}'s back."}
]);

MMA.load("nodes", {"stage":"clinch","group":"hooks","kind":"position","tier":1,"pose":"stand/stand/front/clinch"}, [
{"id":"over-under","name":"Over-under","symmetric":true,"aliases":["50/50 clinch"],"desc":"Chest to chest, each fighter with one underhook and one overhook. Neutral until one wins the second underhook, the head position or the hips."},
{"id":"underhook-control","name":"Single underhook with head position","desc":"{S} has a deep underhook on one side, the head under {O}'s chin or in the chest, and controls {O}'s far wrist. {O} is left with a whizzer."},
{"id":"whizzer","name":"Whizzer","tier":2,"aliases":["overhook control"],"desc":"{S} overhooks {O}'s underhooking arm tight above the elbow and drives that shoulder down while keeping the hips away. A defensive hold that can become a throw."},
{"id":"double-underhooks","name":"Double underhooks","desc":"{S} has both arms under {O}'s armpits with the hips close, able to lift or bend {O}. {O} is left with two overhooks."},
{"id":"double-underhooks.overhook-sink","kind":"action","name":"Pinch the overhooks and sink the hips","desc":"{S} (caught) clamps both overhooks above {O}'s elbows, drops the hips back and widens the base so {O} cannot lift."},
{"id":"double-underhooks.frame-pummel","kind":"action","name":"Frame the head and swim in","tier":2,"desc":"{S} (caught) pushes {O}'s head away with a forearm and swims one arm back inside to recover an underhook."},
{"id":"body-lock","name":"Body lock","aliases":["bear hug","front body lock"],"desc":"{S} locks the hands behind {O}'s lower back from double underhooks with the hips in tight."},
{"id":"body-lock.hips-back","kind":"action","name":"Hips back and wedge","desc":"{S} (caught) throws the hips away and wedges the forearms or a knee between the bodies so the lock cannot bend the spine."},
{"id":"side-body-lock","name":"Side body lock","tier":2,"desc":"{S} locks the hands around {O}'s waist from the side, head on {O}'s chest or shoulder blade, outside {O}'s arm."}
]);

MMA.load("nodes", {"stage":"clinch","group":"rear","kind":"position","tier":1,"pose":"stand/stand/behind/clinch"}, [
{"id":"rear-body-lock","name":"Rear body lock","aliases":["back clinch","rear waist lock"],"desc":"{S} stands behind {O} with the hands locked around {O}'s waist and the head against {O}'s back."},
{"id":"rear-body-lock.peel-hands","kind":"action","name":"Strip the grip and turn in","desc":"{S} (caught) lowers the hips, peels {O}'s locked hands apart with two hands on one wrist and turns to face {O}."},
{"id":"rear-body-lock.wide-base","kind":"action","name":"Wide base, heavy hips","desc":"{S} (caught) widens the stance and drops the hips so {O} cannot lift or drag {S} down."},
{"id":"rear-body-lock.leg-hook","kind":"action","name":"Hook a leg to block the lift","tier":2,"desc":"{S} (caught) wraps a foot around the inside of {O}'s leg as {O} starts to lift, so {S} stays attached to {O} and the mat return or suplex stalls."},
{"id":"rear-body-lock.kimura-grip","kind":"action","name":"Kimura grip on the locking arm","tier":2,"desc":"{S} (caught) figure-fours {O}'s wrist where it crosses the waist, threatening the shoulder lock and a roll."},
{"id":"rear-body-lock.switch","kind":"action","name":"Standing switch","tier":2,"desc":"{S} (caught) reaches back over {O}'s arm to the inside of {O}'s thigh and swings the hips out to end up behind {O}."},
{"id":"standing-back-mount","name":"Backpack","tier":2,"pose":"air/stand/behind/attached","aliases":["standing back control"],"desc":"{S} rides {O}'s back with the legs hooked or triangled around the waist while {O} stays on the feet."},
{"id":"standing-back-mount.shake-off","kind":"action","name":"Lean forward and shake off","desc":"{S} (carrying) bends forward, strips a hook and tries to slide {O} over the head."},
{"id":"standing-back-mount.fall-back","kind":"action","name":"Drop backward","tier":3,"desc":"{S} (carrying) falls backward so {O} hits the mat underneath. The back control usually survives the landing."},
{"id":"front-headlock-standing","name":"Standing front headlock","pose":"stand/crouch/front/clinch","desc":"{S} has {O}'s head down under the chest, one arm around the neck with the chin cupped and the other hand controlling an arm."},
{"id":"front-headlock-standing.posture","kind":"action","name":"Grab the wrist and stand tall","desc":"{S} (caught) grips the wrist under the chin, drives the hips forward and lifts the head until the back is straight."},
{"id":"front-headlock-standing.shoot","kind":"action","name":"Shoot from under the headlock","tier":2,"desc":"{S} (caught) drops to a knee and attacks {O}'s legs from underneath."}
]);

MMA.load("nodes", {"stage":"clinch","group":"cage","kind":"position","tier":1,"pose":"stand/stand/front/clinch"}, [
{"id":"cage-pin","name":"Cage pin, chest to chest","desc":"{S} presses {O}'s back flat against the fence with an underhook or double underhooks, head under {O}'s chin and hips in."},
{"id":"cage-pin.knee-wedge","same":true,"kind":"action","name":"Knee wedge","tier":2,"desc":"{S} (pinning) drives a knee between {O}'s thighs to pin the hips to the fence and block level changes."},
{"id":"cage-pin.underhook-reverse","kind":"action","name":"Win the underhook and turn them","desc":"{S} (pinned) pummels an underhook, steps the hips out and spins {O} onto the fence instead."},
{"id":"cage-pin.frame-out","kind":"action","name":"Frame and slide out","desc":"{S} (pinned) frames on {O}'s head or biceps, makes space and slides out along the fence."},
{"id":"cage-pin.overhook-knees","kind":"action","name":"Overhook and knee","tier":2,"desc":"{S} (pinned) locks an overhook and a collar tie and throws knees to {O}'s body."},
{"id":"cage-pin-rear","name":"Cage pin from behind","tier":2,"pose":"stand/stand/behind/clinch","desc":"{S} is behind {O}, whose chest is against the fence. {S} holds a rear body lock or a wrist and leans weight on {O}."}
]);

MMA.load("nodes", {"stage":"clinch","group":"strikes","kind":"action","tier":1,"pose":"stand/stand/front/clinch"}, [
{"id":"clinch-knee-body","name":"Knee to the body","desc":"{S} pulls {O} in by the head or arms and drives a knee into the ribs, belly or solar plexus."},
{"id":"clinch-knee-body.hip-block","name":"Hips in, thigh across","desc":"{S} presses the hips into {O} and turns a thigh across so the knee has no room to travel."},
{"id":"catch-knee","name":"Catch the knee","tier":2,"desc":"{S} underhooks {O}'s rising thigh as the knee comes and attacks {O}'s single standing leg. Works against a step-in knee and against a clinch knee to the body."},
{"id":"clinch-knee-head","name":"Knee to the head","legal":"Legal only while the opponent is standing, or has nothing but hands and feet on the mat. One knee down makes it a foul.","desc":"{S} breaks {O}'s posture down with the double collar tie or a standing front headlock and drives a knee into the face."},
{"id":"clinch-knee-head.cross-arm","name":"Cross-arm block","desc":"{S} crosses the forearms in front of the face to absorb the knee while fighting to stand tall."},
{"id":"clinch-knee-round","name":"Curved knee","tier":3,"desc":"{S} swings the knee around the outside, like a hook, into {O}'s ribs while holding the clinch tight."},
{"id":"clinch-knee-thigh","name":"Knee to the thigh","tier":2,"desc":"{S} drives short knees into {O}'s thigh while pinning {O}, to wear the leg down and score."},
{"id":"clinch-elbow","name":"Clinch elbow","desc":"{S} controls {O} with a collar tie or wrist and throws a short elbow over or around {O}'s guard."},
{"id":"clinch-elbow.head-tight","name":"Bury the head","tier":2,"desc":"{S} presses the forehead into {O}'s chest or shoulder so the elbow has no path to the face."},
{"id":"dirty-boxing","name":"Dirty boxing","desc":"{S} holds a single collar tie and fires short uppercuts and hooks with the free hand."},
{"id":"dirty-boxing.arm-control","name":"Control the punching arm","tier":2,"desc":"{S} cups {O}'s punching biceps or wrist and keeps the head tight to {O}'s shoulder."},
{"id":"clinch-body-shots","name":"Short body punches","tier":2,"desc":"{S} digs short hooks into {O}'s ribs with the free hand from an underhook or cage pin."},
{"id":"clinch-foot-stomp","name":"Foot stomp","tier":3,"legal":"Legal only while the opponent is standing. Stomping a grounded opponent is a foul.","desc":"{S} stamps the heel down on {O}'s instep while tied up, mostly to distract and score."},
{"id":"clinch-shoulder-strike","name":"Shoulder strike","tier":3,"desc":"{S} pops the shoulder up into {O}'s jaw from an over-under or cage pin."}
]);
