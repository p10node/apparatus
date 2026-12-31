import type { FamilyText } from '../types.ts';
import type { FamilyId } from '../../data/types.ts';

export const families: Record<FamilyId, FamilyText> = {
  'ground-joint': {
    summary: 'A ground male cone fits into a ground female socket of the same size, giving a gas-tight, heat-resistant, demountable connection. This is the standard way to join all organic glassware: distillation, reflux, Soxhlet extraction.',
    howTo: [
      'Check that both ground surfaces are clean, dry, chip-free and the same size (for example both 24/29).',
      'For vacuum work or alkaline solutions, apply a thin band of grease around the upper half of the cone; with organic solvents, usually leave it dry or use a PTFE sleeve.',
      'Insert the cone into the socket and give it a gentle quarter turn until the ground surface looks evenly clear.',
      'Fit a Keck clip on joints that do not hold by their own weight, especially joints lying at an angle and receiving flasks.',
      'To separate: twist gently, then pull straight along the axis; do not lever sideways.',
    ],
    dos: [
      'Clamp the flask neck just below the joint so the joint does not carry the weight of the whole assembly.',
      'Use a reducing or expansion adapter (large cone to small socket, or the reverse) when two pieces differ in size.',
      'Take the joints apart as soon as the assembly has cooled, before storing.',
    ],
    donts: [
      'Do not let concentrated alkali (NaOH, KOH) sit in a joint: the glass is etched and the joint seizes.',
      'Do not over-grease: grease runs into the flask and contaminates the product.',
      'Do not force together joints of different sizes or different standards (ISO with ASTM).',
      'Do not heat a completely closed system: always leave a path to the atmosphere.',
    ],
    sizes: [
      { label: 'Size notation', value: 'large-end diameter / length of ground zone, in mm; 1:10 taper' },
      { label: 'ISO / DIN', value: '14/23 · 19/26 · 24/29 · 29/32' },
      { label: 'US (ASTM)', value: '14/20 · 19/22 · 24/40' },
    ],
    roles: {
      ring: 'Support ring holds the round-bottom flask upright on the bench.',
      flask: 'Flask neck is a 24/29 socket (female).',
      claisen: 'One cone below, two sockets above.',
      stopper: 'Ground stopper closes the unused neck.',
      cond: 'Condenser cone fits into the side socket.',
    },
    notes: ['Cone into socket', 'same size 24/29'],
  },
  hose: {
    summary: 'Rubber or silicone tubing is pushed over a barbed (olive) end or a plain glass tube to carry cooling water, fuel gas, reaction gas or a connection to a vacuum pump. The tubing grips tightly to seal the joint; no grinding is needed.',
    howTo: [
      'Choose tubing with an inner diameter slightly smaller than the connector; for vacuum, use thick-walled tubing.',
      'Cut the end square; wet it with water (or a drop of glycerol) to lubricate.',
      'Hold close to the glass end and push and twist the tubing over at least two barbs.',
      'For pressurized water and for gas, add a hose clip.',
      'Turn the supply on very slowly and check every connection before increasing the flow.',
    ],
    dos: [
      'Cooling water always enters at the lower arm and leaves at the upper arm so the jacket stays full.',
      'Put a trap flask between the apparatus and the vacuum pump so liquid is not drawn into the pump.',
      'Let the tubing run in a gentle curve, away from the burner and hot surfaces.',
    ],
    donts: [
      'Do not use tubing that is cracked, hardened or sticky.',
      'Do not use thin-walled tubing for vacuum: it collapses and blocks the flow.',
      'Do not yank stuck tubing off the glass: slit it lengthwise with a knife and peel it off.',
      'Do not let tubing kink or get trapped under the foot of a stand.',
    ],
    sizes: [
      { label: 'Water and gas tubing', value: 'inner diameter about 6–8 mm' },
      { label: 'Vacuum tubing', value: 'thick wall, does not collapse under suction' },
      { label: 'Material', value: 'rubber, silicone, PVC; PTFE for corrosive chemicals' },
    ],
    roles: { flask: 'Side arm with barbs.', pump: 'Suction port of the pump.' },
    notes: ['Tubing over at least two barbs'],
    links: { '0': 'Thick-walled vacuum tubing.' },
  },
  stopper: {
    summary: 'A rubber or cork stopper seals a plain neck; glass tubing, a thermometer or a funnel stem passes through a bored hole in the stopper. This is the joining method for general-purpose glassware that has no ground joints.',
    howTo: [
      'Choose a stopper so that about one third to one half of its height sits inside the flask neck.',
      'Choose a bore slightly smaller than the tube so it grips tightly.',
      'Lubricate the tube and the bore with water or glycerol.',
      'Wrap a cloth around your hand, hold the tube close to the stopper and push in short steps while twisting.',
      'Press the stopper into the neck with a gentle twisting motion; do not hammer it in.',
    ],
    dos: [
      'Fire-polish the ends of glass tubing before passing them through the stopper.',
      'Use a two-hole stopper when you need to add liquid and lead gas out at the same time.',
      'With organic solvents, choose a foil-covered cork stopper or switch to ground joints.',
    ],
    donts: [
      'Do not hold the tube far from the stopper and push: it snaps and stabs into the palm. This is one of the most common glass accidents.',
      'Do not stopper a flask that is being heated or is generating gas.',
      'Do not leave rubber stoppers in prolonged contact with bromine, concentrated nitric acid or organic solvents.',
      'Do not try to pull out a stuck tube: cut the stopper away.',
    ],
    sizes: [
      { label: 'Stopper size', value: 'numbered by diameter; test directly against the flask neck' },
      { label: 'Number of holes', value: 'solid, one hole, two holes' },
    ],
    roles: { flask: 'Plain neck receives the stopper.', stopper: 'One-hole rubber stopper.', tube: 'Delivery tube passes through the stopper bore.' },
    notes: ['To gas jar'],
  },
  pour: {
    summary: 'An open connection: a pouring spout, funnel stem, burette tip or pipette tip delivers liquid into the mouth or neck of another vessel; a probe (thermometer, electrode) is dipped into the liquid. It is not gas-tight, but there are still rules to avoid splashing and volume errors.',
    howTo: [
      'Set the receiving vessel firmly on the bench or a stand, at a comfortable working height.',
      'Bring the pouring tip inside the mouth of the receiving vessel; when pouring from a beaker, let the liquid run down a glass rod.',
      'With a funnel: lift the funnel slightly or insert a strip of paper so the air in the vessel can escape.',
      'With a probe: immerse the sensing part fully, without touching the bottom or the wall.',
    ],
    dos: [
      'Let the funnel stem touch the wall of the receiving beaker so the filtrate runs in a stream without splashing.',
      'Rinse transfer items (beaker, funnel, rod) and combine the rinsings for quantitative transfers.',
      'Read the volume at the bottom of the meniscus, with your eye level with the liquid surface.',
    ],
    donts: [
      'Do not pour chemicals at face height.',
      'Do not pour hot liquid into volumetric glassware (volumetric flask, burette, pipette).',
      'Do not let the burette or pipette tip touch the solution in the receiving vessel.',
      'Do not pour unused chemical back into the stock bottle.',
    ],
    roles: { flask: 'Neck of the receiving flask.', funnel: 'Funnel stem inserted into the flask neck.' },
    notes: ['Leave a gap for air to escape'],
  },
  clamp: {
    summary: 'A cross-shaped boss head attaches to the stand rod; the clamp jaws grip the permitted clamping zone of the apparatus (flask neck, burette body, condenser body). Stand and clamps are the skeleton that keeps the whole assembly aligned and keeps weight off the joints.',
    howTo: [
      'Position the stand base so the apparatus sits over the base and does not overhang it.',
      'Attach the boss head to the rod with the supporting slot facing up, so that if the screw loosens the clamp stays in the slot.',
      'Clamp on the correct clamping zone, with padded jaws (cork, rubber or fiberglass).',
      'Tighten just enough to hold: the apparatus should not slip but should still turn by hand.',
      'Assemble from the bottom up, clamping the flask first; take apart in reverse order.',
    ],
    dos: [
      'Clamp at the flask neck, just below the joint or the rim.',
      'Add an extra clamp for every long or heavy piece (condenser, column).',
      'Align the axes before tightening: loosen the clamps, let the joints settle into place, then tighten again.',
    ],
    donts: [
      'Do not use bare metal jaws on glass, especially hot glass.',
      'Do not tighten a clamp to force two misaligned joints together: the glass cracks when it heats up.',
      'Do not clamp on a bulb, a stopcock or a side arm.',
      'Do not hang a whole heavy assembly from a single clamp.',
    ],
    sizes: [
      { label: 'Stand rod', value: 'diameter about 10–13 mm, 50–100 cm tall' },
      { label: 'Clamp', value: 'two-finger, three-finger (universal), double burette clamp' },
    ],
    roles: { stand: 'Rod and base of the stand.', burette: 'Burette body is the clamping zone.', flask: 'Receiving flask sits on the stand base.' },
    links: { '0': 'Clamp grips the burette body and holds it vertical.' },
  },
  support: {
    summary: 'A vertical support stack: heat source, support surface, heat-spreading layer, then the base of the vessel. The order and the type of support decide whether heat reaches the bottom of the vessel evenly or concentrated.',
    howTo: [
      'Set the tripod firmly on a heat-resistant mat, with the burner centered between the three legs.',
      'Place a wire gauze (ceramic-centered) on the tripod for flat-bottomed vessels; use a pipeclay triangle for crucibles.',
      'Place the vessel, with its outside wiped dry, in the middle of the gauze.',
      'Adjust the height so the tip of the blue flame cone just touches the gauze.',
      'A round-bottom flask will not stand by itself: set it in a heating mantle or water bath, or clamp it on a stand.',
    ],
    dos: [
      'Use a lab jack under the heater so the heat source can be lowered instantly.',
      'Add boiling chips or start magnetic stirring before you begin heating a liquid.',
      'Heat flammable solvents with a water bath or heating mantle, never with a flame.',
    ],
    donts: [
      'Do not heat thick-walled or volumetric vessels directly with a flame: graduated cylinders, volumetric flasks, bottles, filter flasks.',
      'Do not put hot glass on a cold or wet bench top.',
      'Do not add boiling chips to a hot liquid near its boiling point: it boils over violently.',
      'Do not heat while the outside of the vessel is still wet.',
    ],
    roles: {
      tripod: 'Tripod: the support surface.',
      burner: 'Heat source placed between the tripod legs.',
      gauze: 'Heat-spreading gauze.',
      beaker: 'Flat-bottomed vessel placed at the center of the gauze.',
    },
  },
  electrical: {
    summary: 'Leads with plugs or crocodile clips connect the terminals of the power supply, switch, meters and components into a closed circuit. The order of connection and the polarity decide whether a meter reads correctly or is damaged.',
    howTo: [
      'Draw the circuit diagram first and arrange the components on the bench to match it.',
      'Keep the switch open and the power supply off while connecting the leads.',
      'Wire the main circuit as one loop, starting from the positive terminal of the supply and passing through each component in turn.',
      'Connect parallel branches (the voltmeter) last.',
      'Select the largest range, have someone else check the circuit, and only then close the switch.',
    ],
    dos: [
      'Connect the ammeter in series and the voltmeter in parallel with the part of the circuit being measured.',
      'Current enters at the positive (red) terminal and leaves at the negative (black) terminal of a DC meter.',
      'Use red leads on the positive side and black leads on the negative side to make checking easier.',
      'Open the switch between readings so components do not heat up.',
    ],
    donts: [
      'Do not short-circuit the two terminals of the supply, even through an ammeter.',
      'Do not change connections while the circuit is live.',
      'Do not use 220 V mains for open-circuit experiments; use a low-voltage supply only.',
      'Do not exceed the rated current and voltage marked on the components.',
    ],
    sizes: [
      { label: 'Connectors', value: '4 mm banana plugs, crocodile clips, screw terminals' },
      { label: 'Student power supply', value: 'low-voltage DC and AC, usually up to 12 V' },
    ],
    roles: { battery: 'Power source.', switch: 'Switch K closed: the circuit is complete.', bulb: 'Lamp.' },
  },
  optical: {
    summary: 'Riders carrying the light source, lens and screen clip onto a graduated rail. The rail keeps every optical center on one axis and lets you read the distances between elements directly.',
    howTo: [
      'Set the rail on a level bench and adjust it to be level.',
      'Mount the riders in the order of the light path: source, object, lens, screen.',
      'Adjust the height of each holder so all centers lie on a straight line parallel to the rail.',
      'Turn the faces of the lens and screen perpendicular to the rail, then tighten the locking screws.',
      'Read each position at the rider\'s index mark, not at its edge.',
    ],
    dos: [
      'Work in a dark room or shield the background light.',
      'Move the screen back and forth around the position of best focus to estimate the error.',
      'Hold lenses and mirrors by the edges.',
    ],
    donts: [
      'Do not touch optical surfaces; clean them only with lens tissue.',
      'Do not look straight into a laser beam or its reflections.',
      'Do not leave a converging lens in sunlight: the focused beam can start a fire.',
    ],
    roles: {
      bench: 'Graduated rail.',
      source: 'Light source on a rider.',
      lens: 'Lens on a rider.',
      screen: 'Screen that catches the image.',
    },
    notes: ['Common optical axis'],
  },
  hanging: {
    summary: 'Hooks pass through hanging eyes: spring balances, springs, masses, pulleys and pendulums join in a vertical chain below a fixed point of suspension. All force and oscillation measurements rely on this chain.',
    howTo: [
      'Fix the suspension point on the stand with a clamp; tighten firmly so the point cannot rotate.',
      'Zero the spring balance in the orientation in which it will measure (vertical or horizontal).',
      'Hook the parts on one after another from the top down; add masses gradually and never drop them.',
      'Wait until the system is at rest before reading, with your eye level with the pointer.',
    ],
    dos: [
      'Keep the axis of the spring or balance in line with the direction of the force.',
      'Use thin, light, non-stretching string for pendulums and pulleys.',
      'Place a pad under the masses.',
    ],
    donts: [
      'Do not stretch a spring or balance beyond its measuring limit: the spring is permanently deformed.',
      'Do not let go of a spring while it is stretched.',
      'Do not let the stand base overhang the edge of the bench when hanging heavy loads.',
    ],
    roles: {
      stand: 'Hanging stand.',
      balance: 'Spring balance: hanging eye at the top, hook at the bottom.',
      masses: 'Masses hooked onto the spring balance.',
    },
    links: { '0': 'Fixed suspension point.' },
  },
  microscopy: {
    summary: 'A glass slide carrying the specimen sits on the stage and is held by two clips; light passes upward through the specimen into the objective. The position of the slide and the order of the objectives decide whether you find the image.',
    howTo: [
      'Rotate the lowest-power objective into the optical axis and lower the stage.',
      'Place the slide on the stage with the coverslip on top and the specimen over the aperture; secure the two clips.',
      'Looking from the side, bring the objective close to the slide with the coarse focus knob.',
      'Look into the eyepiece and increase the distance gradually until the image appears, then sharpen it with the fine focus knob.',
      'Center the area of interest in the field of view before switching to a higher-power objective.',
    ],
    dos: [
      'Wipe the underside of the slide dry before placing it on the stage.',
      'Adjust the diaphragm: close it a little to increase contrast for transparent specimens.',
      'Return to the lowest-power objective and remove the slide when finished.',
    ],
    donts: [
      'Do not use the coarse focus knob with a high-power objective.',
      'Do not let water or stain run onto the stage and objectives.',
      'Do not place the slide upside down (coverslip underneath): high-power objectives will not be able to focus.',
    ],
    sizes: [
      { label: 'Slide', value: '76 × 26 mm, about 1 mm thick' },
      { label: 'Coverslip', value: 'about 0.17 mm thick; objectives are designed for this thickness' },
    ],
    roles: { scope: 'Stage with an aperture and two clips.', slide: 'Slide on the stage, coverslip on top.' },
  },
};
