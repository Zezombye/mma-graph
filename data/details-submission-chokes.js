// Extended descriptions (Phase 1.5). Written in the second person: "you" is the node's {S}, "they" is {O}. In "other" it is the reverse.
// steps = ordered how-to · keys = what makes it work · mistakes = common errors and what they cost · safety = training warning.

MMA.load("details", [

// ---------- chokes from the back ----------
{"id":"rnc",
 "steps":[
  "Win the hand fight first. With the arm that goes under their armpit, catch one of their wrists and pull it down so it cannot guard the neck.",
  "Slide the over-the-shoulder arm across the neck, thumb side along the jawline, until your elbow points down under the middle of their chin.",
  "Reach that hand to their far shoulder so the arm cannot be dragged back down."],
 "keys":[
  "Depth test: elbow under the chin. Then your biceps closes one side of the neck and your forearm the other. The windpipe is not the target.",
  "Chest glued to their back, head tight against theirs. Space behind them is space to slide out.",
  "Chin tucked: slide the wrist bone along the jawline to pry under it, or switch to the crank across the jaw."],
 "mistakes":[
  "Reaching for the neck while both their hands are free: they catch your wrist with two hands and you stall.",
  "Loosening the hooks or the body triangle to chase the choke: they turn in and the back is lost."]},

{"id":"rnc.fight-hands",
 "steps":[
  "Chin down, shoulders up to the ears.",
  "Put both hands on the arm that comes over your shoulder, one at the wrist and one near the elbow, and pull it down to your chest.",
  "Keep it there and start the back escape: slide toward the side of their under-the-armpit arm until your shoulders reach the mat."],
 "keys":[
  "Only the over-the-shoulder arm can get under your chin, unless they switch the seatbelt to the other side. The other arm matters when it comes up behind your head to lock.",
  "Hand fighting buys time and nothing else. The escape is made with the hips and shoulders."],
 "mistakes":[
  "Reaching down with both hands to push the hooks off: the neck is open.",
  "Arching back into them in panic: it lifts the chin."]},

{"id":"rnc.block-second-hand",
 "keys":[
  "The full lock needs their second arm behind your head. Hold that wrist low, away from your head, and the choking hand has nothing to grab.",
  "Your other hand stays on the choking wrist. One hand on each of their arms is a stalemate that favours you only if you keep moving your shoulders toward the mat."],
 "mistakes":[
  "Letting go for a second to push a hook: the hand goes behind your head at once."]},

{"id":"rnc.locked",
 "steps":[
  "Choking hand grabs your own opposite biceps, as close to the shoulder as you can reach.",
  "Slide the other hand behind their head with the fingers together, so there is no finger or wrist for them to catch.",
  "Squeeze both elbows toward each other: the choking elbow stays under their chin, the other comes down over their shoulder."],
 "keys":[
  "Cannot reach the biceps? Do not force it. Clasp palm to palm instead (short choke).",
  "Keep the choking elbow centred under the chin while you lock. If it slides to one side you are squeezing the jaw."]},

{"id":"rnc.locked.pull-elbow",
 "keys":[
  "Pull the choking elbow down toward your chest with both hands to open a finger of space, turn the chin into the crook of that elbow and keep sliding your shoulders to the mat.",
  "It rarely works once the squeeze has started. It is a last attempt, not a plan."],
 "safety":"In training, tap as soon as the lock is on. You have a few seconds before you pass out and nothing to win by testing them."},

{"id":"rnc.finish",
 "steps":[
  "Squeeze the elbows toward each other and pull both shoulder blades back, chest pushed out into their back.",
  "Hold that steady pressure. A correctly placed blood choke works within a few seconds."],
 "keys":[
  "The power comes from the back and chest. Squeezing with the forearms empties your arms.",
  "No effect after several seconds means you are on the jaw or too shallow. Fix the depth; do not squeeze harder."],
 "safety":"Let go at the tap, or the moment the body goes limp. Never keep squeezing a partner who has stopped moving."},

{"id":"rnc-palm-to-palm",
 "keys":[
  "Wrist bone of the choking arm under the chin, second hand clasping it palm to palm. Pull straight back toward your own chest while your shoulder pushes the back of their head forward.",
  "It presses more on the front of the throat: painful and slower than the full lock. Use it when they hold your second arm down.",
  "If they let go of that arm to fight the choke, climb to the biceps grip."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"rnc-one-arm",
 "keys":[
  "Elbow still under the chin, choking hand gripping your own far shoulder or theirs. Close the elbow and drive that shoulder into the back of their neck.",
  "Your free hand keeps their free hand busy. Often they release your second arm to defend, and you get the full lock."],
 "safety":"Release at the tap or when the body goes limp."},

// ---------- chokes from the front ----------
{"id":"guillotine",
 "steps":[
  "Their head is down in front of your chest: after your sprawl, a snap-down, or a shot with their head on the outside of your hip.",
  "Wrap one arm around the neck so their head sits under that armpit, and bring the thumb-side edge of the wrist up under the chin, against the throat.",
  "Clasp the choking hand with the other hand in front of your chest, elbows in.",
  "Lean your chest over the back of their neck so the head cannot pull out backward."],
 "keys":[
  "Wrist under the chin, not forearm across the face.",
  "Their head must stay lower than your chest. If they stand tall the choke is gone.",
  "To finish you must stop their body from following their neck. The guard does that (next stage). Standing, lift the wrist and push the hips forward."],
 "mistakes":[
  "Jumping to guard on a loose grip: you gave away top position, and in MMA punches follow.",
  "Holding on after they pass to the side away from your choking arm: you are now in their Von Flue choke."]},

{"id":"guillotine.hand-fight",
 "steps":[
  "Both hands on the choking wrist, pulling it down off the throat. Chin tucked.",
  "Get your feet under you and drive the head up along their chest, eyes up, until your back is straight.",
  "Keep your hips back, out of reach of their legs: you must not let them jump to guard."],
 "keys":[
  "A guillotine needs your head lower than their chest. Posture wins.",
  "The danger doubles once their legs close around you. Solve it standing if you can."],
 "mistakes":[
  "Pulling the head straight backward: the loop slides under the chin and tightens."]},

{"id":"guillotine.arm-over",
 "steps":[
  "Your head is trapped on one side of their body. Throw the arm of your other side over their far shoulder and reach down their back.",
  "Drive that shoulder into their neck and jaw and put your weight forward onto them.",
  "Your other hand keeps pulling the choking wrist down."],
 "keys":[
  "The choke has to stretch you: neck pulled one way, body pushed the other. With your arm over their shoulder and your weight on them, that stretch is not available.",
  "It answers the arm-out guillotine only. With your arm inside the loop, see the arm-in guillotine.",
  "It is a hold, not an escape. Follow with the pass to the side away from the choking arm."]},

{"id":"guillotine.guard",
 "keys":[
  "Legs closed high around their waist and squeezing. They must not be able to walk around your legs.",
  "Turn onto the hip of the choking-arm side. Flat on your back the choke has no angle.",
  "Expect their far arm over your shoulder. Keep your head and shoulder in its way, or change to the high-elbow grip."],
 "mistakes":[
  "Opening the legs to adjust: they step over to the far side and you are underneath with nothing."]},

{"id":"guillotine.guard.pass-away",
 "steps":[
  "First survive: arm over their shoulder, weight forward, their choking wrist pulled down.",
  "Open or step out of the guard and bring your legs around toward the side away from the choking arm.",
  "Settle in side control on that side with your shoulder still driving into their neck."],
 "keys":[
  "Passing toward the choking arm tightens the choke. Passing away from it removes the angle.",
  "If they keep holding your neck after the pass, drive the shoulder in: Von Flue choke."]},

{"id":"guillotine.finish",
 "steps":[
  "Lie on the hip of the choking-arm side with the guard closed.",
  "Curl the choking wrist up toward your own sternum and draw that elbow back along your ribs.",
  "Lift the wrist and pull the choking-side shoulder back while your legs push their hips away and your own hips rise."],
 "keys":[
  "It is a whole-body stretch, not an arm squeeze.",
  "Give it a few seconds of full effort at most. No tap: loosen, keep the head, and use the grip to sweep or stand up. A long failed squeeze empties your arms for the rest of the round."],
 "safety":"Release at the tap. A guillotine on the throat also loads the neck: apply it progressively in training."},

{"id":"guillotine-arm-in",
 "keys":[
  "The loop goes around the neck and the arm on the side away from their head. Wrist under the chin as always, hands clasped beside the trapped shoulder.",
  "Their shoulder fills part of the loop, so the finish takes longer and needs more crunch.",
  "It is also the safer grip: if no tap comes, you can sweep or stand up with it, and their trapped arm cannot punch."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"guillotine-arm-in.drive-pass",
 "keys":[
  "Keep the trapped elbow glued to your ribs and your weight driving forward into them.",
  "Pass toward the trapped arm, which is the side away from their choking arm. Once your legs are free the choke has no angle."]},

{"id":"guillotine-high-elbow",
 "steps":[
  "Wrap shallow: only the wrist bone is under the chin, with their head in front of your chest rather than deep under the armpit.",
  "Cover the choking hand with your other hand, and lift that second arm's elbow high over their shoulder.",
  "Fall onto the hip of the choking-arm side, a leg over their back, and crunch."],
 "keys":[
  "The high elbow does the work of the squeeze: it levers the wrist up into the throat.",
  "That elbow also sits exactly where their defending arm wants to come over your shoulder."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"guillotine-mounted",
 "keys":[
  "Keep the grip through a sweep or their roll and arrive on top in mount.",
  "Post your forehead on the mat beside their head, drive the hips forward and down and pull the wrist up. Their body cannot follow their neck because you are sitting on it."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"darce",
 "steps":[
  "They are on a side facing you with the near arm reaching: an underhook from half guard, or a posted arm from turtle.",
  "Thread your arm under that armpit, palm up, across the front of the neck, until your hand comes out past the far side of the neck.",
  "Push their head down toward your threading hand with your other hand to gain depth."],
 "keys":[
  "Depth is everything. The hand has to come out far enough to reach your other biceps.",
  "It is an arm triangle from the front: your forearm on one side of the neck, their own shoulder on the other.",
  "D'Arce goes in at the armpit and out at the neck. The anaconda goes in at the neck and out at the armpit."],
 "mistakes":[
  "Squeezing a shallow thread: nothing happens, and they come up on the underhook."]},

{"id":"darce.elbow-tight",
 "keys":[
  "React to the thread, not to the lock. The moment an arm slides under your armpit toward your neck, stop reaching with the underhook and bring that elbow back to your ribs.",
  "Sitting up tall puts your head above their chest, where the loop cannot close."]},

{"id":"darce.locked",
 "keys":[
  "Threading hand on your own other biceps; the forearm of that second arm lies across the back of their neck.",
  "Cannot reach the biceps? Push their head lower with the second hand, or clasp the hands and use the Japanese necktie."]},

{"id":"darce.finish",
 "steps":[
  "Drop your hips to the mat beside them.",
  "Walk your legs toward their legs so your chest folds their head toward their own knees.",
  "Squeeze the elbows together and hold."],
 "keys":[
  "The fold does the choking. Their chin goes to their chest and their own shoulder is pressed into their neck.",
  "If they straighten out or come up to the knees, the choke loosens: stay heavy on the shoulder."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"anaconda",
 "steps":[
  "From the front headlock: one arm around their head, the other hand holding one of their arms.",
  "Thread the neck arm under the neck and out under the armpit of that held arm.",
  "Lock that hand on your other biceps behind their armpit."],
 "keys":[
  "Same loop as the D'Arce, entered from the other end: neck first, then armpit.",
  "It needs them turned onto a side. That is what the gator roll is for."]},

{"id":"anaconda.flatten",
 "keys":[
  "The roll needs you on a side. Hips flat on the mat and legs sprawled wide, there is nothing to roll.",
  "Hold the wrist of their threading arm so the lock cannot close, and pull your trapped elbow back toward your ribs."]},

{"id":"anaconda.roll",
 "keys":[
  "Roll toward their trapped arm: duck your head under their trapped armpit and roll through. Rolling the other way unwinds the loop.",
  "Keep the elbows tight during the roll. The lock must already be closed before you move."]},

{"id":"anaconda.finish",
 "keys":[
  "As with the D'Arce, the finish is a fold: walking your hips toward theirs curls their head toward their own hips.",
  "Squeeze the elbows together; do not pull with the hands.",
  "Their trapped shoulder closes one side of the neck and your arm closes the other."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"ninja-choke",
 "keys":[
  "A guillotine locked like a rear naked choke: elbow under the chin, choking hand on your own biceps, second arm over the back of their neck.",
  "Needs their head deep. Finish by closing the elbows together and lifting."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"peruvian-necktie",
 "keys":[
  "The leg over the back of their head pushes the head down into your wrists as you sit back.",
  "The leg over their back stops them from following you or rolling out.",
  "Part choke, part crank."],
 "safety":"Folds the neck forward under body weight. Apply slowly."},

{"id":"japanese-necktie",
 "keys":[
  "The answer when the D'Arce arm cannot reach the biceps: clasp the hands instead.",
  "Sternum on the back of their head, hips driving forward. Their neck folds onto your forearm."],
 "safety":"Largely a neck crank. Apply slowly."},

// ---------- arm-triangle family ----------
{"id":"arm-triangle",
 "steps":[
  "From mount or top half guard, get one of their arms across their own face: push the elbow across when they frame on your chest or neck.",
  "Drop your head to the mat on the outside of that arm, ear to ear, so their upper arm is caught between your neck and theirs.",
  "Wrap the arm on that side under their head and lock your hands."],
 "keys":[
  "Their own shoulder does half of the choke. It has to be pressed into their neck.",
  "No space between your neck and their triceps.",
  "Do not squeeze from mount. Step off to the side first (next stage)."],
 "mistakes":[
  "Squeezing while still mounted: little pressure, and they bridge you over toward the side your arms are busy on."]},

{"id":"arm-triangle.answer-phone",
 "keys":[
  "Hand of the trapped arm on your own ear, elbow pushed out toward them. The arm becomes a frame that keeps your shoulder off your neck.",
  "Do it together with trapping a leg. Both have to happen before they step off to the side.",
  "It holds; it does not free you. Use the time to turn toward them and work the head out."]},

{"id":"arm-triangle.trap-leg",
 "keys":[
  "They need to get off to the side of the trapped arm to finish. A leg caught in half guard keeps them square on top of you, where the squeeze is weak."]},

{"id":"arm-triangle.dismount",
 "keys":[
  "Keep the head-and-arm lock closed while you step off: the dismount is the moment they escape.",
  "Go to the side your head is on, the side of the trapped arm.",
  "Hips low to the mat, on your toes, body at an angle to theirs, weight driving through your shoulder."]},

{"id":"arm-triangle.finish",
 "keys":[
  "Sink the weight through your shoulder into the side of their neck and draw the wrapping elbow toward you.",
  "It is a slow choke: hold steady pressure for five to ten seconds instead of jerking.",
  "No effect: your shoulder is on their jaw or their arm is not across. Re-set rather than squeeze harder."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"von-flue",
 "keys":[
  "It exists only because they refuse to let go of the guillotine: their own arm closes the far side of their neck.",
  "Stay low and sprawled, shoulder point in the side of the neck, walking toward their head.",
  "If they let go, you are in side control with your head free. Either result is good."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"north-south-choke",
 "steps":[
  "From north-south, get one arm around their neck so the neck sits in the crook between your biceps and your ribs. Their arm on that side has to be out of the way first.",
  "Lower that shoulder to the mat beside their head.",
  "Relax your chest weight onto them and slide your body back, away from their feet."],
 "keys":[
  "No bone on the throat: the two sides of the neck are closed by soft pressure.",
  "A slow choke. Hold relaxed, heavy pressure; do not squeeze with the arm."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"north-south-choke.frame-turn",
 "keys":[
  "Early or not at all. Once their shoulder is on the mat and the weight is down, there is no room left to turn.",
  "Hands on their hips, elbows in. Never around their body: kimura."]},

{"id":"ezekiel",
 "keys":[
  "No-gi version: one arm behind their head, that hand gripping your own other forearm or wrist. The second hand makes a fist or a blade across the throat.",
  "Scissor: pull the back arm toward you while the front hand pushes through.",
  "From mount, put your head on the mat for base. From inside their guard it works, but your posture is already broken."],
 "safety":"The fist presses on the windpipe: apply it slowly and release at the tap."},

// ---------- triangles ----------
{"id":"triangle",
 "steps":[
  "Get one of their arms inside your legs and the other outside: push a wrist through, or shoot the hips up when one of their hands goes back to punch or to reach.",
  "Throw the leg on the arm-out side over their shoulder and across the back of the neck. Cross the ankles behind their back at once.",
  "Hold their head or the trapped wrist down with your hands."],
 "keys":[
  "Hips high: the back of your thigh must sit on the side of their neck, not on the shoulder blade.",
  "The trapped arm has to end up across your belly. Their own shoulder closes one side of the neck.",
  "Crossed ankles only hold. The choke needs the angle and the lock (next stage)."],
 "mistakes":[
  "Staying flat and square in front of them: against wide shoulders the lock will not close.",
  "Letting them posture before the ankles cross: they stack you, and in MMA they punch."]},

{"id":"triangle.posture-stack",
 "steps":[
  "Look at the ceiling and straighten the back before the legs lock.",
  "Pin their hip to the mat with the free hand, or drive forward so their knees go toward their face.",
  "Keep the trapped elbow hidden at your hip while you do it."],
 "keys":[
  "With a straight back and the head up, their leg cannot settle on the back of your neck."],
 "mistakes":[
  "Pulling straight backward with a rounded back: the triangle follows you and tightens."]},

{"id":"triangle.elbow-back",
 "keys":[
  "Arm across your own neck means the choke is on. Elbow hidden at your hip means a loose squeeze you can posture out of.",
  "Do not push on their body with that hand. An extended arm is an armbar."]},

{"id":"triangle.locked",
 "steps":[
  "Open the ankles for an instant, put the free foot on their hip and push, turning until you are looking at their ear: perpendicular to them.",
  "Bring the shin of the neck leg level across the back of their neck. Hold it with your hand while you adjust.",
  "Hook that ankle under the knee of the other leg.",
  "Pull the trapped arm across your belly."],
 "keys":[
  "Angle first, then lock. Locking while square usually means locking over your own toes, which is weak and hurts your foot.",
  "Short legs or wide shoulders need more angle, not more squeeze."]},

{"id":"triangle.locked.square-up",
 "keys":[
  "Their angle is the choke. Stack their hips above their head and circle back in front of them until you face them squarely.",
  "Keep your head up the whole time. Once it is pulled down, the choke finishes.",
  "MMA adds two answers: punching with the free hand, and standing up to slam."],
 "safety":"Never slam a training partner. In the gym, lifting them off the mat ends the exchange: the one holding the triangle lets go."},

{"id":"triangle.finish",
 "steps":[
  "Both hands pull the back of their head down toward your belly.",
  "Squeeze the knees together, curl the heels down and lift the hips."],
 "keys":[
  "Pulling the head down moves the neck into the narrow part of the triangle.",
  "Everything locked and still no tap: add angle, or attack the trapped arm with an armbar. It is already in place."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"rear-triangle",
 "keys":[
  "Usually reached from back control when they pull your top arm down to defend the neck: the leg goes over that shoulder.",
  "The locked legs free both of your hands for strikes or for an armbar or kimura on the trapped arm."],
 "safety":"Release at the tap or when the body goes limp."},

{"id":"mounted-triangle",
 "keys":[
  "If they bridge or you lose balance, roll to your back without unlocking: it becomes the ordinary triangle.",
  "Finish as the ordinary triangle, one of their arms in and one out, and pull their head up off the mat to tighten it."],
 "safety":"Release at the tap or when the body goes limp."},

// ---------- other chokes ----------
{"id":"bulldog-choke",
 "keys":[
  "A headlock from the side when they turtle or try to stand beside you. Forearm under the chin, hands clasped, their head against your hip.",
  "Drive the hips forward and lift the forearm.",
  "Weak control: if it fails, their head pops out behind you and they are on your back."],
 "safety":"Part choke, part neck crank. Apply slowly."}

]);
