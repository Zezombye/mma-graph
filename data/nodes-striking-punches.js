// Children (dotted ids) are responses by the OTHER fighter: in a child, {S} is the one defending and {O} is the one who threw the punch.

MMA.load("nodes", {"stage":"striking","group":"punches","kind":"action","tier":1,"pose":"stand/stand/front/punch"}, [
{"id":"jab","name":"Jab","aliases":["lead straight","1"],"desc":"{S} snaps the lead hand straight at {O}'s head and pulls it straight back. The fastest and longest punch: measures distance, blinds, and sets up everything else."},
{"id":"jab.slip-outside","name":"Slip outside the jab","desc":"{S} moves the head just outside {O}'s jabbing arm so the punch passes over the shoulder. The safe side: away from {O}'s rear hand."},
{"id":"jab.slip-inside","name":"Slip inside the jab","tier":2,"desc":"{S} moves the head to the inside of the jab, toward {O}'s rear hand. Sets up short counters but puts the head in the path of {O}'s cross."},
{"id":"jab.parry","name":"Parry the jab","desc":"{S} taps the jab down or across with the rear palm using a small motion, and can answer at once with either hand."},
{"id":"jab.catch","name":"Catch the jab","desc":"{S} holds the rear glove open in front of the chin and absorbs the jab in the palm, keeping the eyes on {O}."},
{"id":"jab.pull","name":"Pull back from the jab","tier":2,"aliases":["pull counter"],"desc":"{S} leans the upper body back over the rear leg so the jab falls an inch short, then springs back in with a rear straight."},
{"id":"jab.cross-counter","name":"Cross counter over the jab","tier":2,"desc":"{S} slips so that the jab passes over the rear shoulder and throws the rear hand over {O}'s extended arm in the same beat. In closed stance this is the inside slip, toward {O}'s rear hand; in open stance it is the outside slip."},
{"id":"jab.counter-jab","name":"Simultaneous counter jab","tier":2,"desc":"{S} jabs at the same time with the head off the centre line, so {S}'s jab lands and {O}'s slides past the ear."},
{"id":"jab.duck-shoot","name":"Duck under the jab and shoot","tier":2,"desc":"{S} changes level under the jab straight into a leg attack while {O}'s lead hand is away from the hips."},
{"id":"jab.low-kick","name":"Low kick under the jab","tier":2,"desc":"{S} leans the head away and kicks {O}'s lead leg, which carries {O}'s weight during the jab and cannot be lifted to check."},

{"id":"jab-body","name":"Body jab","tier":2,"desc":"{S} drops level and jabs into {O}'s solar plexus with the head off the centre line. Lowers {O}'s guard for the next punch upstairs."},
{"id":"jab-body.counter-over","name":"Punch over the top","desc":"{S} throws a rear uppercut or hook at {O}'s head, which has come down and forward to reach the body."},

{"id":"cross","name":"Cross","aliases":["rear straight","straight right","2"],"desc":"{S} drives the rear hand straight down the centre line with hip and shoulder rotation. The main power punch; leaves {S} square to {O} for an instant."},
{"id":"cross.slip-outside","name":"Slip outside the cross","desc":"{S} moves the head outside {O}'s rear arm so the cross passes over the shoulder. Loads {S}'s lead hook and lead body shot."},
{"id":"cross.slip-inside","name":"Slip inside the cross","tier":2,"desc":"{S} moves the head to the inside of the cross, toward {O}'s lead hand. Loads {S}'s rear hand but sits in the path of {O}'s lead hook."},
{"id":"cross.parry","name":"Parry the cross","desc":"{S} deflects the cross inward with the lead hand in a small motion. {O}'s arm is carried across {O}'s own body, which turns {O} and opens a counter."},
{"id":"cross.block","name":"Block the cross on the glove","desc":"{S} takes the cross on the lead glove held tight against the cheek or forehead, chin down. Nothing is redirected: {O} stays balanced, and through small MMA gloves part of the impact still arrives."},
{"id":"cross.shoulder-roll","name":"Shoulder roll","tier":2,"desc":"{S} turns the lead shoulder in and up so the cross glances off it, chin tucked behind the shoulder, rear hand cocked to answer."},
{"id":"cross.pull","name":"Pull back from the cross","tier":2,"desc":"{S} leans back out of reach; {O}, over-extended on the rear hand, is open to a counter down the middle."},
{"id":"cross.duck-shoot","name":"Duck under the cross and shoot","desc":"{S} changes level as the cross extends and drives into a double leg. {O}'s weight is coming forward and both hands are high."},
{"id":"cross.hook-counter","name":"Slip and lead-hook counter","tier":2,"desc":"{S} slips outside the cross and lands the lead hook around {O}'s extended arm onto the jaw."},

{"id":"cross-body","name":"Cross to the body","tier":2,"desc":"{S} bends the knees and drives the rear straight into {O}'s solar plexus or ribs."},
{"id":"cross-body.hook-counter","name":"Hook over the top","desc":"{S} lands a lead hook on {O}'s head, which has dropped to {S}'s chest height with the rear hand away from the chin."},

{"id":"lead-hook","name":"Lead hook","aliases":["left hook","3"],"desc":"{S} swings the lead arm, bent about 90 degrees with the elbow up, horizontally into the side of {O}'s jaw while turning the lead hip and foot."},
{"id":"lead-hook.block","name":"Block the hook","desc":"{S} presses the rear glove to the temple with the elbow pointing down, like answering a phone, and takes the hook on the forearm."},
{"id":"lead-hook.roll-under","name":"Roll under the hook","aliases":["bob and weave"],"desc":"{S} bends the knees and passes the head under the hook in a U shape, coming up on the other side loaded to counter."},
{"id":"lead-hook.inside-straight","name":"Straight punch inside the hook","tier":2,"desc":"{S} fires a straight punch down the centre, which travels a shorter path and lands before the wider hook."},
{"id":"lead-hook.duck-shoot","name":"Duck under the hook and shoot","tier":2,"desc":"{S} drops under the hook into a takedown; {O}'s arm is already over {S}'s back."},

{"id":"rear-hook","name":"Rear hook","tier":2,"desc":"{S} throws a hook with the rear hand, usually after a jab or lead hook has turned {O}'s head. More power than the lead hook, longer path."},
{"id":"rear-hook.block","name":"Block the rear hook","desc":"{S} presses the lead glove to the temple, elbow down, and takes the hook on the forearm."},
{"id":"rear-hook.roll-under","name":"Roll under the rear hook","desc":"{S} weaves under the punch toward {O}'s rear side and comes up outside {O}'s shoulder."},
{"id":"rear-hook.inside-jab","name":"Jab inside the rear hook","desc":"{S} sticks a straight lead hand down the middle while {O}'s rear hand is travelling around."},

{"id":"lead-hook-body","name":"Lead hook to the body","aliases":["liver shot"],"desc":"{S} dips to the lead side and digs the lead hook under {O}'s elbow into the ribs. The liver is on {O}'s right side, so only a left hook reaches it: the lead hook of an orthodox fighter, the rear hook of a southpaw. A clean liver shot can end the fight."},
{"id":"lead-hook-body.hook-counter","name":"Hook upstairs","tier":2,"desc":"{S} answers with a hook to the head: {O} is close, low, and has the lead hand away from the chin."},

{"id":"rear-hook-body","name":"Rear hook to the body","tier":2,"desc":"{S} rips the rear hook into {O}'s ribs, usually at the end of a combination. Thrown by a southpaw it is the left hand, the one that reaches the liver."},

{"id":"lead-uppercut","name":"Lead uppercut","tier":2,"desc":"{S} dips slightly and drives the lead fist vertically up between {O}'s gloves into the chin."},
{"id":"lead-uppercut.catch","name":"Catch under the chin","desc":"{S} places the rear palm under the chin, facing down, and stops the uppercut in the glove."},

{"id":"rear-uppercut","name":"Rear uppercut","desc":"{S} drops the rear shoulder and drives the rear fist up through the middle of {O}'s guard. Strongest when {O} leans forward, ducks or shoots."},
{"id":"rear-uppercut.catch","name":"Catch under the chin","desc":"{S} places the lead palm under the chin, facing down, and stops the uppercut in the glove."},
{"id":"rear-uppercut.hook-counter","name":"Hook over the uppercut","tier":2,"desc":"{S} lands a lead hook over {O}'s rear hand, which dropped below the chin to load the uppercut."},

{"id":"overhand","name":"Overhand","aliases":["overhand right"],"desc":"{S} loops the rear hand over the top in an arc, head dipping off the line, so it comes down over {O}'s lead shoulder and jab."},
{"id":"overhand.block","name":"Helmet block","desc":"{S} raises the lead forearm and shoulder beside the head and takes the overhand on the arm."},
{"id":"overhand.duck-under","name":"Duck under the overhand","desc":"{S} dips under the loop. {O}'s body keeps travelling forward, handing {S} a body lock or a shot."},
{"id":"overhand.jab-intercept","name":"Jab down the centre","tier":2,"desc":"{S} throws a stiff straight lead hand as {O} winds up; the straight line arrives first and stops {O}'s weight."},
{"id":"overhand.uppercut-intercept","name":"Uppercut into the dip","tier":3,"desc":"{S} throws a lead uppercut into {O}'s head as it dips forward with the overhand."},

{"id":"shovel-hook","name":"Shovel hook","tier":3,"desc":"{S} throws a punch halfway between a hook and an uppercut, at 45 degrees, into {O}'s body or chin from close range."},
{"id":"backfist","name":"Lead backfist","tier":3,"desc":"{S} whips the back of the lead fist sideways at {O}'s temple from a side-on stance."},
{"id":"casting-punch","name":"Casting punch","tier":3,"desc":"{S} slings a long, loose overhand whose arm, if it misses, wraps {O}'s head or shoulder and becomes a clinch grip."}
]);
