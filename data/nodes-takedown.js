// {S} = the fighter attempting the takedown. Children are either a later stage ("Finish: …", still {S}) or a defense, where the text says "(defending)".

MMA.load("nodes", {"stage":"takedown","group":"defense","kind":"action","tier":1,"pose":"stand/crouch/front/clinch"}, [
{"id":"sprawl","name":"Sprawl","desc":"{S} throws both legs back and drops the hips onto {O}'s shoulders and head, breaking {O}'s grip on the legs and flattening {O}."},
{"id":"down-block","name":"Down-block and side-step","aliases":["stuff the shot"],"desc":"{S} drops a forearm or both hands onto {O}'s shoulders or head as {O} shoots and steps off the line, so {O} never reaches the legs."},
{"id":"underhook-stop","name":"Underhooks to stop the shot","desc":"{S} catches {O} under both arms on the way in and lifts {O} back up to a standing clinch."},
{"id":"whizzer-defense","name":"Whizzer and hip in","desc":"{S} overhooks {O}'s near arm, drives the hip into {O} and pushes {O}'s head down or away with the free hand."},
{"id":"crossface","name":"Cross-face","tier":2,"desc":"{S} drives a forearm across {O}'s face toward the far shoulder, turning the head away from the legs and breaking the drive."},
{"id":"limp-leg","name":"Limp leg","tier":2,"desc":"{S} relaxes the held leg, turns the knee toward the mat and kicks the foot back out of {O}'s grip."},
{"id":"knee-intercept","name":"Intercepting knee","tier":2,"pose":"stand/crouch/front/punch","desc":"{S} drives a knee up the centre into {O}'s lowering head as {O} changes level."},
{"id":"uppercut-intercept","name":"Intercepting uppercut","tier":2,"pose":"stand/crouch/front/punch","desc":"{S} throws a rear uppercut into {O}'s face as {O} dips for the legs."},
{"id":"cage-base","name":"Wide base on the cage","pose":"stand/crouch/front/clinch","desc":"{S}, back on the fence, spreads the feet wide, sinks the hips and digs underhooks so {O} can neither lift nor pull the legs together."},
{"id":"trip-step-out","name":"Step out of the trip","tier":2,"pose":"stand/stand/front/clinch","desc":"{S} lifts the attacked leg over or back out of {O}'s hooking leg and plants it wide."},
{"id":"hip-block","name":"Block the throw with the hips","tier":2,"pose":"stand/stand/front/clinch","desc":"{S} drops the hips low and forward against {O}'s back or side so {O} cannot load {S} onto the hip."}
]);

MMA.load("nodes", {"stage":"takedown","group":"legs","kind":"action","tier":1,"pose":"crouch/stand/front/clinch"}, [
{"id":"double-leg","name":"Double leg (entry)","desc":"{S} changes level, steps deep between {O}'s feet and wraps both legs behind the knees, head on the outside of {O}'s hip and shoulder in the belly."},
{"id":"double-leg.drive","same":true,"name":"Finish: drive through","aliases":["blast double"],"desc":"{S} keeps running forward through {O}'s hips until {O} lands on the back."},
{"id":"double-leg.turn-corner","same":true,"name":"Finish: turn the corner","desc":"{S} drives the head into {O}'s ribs, steps the outside leg up and around, and tips {O} sideways over the far leg."},
{"id":"double-leg.lift","same":true,"name":"Finish: lift and dump","legal":"Legal: a throw or slam with an arc is legal even if the opponent lands high on the shoulders. Driving the opponent straight down head-first (spiking) is a foul.","desc":"{S} brings the hips in under {O}, lifts both of {O}'s feet off the mat and turns {O} down, or slams."},
{"id":"double-leg.trip","same":true,"name":"Finish: add a trip","tier":2,"desc":"{S} hooks a leg behind one of {O}'s legs while driving, removing {O}'s last post."},
{"id":"double-leg.pancake","name":"Pancake","tier":3,"desc":"{S} (defending) sinks overhooks on both of {O}'s arms as {O} shoots, sags and throws {O} sideways onto the back."},

{"id":"single-leg","kind":"position","name":"Single leg (standing)","desc":"{S} hugs one of {O}'s legs with the hands locked behind the knee, the leg pinched between {S}'s thighs and the head against {O}'s chest. {O} hops on the other leg."},
{"id":"single-leg.run-the-pipe","same":true,"name":"Finish: run the pipe","desc":"{S} steps backward in a circle while driving the chest and shoulder down on {O}'s thigh, sitting {O} on the mat."},
{"id":"single-leg.lift-sweep","same":true,"name":"Finish: lift high and sweep","aliases":["treetop"],"desc":"{S} raises the captured leg to hip or shoulder height and kicks {O}'s standing foot away."},
{"id":"single-leg.switch-double","same":true,"name":"Finish: switch to the double","desc":"{S} lets go toward {O}'s far leg, grabs it and drives across."},
{"id":"single-leg.dump","same":true,"name":"Finish: turn and dump","tier":2,"desc":"{S} pulls the leg in one direction and pushes {O}'s upper body in the other, turning {O} to the mat."},
{"id":"single-leg.frame-hop","name":"Push the head and hop","desc":"{S} (defending) posts a hand on {O}'s head, pushing it down and to the outside, and hops to keep the hips away."},
{"id":"single-leg.foot-between","name":"Hide the foot between the legs","tier":2,"desc":"{S} (defending) hooks the captured foot behind {O}'s thigh so the leg cannot be lifted, and squares the hips to {O}."},
{"id":"single-leg.kimura-counter","name":"Kimura grip counter","tier":2,"desc":"{S} (defending) figure-fours {O}'s near arm where it wraps the leg and uses it to pry free or to roll {O}."},
{"id":"single-leg.elbows","name":"Elbows while balancing","tier":2,"legal":"The side of the head is a legal target; the back of the head and the neck are not.","desc":"{S} (defending) strikes the side of {O}'s head with short elbows and punches while {O}'s hands are busy with the leg."},

{"id":"single-leg-knees","kind":"position","name":"Single leg stalled on the knees","pose":"kneel/stand/front/attached","desc":"{S} is on one or both knees hugging one of {O}'s legs after a shot that did not finish. {O} stands above with the hips back, a whizzer or a hand on {S}'s head."},
{"id":"single-leg-knees.build-up","same":true,"name":"Build up to the feet","desc":"{S} posts a foot, keeps the head up against {O}'s ribs and stands with the leg, arriving in the standing single leg."},
{"id":"single-leg-knees.turn-corner","same":true,"name":"Finish: turn the corner on the knees","tier":2,"desc":"{S} drives across behind {O}'s knee, circling on the knees toward {O}'s back until {O} sits."},

{"id":"high-crotch","name":"High crotch","tier":2,"aliases":["head-outside single"],"desc":"{S} shoots with the head outside {O}'s hip and the inside hand high between {O}'s legs, hugging the upper thigh."},
{"id":"high-crotch.lift","same":true,"name":"Finish: lift and turn","desc":"{S} stands up under {O}'s hips, lifts and turns {O} to the mat, or changes to a double leg."},
{"id":"low-single","name":"Low single","tier":2,"aliases":["sweep single to the ankle"],"desc":"{S} drops to the knees from far out and catches {O}'s lead heel, driving a shoulder into the shin."},
{"id":"low-single.kick-back","name":"Kick the foot back","desc":"{S} (defending) kicks the caught foot straight back and drops the hips onto {O}'s back."},
{"id":"ankle-pick","name":"Ankle pick","tier":2,"desc":"{S} pulls {O}'s head down over the lead foot with a collar tie, snatches that ankle with the other hand and drives forward."},
{"id":"snatch-single","name":"Snatch single","tier":2,"desc":"{S} reaches down from standing and scoops {O}'s lead leg up to the chest without dropping a knee to the mat."},
{"id":"knee-tap","name":"Knee tap","tier":2,"desc":"{S} drives forward behind an underhook and blocks {O}'s far knee from the outside with the free hand, tipping {O} over it."},
{"id":"fireman-carry","name":"Fireman's carry","tier":3,"aliases":["kata guruma"],"desc":"{S} controls an arm, drops under {O}'s centre and loads {O} across the shoulders, dumping {O} to the side."}
]);

MMA.load("nodes", {"stage":"takedown","group":"go-behinds","kind":"action","tier":2,"pose":"stand/stand/front/clinch"}, [
{"id":"snap-down","name":"Snap-down","tier":1,"desc":"{S} jerks {O}'s head down and forward from a collar tie so {O}'s hands touch the mat."},
{"id":"snap-down.post-circle","name":"Post and circle","desc":"{S} (defending) posts the hands, keeps the head up and circles to face {O} before a front headlock closes."},
{"id":"arm-drag","name":"Arm drag","tier":1,"desc":"{S} pulls {O}'s arm across {O}'s own body by the triceps and steps past the shoulder toward the back."},
{"id":"arm-drag.square-up","name":"Square back up","desc":"{S} (defending) pulls the elbow back and turns the hips to face {O} again."},
{"id":"duck-under","name":"Duck-under","desc":"{S} lifts {O}'s elbow, drops level and passes the head under that arm to come out behind {O}."},
{"id":"duck-under.clamp","name":"Clamp the arm and turn","tier":3,"desc":"{S} (defending) clamps the arm down on {O}'s neck as the head passes and turns to face."},
{"id":"slide-by","name":"Slide-by","tier":3,"desc":"{S} bumps {O}'s elbow up from a collar-and-elbow tie and slides past the arm to {O}'s back."}
]);

MMA.load("nodes", {"stage":"takedown","group":"upper-body","kind":"action","tier":2,"pose":"stand/stand/front/clinch"}, [
{"id":"body-lock-takedown","name":"Body-lock takedown","tier":1,"aliases":["bear-hug takedown"],"desc":"{S} squeezes the body lock low on {O}'s hips, steps to the side and bends {O} backward over the lock."},
{"id":"outside-trip","name":"Outside trip","tier":1,"aliases":["kosoto gake"],"desc":"{S} hooks a leg behind {O}'s leg from the outside and drives chest to chest over it."},
{"id":"inside-trip","name":"Inside trip","tier":1,"aliases":["ouchi gari"],"desc":"{S} steps between {O}'s legs, hooks one from the inside and pushes {O} backward over it."},
{"id":"osoto-gari","name":"Major outer reap","tier":3,"aliases":["osoto gari"],"desc":"{S} steps beside {O}, breaks {O}'s balance backward onto one heel and reaps that leg away with a backward swing of the own leg."},
{"id":"hip-throw","name":"Hip throw","aliases":["o goshi"],"desc":"{S} steps in front of {O} with an underhook or waist grip, loads {O} onto the hip and rotates {O} over to the mat."},
{"id":"harai-goshi","name":"Sweeping hip throw","tier":3,"aliases":["harai goshi"],"desc":"{S} turns in as for a hip throw and sweeps the outside of {O}'s legs away with a straight leg."},
{"id":"uchi-mata","name":"Inner-thigh throw","aliases":["uchi mata"],"desc":"{S} turns in with an overhook or underhook and sweeps a leg up between {O}'s legs, lifting the inner thigh. The classic answer to a single leg when holding a whizzer."},
{"id":"headlock-throw","name":"Headlock throw","aliases":["koshi guruma","head-and-arm throw"],"desc":"{S} wraps {O}'s head and arm, turns the hips through and throws {O} over, landing in the scarf hold. A miss gives {O} the back."},
{"id":"seoi-nage","name":"Shoulder throw","tier":3,"aliases":["ippon seoi nage"],"desc":"{S} turns the back to {O} under {O}'s arm, clamps that arm on the shoulder and throws {O} forward over it."},
{"id":"lateral-drop","name":"Lateral drop","desc":"{S} holds an overhook and an underhook as {O} pushes in, then falls to the side and turns, throwing {O} over onto the back."},
{"id":"foot-sweep","name":"Foot sweep","aliases":["de ashi barai","sasae"],"desc":"{S} sweeps {O}'s foot away with the sole at the moment {O} steps or takes the weight off it."},
{"id":"thai-dump","name":"Clinch dump","aliases":["Muay Thai sweep"],"desc":"{S} twists {O}'s upper body from the clinch while kicking or blocking a leg, dropping {O} to the mat while {S} stays standing."},
{"id":"mat-return","name":"Mat return","tier":1,"pose":"stand/stand/behind/clinch","desc":"{S} lifts {O} from the rear body lock, hips under {O}'s hips, and returns {O} to the mat face-down or onto a hip."},
{"id":"rear-foot-block","name":"Forward trip from behind","pose":"stand/stand/behind/clinch","desc":"{S}, holding the rear body lock, plants a foot in front of {O}'s ankle and drives {O} forward over it. {O} falls face-down with {S} on the back."},
{"id":"rear-trip","name":"Rear trip","pose":"stand/stand/behind/clinch","aliases":["tani otoshi","valley drop"],"desc":"{S} sits back and to the side from the rear body lock with a leg blocking behind {O}'s heels, pulling {O} down over it."},
{"id":"suplex","name":"Suplex","pose":"stand/air/behind/clinch","aliases":["German suplex"],"legal":"Legal: a throw or slam with an arc is legal even if the opponent lands high on the shoulders. Driving the opponent straight down head-first (spiking) is a foul.","desc":"{S} lifts {O} from the rear body lock, arches backward and throws {O} overhead or to the side."},
{"id":"belly-to-belly-suplex","name":"Belly-to-belly suplex","tier":3,"pose":"stand/air/front/clinch","legal":"Legal: a throw or slam with an arc is legal even if the opponent lands high on the shoulders. Driving the opponent straight down head-first (spiking) is a foul.","desc":"{S} lifts {O} from a front body lock, arches and turns in the air to land on top."}
]);

MMA.load("nodes", {"stage":"takedown","group":"kick-catch","kind":"action","tier":2,"pose":"stand/stand/front/clinch"}, [
{"id":"kick-catch-sweep","name":"Sweep the standing leg","tier":1,"desc":"{S} holds {O}'s caught leg high and kicks or sweeps {O}'s standing foot away."},
{"id":"kick-catch-drive","name":"Run them back and dump","desc":"{S} walks {O} backward on one leg faster than {O} can hop and tips {O} over onto the back."},
{"id":"kick-catch-throw","name":"Throw the leg across","desc":"{S} swings {O}'s caught leg across in front of the own body and lets go. {O} spins and lands turned sideways or with the back to {S}."},
{"id":"kick-catch-single","name":"Convert to a single leg","desc":"{S} lowers the caught leg into a single-leg grip between the thighs."}
]);

MMA.load("nodes", {"stage":"takedown","group":"cage","kind":"action","tier":1,"pose":"crouch/stand/front/clinch"}, [
{"id":"cage-double","name":"Double leg on the cage","desc":"{S} pins {O} to the fence with the head in the chest, locks the hands behind both knees, pulls the legs together and lifts or turns {O} down."},
{"id":"cage-single","name":"Single leg on the cage","tier":2,"desc":"{S} holds one of {O}'s legs with {O}'s back on the fence, pulls the leg away from the fence and blocks or sweeps the other foot."},
{"id":"cage-body-lock-trip","name":"Body lock and trip off the cage","tier":2,"pose":"stand/stand/front/clinch","desc":"{S} holds a body lock with {O} on the fence, drags {O} off it sideways and trips the near leg."}
]);

MMA.load("nodes", {"stage":"takedown","group":"sacrifice","kind":"action","tier":3,"pose":"sit/stand/front/attached"}, [
{"id":"guard-pull","name":"Guard pull","tier":2,"desc":"{S} grips {O}, sits down and pulls {O} into the guard, giving up top position on purpose."},
{"id":"jump-guard","name":"Jump guard","pose":"air/stand/front/attached","desc":"{S} jumps and locks the legs around {O}'s waist while holding the head. {O} is carrying {S}'s weight standing."},
{"id":"jump-guillotine","name":"Jumping guillotine","pose":"air/stand/front/attached","desc":"{S} wraps {O}'s neck from standing and jumps to closed guard to add body weight to the choke."},
{"id":"flying-armbar","name":"Flying armbar","pose":"air/stand/front/attached","desc":"{S} holds {O}'s arm, jumps, swings a leg over {O}'s head and hangs on the arm with the whole body."},
{"id":"flying-triangle","name":"Flying triangle","pose":"air/stand/front/attached","desc":"{S} controls an arm and the head, jumps and throws the legs around {O}'s neck and one arm."},
{"id":"imanari-roll","name":"Imanari roll","pose":"invert/stand/front/attached","desc":"{S} dives under {O}'s lead leg with a shoulder roll and comes up with the legs wrapped around it."},
{"id":"rolling-kneebar","name":"Rolling kneebar entry","pose":"invert/stand/front/attached","desc":"{S} dives between or beside {O}'s legs from the front with a forward shoulder roll and comes up hugging one of {O}'s legs, hips above the knee."},
{"id":"victor-roll","name":"Rolling kneebar from the rear body lock","pose":"invert/stand/ahead/attached","aliases":["Victor roll"],"desc":"{S}, held in a rear body lock, steps a leg outside one of {O}'s legs and somersaults forward so that leg is caught between {S}'s legs, coming up on a kneebar."},
{"id":"scissor-takedown","name":"Scissor takedown","pose":"air/stand/flank/attached","aliases":["kani basami","flying scissors"],"legal":"Not listed as a foul under the Unified Rules of MMA, but banned in judo and most grappling rule sets because of knee injuries.","desc":"{S} posts a hand, jumps and scissors {O} between the legs, one across the hips in front and one behind the knees."},
{"id":"sumi-gaeshi","name":"Sacrifice throw","pose":"supine/stand/front/attached","aliases":["sumi gaeshi"],"desc":"{S} drops under {O} holding an overhook or front headlock, puts a butterfly hook inside {O}'s thigh and lifts {O} overhead."}
]);
