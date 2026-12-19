// Guards: {S} = the bottom fighter (the guard player). Pins, back, turtle: {S} = the top or controlling fighter. Leg entanglements: {S} = the one attacking the leg.

MMA.load("nodes", {"stage":"ground","group":"guards","kind":"position","tier":1,"pose":"supine/kneel/front/attached"}, [
{"id":"closed-guard","name":"Closed guard","aliases":["full guard"],"desc":"{S} is on the back with the legs locked around {O}'s waist. {O} kneels inside. Posture is still contested."},
{"id":"closed-guard-broken","name":"Closed guard, posture broken","desc":"{S} has pulled {O} down chest to chest with head control or an overhook. {O} cannot strike hard from here; {S} can attack."},
{"id":"closed-guard-postured","name":"Closed guard, top postured up","desc":"{O} sits tall inside {S}'s locked legs with the hands on {S}'s torso or biceps, out of reach of {S}'s grips and able to throw heavy strikes."},
{"id":"closed-guard-standing","name":"Closed guard, top standing","tier":2,"pose":"supine/stand/front/attached","desc":"{O} has stood up inside {S}'s locked guard. {S} hangs from {O}'s hips with the shoulders on the mat."},
{"id":"high-guard","name":"High closed guard","tier":2,"aliases":["high guard","climbing guard"],"desc":"{S} has walked the legs up to {O}'s shoulders, usually with one of {O}'s arms trapped. One step from a triangle, armbar or omoplata."},
{"id":"overhook-guard","name":"Overhook guard","tier":2,"desc":"{S} holds a deep overhook on one of {O}'s arms from closed guard with the head controlled and the hips turned to that side."},
{"id":"rubber-guard","name":"Rubber guard","tier":3,"aliases":["mission control"],"desc":"{S} pulls a shin across the back of {O}'s neck and holds it with the opposite hand, keeping {O}'s posture broken with a leg."},
{"id":"open-guard","name":"Open guard","desc":"{S} is on the back with the feet on {O}'s hips or biceps and the hands on {O}'s wrists. {O} kneels or crouches between or in front of the legs."},
{"id":"butterfly-guard","name":"Butterfly guard","pose":"sit/kneel/front/attached","desc":"{S} sits up with both insteps hooked inside {O}'s thighs and an underhook or collar tie. {O} kneels."},
{"id":"half-guard-knee-shield","name":"Half guard with knee shield","pose":"side/kneel/front/attached","aliases":["Z-guard"],"desc":"{S} lies on a hip with the legs around one of {O}'s legs and the top shin across {O}'s chest as a frame."},
{"id":"half-guard-underhook","name":"Half guard with the underhook","pose":"side/kneel/front/attached","desc":"{S} is on a hip holding one of {O}'s legs, with a deep underhook around {O}'s back and the head on {O}'s ribs, ready to come up."},
{"id":"half-guard-flat","name":"Half guard, flattened","desc":"{S} holds one of {O}'s legs between the own legs but lies flat on the back under {O}'s cross-face and underhook. Bad for {S}: close to being passed or hit."},
{"id":"deep-half","name":"Deep half guard","tier":2,"pose":"side/kneel/front/attached","desc":"{S} is underneath {O}'s hips, hugging one of {O}'s thighs with the head on the outside of it."},
{"id":"lockdown","name":"Lockdown","tier":3,"desc":"{S}, in half guard, figure-fours the legs around {O}'s trapped leg and stretches it, taking away {O}'s base."},
{"id":"half-butterfly","name":"Half butterfly","tier":3,"pose":"side/kneel/front/attached","desc":"{S}, in half guard, has the top foot hooked under {O}'s free thigh as a butterfly hook."},
{"id":"quarter-guard","name":"Quarter guard","tier":3,"desc":"{S} traps only {O}'s ankle or foot between the legs. The last obstacle before {O} reaches mount."},
{"id":"x-guard","name":"X-guard","tier":2,"pose":"supine/stand/front/attached","desc":"{S} is under a standing {O} with both feet crossed in an X against {O}'s far thigh and hip and a shoulder under {O}'s near leg."},
{"id":"single-leg-x","name":"Single-leg X","tier":2,"pose":"supine/stand/front/attached","aliases":["SLX"],"desc":"{S} is on the back with both legs wrapped around one leg of a standing {O}, one foot on that hip."},
{"id":"de-la-riva","name":"De La Riva guard","tier":3,"pose":"supine/stand/front/attached","desc":"{S} hooks a leg around the outside of {O}'s lead leg from behind the knee, gripping that ankle, with {O} standing."},
{"id":"reverse-de-la-riva","name":"Reverse De La Riva","tier":3,"pose":"supine/stand/front/attached","desc":"{S} hooks the inside of {O}'s lead leg with the near leg, knee pointing outward, to block the knee cut."},
{"id":"k-guard","name":"K-guard","tier":3,"desc":"{S}, on the back, has one leg around {O}'s back and the other knee inside {O}'s thigh, hugging {O}'s leg as an entry to the legs or the back."},
{"id":"inverted-guard","name":"Inverted guard","tier":3,"pose":"invert/kneel/front/attached","desc":"{S} is rolled onto the shoulders with the hips above the head and the legs between the bodies, usually to recover guard or enter the legs."},
{"id":"octopus-guard","name":"Octopus guard","tier":3,"pose":"sit/kneel/flanked/attached","desc":"{S} sits up beside {O} from half or closed guard with an arm over {O}'s back, behind {O}'s shoulder."},
{"id":"seated-guard","name":"Seated guard","tier":2,"pose":"sit/stand/front/apart","desc":"{S} sits facing a standing {O} with the feet and hands in front and one hand ready to post."},
{"id":"shin-to-shin","name":"Shin-to-shin","tier":3,"pose":"sit/stand/front/attached","desc":"{S}, seated, presses a shin across the front of {O}'s shin and hugs that leg."}
]);

MMA.load("nodes", {"stage":"ground","group":"pins","kind":"position","tier":1,"pose":"prone/supine/flank/attached"}, [
{"id":"side-control","name":"Side control","aliases":["side mount","cross side","100 kilos"],"desc":"{S} lies chest to chest across {O}, who is flat on the back. {S} has a cross-face under {O}'s head and an underhook on the far arm, knees tight against {O}'s hip and shoulder."},
{"id":"kesa-gatame","name":"Scarf hold","tier":2,"pose":"sit/supine/flank/attached","aliases":["kesa gatame","head-and-arm pin"],"desc":"{S} sits beside {O} with the hip against {O}'s ribs, one arm around the head and the other trapping {O}'s near arm."},
{"id":"reverse-kesa","name":"Reverse scarf hold","tier":3,"pose":"sit/supine/flank/attached","aliases":["twister side control"],"desc":"{S} sits beside {O} facing {O}'s legs, back against {O}'s shoulder and head."},
{"id":"north-south","name":"North-south","pose":"prone/supine/ns/attached","desc":"{S} lies chest on chest with the head toward {O}'s feet, arms controlling {O}'s arms or hips."},
{"id":"knee-on-belly","name":"Knee on belly","pose":"kneel/supine/flank/attached","aliases":["knee ride"],"desc":"{S} drives one shin across {O}'s belly with the other leg posted wide, torso upright, free to strike or to step away."},
{"id":"mount","name":"Mount","pose":"kneel/supine/front/attached","aliases":["full mount"],"desc":"{S} sits astride {O}'s torso with the knees on the mat and the hips heavy. {O} is flat on the back."},
{"id":"high-mount","name":"High mount","pose":"kneel/supine/front/attached","desc":"{S} has walked the knees up under {O}'s armpits. {O}'s elbows are forced overhead and bridging has little effect."},
{"id":"low-mount","name":"Low mount with grapevines","tier":2,"pose":"prone/supine/front/attached","desc":"{S} lies chest to chest in mount with the feet hooked around {O}'s legs, riding out bridges."},
{"id":"s-mount","name":"S-mount","tier":2,"pose":"kneel/supine/front/attached","desc":"{S} sits side-on high on {O}'s chest, one knee beside {O}'s head and the other leg curled in front, isolating one of {O}'s arms."},
{"id":"technical-mount","name":"Technical mount","tier":2,"pose":"kneel/side/behind/attached","desc":"{O} has turned onto a side under mount. {S} sits on {O}'s ribs with one knee behind {O}'s back and the other foot in front of {O}'s hips."},
{"id":"gift-wrap","name":"Gift wrap","tier":2,"pose":"kneel/side/behind/attached","desc":"{S}, on top in mount, has fed {O}'s arm across {O}'s own neck and holds that wrist from behind the head. {O} is turned to the side with one arm useless."},
{"id":"crucifix","name":"Crucifix","tier":2,"pose":"sit/supine/behind/attached","desc":"{S} lies behind or beside {O} controlling one of {O}'s arms with the legs and the other with the arms. Both of {O}'s arms are trapped; the head is undefended."},
{"id":"mounted-crucifix","name":"Mounted crucifix","tier":3,"pose":"kneel/supine/front/attached","desc":"{S}, in mount, has pinned one or both of {O}'s arms under the knees or shins, leaving the face open."},
{"id":"stack","name":"Stack","tier":2,"pose":"kneel/invert/front/attached","desc":"{S} drives {O}'s knees toward {O}'s face, folding {O} onto the shoulders and neck."},
{"id":"headquarters","name":"Headquarters","tier":2,"pose":"kneel/supine/front/attached","aliases":["combat base","passing HQ"],"desc":"{S} is on top with one of {O}'s legs trapped between the knees and the other leg controlled, torso upright with one knee raised."},
{"id":"leg-drag-position","name":"Leg-drag position","tier":2,"pose":"kneel/side/behind/attached","desc":"{S} has pulled one of {O}'s legs across the own hip and pinned it. {O}'s hips are turned away and the back is half exposed."}
]);

MMA.load("nodes", {"stage":"ground","group":"back","kind":"position","tier":1,"pose":"sit/sit/behind/attached"}, [
{"id":"back-mount","name":"Back control","aliases":["back mount","rear mount"],"desc":"{S} is behind {O}, chest to back, with both heels hooked inside {O}'s thighs and a seatbelt grip: one arm over a shoulder, one under the armpit, hands locked."},
{"id":"back-body-triangle","name":"Back control with body triangle","desc":"{S} is on {O}'s back with the legs figure-foured around {O}'s waist instead of hooks. Harder to shake off; squeezes the ribs."},
{"id":"back-one-hook","name":"Back control with one hook","tier":2,"desc":"{S} has the seatbelt and only one hook in. {O} can still turn toward the missing hook."},
{"id":"back-flattened","name":"Back mount, flattened out","pose":"prone/prone/behind/attached","desc":"{O} lies belly-down with the hips driven to the mat by {S}'s hooks; {S} is on top. {O} can barely defend strikes or the choke."},
{"id":"truck","name":"Truck","tier":3,"pose":"side/side/behind/attached","desc":"{S} is behind {O}'s hips with one of {O}'s legs trapped in a lockdown, both fighters on a side. Leads to the twister, the calf slicer or the back."},
{"id":"crab-ride","name":"Crab ride","tier":3,"desc":"{S} sits behind {O}'s hips with both feet hooked behind {O}'s knees, hands on {O}'s hips or belt line, steering {O} into back control."}
]);

MMA.load("nodes", {"stage":"ground","group":"turtle","kind":"position","tier":1,"pose":"kneel/quad/behind/attached"}, [
{"id":"turtle","name":"On top of the turtle","aliases":["turtle"],"desc":"{O} is on elbows and knees, tucked tight. {S} is on top with the chest on {O}'s back or side, holding a seatbelt, a tight waist or a wrist."},
{"id":"front-headlock","name":"Front headlock (ground)","pose":"prone/quad/front/attached","aliases":["sprawl position"],"desc":"{O} is on the knees or all fours. {S} is in front, sprawled on {O}'s shoulders, with one arm around the neck cupping the chin and the other controlling an arm."},
{"id":"wrist-ride","name":"Wrist ride","tier":2,"pose":"prone/prone/behind/attached","aliases":["Dagestani handcuff"],"desc":"{S}, on top of a turtled or flattened {O}, has pulled one of {O}'s wrists behind {O}'s back and holds it there, freeing a hand to strike."},
{"id":"spiral-ride","name":"Spiral ride","tier":3,"desc":"{S}, on top of the turtle, has one arm under {O}'s near arm across the chest and the other hand on the far thigh, circling to break {O} down."},
{"id":"cradle","name":"Cradle","tier":3,"pose":"kneel/side/flank/attached","desc":"{S} locks the hands around {O}'s neck and one knee, folding {O} in half on the side or back."},
{"id":"dogfight","name":"Dogfight","tier":2,"pose":"kneel/kneel/beside/attached","desc":"Both are on the knees side by side: {S} has an underhook around {O}'s back and {O} answers with a whizzer."},
{"id":"scramble","name":"Scramble","tier":2,"symmetric":true,"pose":"quad/quad/front/attached","desc":"Neither fighter has a settled grip or position. Both are moving at once to come out on top or behind."}
]);

MMA.load("nodes", {"stage":"ground","group":"legs","kind":"position","tier":2,"pose":"sit/sit/front/attached"}, [
{"id":"ashi-garami","name":"Straight ashi garami","aliases":["irimi ashi","grounded single-leg X"],"desc":"{S} sits with both legs wrapped around one of {O}'s legs, one foot on that hip, {O}'s knee trapped between {S}'s thighs."},
{"id":"outside-ashi","name":"Outside ashi","tier":3,"desc":"{S} has both legs on the outside of {O}'s trapped leg, feet together by {O}'s hip."},
{"id":"saddle","name":"Saddle","aliases":["inside sankaku","honey hole","411","cross ashi"],"desc":"{S} has triangled the legs around one of {O}'s legs from the inside, so {O}'s knee points across {S}'s body and the heel is exposed."},
{"id":"fifty-fifty","name":"50/50","symmetric":true,"desc":"Each fighter has one leg entangled around the other's in the same way, inside legs crossed. Both can attack the same heel hook."},
{"id":"backside-fifty-fifty","name":"Backside 50/50","tier":3,"pose":"sit/prone/behind/attached","desc":"{S} holds the 50/50 entanglement from behind {O}, who is turned belly-down. {O}'s heel is exposed and {O} cannot reach {S}."}
]);

MMA.load("nodes", {"stage":"ground","group":"standing-vs-down","kind":"position","tier":1,"pose":"supine/stand/front/apart"}, [
{"id":"downed-vs-standing","name":"On the back facing a standing opponent","aliases":["grounded vs standing"],"desc":"{S} is on the back with the feet toward {O}, who stands out of reach of {S}'s hands. {O} may kick {S}'s legs and body but not the head, and may not stomp; {S} cannot stand up without exposing the head."},
{"id":"standing-vs-all-fours","name":"Standing over an opponent on all fours","tier":2,"pose":"stand/quad/front/apart","desc":"{O} is on hands and knees after a failed shot, a slip or a knockdown. {S} stands over {O}, not attached: free to punch, knee the body, or drop onto the back or a front headlock, but not to kick or knee the head."}
]);

MMA.load("nodes", {"stage":"ground","group":"cage","kind":"position","tier":1,"pose":"sit/kneel/front/attached"}, [
{"id":"seated-on-cage","name":"Seated against the cage","desc":"{S} sits with the back against the fence. {O} is in front, hugging {S}'s legs or hips or leaning chest weight on {S}."},
{"id":"cage-leg-ride","name":"Leg ride on the cage","tier":2,"pose":"kneel/sit/front/attached","desc":"{O} sits against the fence. {S} has crossed or triangled the own legs around {O}'s legs below the knees, so {O} cannot post a foot to stand, and holds one of {O}'s wrists, leaving a hand free to strike."},
{"id":"guard-head-on-cage","name":"On the back with the head on the cage","tier":3,"pose":"supine/kneel/front/attached","desc":"{S} is on the back with the head jammed against the fence, unable to move the hips away. {O} is on top with room to posture."}
]);
