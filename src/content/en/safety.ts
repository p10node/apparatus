import type { SafetyText } from '../types.ts';

export const safety: SafetyText = {
  intro: 'Many laboratory accidents repeat in a few familiar patterns: glass tubing snapping as it is pushed through a stopper, heating a closed system, mixing acid in the wrong order, not wearing goggles. This page collects the rules for avoiding them, grouped by type of hazard, and what to do when an incident has already happened.',
  disclaimer: 'This is general reference material. Your laboratory\'s rules, the safety data sheets (SDS) and the instructions of the person in charge always take priority.',
  emergency: 'Know your local emergency numbers before you start: for example 112 (EU and many other countries), 911 (US, Canada), 999 (UK), 000 (Australia). In Vietnam: 115 ambulance, 114 fire.',
  before: [
    'Read the whole procedure first; know what you will use, what will be produced and at which step the hazards lie.',
    'Know the location of exits, fire extinguishers, fire blanket, eyewash, emergency shower and first-aid kit.',
    'Wear a fully buttoned lab coat, safety goggles and closed-toe shoes; tie back long hair and remove dangling jewelry.',
    'Do not work alone and do not do experiments beyond those assigned.',
    'Do not eat, drink or apply cosmetics in the laboratory; never use lab glassware to hold food.',
    'Clear your bench: keep only what you need; put bags and coats in the designated place.',
  ],
  after: [
    'Turn off heat sources, close the gas valve, turn off the water and switch off the power.',
    'Let hot equipment cool completely on a gauze or a heat-resistant mat before washing.',
    'Dispose of chemicals in the correct waste container (acid–base, halogenated and non-halogenated organic solvents, heavy metals, solids); do not pour anything down the sink unless permitted.',
    'Put broken glass in a dedicated bin and sharps in a rigid container.',
    'Take ground joints apart, wash them, rinse with distilled water and let them drain; return equipment to its place.',
    'Wipe down the bench, remove gloves correctly and wash your hands with soap before leaving the lab.',
  ],
  hazards: {
    glass: {
      title: 'Glass',
      rules: [
        'Inspect for cracks and chips before use; discard damaged glassware, never "make do".',
        'When passing glass tubing or a thermometer through a stopper: lubricate, wrap in a cloth, hold close to the stopper, and push while twisting.',
        'Hot glass looks exactly like cold glass: set it on a gauze to cool and use tongs to handle it.',
        'Do not heat thick-walled glassware or volumetric glassware (graduated cylinders, volumetric flasks, burettes).',
        'Never heat a closed system: always leave a path to the atmosphere.',
      ],
    },
    heat: {
      title: 'Heat and fire',
      rules: [
        'Remove flammable solvents from the area before lighting a flame; heat them with a water bath or heating mantle.',
        'Never leave a lit flame unattended; close the gas valve when not in use.',
        'Heating a test tube: hold it in the upper third, tilt it, warm it evenly before concentrating the heat; never point the mouth at anyone.',
        'Add boiling chips or start magnetic stirring before heating a liquid; never add them once it is hot.',
        'Do not blow out an alcohol lamp: put the cap on. Never light one alcohol lamp from another.',
      ],
    },
    chemicals: {
      title: 'Chemicals',
      rules: [
        'Read the label twice and check the safety data sheet (SDS) of any unfamiliar substance.',
        'Diluting acid: add acid slowly to water while stirring. Never add water to concentrated acid.',
        'Never taste. When you need to smell something, waft the vapor gently toward your nose; do not put your nose to the mouth of the container.',
        'Never pipette by mouth: use a pipette filler or pipetting aid.',
        'Volatile, toxic or concentrated corrosive substances: work in a fume hood with the sash pulled down low.',
        'Do not return unused chemicals to the stock bottle; label every container, including distilled water.',
      ],
    },
    gas: {
      title: 'Gases, pressure and vacuum',
      rules: [
        'Apply vacuum only to thick-walled or round-bottom glassware (filter flasks, round-bottom flasks); never evacuate an ordinary Erlenmeyer flask.',
        'When collecting gas over water during heating: lift the delivery tube out of the trough before turning off the burner, otherwise water is sucked back into the hot tube.',
        'Hydrogen: test its purity on a small sample before igniting; never light it at the end of a tube still connected to the generating flask.',
        'Break the vacuum at the apparatus side first, then switch off the pump.',
        'Toxic or pungent gases (chlorine, SO₂, NO₂, H₂S, NH₃): work in a fume hood and use an absorber for the excess gas.',
      ],
    },
    electricity: {
      title: 'Electricity',
      rules: [
        'Use a low-voltage supply only for open-circuit experiments; never take power directly from the mains.',
        'Build and modify circuits with the switch open and the supply off; keep your hands and the bench dry.',
        'Connect the ammeter in series and the voltmeter in parallel; start from the largest range.',
        'Never short-circuit cells or batteries; discharge capacitors through a resistor before touching them.',
        'Do not use frayed leads, cracked plugs or loose sockets.',
      ],
    },
    light: {
      title: 'Light and lasers',
      rules: [
        'Never look into a laser beam or its reflections, even from a low-power laser.',
        'Keep the beam path horizontal, below or above the eye level of a seated person; stop the end of the beam with a non-glossy screen.',
        'Take off watches and rings and remove reflective objects from the beam path.',
        'Never look at the Sun through a lens, magnifying glass or binoculars.',
        'A projector lamp housing gets very hot after a few minutes: let it cool before putting it away.',
      ],
    },
    biology: {
      title: 'Biology',
      rules: [
        'Wash your hands before and after work; cover scratches on your hands with a waterproof dressing.',
        'Sterilize the inoculating loop in a flame until red-hot before and after each transfer; let it cool before touching the sample.',
        'Seal inoculated plates; do not open plates with grown colonies; autoclave before disposal.',
        'Scalpel: cut in a direction away from your body and away from the hand holding the specimen; put blades in a sharps container.',
        'Broken slides and coverslips are very sharp: collect them with a brush and dustpan, never with your hands.',
      ],
    },
  },
  incidents: [
    {
      title: 'Chemical splash in the eye',
      doNow: [
        'Go straight to the eyewash and flush with water for at least 15 minutes, holding the eyelids open with your fingers and rolling the eye.',
        'Remove contact lenses if they come out easily, and keep rinsing.',
        'Get medical attention right after rinsing, and bring the name of the chemical.',
      ],
      never: ['Rub the eye.', 'Put a neutralizing agent in the eye.'],
    },
    {
      title: 'Chemical on skin or clothing',
      doNow: [
        'Remove clothing and gloves contaminated with the chemical.',
        'Flush the skin under running water for at least 15 minutes; for a large area use the emergency shower.',
        'Tell the person in charge and monitor the burn.',
      ],
      never: ['Apply an acid or base to "neutralize" on the skin.', 'Hesitate because you are reluctant to undress.'],
    },
    {
      title: 'Heat burn',
      doNow: [
        'Run cool clean water over the burn or immerse it for about 20 minutes.',
        'Remove rings and watches around the burn before it swells.',
        'Cover with a clean non-stick dressing; for a large burn or extensive blistering, seek emergency care.',
      ],
      never: ['Apply ice directly.', 'Apply toothpaste, butter, grease or other home remedies.', 'Pop blisters.'],
    },
    {
      title: 'Cut by glass',
      doNow: [
        'Rinse a shallow cut under running water, press a clean gauze on it to stop the bleeding, then bandage it.',
        'Deeply embedded glass fragment: leave it in place, pad around it with a bandage and get emergency care.',
      ],
      never: ['Pull out a deeply embedded fragment yourself.', 'Pick up broken glass with bare hands.'],
    },
    {
      title: 'Small fire in a beaker or on the bench',
      doNow: [
        'Turn off the gas, switch off the power and move other flammable materials away.',
        'Cover the beaker with a watch glass or smother with a damp towel or fire blanket to cut off the air.',
        'Use a fire extinguisher if the fire does not go out: pull the pin, aim the nozzle at the base of the fire, squeeze the handle, sweep side to side.',
        'If the fire spreads quickly: raise the alarm, leave the room, close the door and call the fire service.',
      ],
      never: [
        'Pour water on burning solvent or oil, on alkali metals, or on electrical equipment.',
        'Carry a burning vessel to another place.',
      ],
    },
    {
      title: 'Clothing or hair on fire',
      doNow: [
        'Stop, drop and roll to put out the flames; a bystander smothers them with a fire blanket or a thick coat.',
        'Use the emergency shower if one is nearby.',
        'Cool the burn with water and get emergency care.',
      ],
      never: ['Run: the air feeds the flames and makes them larger.'],
    },
    {
      title: 'Chemical spill',
      doNow: [
        'Alert everyone nearby and the person in charge; cordon off the area so no one steps in it.',
        'Small amount: put on gloves and goggles; scatter a suitable absorbent from the outside in. Acid: scatter sodium hydrogen carbonate (sodium bicarbonate) until the fizzing stops.',
        'Large amount, or a toxic or flammable volatile substance: put out ignition sources, leave the room and let trained people deal with it.',
      ],
      never: ['Wipe up concentrated acid or a strong oxidizer with paper or dry rags.', 'Wash it straight down the drain.'],
    },
    {
      title: 'Broken mercury thermometer',
      doNow: [
        'Open the windows for ventilation and keep everyone out of the area.',
        'Wearing gloves, gather the beads with two pieces of stiff card or a small dropper into a sealed jar containing water.',
        'Sprinkle sulfur powder on any remaining traces, then collect it; hand the jar to the person in charge.',
      ],
      never: [
        'Sweep with a brush or use a vacuum cleaner: the mercury breaks into smaller droplets and evaporates faster.',
        'Pour it down the drain or put it in ordinary trash.',
      ],
    },
    {
      title: 'Inhaling toxic gas or vapor',
      doNow: [
        'Move the casualty into fresh air, loosen clothing and keep them warm.',
        'Difficulty breathing, heavy coughing, dizziness: call emergency services and state the name of the gas.',
      ],
      never: ['Rush into an area with toxic gas to rescue someone without respiratory protection.'],
    },
    {
      title: 'Electric shock',
      doNow: [
        'Cut the power first: circuit breaker, main switch or unplug.',
        'If you cannot cut the power, use a dry non-conducting object (wooden stick, plastic chair) to separate the casualty from the source.',
        'Check breathing and pulse and call emergency services; give chest compressions and rescue breaths if you are trained.',
      ],
      never: ['Touch the casualty with bare hands before the power is off.'],
    },
  ],
};
