// {S} = the fighter performing the action. Passes, transitions, top strikes: {S} is on top. Sweeps, escapes, bottom strikes: {S} is underneath.

MMA.load("nodes", {"stage":"ground","group":"passes","kind":"action","tier":2,"pose":"kneel/supine/front/attached"}, [
{"id":"posture-up","name":"Posture up in the guard","tier":1,"desc":"{S}, inside the guard, strips {O}'s grips, straightens the back and plants the hands on {O}'s torso or biceps. Needed before striking or opening the guard."},
{"id":"guard-break","name":"Open the closed guard, kneeling","tier":1,"desc":"{S} pins {O}'s hips with the hands, wedges a knee under {O}'s tailbone and pushes one of {O}'s knees down until the ankles unlock."},
{"id":"guard-break-standing","name":"Open the closed guard, standing","tier":1,"pose":"stand/supine/front/attached","desc":"{S} stands up inside the closed guard, controls a wrist or the hips and pushes a knee down to open {O}'s legs."},
{"id":"stand-out","name":"Stand up and disengage","tier":1,"pose":"stand/supine/front/apart","desc":"{S} stands, throws {O}'s legs aside and backs out to standing range, leaving {O} on the mat."},
{"id":"slam","name":"Lift and slam","tier":2,"pose":"stand/air/front/attached","legal":"Legal in MMA; illegal in most grappling rule sets. Spiking the opponent head-first is a foul, except that a fighter caught in a submission may bring the attacker down in any fashion.","desc":"{S} stands up with {O} hanging from a closed guard, guillotine, triangle or armbar, lifts {O} off the mat and slams {O} down on the back."},
{"id":"slam.hook-leg","name":"Underhook a leg","desc":"{S} (being lifted) wraps an arm behind one of {O}'s knees so {O} cannot straighten up to lift. {S} stays attached and keeps the guard or the submission."},
{"id":"slam.let-go","name":"Let go and land on the feet","desc":"{S} (being lifted) opens the legs, releases the hold and drops to the feet before the slam. The guard or the submission is given up; both are standing."},
{"id":"knee-cut","name":"Knee-cut pass","tier":1,"aliases":["knee slice"],"desc":"{S} slides a knee across {O}'s thigh to the mat, with an underhook and head pressure on the same side, cutting through to side control."},
{"id":"knee-cut.knee-shield","name":"Get the knee shield back","desc":"{S} (underneath) brings the top knee back across {O}'s chest before the cut finishes."},
{"id":"knee-cut.underhook","name":"Underhook and come up","desc":"{S} (underneath) wins the underhook on the cutting side and comes up to the knees beside {O}."},
{"id":"toreando","name":"Toreando pass","tier":1,"pose":"stand/supine/front/attached","aliases":["bullfighter pass"],"desc":"{S}, standing, grips {O}'s shins or knees, throws the legs to one side and steps around to the other."},
{"id":"toreando.reface","name":"Frame, hip-escape and face them","desc":"{S} (underneath) frames on {O}'s shoulder, moves the hips away and brings a knee back between the bodies."},
{"id":"double-under-pass","name":"Double-under pass","tier":1,"aliases":["stack pass"],"desc":"{S} scoops both of {O}'s legs onto the shoulders, stacks {O}'s hips over the head and walks around the legs."},
{"id":"over-under-pass","name":"Over-under pass","desc":"{S} puts one arm over one of {O}'s legs and the other arm under the other leg, head on {O}'s hip, and grinds through to the side."},
{"id":"leg-drag","name":"Leg drag","desc":"{S} pulls one of {O}'s legs across the own body and pins it with the hip, arriving beside {O}'s back."},
{"id":"body-lock-pass","name":"Body-lock pass","desc":"{S} locks the hands around {O}'s waist from the top of butterfly or half guard, pins {O}'s hips to the mat and walks the legs over {O}'s."},
{"id":"half-guard-pass","name":"Flatten and free the leg","tier":1,"aliases":["half-guard pass"],"desc":"{S} cross-faces {O}, takes the underhook, flattens {O} and works the trapped knee out to mount or side control."},
{"id":"smash-pass","name":"Smash pass","tier":3,"desc":"{S} folds both of {O}'s knees to one side and pins them with the hips and chest, then walks around behind them."},
{"id":"long-step","name":"Long-step pass","tier":3,"desc":"{S} swings the trailing leg in a long backward step around {O}'s hooking leg, landing beside {O}'s hip."},
{"id":"backstep-pass","name":"Backstep pass","tier":3,"desc":"{S} turns the back toward {O}'s head and steps over the trapped leg, landing in reverse half guard or side control."}
]);

MMA.load("nodes", {"stage":"ground","group":"sweeps","kind":"action","tier":2,"pose":"supine/kneel/front/attached"}, [
{"id":"base-out","name":"Post and base out","tier":1,"pose":"kneel/supine/front/attached","desc":"{S} (on top) posts a hand or foot wide, drops the hips and spreads the knees to stay on top. The generic answer to a sweep."},
{"id":"scissor-sweep","name":"Scissor sweep","tier":1,"desc":"{S} puts a shin across {O}'s belly and the other leg flat beside {O}'s knee, pulls {O} forward and scissors the legs, rolling up into mount."},
{"id":"hip-bump","name":"Hip-bump sweep","tier":1,"aliases":["sit-up sweep"],"desc":"{S} sits up into a postured {O}, reaches over {O}'s far shoulder and drives the hips into {O}, rolling {O} over into mount."},
{"id":"flower-sweep","name":"Flower sweep","aliases":["pendulum sweep"],"desc":"{S} controls one of {O}'s arms, swings a leg in a wide pendulum and lifts {O}'s far leg, tipping {O} over the trapped arm into mount."},
{"id":"butterfly-sweep","name":"Butterfly sweep","tier":1,"pose":"sit/kneel/front/attached","aliases":["hook sweep","elevator sweep"],"desc":"{S} pulls {O} forward onto an underhook and overhook, falls to one shoulder and lifts with the butterfly hook on the other side, landing on top."},
{"id":"double-ankle-sweep","name":"Double-ankle sweep","pose":"supine/stand/front/attached","aliases":["lumberjack sweep"],"desc":"{S} grabs both ankles of a standing {O} and pushes {O}'s hips with the feet or the closed guard, dropping {O} onto the back."},
{"id":"old-school","name":"Old-school sweep","pose":"side/kneel/front/attached","desc":"{S}, in half guard with the underhook, grabs {O}'s far foot and drives forward over it to come on top."},
{"id":"arm-drag-guard","name":"Arm drag to the back from guard","pose":"sit/kneel/front/attached","desc":"{S} drags {O}'s arm across from closed or butterfly guard and scoots the hips out behind {O}'s shoulder."},
{"id":"wrestle-up","name":"Wrestle up","tier":1,"pose":"sit/kneel/front/attached","desc":"{S} comes up from seated, butterfly or half guard onto a single or double leg against {O}."},
{"id":"leg-entry-bottom","name":"Enter the legs from the bottom","pose":"supine/stand/front/attached","desc":"{S}, underneath, wraps one of {O}'s legs from single-leg X, butterfly or shin-to-shin and sits into ashi garami."},
{"id":"tripod-sweep","name":"Tripod sweep","tier":3,"pose":"supine/stand/front/attached","desc":"{S} holds one ankle of a standing {O}, pushes that hip with a foot and hooks behind the other knee, tipping {O} backward."},
{"id":"x-guard-sweep","name":"X-guard sweep","tier":3,"pose":"supine/stand/front/attached","desc":"{S} stretches {O}'s legs apart with the X hooks and stands up holding one leg, or tips {O} forward."},
{"id":"deep-half-sweep","name":"Deep-half sweep","tier":3,"pose":"side/kneel/front/attached","aliases":["waiter sweep","Homer Simpson sweep"],"desc":"{S} lifts or rocks {O}'s trapped leg from underneath {O}'s hips and comes up behind or on top."},
{"id":"kimura-sweep","name":"Kimura sweep","tier":3,"desc":"{S} uses the kimura grip from guard or half guard as a lever to roll {O} over the trapped shoulder."},
{"id":"berimbolo","name":"Berimbolo","tier":3,"pose":"invert/kneel/front/attached","desc":"{S} inverts under {O} from a De La Riva hook and spins to {O}'s back."}
]);

MMA.load("nodes", {"stage":"ground","group":"escapes","kind":"action","tier":1,"pose":"supine/kneel/front/attached"}, [
{"id":"re-guard","name":"Recover guard","aliases":["guard retention","shrimp to guard"],"desc":"{S} frames against {O}'s shoulder and hip while {O} is still passing, hip-escapes and brings a knee and shin back between the bodies. The generic answer to a pass, before the pin has settled."},
{"id":"break-posture","name":"Break the posture down","desc":"{S} (underneath, in guard) pulls {O}'s head and arms down with the legs and arms until the chests touch, stopping strikes and setting up attacks."},
{"id":"kick-off","name":"Feet on the hips, kick away and stand","tier":2,"desc":"{S} puts the feet on {O}'s hips, kicks {O} away and uses the space to stand up."},
{"id":"technical-stand-up","name":"Technical stand-up","pose":"sit/stand/front/apart","desc":"{S} posts one hand behind and the opposite foot in front, lifts the hips, swings the other leg back underneath and stands with the free hand guarding the face."},
{"id":"wall-walk","name":"Wall walk","pose":"sit/kneel/front/attached","desc":"{S}, seated on the fence, digs an underhook or frames, posts a hand and pushes the back up the cage a step at a time until standing."},
{"id":"wall-walk.hip-pull","name":"Drag the hips off the fence","desc":"{S} (on top) locks the hands behind {O}'s knees or hips and pulls them away from the fence, so {O}'s back slides down the cage and {O} is flat on the mat again."},
{"id":"upa","name":"Bridge and roll","aliases":["upa","trap and roll"],"desc":"{S} traps one of {O}'s arms and the foot on the same side, bridges high over that shoulder and rolls {O} over, landing inside {O}'s guard."},
{"id":"elbow-escape","name":"Elbow-knee escape from mount","aliases":["shrimp escape"],"desc":"{S} turns onto a hip, frames on {O}'s hip and works a knee inside, recovering half guard and then full guard."},
{"id":"mount-give-back","name":"Turn to the belly under mount","desc":"{S} rolls face-down to get away from punches, handing {O} the back. A mistake, but a common one."},
{"id":"kipping-escape","name":"Kipping escape","tier":3,"desc":"{S} throws the legs up and kips the hips to pop {O} forward off a high mount, then slides out between {O}'s legs."},
{"id":"side-control-reguard","name":"Frame and hip-escape from side control","pose":"supine/prone/flanked/attached","desc":"{S} frames a forearm in {O}'s neck and another on the hip, bridges, hip-escapes and slides the bottom knee in to recover guard."},
{"id":"side-control-underhook","name":"Underhook and come to the knees","pose":"side/prone/flanked/attached","desc":"{S} wins the underhook on the far side from under side control, turns in and comes up to the knees for a single leg or turtle."},
{"id":"ghost-escape","name":"Ghost escape","tier":3,"pose":"supine/prone/flanked/attached","desc":"{S} overhooks {O}'s far shoulder from under side control and slips the head and body out backward under {O}'s armpit."},
{"id":"kob-escape","name":"Escape knee on belly","tier":2,"pose":"supine/kneel/flanked/attached","desc":"{S} pushes the knee off the belly toward the own legs while hip-escaping away, then recovers guard or grabs the leg."},
{"id":"north-south-escape","name":"Escape north-south","tier":2,"pose":"supine/prone/ns/attached","desc":"{S} frames on {O}'s hips, swings the legs to one side and spins back to guard or up to the knees."},
{"id":"kesa-escape","name":"Escape the scarf hold: bridge and roll","tier":2,"pose":"supine/sit/flanked/attached","desc":"{S} frees the trapped elbow to the mat, hugs {O}'s waist from behind, bridges and rolls {O} over the top, landing on top."},
{"id":"kesa-escape-back","name":"Escape the scarf hold: take the back","tier":2,"pose":"supine/sit/flanked/attached","desc":"{S} frees the trapped elbow, turns toward {O} and walks the hips away until the chest is behind {O}'s shoulders, then hooks a leg over and climbs onto {O}'s back."},
{"id":"crucifix-escape","name":"Escape the crucifix","tier":3,"pose":"supine/sit/ahead/attached","desc":"{S}, caught in {O}'s crucifix, slides the hips toward {O}'s legs and drives the elbow of the arm trapped by {O}'s legs down to the own hip until it slips free, then turns toward {O} and comes to the knees."},
{"id":"back-escape","name":"Back escape: shoulders to the mat","pose":"sit/sit/ahead/attached","desc":"{S} defends the neck with both hands, slides toward {O}'s underhook side until both shoulders are on the mat, kicks off the bottom hook and turns in to face {O}."},
{"id":"body-triangle-escape","name":"Escape the body triangle","tier":2,"pose":"sit/sit/ahead/attached","desc":"{S} turns toward the side where {O}'s feet are locked, traps {O}'s top foot with the own legs and puts pressure on the ankle until the triangle opens."},
{"id":"flattened-escape","name":"Rebuild from flattened to turtle","tier":2,"pose":"prone/prone/ahead/attached","desc":"{S} posts on the elbows, pulls one knee under the hips and gets back to all fours despite {O}'s hooks."},
{"id":"turtle-stand-up","name":"Stand up from turtle","pose":"quad/kneel/ahead/attached","desc":"{S} posts the hands, steps one foot up and then the other, and fights {O}'s hands at the waist while rising."},
{"id":"turtle-sit-out","name":"Sit-out","tier":2,"pose":"quad/kneel/ahead/attached","desc":"{S} posts a foot, sits the hips through under {O}'s chest and turns to face {O} or to get behind."},
{"id":"switch","name":"Switch","tier":2,"pose":"quad/kneel/ahead/attached","desc":"{S} reaches back over {O}'s arm to the inside of {O}'s thigh, sits the hips out and levers {O} forward, coming around on top."},
{"id":"granby-roll","name":"Granby roll","tier":2,"pose":"invert/kneel/ahead/attached","desc":"{S} rolls across the shoulders, inverting, to bring the legs back between the bodies and recover guard."},
{"id":"turtle-roll-guard","name":"Roll to guard from turtle","tier":2,"pose":"quad/kneel/ahead/attached","desc":"{S} rolls sideways from turtle onto the back, pulling {O} into the guard."},
{"id":"front-headlock-escape","name":"Escape the front headlock: posture and circle","pose":"quad/prone/front/attached","desc":"{S} grabs the wrist under the chin, looks up, steps a knee up and circles toward the side of the arm that wraps the neck until the head comes free."},
{"id":"front-headlock-shoot","name":"Shoot in from under the front headlock","tier":2,"pose":"quad/prone/front/attached","desc":"{S} drives forward under {O}'s chest, hugs one or both of {O}'s legs and builds up into a single or double leg. Works when {O}'s hips drift close: {O} leans too far over, or steps in to circle behind."},
{"id":"clear-knee-line","name":"Clear the knee line","tier":2,"pose":"sit/sit/front/attached","desc":"{S}, with a leg entangled, hides the heel, pushes {O}'s top leg off the hip and pulls the knee out past {O}'s thighs. Once the knee is free the heel hook and the kneebar are gone; only weak foot locks remain."}
]);

MMA.load("nodes", {"stage":"ground","group":"transitions","kind":"action","tier":2,"pose":"prone/supine/flank/attached"}, [
{"id":"to-mount","name":"Side control to mount","tier":1,"desc":"{S} clears {O}'s near elbow and slides a knee across {O}'s belly, or steps over, to sit in mount."},
{"id":"to-mount.knee-elbow-block","name":"Knee-elbow block","tier":1,"desc":"{S} (underneath) keeps the near knee and elbow glued together, so there is no gap for {O}'s knee to slide through. {O} stays in side control."},
{"id":"to-mount.catch-half","name":"Catch half guard","tier":1,"desc":"{S} (underneath) closes the legs around {O}'s trailing leg as it crosses, so {O} lands in half guard instead of mount."},
{"id":"to-knee-on-belly","name":"Side control to knee on belly","desc":"{S} pops up from side control and places a shin across {O}'s belly."},
{"id":"to-north-south","name":"Side control to north-south","desc":"{S} walks around {O}'s head from side control, keeping chest pressure the whole way."},
{"id":"take-back-from-mount","name":"Follow the turn to the back","tier":1,"pose":"kneel/side/behind/attached","desc":"{S} lets {O} turn under mount, inserts the hooks and takes the seatbelt as {O} goes to a side or belly-down."},
{"id":"turtle-back-take","name":"Take the back from turtle","tier":1,"pose":"kneel/quad/behind/attached","desc":"{S} secures a seatbelt on the turtled {O}, inserts the near hook and rolls or sits {O} into back control."},
{"id":"turtle-breakdown","name":"Break down the turtle","tier":1,"pose":"kneel/quad/behind/attached","desc":"{S} chops one of {O}'s arms or pulls an ankle while driving weight forward, flattening {O} to the belly or a hip."},
{"id":"go-behind","name":"Go behind from the front headlock","tier":1,"pose":"prone/quad/front/attached","desc":"{S} drags {O}'s head down and spins around an arm to the back of the turtled {O}."},
{"id":"climb-mount","name":"Climb to high mount","pose":"kneel/supine/front/attached","desc":"{S} walks the knees up toward {O}'s armpits each time {O} bridges or lifts the elbows to frame."},
{"id":"flatten-out","name":"Flatten them out from back control","tier":1,"pose":"prone/prone/behind/attached","desc":"{S} drives the hips forward and stretches the hooked legs back so {O}'s hips drop to the mat, belly-down."},
{"id":"half-nelson","name":"Half nelson","tier":3,"pose":"kneel/quad/flank/attached","desc":"{S}, at the side of the turtled or flattened {O}, threads an arm under {O}'s near armpit and behind the neck and levers the head down and across, turning {O} onto the back."},
{"id":"crucifix-entry","name":"Enter the crucifix from turtle","tier":3,"pose":"kneel/quad/flank/attached","desc":"{S} hooks {O}'s near arm with a leg from the side of the turtle, controls the far arm and rolls {O} over."},
{"id":"backstep-saddle","name":"Backstep into the saddle","tier":3,"pose":"kneel/supine/front/attached","desc":"{S}, on top in half guard or a knee cut, steps back over {O}'s leg and falls into the saddle."},
{"id":"sit-back-leg","name":"Sit back for a leg lock from the top","pose":"sit/supine/front/attached","desc":"{S} gives up top position inside the guard to fall back on an ankle or heel. If the lock fails, {S} is underneath."}
]);

MMA.load("nodes", {"stage":"ground","group":"strikes-top","kind":"action","tier":1,"pose":"kneel/supine/front/attached"}, [
{"id":"guard-strikes","name":"Ground-and-pound from inside the guard","desc":"{S} postures up between {O}'s legs and throws punches and elbows down at the head and body."},
{"id":"guard-strikes.wrist-control","name":"Hold the wrists","desc":"{S} (underneath) holds {O}'s wrists or biceps so {O}'s hands cannot be cocked back."},
{"id":"stack-punches","name":"Punches over a stacked guard","tier":2,"pose":"stand/invert/front/attached","desc":"{S} stacks {O}'s legs over {O}'s head and drops punches past them onto the face."},
{"id":"half-guard-strikes","name":"Strikes from top half guard","desc":"{S} pins {O} flat with shoulder pressure in half guard and lands short punches and elbows with the free arm."},
{"id":"side-control-elbows","name":"Elbows from side control","pose":"prone/supine/flank/attached","desc":"{S} isolates {O}'s near arm and drops elbows and short punches onto {O}'s head from side control."},
{"id":"side-control-knees","name":"Knees to the body from side control","tier":2,"pose":"prone/supine/flank/attached","legal":"To the body only: a knee to the head of a grounded opponent is a foul.","desc":"{S} drives knees into {O}'s ribs from side control."},
{"id":"kob-strikes","name":"Punches from knee on belly","tier":2,"pose":"kneel/supine/flank/attached","desc":"{S} punches straight down at {O}'s face from knee on belly, with full reach and the option to stand away."},
{"id":"mount-strikes","name":"Ground-and-pound from mount","desc":"{S} sits up in mount and rains punches and elbows on {O}'s head."},
{"id":"mount-strikes.cover-bridge","name":"Cover, hug and bridge","desc":"{S} (underneath) covers the head with the forearms, hugs {O}'s waist or traps an arm when {O} posts, and bridges."},
{"id":"back-strikes","name":"Punches from back control","pose":"sit/sit/behind/attached","legal":"The side of the head is a legal target; the back of the head and the neck are not.","desc":"{S} punches around the side of {O}'s head from the back, to make {O} move the hands and open the neck."},
{"id":"flattened-strikes","name":"Punches to a flattened opponent","pose":"prone/prone/behind/attached","legal":"The side of the head is a legal target; the back of the head and the neck are not.","desc":"{S} strikes the side of the head of {O}, who lies belly-down under back mount. A stoppage is close."},
{"id":"turtle-strikes","name":"Strikes to the turtle","pose":"kneel/quad/behind/attached","legal":"The side of the head is a legal target; the back of the head and the neck are not.","desc":"{S} punches the side of {O}'s head and body around the arms while riding the turtle."},
{"id":"turtle-knees","name":"Knees to the body of the turtle","tier":2,"pose":"kneel/quad/flank/attached","legal":"To the body only: a knee to the head of a grounded opponent is a foul.","desc":"{S} drives knees into the ribs of the turtled {O}."},
{"id":"crucifix-strikes","name":"Strikes from the crucifix","tier":2,"pose":"sit/supine/behind/attached","desc":"{S} lands unanswered punches and elbows on {O}, whose arms are both trapped."},
{"id":"dive-punch","name":"Diving punch","tier":2,"pose":"stand/supine/front/apart","desc":"{S}, standing over the downed {O}, throws {O}'s legs aside and dives in behind a punch."},
{"id":"leg-kick-downed","name":"Kick the legs of a downed opponent","pose":"stand/supine/front/apart","legal":"Kicks to the legs and body of a grounded opponent are legal. Kicks to the head and stomps are fouls.","desc":"{S}, standing, kicks the thighs and calves of {O}, who is on the back."},
{"id":"let-up","name":"Step back and let them stand","pose":"stand/supine/front/apart","desc":"{S}, standing over the downed {O}, backs away so that {O} has to stand up, or the referee tells {O} to."}
]);

MMA.load("nodes", {"stage":"ground","group":"strikes-bottom","kind":"action","tier":2,"pose":"supine/stand/front/apart"}, [
{"id":"upkick","name":"Upkick","tier":1,"legal":"Legal while the opponent is standing. A kick to the head becomes a foul once the opponent is grounded (anything other than hands and feet on the mat).","desc":"{S}, on the back, kicks a heel up into the face or body of {O}, who is standing or bending over to strike."},
{"id":"kick-knees-downed","name":"Kick the knees from the back","desc":"{S}, on the back, stomps or push-kicks the knees and thighs of the standing {O} to keep {O} away."},
{"id":"bottom-elbows","name":"Elbows from the bottom","pose":"supine/kneel/front/attached","desc":"{S} throws short elbows at {O}'s head from closed or half guard while holding {O}'s posture down."},
{"id":"bottom-punches","name":"Punches and hammerfists from the bottom","tier":3,"pose":"supine/kneel/front/attached","desc":"{S} punches up from guard at {O}'s face or hammerfists the side of the head. Little power, but scores and annoys."}
]);
