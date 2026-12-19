// Children (dotted ids) are responses by the OTHER fighter: in a child, {S} is the one defending and {O} is the one who threw the strike.

MMA.load("nodes", {"stage":"striking","group":"kicks","kind":"action","tier":1,"pose":"stand/stand/front/kick"}, [
{"id":"low-kick","name":"Low kick (outside thigh)","aliases":["leg kick","outside low kick"],"desc":"{S} swings a shin into the outside of {O}'s lead thigh: the rear leg in closed stance, the lead leg in open stance. Accumulates: a few clean ones slow {O}'s movement."},
{"id":"low-kick.check","name":"Check the low kick","desc":"{S} lifts the lead knee and turns it outward so the kick lands on the hard upper shin instead of the thigh."},
{"id":"low-kick.withdraw","name":"Pull the leg back","tier":2,"desc":"{S} slides the lead foot back so the kick swings through air, leaving {O} turned sideways."},
{"id":"low-kick.catch","name":"Scoop and catch the low kick","tier":2,"desc":"{S} takes the kick on the thigh and scoops the leg up behind the knee, keeping hold of it."},

{"id":"inside-low-kick","name":"Inside low kick","tier":2,"desc":"{S} kicks the inside of {O}'s lead thigh, with the lead leg in closed stance or the rear leg in open stance. Knocks the lead leg outward and breaks {O}'s stance."},
{"id":"inside-low-kick.check","name":"Check inward","desc":"{S} lifts the lead leg and turns the knee inward so shin meets shin."},

{"id":"calf-kick","name":"Calf kick","desc":"{S} kicks low into the outside of {O}'s lead calf just below the knee. Two or three clean ones can deaden the leg."},
{"id":"calf-kick.check","name":"Check with the shin","desc":"{S} lifts the heel and turns the knee out so the kick meets the upper shin bone, which can hurt the kicker."},
{"id":"calf-kick.withdraw","name":"Take the leg away","desc":"{S} steps the lead leg back so the target is gone. Switching stance (its own node) also removes it, and changes the stance matchup."},

{"id":"body-kick","name":"Body kick","aliases":["middle kick","rear round kick to the body"],"desc":"{S} swings the rear shin into {O}'s ribs or arm. In open stance it lands on the open side, into the belly; a southpaw's rear (left) kick lands on the liver."},
{"id":"body-kick.check","name":"High check","desc":"{S} raises the knee to meet the elbow, taking the kick on the shin and forearm."},
{"id":"body-kick.arm-block","name":"Block on the arms","tier":2,"desc":"{S} takes the kick on both forearms held tight to the ribs. Repeated, this damages the arms."},
{"id":"body-kick.catch","name":"Catch the body kick","desc":"{S} absorbs the kick on the ribs and wraps the leg under the armpit."},
{"id":"body-kick.teep-intercept","name":"Teep the hip","tier":3,"desc":"{S} pushes {O}'s hip or standing thigh with a teep as the kick chambers, knocking {O} off balance."},
{"id":"body-kick.cut-kick","name":"Kick out the standing leg","tier":3,"aliases":["cut kick"],"desc":"{S} leans away from the kick and low-kicks the back of {O}'s standing leg while {O} is on one foot, dropping {O} to the mat."},

{"id":"switch-kick","name":"Switch kick","tier":2,"aliases":["lead round kick"],"desc":"{S} switches the feet in a quick hop and throws the former lead leg as a round kick to the body or head. For an orthodox fighter this is the left leg, the one that reaches the liver."},
{"id":"switch-kick.catch","name":"Catch the switch kick","desc":"{S} absorbs the kick and wraps the leg under the armpit."},

{"id":"head-kick","name":"Head kick","aliases":["high kick","rear high round kick"],"desc":"{S} swings the rear shin or instep up at {O}'s neck or jaw."},
{"id":"head-kick.block","name":"Block the head kick","desc":"{S} raises the forearm and glove on the kick's side to cover the head, the other hand reinforcing across the face."},
{"id":"head-kick.step-in","name":"Step inside the kick","tier":2,"desc":"{S} steps forward inside the arc so only {O}'s thigh arrives, then punches or dumps {O}, who is on one leg."},

{"id":"question-mark-kick","name":"Question-mark kick","tier":2,"aliases":["Brazilian kick"],"desc":"{S} chambers the knee as for a low or body kick, then turns the hip over and snaps the foot up to {O}'s head."},
{"id":"question-mark-kick.guard-high","name":"Keep the hand up","desc":"{S} keeps the glove on that side glued to the head instead of dropping it for the faked low line."},

{"id":"teep","name":"Teep","aliases":["push kick","lead front push kick"],"desc":"{S} lifts the lead knee and thrusts the ball of the foot into {O}'s belly or hip to stop {O}'s advance or push {O} back."},
{"id":"teep.scoop","name":"Scoop the teep aside","desc":"{S} sweeps the foot past the body with one hand, turning {O} sideways and exposing {O}'s back and standing leg."},
{"id":"teep.catch","name":"Catch the teep","desc":"{S} cups the heel with both hands or underhooks the ankle and keeps the leg."},
{"id":"teep.hips-back","name":"Pull the hips back","tier":2,"desc":"{S} sucks the hips back so the teep falls short and {O}'s foot lands forward."},

{"id":"rear-teep","name":"Rear push kick","tier":2,"desc":"{S} drives the rear foot straight into {O}'s midsection. Slower than the lead teep but moves {O} much further."},
{"id":"teep-face","name":"Teep to the face","tier":2,"desc":"{S} push-kicks the sole of the foot into {O}'s face or chest, usually when {O} leans forward."},

{"id":"front-kick","name":"Front snap kick","tier":2,"aliases":["mae geri"],"desc":"{S} snaps the ball of the foot up the centre line into {O}'s liver, solar plexus or chin. Hard to see because it rises straight between the arms."},
{"id":"front-kick.parry-down","name":"Parry down","desc":"{S} knocks the rising shin downward or sideways with a forearm."},

{"id":"side-kick","name":"Side kick to the body","tier":2,"desc":"{S} turns side-on, chambers the knee and thrusts the heel into {O}'s ribs or belly."},
{"id":"side-kick.catch","name":"Catch the side kick","desc":"{S} absorbs the heel on the forearms and wraps the leg."},

{"id":"oblique-kick","name":"Oblique kick","tier":2,"aliases":["low-line side kick","stop kick","knee stomp"],"desc":"{S} stomps the sole, foot turned outward, into the front of {O}'s lead thigh or knee. Stops {O}'s forward step and strains the knee."},
{"id":"oblique-kick.lift-leg","name":"Lift or withdraw the leg","desc":"{S} takes the weight off the lead leg or pulls it back so the stomp meets a bent, unloaded leg."},

{"id":"axe-kick","name":"Axe kick","tier":3,"desc":"{S} swings the straight leg up past {O}'s head and chops the heel down onto the face or collarbone."},
{"id":"crescent-kick","name":"Crescent kick","tier":3,"desc":"{S} swings the straight leg in an arc so the inner or outer edge of the foot slaps {O}'s head or knocks a hand down."},
{"id":"hook-kick","name":"Lead hook kick","tier":3,"desc":"{S} throws the lead leg past {O}'s head as if missing with a side kick, then whips the heel back into it."}
]);

MMA.load("nodes", {"stage":"striking","group":"knees-elbows","kind":"action","tier":2,"pose":"stand/stand/front/punch"}, [
{"id":"step-in-knee","name":"Step-in knee","desc":"{S} steps forward and drives the rear knee straight into {O}'s body, hands posting on {O}'s shoulders or head."},
{"id":"step-in-knee.frame","name":"Stiff-arm the hips","desc":"{S} straightens the arms into {O}'s hips or chest so the knee cannot reach."},
{"id":"elbow-horizontal","name":"Horizontal elbow","aliases":["sok tad"],"desc":"{S} steps into punching range and swings the elbow across, parallel to the floor, at {O}'s jaw or brow. Cuts easily."},
{"id":"elbow-horizontal.forearm-block","name":"Forearm block","desc":"{S} raises the forearm tight to the head and takes the elbow on it."},
{"id":"elbow-up","name":"Upward elbow","aliases":["uppercut elbow","sok ngat"],"desc":"{S} drives the point of the elbow up the centre between {O}'s gloves, like an uppercut."},
{"id":"elbow-down","name":"Downward diagonal elbow","aliases":["slashing elbow","sok ti"],"desc":"{S} chops the elbow down diagonally over {O}'s guard onto the brow or nose."},
{"id":"elbow-shield","name":"Intercepting elbow","tier":3,"aliases":["elbow shield"],"desc":"{S} points the lead elbow at {O}'s incoming punch or head so that {O} runs onto it."}
]);

MMA.load("nodes", {"stage":"striking","group":"spinning-flying","kind":"action","tier":2,"pose":"stand/stand/front/kick"}, [
{"id":"jam-the-spin","name":"Jam the spin and get behind","desc":"{S} steps in close the moment {O} turns the back to spin. The strike is smothered and {S} arrives at {O}'s back. Works against every spinning attack."},
{"id":"spinning-backfist","name":"Spinning backfist","pose":"stand/stand/front/punch","desc":"{S} spins through the back and whips the back of the fist or forearm at {O}'s head."},
{"id":"spinning-elbow","name":"Spinning back elbow","pose":"stand/stand/front/punch","desc":"{S} spins through the back and drives the point of the rear elbow at {O}'s head. Shorter range than the backfist, heavier."},
{"id":"spinning-back-kick","name":"Spinning back kick","aliases":["ushiro geri"],"desc":"{S} turns the back and thrusts the heel straight backward into {O}'s liver or solar plexus."},
{"id":"wheel-kick","name":"Spinning heel kick","aliases":["wheel kick","spinning hook kick"],"desc":"{S} spins and swings the nearly straight leg so the heel arcs into {O}'s head."},
{"id":"wheel-kick.block","name":"High block","desc":"{S} raises both arms on that side and steps in so the calf, not the heel, lands."},
{"id":"superman-punch","name":"Superman punch","pose":"air/stand/front/punch","desc":"{S} fakes a rear kick, throws that leg backward instead and launches the rear hand at {O}'s head while in the air."},
{"id":"flying-knee","name":"Flying knee","pose":"air/stand/front/punch","desc":"{S} jumps forward and drives a knee at {O}'s chin or chest, often as {O} ducks or backs into the fence."},
{"id":"flying-knee.catch-dump","name":"Catch in the air and dump","desc":"{S} wraps {O}'s body or leg in mid-air and puts {O} on the mat."},
{"id":"tornado-kick","name":"Tornado kick","tier":3,"desc":"{S} spins 360 degrees with a jump and throws a round kick with the second leg."},
{"id":"jumping-switch-kick","name":"Jumping switch kick","tier":3,"desc":"{S} jumps, switches the legs in the air and kicks {O}'s head with the former lead leg."},
{"id":"jumping-front-kick","name":"Jumping front kick","tier":3,"aliases":["crane kick"],"desc":"{S} lifts one knee as a feint, jumps and snaps the other foot up into {O}'s chin."},
{"id":"cage-kick","name":"Kick off the cage","tier":3,"aliases":["Showtime kick"],"desc":"{S} runs at the fence, pushes off it with one foot and throws a kick or punch at {O} from the air."},
{"id":"rolling-thunder","name":"Rolling thunder","tier":3,"desc":"{S} dives into a forward roll and brings the heel down on {O}'s head or shoulder."},
{"id":"cartwheel-kick","name":"Cartwheel kick","tier":3,"desc":"{S} throws a cartwheel and lets a shin or heel crash down onto {O}."}
]);
