import type { ApparatusTexts } from '../../types.ts';

export const general: ApparatusTexts = {
  'retort-stand': {
    summary:
      'A retort stand is a heavy cast-iron or steel base with a vertical steel rod, used as a frame for mounting clamps, rings and glassware.',
    uses: [
      'Hold flasks, condensers and burettes at the right height when setting up a distillation or titration.',
      'Carry a ring clamp to support a filter funnel or separatory funnel above a receiving beaker.',
      'Hang spring balances, springs or pendulums in physics experiments.',
      'Hold test tubes or gas delivery tubes while preparing and collecting gases.',
    ],
    howTo: [
      'Place the stand on a flat, sturdy bench, away from the edge.',
      'Fasten the clamp and boss head to the rod at the height you need and tighten the locking screw.',
      'Arrange the apparatus so the heaviest part sits over the base and does not overhang the feet.',
      'Check that the stand does not wobble before adding chemicals or heating.',
      'To dismantle, loosen the clamp, support the apparatus with your hand, and only then lift it away.',
    ],
    variants: [
      { name: 'Rectangular base', note: 'A solid base that is more stable, often used for tall or heavy setups such as distillation.' },
      { name: 'A-shaped or V-shaped base', note: 'Light and compact, adequate for test tubes and small burettes.' },
      { name: 'Short and long rods', note: 'A rod of about 50 cm is enough for simple experiments; use 75 cm or longer for distillation or multi-level setups.' },
    ],
    alternatives: [
      'Use clamps mounted on the crossbar of a stainless steel frame when several setups must sit side by side; the trade-off is that it takes more space and is less flexible to move.',
      'Prop very light items with a heavy test tube rack, but this does not work with heating or tall apparatus.',
    ],
    cautions: [
      'Do not let the load overhang the base, because a center of gravity outside the base will topple the stand together with the glassware.',
      'Do not place the stand near the edge of the bench, because a light knock is enough to tip it over.',
      'Do not overtighten the locking screw once the clamp touches glass, because the force can break it.',
      'Keep corrosive chemicals off the rod, because rust jams the screw and weakens the rod.',
    ],
    tips: [
      'Weight the base or secure it to the bench with a G-clamp when the setup is taller than about 60 cm.',
      'Point the long foot of the base toward the bulky side of the setup to improve stability.',
    ],
    specs: [
      { label: 'Material', value: 'Cast iron or steel base; plated or powder-coated steel rod' },
      { label: 'Rod diameter', value: 'Usually 10 mm or 12 mm' },
    ],
    pairsWith: [
      { id: 'clamp', why: 'The clamp and boss head attach apparatus to the rod.' },
      { id: 'ring-clamp', why: 'The ring clamp mounts on the rod to hold a funnel or wire gauze.' },
      { id: 'burette-clamp', why: 'Holds the burette vertical on the rod during a titration.' },
      { id: 'round-bottom-flask', why: 'Clamped by the neck for heating or distillation.' },
    ],
  },

  clamp: {
    summary:
      'A clamp and boss head consists of a cross-shaped boss that fixes to the stand rod and an adjustable-screw clamp arm that holds glassware at the desired height.',
    uses: [
      'Hold the neck of a flask, a test tube or a condenser when assembling a distillation setup.',
      'Fix a test tube in place when heating it or preparing a gas.',
      'Hold the neck of a separatory funnel or a three-neck flask in a reaction setup.',
      'Hang or hold tubing, thermometers and sensors in physics experiments.',
    ],
    howTo: [
      'Mount the boss on the retort stand rod and tighten its locking screw at the height you need.',
      'Place the neck of the apparatus in the clamp so that the fixed jaw is below or behind it and the load rests on the fixed jaw.',
      'Turn the screw so the moving jaw closes until the item is held firmly and no longer turns or slides.',
      'Clamp at the neck or at a ground-glass joint, with the clamp arm pointing over the base of the stand.',
      'Shake the whole setup gently to check it before heating.',
    ],
    variants: [
      { name: 'Two-finger, padded', note: 'Rubber or heat-resistant plastic pads protect the glass; suitable for most glassware.' },
      { name: 'Three-finger', note: 'Wraps around the neck for a firmer hold on heavy flasks or long condensers.' },
      { name: 'Aluminum or plated steel clamp', note: 'Better heat resistance; the jaws must carry protective pads.' },
    ],
    alternatives: [
      'A hand-held test tube holder works for short tasks, but it cannot replace a clamp for long holding or heating.',
      'Use a ring clamp if the item has a flat or round base that sits on the ring; the trade-off is that it does not secure the item sideways.',
    ],
    cautions: [
      'Clamp only at the neck or a ground-glass joint, not on the bulging body, because the glass there is thin, cracks easily and the item can slip out.',
      'Do not overtighten, because glass expands when hot; tighten just enough to hold firmly.',
      'Keep the heavy part of the setup over the stand base, otherwise the stand will tip.',
      'Check that the jaw pads are intact, because bare metal against glass can crack it.',
    ],
    tips: [
      'Wrap a layer of heat-resistant cloth tape around the jaws when the pads are worn.',
      'Use a second clamp on a long assembly, such as a condenser, to prevent sagging.',
    ],
    specs: [
      { label: 'Material', value: 'Steel or aluminum, with rubber or silicone pads' },
      { label: 'Clamping range', value: 'Depends on the type, usually about 0 to 80 mm' },
    ],
    pairsWith: [
      { id: 'retort-stand', why: 'The retort stand is what the clamp mounts on.' },
      { id: 'round-bottom-flask', why: 'Holds the flask by the neck during distillation or reflux.' },
      { id: 'liebig-condenser', why: 'Holds the condenser inclined at the correct angle.' },
      { id: 'separatory-funnel', why: 'The funnel sits in a ring and is clamped at the neck.' },
    ],
  },

  'ring-clamp': {
    summary:
      'A ring clamp is a metal ring attached to a boss on the stand rod, used to hold funnels, separatory funnels or a heating gauze at a raised position.',
    uses: [
      'Support a filter funnel above a beaker or receiving flask.',
      'Hold a separatory funnel or dropping funnel upright.',
      'Support a wire gauze or pipeclay triangle when heating with an alcohol lamp or Bunsen burner.',
      'Hold round-bottom flasks in a cork ring during gentle heating.',
    ],
    howTo: [
      'Fit the boss of the ring onto the stand rod and tighten it lightly at approximately the right height.',
      'Place the apparatus on the ring so that its neck or body sits fully inside the ring.',
      'Adjust the height, then tighten the locking screw firmly.',
      'For a separatory funnel, place a beaker or flask directly under the stem.',
      'Shake gently to check that the ring does not turn or slip before adding liquid.',
    ],
    variants: [
      { name: '75 mm diameter ring', note: 'For small funnels and small flasks.' },
      { name: '100 to 120 mm diameter ring', note: 'For separatory funnels of 250 mL and larger, and for large wire gauzes.' },
      { name: 'Padded or plastic-coated ring', note: 'Protects glass resting directly on it; not for use as a support over an open flame.' },
    ],
    alternatives: [
      'Use a tripod when heating over a burner and a raised position is not needed; the trade-off is that the height cannot be adjusted continuously.',
      'Use a rubber or cork ring when you only need to keep a round-bottom flask upright on the bench.',
    ],
    cautions: [
      'Do not let a heavy load sit far out from the rod, because the ring tilts down and the item slides off.',
      'A metal ring gets very hot during heating, so do not touch it with bare hands until it has cooled completely.',
      'Do not put hot glass directly onto a cold, wet ring, because the sudden temperature difference can crack it.',
    ],
    tips: [
      'Set the ring a few centimeters below the mouth of the separatory funnel so the stopper is easy to open and the funnel is easy to shake.',
    ],
    specs: [
      { label: 'Material', value: 'Plated steel or aluminum' },
      { label: 'Ring diameter', value: 'Usually 75 mm to 120 mm' },
    ],
    pairsWith: [
      { id: 'retort-stand', why: 'The stand rod holds the ring at the right height.' },
      { id: 'separatory-funnel', why: 'The ring holds the separatory funnel upright while the layers separate.' },
      { id: 'funnel', why: 'Holds the filter funnel above the receiving beaker.' },
      { id: 'wire-gauze', why: 'The gauze rests on the ring to spread the heat evenly.' },
    ],
  },

  'burette-clamp': {
    summary:
      'A burette clamp is a spring-loaded two-finger clamp that holds a burette vertically on the stand rod, usually with two padded fingers that grip the glass tube.',
    uses: [
      'Hold a burette vertical during acid–base or redox titrations.',
      'Hold two burettes at once with a double clamp in comparative titrations.',
      'Hold a measuring tube or a small chromatography column upright.',
    ],
    howTo: [
      'Fix the clamp to the stand rod at a height that puts the burette\'s 0 mark at or slightly below eye level.',
      'Open the two fingers and place the burette between them on the straight section above the stopcock.',
      'Release the spring so the clamp grips the burette, then check that it is vertical by looking from two perpendicular directions.',
      'Place an Erlenmeyer flask or beaker under the tip, with a white background beneath to make the color change easy to see.',
      'To remove the burette, support it with your hand before opening the clamp.',
    ],
    variants: [
      { name: 'Single clamp', note: 'Holds one burette; common in school laboratories.' },
      { name: 'Double clamp', note: 'Holds two burettes side by side, convenient for multiple samples or comparisons.' },
      { name: 'Clamp with built-in white background', note: 'Has a white or blue tile behind the burette to make the scale and color change easier to read.' },
    ],
    alternatives: [
      'A padded clamp and boss head can serve when no burette clamp is available, but it is harder to keep the burette vertical and easy to overtighten.',
    ],
    cautions: [
      'Do not clamp over the stopcock or the tip of the burette, because the force can break the stopcock or the burette can slip.',
      'The burette must be vertical; if it is tilted, the volume reading is wrong.',
      'Do not push the burette hard into the clamp, because the thin wall cracks easily.',
      'Fill the burette while it is clamped low on the stand, then raise it, to avoid spills.',
    ],
    tips: [
      'Sight along the burette parallel to the stand rod for a quick check that it is straight.',
    ],
    specs: [
      { label: 'Material', value: 'Aluminum or steel, with rubber or plastic padded fingers' },
      { label: 'Suitable burette diameter', value: 'About 10 mm to 16 mm' },
    ],
    pairsWith: [
      { id: 'burette', why: 'The clamp holds the burette vertical during a titration.' },
      { id: 'retort-stand', why: 'The stand rod raises the clamp to the right height.' },
      { id: 'erlenmeyer', why: 'The Erlenmeyer flask sits under the burette and holds the solution being titrated.' },
    ],
  },

  'lab-jack': {
    summary:
      'A lab jack is a metal platform raised and lowered by a scissor mechanism with a hand crank, used to adjust the height of a heat source or bath without lifting the apparatus.',
    uses: [
      'Raise or lower a water bath or hot plate while the apparatus above stays fixed.',
      'Support a cooling bath or oil bath under a reaction flask and lower it quickly when heating must stop.',
      'Adjust the height of a light source, a vessel or an instrument on an optical bench.',
    ],
    howTo: [
      'Set the lab jack in its lowest position on a flat, sturdy bench.',
      'Place the heavy equipment in the exact center of the platform.',
      'Turn the crank slowly to raise the equipment to the position you need.',
      'To stop heating, turn the crank to lower the hot plate or bath well away from the flask.',
      'Keep loose cables and water hoses clear of the scissor mechanism.',
    ],
    variants: [
      { name: 'Small jack, 100 x 100 mm', note: 'For a mini hot plate, a lamp or a small bath.' },
      { name: 'Jack of 150 x 150 mm or larger', note: 'For a hot plate stirrer, an oil bath or a large heating mantle.' },
      { name: 'Hand-crank or screw jack', note: 'Easy to fine-tune; hydraulic or motorized types are for heavy loads.' },
    ],
    alternatives: [
      'Prop the equipment on wooden blocks or heat-resistant bricks when no jack is available, but the height adjustment is coarse and cannot be lowered quickly.',
      'Use a ring clamp on a retort stand if the item is light and has a suitable base; the trade-off is that you have to lift the item to adjust the height.',
    ],
    cautions: [
      'Do not exceed the rated load marked on the device, because the scissor mechanism will deform and collapse.',
      'Place the load centered; an off-center load makes the jack tilt and tip over.',
      'Keep chemicals from spilling into the screw mechanism, because corrosion makes it jam.',
      'Keep fingers out from between the scissor arms while turning, because they can be pinched.',
    ],
    tips: [
      'Place a heat-resistant pad or a metal plate on the platform when using it with a heat source.',
    ],
    specs: [
      { label: 'Material', value: 'Painted steel or stainless steel, with a flat platform' },
      { label: 'Adjustment', value: 'Hand crank or screw, continuous raising and lowering' },
    ],
    pairsWith: [
      { id: 'hot-plate-stirrer', why: 'Raises and lowers the hot plate stirrer beneath the reaction flask.' },
      { id: 'heating-mantle', why: 'Lets you drop the mantle away quickly when heating must stop.' },
      { id: 'water-bath', why: 'Adjusts the bath height so the flask is immersed to the right level.' },
      { id: 'retort-stand', why: 'The flask stays fixed on the stand while the jack moves only the heat source.' },
    ],
  },

  'test-tube-rack': {
    summary:
      'A test tube rack is a wooden, plastic or metal frame with round holes that holds test tubes upright and lets them drain when they are not in your hand.',
    uses: [
      'Hold several test tubes upright when running experiments in parallel.',
      'Sort and arrange samples in the order of the experiment.',
      'Drain test tubes after washing, inverted on the pegs.',
      'Stand test tubes in a water bath when using a plastic or metal rack that tolerates water.',
    ],
    howTo: [
      'Place the rack on a flat bench, away from the edge.',
      'Insert each test tube into a hole until its base touches the lower tier of the rack.',
      'Number or label the tubes in the order of the holes so they cannot be confused when you compare them.',
      'Pour chemicals into the tubes while they stand in the rack; do not hold the tube in your hand while pouring.',
      'After use, wipe the rack dry and wash off any chemicals on it.',
    ],
    variants: [
      { name: 'Wooden rack', note: 'Cheap and resistant to dilute acids, but it absorbs water and molds easily.' },
      { name: 'Polypropylene plastic rack', note: 'Chemical-resistant and usable in a water bath; the most common type today.' },
      { name: 'Metal or stainless steel wire rack', note: 'Heat-resistant and autoclavable, used for cultures or hot water baths.' },
      { name: 'Rack with drying pegs', note: 'Has pegs on which tubes are inverted to drain.' },
    ],
    alternatives: [
      'Stand test tubes in a tall beaker when there is no rack, but they tip easily and you cannot tell the positions apart.',
    ],
    cautions: [
      'Choose a rack whose holes fit the tube diameter, because holes that are too wide let the tube lean and fall.',
      'Do not put a freshly heated test tube straight into a plastic or wooden rack, because the rack can warp or scorch.',
      'Do not leave the rack at the edge of the bench or where people walk, because a falling rack breaks many tubes at once.',
    ],
    tips: [
      'Put a sheet of white paper under the rack to make color changes and precipitates easier to see.',
    ],
    specs: [
      { label: 'Common number of holes', value: '6, 12 or 24 holes' },
      { label: 'Common hole diameter', value: 'About 16 mm, 20 mm or 25 mm' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'The rack holds test tubes upright during experiments.' },
      { id: 'test-tube-holder', why: 'The test tube holder lifts tubes out of the rack when they need heating.' },
      { id: 'water-bath', why: 'A plastic or metal rack can be placed in a water bath.' },
      { id: 'dropper', why: 'Add reagents to the tubes while they stay in the rack.' },
    ],
  },

  'test-tube-holder': {
    summary:
      'A test tube holder is a spring-loaded wooden, metal or plastic clip used to hold a test tube while heating it or moving it.',
    uses: [
      'Hold a test tube while heating it directly in the flame of an alcohol lamp or Bunsen burner.',
      'Lift a hot test tube out of a water bath or a beaker of hot water.',
      'Hold a test tube while gently swirling or mixing a solution.',
    ],
    howTo: [
      'Squeeze the two jaws open and grip the tube about one third of the way down from the mouth.',
      'Release the holder so it grips firmly and the tube does not turn or slide.',
      'Tilt the tube at about 45 degrees, bring the liquid part into the flame and swirl continuously.',
      'Point the mouth of the tube away from yourself and others while heating.',
      'Put the hot tube in a rack to cool; do not rinse it with cold water straight away.',
    ],
    variants: [
      { name: 'Wooden holder', note: 'Insulates well and is common in schools, but it can scorch if left near a flame for long.' },
      { name: 'Metal holder with pads', note: 'Durable and heat-resistant, but it conducts heat, so it needs an insulated handle.' },
      { name: 'Heat-resistant plastic holder', note: 'Light and chemical-resistant, used for hot water baths.' },
    ],
    alternatives: [
      'Heat the tube in a beaker of hot water standing on a stand, then lift it out with tongs or forceps, when direct flame heating is not needed.',
      'Use a clamp on a stand when the tube must be held fixed for long heating.',
    ],
    cautions: [
      'Do not hold the tube too close to the base or to the mouth, because your hand would be near the flame and the tube may slip; grip about one third down from the mouth.',
      'Do not point the mouth of the tube at anyone, because boiling liquid can erupt and spray out.',
      'Do not heat one spot only, because bumping throws liquid out; keep swirling gently.',
      'Do not fill the tube more than one third when heating, because the liquid can boil over.',
    ],
    tips: [
      'Keep the tube tilted and swirl it so the liquid heats evenly throughout.',
    ],
    specs: [
      { label: 'Material', value: 'Wood, stainless steel or heat-resistant plastic' },
      { label: 'Suitable tube diameter', value: 'Usually 16 mm to 25 mm' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'The holder grips the test tube during heating or transport.' },
      { id: 'alcohol-lamp', why: 'A tube held in the holder is passed through the alcohol lamp flame.' },
      { id: 'bunsen-burner', why: 'Used when heating a test tube with a Bunsen burner.' },
      { id: 'test-tube-rack', why: 'Stand the tube in the rack to cool after heating.' },
    ],
  },

  'crucible-tongs': {
    summary:
      'Crucible tongs are long metal tongs with two curved jaws, used to pick up and move a crucible or other very hot objects.',
    uses: [
      'Lift a red-hot crucible out of a furnace or flame.',
      'Move a crucible to a desiccator to cool.',
      'Pick up hot solids, such as pieces of metal, during burning or ignition.',
    ],
    howTo: [
      'Preheat the tips for a few seconds near the heat source to avoid thermal shock to the crucible.',
      'Squeeze the handles to open the jaws and grip the crucible wall firmly near the rim.',
      'Lift the crucible straight up and keep it level so the contents do not spill.',
      'Set the crucible on a heat-resistant mat or a pipeclay triangle to cool, or transfer it to a desiccator.',
      'Let the tongs cool before storing them; do not dip them in water while hot.',
    ],
    variants: [
      { name: 'Stainless steel tongs, 25 to 30 cm long', note: 'The common type, long enough to keep your hand clear of the furnace or burner heat.' },
      { name: 'Platinum-tipped or narrow curved-tip tongs', note: 'Used with platinum crucibles to avoid contamination; choose them for precise analytical work.' },
      { name: 'Furnace tongs', note: 'Longer, with insulated handles, for use with high-temperature furnaces.' },
    ],
    alternatives: [
      'Ordinary tongs or a test tube holder can move a small crucible at low temperature, but they lack the length and grip needed for red-hot items.',
    ],
    cautions: [
      'Do not use wet tongs, because contact with a red-hot object produces steam and can crack the crucible.',
      'Do not put a red-hot crucible on a cold or wet surface, because the sudden temperature difference breaks it.',
      'Wear heat-resistant gloves when handling red-hot items, because the metal handles also heat up.',
      'Do not touch hot tongs to chemicals, because the tips can be contaminated or corroded.',
    ],
    tips: [
      'Keep a separate pair of tongs for crucibles and hot objects; do not share them with tongs used for corrosive chemicals.',
    ],
    specs: [
      { label: 'Material', value: 'Stainless steel or nickel-plated steel' },
      { label: 'Common length', value: 'About 20 cm to 30 cm' },
    ],
    pairsWith: [
      { id: 'crucible', why: 'The crucible is the item the tongs lift while it is hot.' },
      { id: 'clay-triangle', why: 'Set the hot crucible on the pipeclay triangle to cool for a while.' },
      { id: 'desiccator', why: 'Transfer the crucible to a desiccator to cool without picking up moisture.' },
      { id: 'bunsen-burner', why: 'The heat source for firing the crucible or preheating the tongs.' },
    ],
  },

  'cork-ring': {
    summary:
      'A cork ring is a ring-shaped support of rubber, cork or foam that lets a round-bottom flask stand upright on the bench or in a bath.',
    uses: [
      'Keep a round-bottom flask upright while pouring or waiting for it to cool.',
      'Steady a round-bottom flask in a water bath or oil bath so it does not roll.',
      'Hold a cooled round-bottom flask on the bench or in a large beaker for transport.',
    ],
    howTo: [
      'Choose a ring whose opening fits the flask diameter, so the base of the flask sits snugly in the ring.',
      'Place the ring on a stable, dry, clean surface.',
      'Set the base of the flask in the center of the ring and check that it stands upright.',
      'If the flask is still hot, let it cool a little before placing it on a rubber ring.',
      'For long-term support, also clamp the flask by the neck with a clamp and boss head.',
    ],
    variants: [
      { name: 'Rubber ring', note: 'Durable, moderately chemical-resistant and easy to wipe clean; the most common type.' },
      { name: 'Cork ring', note: 'Insulates well, but it absorbs chemicals and crumbles easily.' },
      { name: 'Foam or silicone ring', note: 'Withstands more heat than rubber; use when the flask is still warm.' },
    ],
    alternatives: [
      'Stand the round-bottom flask in a glass beaker or a large Erlenmeyer flask as a temporary base, but it is less stable than a ring.',
      'Use a ring clamp on a retort stand when the flask must be held at a fixed height.',
    ],
    cautions: [
      'Do not set a red-hot flask on a rubber or cork ring, because the ring can deform or burn.',
      'Do not use a cracked or worn ring, because the flask can slip and tip while holding liquid.',
      'Do not use this ring to support a flask being heated directly over a flame; it is only for cool or warm flasks.',
    ],
    tips: [
      'For a tall-necked round-bottom flask in the ring, add a clamp to stop it leaning while you pour.',
    ],
    specs: [
      { label: 'Material', value: 'Rubber, cork or silicone' },
      { label: 'Opening diameter', value: 'Choose by flask size, usually 50 mm to 120 mm' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'The ring keeps the round-bottom flask upright when it is not clamped.' },
      { id: 'distilling-flask', why: 'Supports the distilling flask while setting up or dismantling the apparatus.' },
      { id: 'water-bath', why: 'Keeps the round-bottom flask steady in the bath.' },
    ],
  },

  thermometer: {
    summary:
      'A thermometer is a thin glass tube containing a liquid (dyed alcohol or mercury) or an electronic probe, used to measure the temperature of liquids, gases or solids.',
    uses: [
      'Monitor the temperature of a reaction or a water bath.',
      'Measure the boiling point and vapor temperature during distillation.',
      'Determine a melting point when heating a sample in a capillary tube.',
      'Measure ambient or solution temperature in physics and biology experiments.',
    ],
    howTo: [
      'Choose a thermometer whose range covers the temperature you need, with a margin above the expected value.',
      'Hold the thermometer with a clamp or a stopper; do not let it rest against the wall or base of the vessel.',
      'Immerse the bulb in the middle of the liquid, down to the immersion mark if there is one.',
      'Wait several tens of seconds for the reading to settle, then read at eye level to avoid parallax error.',
      'In distillation, place the top of the bulb level with the opening of the side arm leading to the condenser.',
      'After measuring, let it cool before wiping and returning it to its case.',
    ],
    variants: [
      { name: 'Dyed-alcohol thermometer', note: 'Safer than mercury, usually reading from -20 to 110 °C; common in schools.' },
      { name: 'Mercury thermometer', note: 'Accurate, with a wide range up to 360 °C, but toxic, so many labs have replaced it.' },
      { name: 'Electronic thermometer and thermocouple', note: 'Fast to read, can measure high temperatures or log continuously with a data logger.' },
    ],
    alternatives: [
      'Use a thermocouple or temperature sensor connected to a logger for continuous recording or for temperatures beyond the range of a glass thermometer.',
      'Use an infrared thermometer to measure surface temperature at a distance; the trade-off is that it cannot measure the temperature inside a liquid.',
    ],
    cautions: [
      'Do not use a thermometer as a stirring rod, because the thin bulb wall breaks easily.',
      'Do not let the bulb touch the bottom or the hot wall of the vessel, because the reading will be higher than the true liquid temperature.',
      'If a mercury thermometer breaks: do not sweep or vacuum, open windows for ventilation, collect the mercury with sulfur powder or a dedicated spill kit, and notify your teacher or the person in charge.',
      'Do not use a thermometer beyond its scale, because the liquid inside can burst the tube.',
      'Do not plunge a hot thermometer into cold water, because thermal shock cracks it.',
    ],
    tips: [
      'If the liquid column is split, tell the person in charge to replace it or deal with it properly; do not shake or heat the thermometer yourself.',
    ],
    specs: [
      { label: 'Common range', value: '-10 to 110 °C or -10 to 360 °C' },
      { label: 'Graduation', value: 'Usually 1 °C or 0.5 °C; precision types 0.1 °C' },
    ],
    pairsWith: [
      { id: 'thermometer-adapter', why: 'Holds the thermometer gas-tight in a ground-glass joint during distillation.' },
      { id: 'still-head', why: 'The thermometer measures vapor temperature at the distillation head.' },
      { id: 'water-bath', why: 'Monitors the water bath temperature.' },
      { id: 'clamp', why: 'The clamp and boss head holds the thermometer so it does not touch the bottom.' },
    ],
  },

  balance: {
    summary:
      'An electronic balance measures mass with a force sensor and a digital display, used to weigh chemicals and samples with a precision from 0.1 g to 0.0001 g depending on the type.',
    uses: [
      'Weigh solid chemicals to prepare solutions of known concentration.',
      'Weigh samples and products to calculate reaction yield.',
      'Determine the mass of a crucible or flask before and after ignition or drying.',
      'Weigh objects to calculate density or for physics experiments.',
    ],
    howTo: [
      'Place the balance on a flat, stable bench free of vibration and drafts, then adjust the feet until the bubble is centered.',
      'Switch the balance on and let it stabilize as instructed, usually a few minutes for an analytical balance.',
      'Close the draft shield of an analytical balance when reading the value.',
      'Put a clean container, such as a weighing boat or beaker, on the pan and press tare to return to zero.',
      'Add the chemical to the container gradually with a spatula and read the value once it is stable.',
      'Clean up any spilled chemical and switch off or set to standby as your lab requires.',
    ],
    variants: [
      { name: 'Top-loading (technical) balance', note: 'Readability 0.01 g or 0.1 g, for routine preparation and weighing larger amounts.' },
      { name: 'Analytical balance', note: 'Readability 0.0001 g, with an enclosed draft shield, for quantitative analysis.' },
      { name: 'Semi-micro balance', note: 'Readability 0.00001 g, for very small amounts, and it needs an anti-vibration table.' },
    ],
    alternatives: [
      'Use a mechanical or pan balance with standard masses when there is no power or for comparison; the trade-off is that it is slower and less precise.',
      'Measure a liquid\'s volume with a graduated cylinder and convert to mass using its density when no balance is available, but the error is larger.',
    ],
    cautions: [
      'Do not place chemicals directly on the pan, because they contaminate and corrode it; always use a weighing boat or weighing paper.',
      'Do not weigh anything hot or warm, because convection currents make the reading wrong; let it cool to room temperature, ideally in a desiccator.',
      'Do not exceed the maximum capacity marked on the balance, because it damages the sensor.',
      'Do not move a calibrated balance without checking its leveling and calibration again.',
    ],
    tips: [
      'Use the same analytical balance for both the empty and the full container to cancel out systematic error.',
      'Handle objects with tongs or clean gloves when weighing precisely, because oil from your hands adds mass.',
    ],
    specs: [
      { label: 'Readability', value: '0.1 g, 0.01 g, 0.001 g or 0.0001 g depending on type' },
      { label: 'Maximum capacity of a technical balance', value: 'Usually a few hundred grams to a few kilograms' },
    ],
    pairsWith: [
      { id: 'spatula', why: 'Scoops solid chemical into the weighing boat a little at a time.' },
      { id: 'watch-glass', why: 'A watch glass serves as a container when weighing small amounts.' },
      { id: 'beaker', why: 'Weigh an empty beaker directly and tare it to weigh chemicals or liquids.' },
      { id: 'volumetric-flask', why: 'Weigh the substance accurately to prepare a standard solution.' },
      { id: 'desiccator', why: 'Lets the sample cool and dry before weighing.' },
    ],
  },

  'ph-meter': {
    summary:
      'A pH meter has a glass electrode and a meter body; it measures the potential between the electrode and a reference electrode and displays the pH of a solution, with higher accuracy than litmus paper.',
    uses: [
      'Measure the pH of acid, base and buffer solutions.',
      'Follow the pH during an acid–base titration to plot the titration curve.',
      'Check the pH of water, soil or culture media.',
      'Adjust the pH of a buffer solution to a desired value.',
    ],
    howTo: [
      'Switch on the meter, remove the storage cap and rinse the electrode with distilled water, blotting gently with soft paper; do not rub.',
      'Calibrate with standard buffer solutions, usually pH 4, 7 and 10, starting with pH 7.',
      'Rinse the electrode with distilled water between buffers and between samples.',
      'Immerse the electrode in the sample so the glass bulb is fully submerged, stir gently and wait for the reading to stabilize.',
      'Record the temperature with the pH if the meter does not compensate for temperature automatically.',
      'After measuring, rinse the electrode and return it to the KCl storage solution, with the cap on.',
    ],
    variants: [
      { name: 'Benchtop meter', note: 'High accuracy, with multi-point calibration and the option to connect a data logger.' },
      { name: 'Handheld meter', note: 'Compact, for field work or teaching; less accurate than a benchtop meter.' },
      { name: 'Combination or separate electrodes', note: 'A combination electrode puts the glass electrode and the reference electrode in one body, which is more convenient.' },
    ],
    alternatives: [
      'Use pH indicator paper or a color indicator when you only need an estimate of pH; the trade-off is much lower accuracy.',
    ],
    cautions: [
      'Store the electrode in KCl storage solution, not in distilled water, because distilled water leaches out ions and the electrode becomes slow or fails.',
      'Do not let the electrode dry out, because the glass membrane loses its activity.',
      'Do not let the electrode hit the bottom or the stir bar, because the thin glass bulb breaks easily.',
      'Calibrate before each session with in-date buffers, because old or contaminated buffers give wrong results.',
    ],
    tips: [
      'Choose two buffers that bracket the pH range you will measure for the most accurate calibration.',
      'If the electrode is sluggish, clean it with a suitable cleaning solution following the manufacturer\'s instructions.',
    ],
    specs: [
      { label: 'Measuring range', value: 'Usually pH 0 to 14' },
      { label: 'Resolution', value: '0.1 or 0.01 pH depending on the meter' },
      { label: 'Common calibration buffers', value: 'pH 4.01, 7.00 and 10.01 at 25 °C' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Holds the sample and buffer solutions while the electrode is immersed.' },
      { id: 'wash-bottle', why: 'A wash bottle of distilled water rinses the electrode between measurements.' },
      { id: 'burette', why: 'In a pH titration, add titrant from the burette and record pH against volume.' },
      { id: 'hot-plate-stirrer', why: 'Stirs the solution evenly during measurement or titration.' },
    ],
  },

  'indicator-paper': {
    summary:
      'pH indicator paper is paper impregnated with a mixture of indicators that change color with the pH of a solution, used for a quick check of whether it is acidic, basic or neutral.',
    uses: [
      'Quickly check whether a solution is acidic, basic or neutral.',
      'Estimate the pH of water samples, beverages or experimental solutions.',
      'Test gases that dissolve in water, such as acidic or basic gases, using moistened paper.',
    ],
    howTo: [
      'Tear off a small strip with forceps or clean, dry fingers.',
      'Touch the end of the strip to the solution with a stirring rod, or dip it in briefly; do not soak it.',
      'Wait a few seconds, as the manufacturer directs, for the color to settle.',
      'Compare the strip with the color chart on the container under white light.',
      'Record the pH of the closest color block and discard the used strip.',
    ],
    variants: [
      { name: 'Universal paper', note: 'Covers the full pH 1 to 14 range, accurate to about 1 pH unit.' },
      { name: 'Narrow-range paper', note: 'Covers a narrow pH range, for example 5 to 8, and distinguishes 0.5 or 0.3 units.' },
      { name: 'Litmus paper', note: 'Only shows acid (blue litmus turns red) or base (red litmus turns blue), without a pH value.' },
    ],
    alternatives: [
      'Use a pH meter when you need a precise value to 0.01.',
      'Use a color indicator solution such as phenolphthalein or methyl orange to watch the color change in a titration.',
    ],
    cautions: [
      'Do not dip the whole container or soak the strip in the stock solution, because the indicator dissolves and contaminates the solution.',
      'Do not use damp or expired paper, because the color can be wrong.',
      'Strongly colored solutions or strong oxidizers can bleach the paper, so the result is unreliable.',
      'Keep the container tightly closed and away from light and acid or base vapors, because the paper reacts with gases in the room.',
    ],
    tips: [
      'Check again with narrow-range paper after universal paper has given a rough result.',
    ],
    specs: [
      { label: 'Universal range', value: 'pH 1 to 14' },
      { label: 'Accuracy', value: 'About 0.5 to 1 pH unit' },
    ],
    pairsWith: [
      { id: 'glass-rod', why: 'Use a stirring rod to take a drop of solution and touch it to the paper.' },
      { id: 'watch-glass', why: 'Place the paper on a watch glass to spot the sample and observe the color.' },
      { id: 'forceps', why: 'Forceps pick up the strip so your fingers do not touch chemicals.' },
      { id: 'ph-meter', why: 'The pH meter confirms the result accurately.' },
    ],
  },

  stopwatch: {
    summary:
      'A stopwatch measures a time interval when you press start and stop, usually with a resolution of 0.01 s, and is used in experiments that need timing.',
    uses: [
      'Measure the fall time of an object or the period of a pendulum.',
      'Measure reaction time, such as the time to a color change or to form a precipitate.',
      'Time a trolley moving down an inclined plane.',
      'Time heating when plotting a temperature-versus-time graph.',
    ],
    howTo: [
      'Reset to zero before measuring.',
      'Press start exactly when the event begins and stop exactly when it ends.',
      'Read the display and record the value immediately.',
      'Repeat the measurement at least three times and take the mean.',
      'For oscillations, time many periods, for example 10 or 20, and divide by the number of periods.',
    ],
    variants: [
      { name: 'Digital stopwatch', note: 'Resolution 0.01 s, the most common type today.' },
      { name: 'Mechanical stopwatch', note: 'Resolution 0.1 s or 0.2 s, needs no battery.' },
      { name: 'Timer connected to a photogate', note: 'Gives more accurate times because it removes human reaction delay.' },
    ],
    alternatives: [
      'Use a photogate with a timer for very short intervals, because human reaction delay is about 0.2 s.',
      'Use a phone clock when no stopwatch is available; it is about as accurate for intervals of a few seconds or longer.',
    ],
    cautions: [
      'Human reaction delay is around 0.2 s, so do not trust hand timing of intervals shorter than a few seconds; repeat the measurement.',
      'Do not start or stop earlier or later than usual, because that creates a systematic error; press consistently.',
      'Check the battery before measuring, because a weak battery dims the display and can cause errors.',
    ],
    tips: [
      'Have one person only operate the stopwatch while another watches and gives the signal, to reduce mistakes.',
    ],
    specs: [
      { label: 'Typical resolution', value: '0.01 s' },
      { label: 'Human reaction delay', value: 'About 0.1 to 0.3 s' },
    ],
    pairsWith: [
      { id: 'pendulum-bob', why: 'Measures the period of a simple pendulum.' },
      { id: 'inclined-plane', why: 'Times the trolley as it moves down the inclined plane.' },
      { id: 'dynamics-cart', why: 'Times the dynamics trolley over a measured distance.' },
      { id: 'photogate', why: 'The photogate replaces hand timing for more accurate results.' },
    ],
  },

  ruler: {
    summary:
      'A ruler (metre rule) is a flat bar with graduations, usually 30 cm or 1 m long, used to measure length to a smallest division of 1 mm.',
    uses: [
      'Measure length, height and distance in physics experiments.',
      'Measure the extension of a spring or the length of a simple pendulum.',
      'Measure the size of a specimen or a biological slide.',
      'Draw straight lines when plotting graphs or diagrams.',
    ],
    howTo: [
      'Choose a ruler whose range exceeds the length to be measured and whose smallest division suits the task.',
      'Lay the ruler along the object with the 0 mark aligned with one end of the object.',
      'Place your eye directly above the mark being read to avoid parallax error.',
      'Read to the smallest division, then estimate half a division if needed.',
      'Measure several times and take the mean.',
    ],
    variants: [
      { name: '20 to 30 cm plastic ruler', note: 'Cheap, for small objects and graph plotting.' },
      { name: '1 m wooden or aluminum ruler', note: 'For longer distances, such as drop height or pendulum string length.' },
      { name: 'Steel ruler', note: 'Durable, with finer and more accurate graduations, and it deforms less.' },
    ],
    alternatives: [
      'Use a vernier caliper or micrometer when you need better accuracy than 1 mm.',
      'Use a tape measure for curved paths or long distances; the trade-off is lower accuracy.',
    ],
    cautions: [
      'If the end of the ruler is worn, do not use the end as the 0 mark; start from the 1 cm mark or another clear mark and subtract.',
      'Do not read with your eye at an angle, because parallax error shifts the reading.',
      'Do not measure with a bent or wet ruler, because the length error is large.',
    ],
    tips: [
      'Put the graduated edge right against the object to avoid a gap between the scale and the object.',
    ],
    specs: [
      { label: 'Smallest division', value: '1 mm' },
      { label: 'Common ranges', value: '20 cm, 30 cm or 100 cm' },
    ],
    pairsWith: [
      { id: 'pendulum-bob', why: 'Measures the string length of a simple pendulum.' },
      { id: 'spring', why: 'Measures the extension of a spring.' },
      { id: 'inclined-plane', why: 'Measures the length and height of the inclined plane.' },
      { id: 'vernier-caliper', why: 'Use it when you need better accuracy than a ruler gives.' },
    ],
  },

  'vernier-caliper': {
    summary:
      'A vernier caliper has a main scale and a sliding vernier scale, with outside jaws, inside jaws and a depth rod, and measures length with a resolution of usually 0.02 mm or 0.05 mm.',
    uses: [
      'Measure the outside diameter of a tube, rod or ball.',
      'Measure the inside diameter of a tube or hole with the upper jaws.',
      'Measure the depth of a hole or groove with the depth rod.',
      'Measure small dimensions in physics experiments, such as wire diameter or a block.',
    ],
    howTo: [
      'Close the jaws and check that the vernier zero lines up with the zero of the main scale; note the zero error if it does not.',
      'Open the jaws and place the object between the outside jaws, snug against the fixed jaw.',
      'Slide the vernier until both jaws touch the object lightly, then tighten the locking screw.',
      'Read the whole millimeters on the main scale just before the vernier zero.',
      'Find the vernier line that coincides with a main scale line and multiply by the resolution to get the fraction.',
      'Add the two parts and subtract the zero error if there is one.',
    ],
    variants: [
      { name: 'Vernier with 10 divisions', note: 'Accuracy 0.1 mm, common on student calipers.' },
      { name: 'Vernier with 20 divisions', note: 'Accuracy 0.05 mm, widely used in laboratories.' },
      { name: 'Vernier with 50 divisions', note: 'Accuracy 0.02 mm, allowing more precise measurement.' },
      { name: 'Digital or dial caliper', note: 'Read directly from a screen or dial, usually with 0.01 mm resolution.' },
    ],
    alternatives: [
      'Use a micrometer when you need a resolution of 0.01 mm on small objects.',
      'Use a ruler if you only need an accuracy of 1 mm.',
    ],
    cautions: [
      'Check the zero error before each measurement, because it carries into every result.',
      'Do not clamp too hard on the object, because it deforms soft objects and causes errors.',
      'Do not measure an object that is hot or rotating, because it damages the caliper and can cause injury.',
      'Read perpendicular to the scale, because parallax shifts the coinciding line.',
    ],
    tips: [
      'Measure three times at different positions on the object and take the mean to reduce error.',
    ],
    specs: [
      { label: 'Resolution', value: '0.02 mm, 0.05 mm or 0.1 mm' },
      { label: 'Common range', value: '0 to 150 mm' },
    ],
    pairsWith: [
      { id: 'ruler', why: 'Measure roughly with a ruler, then use the caliper for the accurate value.' },
      { id: 'micrometer', why: 'The micrometer gives 0.01 mm accuracy when the object is smaller.' },
      { id: 'pendulum-bob', why: 'Measures the diameter of the pendulum bob.' },
      { id: 'balance', why: 'Combine size and mass measurements to calculate density.' },
    ],
  },

  micrometer: {
    summary:
      'A micrometer has a C-shaped frame, a fixed anvil and a precision screw spindle, and measures small dimensions with a resolution of 0.01 mm.',
    uses: [
      'Measure the diameter of wire, fine fibers or small rods.',
      'Measure the thickness of metal sheet, paper or thin film.',
      'Measure the diameter of a ball or a small part that needs high accuracy.',
    ],
    howTo: [
      'Clean both measuring faces, turn the thimble until the faces touch lightly using the ratchet, and read the zero.',
      'Note the zero error if the zero of the thimble does not line up with the reference line.',
      'Open the faces with the thimble and place the object between them.',
      'Turn the ratchet until it clicks a few times; do not turn the thimble hard.',
      'Read the millimeters and half millimeters on the sleeve, then the hundredths of a millimeter on the thimble.',
      'Add them and subtract the zero error if there is one.',
    ],
    variants: [
      { name: 'Outside micrometer, 0 to 25 mm', note: 'The most common type; choose the size range to match the object.' },
      { name: 'Digital micrometer', note: 'Shows a number, easy to read, with 0.001 mm resolution on some models.' },
      { name: 'Inside and depth micrometers', note: 'For holes or grooves the outside jaws cannot measure.' },
    ],
    alternatives: [
      'Use a vernier caliper with 0.02 mm resolution if 0.01 mm accuracy is not required.',
      'Wind the wire into many tight turns, measure the total length and divide by the number of turns, when only a ruler is available.',
    ],
    cautions: [
      'Always tighten with the ratchet, because turning the thimble directly can squeeze the object and deform it or damage the screw.',
      'Check the zero error each time, because dirty or worn faces shift the reading.',
      'Do not measure an object that is hot or moving, because of thermal expansion and wear on the faces.',
      'Leave the faces slightly apart when storing it, not locked tight, because thermal expansion can damage it.',
    ],
    tips: [
      'Measure at several positions and in several perpendicular directions to detect an object that is not uniformly round.',
    ],
    specs: [
      { label: 'Resolution', value: '0.01 mm' },
      { label: 'Common range', value: '0 to 25 mm' },
      { label: 'Screw pitch', value: '0.5 mm per turn' },
    ],
    pairsWith: [
      { id: 'vernier-caliper', why: 'Measure roughly with a vernier caliper before using the micrometer.' },
      { id: 'ruler', why: 'A ruler covers larger lengths that the micrometer cannot span.' },
      { id: 'balance', why: 'Measure the size and mass of an object to calculate density.' },
    ],
  },

  'spring-balance': {
    summary:
      'A spring balance is a spring with a hook and a graduated scale that measures force from the extension of the spring, usually in newtons or gram-force.',
    uses: [
      'Measure the weight of an object by hanging it from the hook.',
      'Measure the pulling force or friction when dragging an object along a surface.',
      'Measure the upthrust (buoyant force) when an object is immersed in a liquid.',
      'Test Hooke\'s law by measuring force and extension.',
    ],
    howTo: [
      'Choose a spring balance whose range exceeds the expected force and whose graduation suits the task.',
      'Hold or hang the balance vertically to measure weight, or along the direction of the force when measuring a pull.',
      'Set the zero mark with no force applied, using the adjusting screw if there is one.',
      'Attach the object, wait for the pointer to settle and read at eye level with the mark.',
      'Read in the units of the scale and convert to N if needed.',
    ],
    variants: [
      { name: 'Tube spring balance', note: 'The spring sits in a tube with a scale; inexpensive and common in schools.' },
      { name: 'Dial spring balance', note: 'A pointer turns on a dial, easier to read for larger forces.' },
      { name: 'Electronic force meter', note: 'A force sensor with a digital reading that can connect to a data logger.' },
    ],
    alternatives: [
      'Use an electronic balance and multiply by g to find the weight of a small object; the trade-off is that it cannot measure force in other directions.',
      'Use a spring of known stiffness and a ruler to find force from the extension, but it needs calibration.',
    ],
    cautions: [
      'Do not hang an object beyond the range, because the spring stretches permanently and loses accuracy.',
      'Keep the balance aligned with the direction of the force, because a tilted balance makes the pointer rub on the tube and gives a wrong reading.',
      'Check the zero before each measurement, because a fatigued spring shifts the zero.',
      'Pull slowly and do not jerk, because a dynamic force gives a wrong reading and harms the spring.',
    ],
    tips: [
      'Read at the mark where the pointer rests; if the pointer oscillates, take the mean value.',
    ],
    specs: [
      { label: 'Common ranges', value: '1 N, 5 N, 10 N' },
      { label: 'Graduation', value: 'Usually 0.02 N to 0.1 N depending on type' },
    ],
    pairsWith: [
      { id: 'retort-stand', why: 'Hangs the spring balance vertically from the stand rod.' },
      { id: 'slotted-masses', why: 'Masses of known value to measure or calibrate force.' },
      { id: 'inclined-plane', why: 'Measures the force needed to pull an object up the inclined plane.' },
      { id: 'beaker', why: 'A beaker of water is used when measuring upthrust.' },
    ],
  },

  manometer: {
    summary:
      'A U-tube manometer is a U-shaped glass tube containing a liquid, and it measures a pressure difference from the difference in liquid levels between the two arms.',
    uses: [
      'Measure gas pressure relative to atmospheric pressure.',
      'Check the tightness and pressure of an apparatus under vacuum or gas.',
      'Demonstrate liquid pressure in physics experiments.',
      'Monitor small pressure differences in gas experiments.',
    ],
    howTo: [
      'Mount the manometer vertically on a stand and fill it with liquid to the middle, with both arms at the same level when unconnected.',
      'Use flexible tubing to connect one arm to the gas source or vessel to be measured, and leave the other arm open to the atmosphere.',
      'Wait for the liquid to settle, then read the height difference between the two surfaces at eye level.',
      'Calculate the gauge pressure: p = ρ g h, where ρ is the density of the liquid and h is the level difference.',
      'At the end, disconnect the tubing slowly so the liquid is not sucked or pushed violently.',
    ],
    variants: [
      { name: 'Water-filled', note: 'Sensitive to small pressures because water is light, but it has a low range.' },
      { name: 'Oil-filled', note: 'A liquid lighter than water, with higher sensitivity and less evaporation.' },
      { name: 'Mercury-filled', note: 'Used for large pressures but toxic, so now rarely used in schools.' },
    ],
    alternatives: [
      'Use an electronic pressure sensor when you need accuracy or continuous recording; the trade-off is that it needs calibration and a power supply.',
      'Use a dial pressure gauge for higher pressures.',
    ],
    cautions: [
      'Do not blow hard into one arm, because the liquid is pushed out and can splash.',
      'Do not measure a pressure beyond what the liquid column can support, because the liquid is pushed out of the tube.',
      'Use mercury only with a proper spill-handling procedure, because mercury vapor is toxic.',
      'Keep the tube vertical, because tilting makes the level difference read wrongly.',
    ],
    tips: [
      'Dye a light liquid so the surfaces are easy to see.',
    ],
    specs: [
      { label: 'Formula', value: 'Δp = ρ g h' },
      { label: '1 cm of water', value: 'About 98 Pa' },
    ],
    pairsWith: [
      { id: 'rubber-tubing', why: 'Flexible tubing connects the manometer to the apparatus being measured.' },
      { id: 'vacuum-pump', why: 'Measures the level of vacuum when the pump is running.' },
      { id: 'ruler', why: 'A ruler measures the level difference between the two arms.' },
      { id: 'gas-syringe', why: 'Generates a small gas pressure to measure.' },
    ],
  },

  hydrometer: {
    summary:
      'A hydrometer is a glass float with a weighted bulb and a graduated stem; it measures the density or specific gravity of a liquid from how deeply it sinks.',
    uses: [
      'Measure the density of solutions such as acid, salt or sugar solutions.',
      'Check the concentration of a solution, such as battery acid or brine.',
      'Follow fermentation from the fall in specific gravity.',
      'Demonstrate Archimedes\' principle in teaching.',
    ],
    howTo: [
      'Pour the liquid into a tall graduated cylinder, deep enough for the hydrometer to float freely without touching the bottom.',
      'Lower the hydrometer in gently, holding it with your hand and letting go when it floats, and spin it lightly to dislodge clinging bubbles.',
      'Wait for it to settle, without touching the cylinder wall.',
      'Read the mark at the level of the liquid surface, with your eye level with the surface.',
      'Record the liquid temperature and apply a correction from the table if needed.',
      'Remove, rinse and dry it before storing.',
    ],
    variants: [
      { name: 'Hydrometer for liquids denser than water', note: 'Scale from 1.000 upward, for salt solutions and acids.' },
      { name: 'Hydrometer for liquids lighter than water', note: 'Scale below 1.000, for alcohol and oils.' },
      { name: 'Alcoholometer and saccharometer', note: 'Scales graduated in alcohol strength or sugar content, used in food and drink work.' },
    ],
    alternatives: [
      'Use a pycnometer and an analytical balance when you need higher accuracy.',
      'Weigh a known volume measured with a volumetric flask on an electronic balance to calculate density, when no hydrometer is available.',
    ],
    cautions: [
      'Do not let the hydrometer touch the bottom or the wall of the cylinder, because the reading will be wrong.',
      'Read at the plane of the liquid surface with your eye level with it, because reading from an angle or at the wrong meniscus point causes error.',
      'Handle it gently, because the thin glass stem breaks easily if it hits the bottom of the cylinder.',
      'Use the scale and calibration temperature marked on the instrument, because temperature affects density.',
    ],
    tips: [
      'Use a cylinder with a diameter well above that of the hydrometer to reduce wall effects.',
    ],
    specs: [
      { label: 'Scale', value: 'Each hydrometer covers only a narrow range, so choose the right range' },
    ],
    pairsWith: [
      { id: 'graduated-cylinder', why: 'A tall graduated cylinder holds the liquid so the hydrometer floats freely.' },
      { id: 'thermometer', why: 'Measures the temperature to correct the density.' },
      { id: 'beaker', why: 'Holds the sample before it is poured into the cylinder.' },
    ],
  },

  microscope: {
    summary:
      'A light microscope uses objective and eyepiece lenses to magnify thin, transparent specimens, allowing cells and microorganisms to be observed.',
    uses: [
      'Observe plant cells, animal cells and microorganisms on slides.',
      'Observe the shape and structure of tissues.',
      'Observe stained blood smears, bacteria or yeast.',
      'Observe the movement of single-celled organisms in a drop of water.',
    ],
    howTo: [
      'Carry the microscope with both hands: one holding the arm and the other supporting the base; set it down on a steady bench.',
      'Switch on the light and bring the lowest-magnification objective into position.',
      'Place the slide on the stage with the specimen centered over the opening and hold it with the clips.',
      'Looking from the side, bring the objective close to the slide, then look through the eyepiece and turn the coarse focus knob to move the stage down (or the tube up) until the image appears.',
      'Sharpen the focus with the fine focus knob and adjust the brightness and diaphragm.',
      'Switch to a higher objective when needed, using only the fine focus knob to refocus.',
      'When finished, return to the lowest objective, lower the stage, switch off the light and cover the microscope.',
    ],
    variants: [
      { name: 'Monocular microscope', note: 'Simple and inexpensive, used in schools.' },
      { name: 'Binocular microscope', note: 'More comfortable for long observation, used in laboratories.' },
      { name: 'Stereo microscope', note: 'For thick specimens such as insects and flowers at low magnification, giving a true three-dimensional image.' },
      { name: 'Dark-field or phase-contrast microscope', note: 'For viewing living, unstained organisms.' },
    ],
    alternatives: [
      'Use a magnifying glass for larger specimens; the trade-off is low magnification.',
      'Use a phone-mounted microscope lens or a USB microscope for quick photos, at lower quality.',
    ],
    cautions: [
      'Always start with the lowest objective, because it has a long working distance and makes the specimen easy to find.',
      'Focus by moving away from the slide (lowering the stage or raising the tube), because moving toward it can break the slide or scratch the objective.',
      'Use the coarse focus knob only with the lowest objective, because at high magnification the working distance is very short.',
      'Use immersion oil only with the 100× oil objective, because oil damages other objectives; wipe off the oil after use.',
      'Clean the lenses only with proper lens tissue, because ordinary paper scratches them.',
    ],
    tips: [
      'Keep both eyes open when using a monocular microscope to reduce eye strain.',
      'Center the area of interest in the field of view at low magnification before moving to a higher objective.',
    ],
    specs: [
      { label: 'Common objectives', value: '4×, 10×, 40× and 100× (oil)' },
      { label: 'Common eyepiece', value: '10×' },
      { label: 'Total magnification', value: 'The product of objective and eyepiece, for example 10 × 40 = 400×' },
    ],
    pairsWith: [
      { id: 'microscope-slide', why: 'The slide is placed on the stage for observation.' },
      { id: 'dropper', why: 'Places a drop of water or stain on the slide.' },
      { id: 'forceps', why: 'Forceps place the coverslip and pick up thin specimens.' },
      { id: 'dissecting-kit', why: 'Cuts thin sections of the specimen before observation.' },
    ],
  },

  'microscope-slide': {
    summary:
      'A slide is a rectangular glass plate 1 mm thick and a coverslip is a thin square or round glass sheet; together they hold and cover a specimen for observation under a microscope.',
    uses: [
      'Make fresh mounts to observe onion cells, cheek cells or freshwater organisms.',
      'Make stained smears of bacteria or blood.',
      'Hold thin sections in water or stain.',
    ],
    howTo: [
      'Clean the slide and coverslip with lens tissue, avoiding fingerprints.',
      'Put a drop of water or stain in the middle of the slide.',
      'Place the thin specimen in the drop and spread it flat.',
      'Touch one edge of the coverslip to the drop and lower it slowly at an angle of about 45 degrees so no air bubbles form.',
      'Blot excess liquid at the edge with blotting paper, then place the slide on the stage.',
    ],
    variants: [
      { name: 'Plain slide', note: 'The common type, standard size about 75 x 25 mm.' },
      { name: 'Well slide', note: 'Has a concave well to hold a thick drop of liquid or live organisms.' },
      { name: 'Frosted-end slide', note: 'Has a frosted area for labeling in pencil.' },
      { name: 'Coverslip', note: 'About 18 x 18 mm, 0.13 to 0.19 mm thick depending on grade; no. 1.5 (about 0.17 mm) suits standard objectives.' },
    ],
    alternatives: [
      'Use clear adhesive tape to lift surface cells when there is no coverslip; the image is less clear.',
      'Use a well slide instead of a flat slide when you need to keep live organisms for longer.',
    ],
    cautions: [
      'Hold the slide by the edges, because fingerprints blur the specimen.',
      'Coverslips are very thin and break easily, so handle them gently, because fragments can cut your hands.',
      'Put broken slides and coverslips in a sharps container, not in the ordinary trash.',
      'Wipe the underside of the slide dry before putting it on the stage, because liquid on the stage dirties the optics.',
    ],
    tips: [
      'Use just enough liquid so the coverslip does not slide or let liquid spill out.',
      'Label with a pencil or marker on the frosted area so you know which specimen it is.',
    ],
    specs: [
      { label: 'Slide size', value: 'About 75 x 25 mm, about 1 mm thick' },
      { label: 'Coverslip thickness', value: 'No. 1: 0.13–0.16 mm; no. 1.5: 0.16–0.19 mm' },
    ],
    pairsWith: [
      { id: 'microscope', why: 'The slide is placed on the stage for observation.' },
      { id: 'dropper', why: 'Places drops of liquid on the slide.' },
      { id: 'forceps', why: 'Forceps place the coverslip and pick up thin specimens.' },
      { id: 'dissecting-kit', why: 'The dissecting needle and blade cut thin specimens to put on the slide.' },
    ],
  },

  magnifier: {
    summary:
      'A magnifying glass is a short-focal-length convex lens mounted in a frame with a handle, used to enlarge small objects when viewed by eye.',
    uses: [
      'Observe details of flowers, leaves, insects or minerals.',
      'Observe crystals and precipitates in chemistry experiments.',
      'Read fine print on scales or labels.',
      'Examine material surfaces, cracks or welds.',
    ],
    howTo: [
      'Hold the magnifier by its handle, keeping the lens close to your eye.',
      'Bring the object toward the lens until the image is sharp, with the object inside the focal length.',
      'Keep the lens still and move the object or your head, not both.',
      'Use enough light, from behind you or from a desk lamp.',
      'For heavier use, choose a lens of suitable magnification, starting from a low one.',
    ],
    variants: [
      { name: 'Handheld magnifier, 3× to 5×', note: 'Common, with a wide field of view, for specimens.' },
      { name: 'Folding magnifier, 10× to 20×', note: 'For geology and botany; higher magnification but a smaller field, held close to the eye.' },
      { name: 'Magnifier with LED light or stand', note: 'Helps with long observation, hands-free.' },
    ],
    alternatives: [
      'Use a stereo microscope when you need higher magnification and longer observation.',
      'Use a phone camera with zoom when there is no magnifier; the clarity is lower.',
    ],
    cautions: [
      'Never use a magnifier to look at the Sun, because the focused light damages the eyes.',
      'Do not leave a magnifier in sunlight above flammable material, because the focused light can start a fire.',
      'Clean with a soft cloth or lens tissue, because a coarse cloth scratches the lens.',
    ],
    tips: [
      'Hold the lens close to your eye and move the object away gradually to find the focus quickly.',
    ],
    specs: [
      { label: 'Common magnification', value: '2× to 10× handheld' },
      { label: 'Lens type', value: 'Converging lens, with the object inside the focal length' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'A magnifier is a convex lens, used to study virtual images.' },
      { id: 'forceps', why: 'Forceps pick up small specimens to view under the magnifier.' },
      { id: 'petri-dish', why: 'A Petri dish holds specimens such as seeds or small insects during observation.' },
    ],
  },

  'inoculating-loop': {
    summary:
      'An inoculating loop is a rod ending in a wire loop (nichrome or platinum) or a disposable plastic loop, used to pick up and transfer microorganisms.',
    uses: [
      'Pick a colony from an agar plate to transfer to another medium.',
      'Streak an agar plate to separate single colonies.',
      'Take a drop of liquid culture to make a stained smear.',
    ],
    howTo: [
      'Heat the wire loop in an alcohol lamp flame until it glows red, then let it cool for a few seconds near the flame.',
      'Open the tube or plate lid near the flame; do not put the lid down on the bench.',
      'Touch the loop to a colony or dip it into the culture to pick up a sample.',
      'Streak the agar surface lightly in zigzag lines, taking care not to tear the agar.',
      'Close the lid, then heat the loop red-hot again to sterilize it before putting it down.',
    ],
    variants: [
      { name: 'Metal loop', note: 'Nichrome or platinum, reused by flame sterilization.' },
      { name: 'Disposable plastic loop', note: 'Pre-sterilized, convenient and avoids cross-contamination; discard after use.' },
      { name: 'Straight needle', note: 'Used for stab inoculation deep into agar.' },
    ],
    alternatives: [
      'Use a sterile cotton swab to take surface samples when no loop is available.',
      'Use a micropipette with a sterile tip to transfer liquid cultures accurately.',
    ],
    cautions: [
      'Heat the loop gradually and do not carry a red-hot loop near flammable items, because heating too fast makes dried sample spatter as an aerosol.',
      'Sterilize before and after each transfer, because leftover microorganisms cause cross-contamination.',
      'Follow biology laboratory procedures when working with microorganisms and wash your hands afterward, because some microorganisms cause disease.',
      'Let the loop cool before touching the sample, because a hot loop kills the bacteria and burns the agar.',
    ],
    tips: [
      'Heat the loop from the handle end up toward the tip gradually so old sample does not spatter.',
    ],
    specs: [
      { label: 'Loop material', value: 'Nichrome, platinum or disposable plastic' },
      { label: 'Volume picked up', value: 'A 1 μL or 10 μL loop for standard plastic types' },
    ],
    pairsWith: [
      { id: 'alcohol-lamp', why: 'Sterilizes the wire loop by heating it red-hot.' },
      { id: 'bunsen-burner', why: 'The flame for sterilizing the loop in a microbiology lab.' },
      { id: 'petri-dish', why: 'Streak onto the agar in a Petri dish.' },
      { id: 'microscope-slide', why: 'Smear the sample on a slide to stain and view.' },
    ],
  },

  'dissecting-kit': {
    summary:
      'A dissecting kit contains a scalpel, scissors, forceps, dissecting needles and pins, usually in a case, and is used to dissect and examine the structure of animals or plants.',
    uses: [
      'Dissect a frog, fish, earthworm or preserved specimen to observe organs.',
      'Cut thin plant sections to prepare slides.',
      'Separate tissues, and hold and stretch a specimen on the dissecting tray.',
      'Prepare small specimens for observation under a magnifying glass or microscope.',
    ],
    howTo: [
      'Place the specimen on a dissecting tray with a wax or soft plastic layer and pin it in place.',
      'Use scissors or a scalpel to make a shallow incision as directed, avoiding deep cuts that damage the organs.',
      'Use forceps to pull the skin or muscle wall aside and pin it back for viewing.',
      'Use a dissecting needle to separate the organs gently, adding a little water if needed.',
      'When finished, clean the instruments with soapy water and dry them.',
    ],
    variants: [
      { name: 'Basic student kit', note: 'Scissors, forceps, dissecting needle and a scalpel with replaceable blades, enough for a frog or worm.' },
      { name: 'Plant-specific kit', note: 'Includes a razor or thin blade for cutting very thin sections.' },
      { name: 'Micro-dissection kit', note: 'Tiny scissors and forceps, used with a stereo microscope for small specimens.' },
    ],
    alternatives: [
      'Use a single-edge razor blade, forceps and a sewing needle when there is no dissecting kit; the trade-off is poorer control and a higher risk of cuts.',
      'Use models or virtual dissection software when real specimens cannot be used.',
    ],
    cautions: [
      'Always cut away from yourself and your fingers, because a slipping blade causes cuts.',
      'Use the scalpel only on the dissecting tray, not in your hand or on a hard surface.',
      'Put blades and needles in a sharps container, because old blades can cause injury and infection.',
      'Wear gloves and wash your hands after dissection, because specimens may carry preservative chemicals or pathogens.',
      'Wear safety goggles when dissecting specimens stored in formalin or alcohol, because vapor and splashes irritate the eyes.',
    ],
    tips: [
      'Keep the blade sharp, because a dull blade needs more force and slips more easily.',
    ],
    specs: [
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Tools in the kit', value: 'Scalpel, scissors, forceps, dissecting needle, pins' },
    ],
    pairsWith: [
      { id: 'forceps', why: 'Forceps hold tissue and pick up small specimens.' },
      { id: 'lab-gloves', why: 'Gloves protect your hands from chemicals and specimens.' },
      { id: 'safety-goggles', why: 'Protect the eyes from splashes of preservative solution.' },
      { id: 'microscope', why: 'Observe thin sections or tissue after cutting.' },
    ],
  },

  'rotary-evaporator': {
    summary:
      'A rotary evaporator has a motor that rotates a flask, a heating bath, a condenser and a receiving flask, and removes solvent gently under reduced pressure.',
    uses: [
      'Remove solvent from an extract or a reaction product.',
      'Concentrate a solution without overheating the sample.',
      'Recover solvent for reuse.',
      'Dry a sample to a thin film or dry residue for weighing or analysis.',
    ],
    howTo: [
      'Put the solution in a round-bottom flask, no more than half full, attach it through a bump trap to the rotating shaft and tighten the clip on the joint.',
      'Turn on the cooling water to the condenser and check that the receiving flask is firmly attached.',
      'Start the flask rotating and switch on the vacuum first, and wait for the system to seal.',
      'Lower the flask into the heated bath, which is usually warmer than the boiling point at that pressure, and increase the vacuum gradually for smooth boiling.',
      'When finished, lift the flask out of the bath, vent to release the vacuum, and only then stop the rotation.',
      'Remove the flask and dispose of the solvent collected in the receiving flask according to waste regulations.',
    ],
    variants: [
      { name: 'Coil (vertical) condenser', note: 'Common, used with water or a chiller.' },
      { name: 'Dry-ice condenser', note: 'For very volatile solvents or when maximum recovery is wanted.' },
      { name: 'Small and large models', note: 'Flasks from 50 mL up to several tens of liters; choose by the amount of solvent to remove.' },
    ],
    alternatives: [
      'Use ordinary distillation in a distillation setup when there is no rotary evaporator; the trade-off is more heat and a longer time.',
      'Blow nitrogen or dry air over the surface for small volumes, but it is slower and does not recover the solvent.',
    ],
    cautions: [
      'Do not fill the flask more than half, because the liquid can boil over into the condenser.',
      'Start rotation and vacuum before lowering the flask into the bath, because a stationary flask is prone to local bumping.',
      'Release the vacuum before stopping the rotation, so the flask does not slip off the joint and liquid is not sucked back.',
      'Check the flask for cracks or star fractures before applying vacuum, because glassware under vacuum risks imploding.',
      'Use a bump trap between the flask and the shaft so that bumping does not carry sample into the condenser.',
    ],
    tips: [
      'Delta 20 rule: the bath is about 20 °C above the expected boiling point at the chosen pressure, and the coolant is about 20 °C below the vapor temperature.',
      'Apply a thin layer of vacuum grease to the ground-glass joints so they seal well and come apart easily.',
    ],
    specs: [
      { label: 'Typical rotation speed', value: 'About 100 to 200 rpm' },
      { label: 'Common flask volume', value: '50 mL to 1 L, with larger flasks also available' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'The round-bottom flask holding the solution fits onto the rotating shaft.' },
      { id: 'vacuum-pump', why: 'Creates the vacuum that lowers the boiling point of the solvent.' },
      { id: 'water-bath', why: 'The heating bath for the rotating flask.' },
      { id: 'keck-clip', why: 'The Keck clip holds the ground-glass joint between the flask and the shaft tight.' },
    ],
  },

  centrifuge: {
    summary:
      'A centrifuge spins samples at high speed in a rotor, generating centrifugal acceleration that separates components by density, for example separating a precipitate or cells from a liquid.',
    uses: [
      'Separate a precipitate from a solution in analysis or synthesis.',
      'Separate cells or plasma from blood.',
      'Clean up biological samples, for example pelleting cells or bacteria.',
      'Separate fine suspensions that cannot be filtered.',
    ],
    howTo: [
      'Put the sample in a suitable centrifuge tube, filled no higher than the marked level, and cap it.',
      'Place the tubes symmetrically about the rotor center, with each opposing pair equal in mass; re-balance them on a balance if needed.',
      'If there is an odd number of tubes, add a balance tube containing water of the same mass opposite.',
      'Close the lid firmly and set the speed and time.',
      'Press start, listen to the machine, and stop at once if there is vibration or an unusual noise.',
      'Wait for the rotor to stop completely before opening the lid and removing the tubes, handling them gently so the pellet is not disturbed.',
    ],
    variants: [
      { name: 'Benchtop centrifuge', note: 'Speeds up to a few thousand rpm, for 15 mL or 50 mL tubes.' },
      { name: 'Microcentrifuge', note: 'For 1.5 mL and 2 mL tubes, with high speeds up to about 15,000 rpm.' },
      { name: 'Refrigerated centrifuge', note: 'Has cooling to protect heat-sensitive biological samples.' },
      { name: 'Fixed-angle rotor and swing-out rotor', note: 'A fixed-angle rotor deposits the pellet on the slanted wall; a swing-out rotor puts it at the bottom of the tube.' },
    ],
    alternatives: [
      'Let the solid settle naturally and then decant or filter when there is no centrifuge; the trade-off is that it is much slower and less effective with fine particles.',
      'Filter through a Büchner funnel with filter paper when the precipitate is coarse enough.',
    ],
    cautions: [
      'Balance the tubes in symmetric pairs of equal mass, because an unbalanced load causes vibration and can wreck the rotor.',
      'Always close the lid before running, because a high-speed rotor can throw fragments if a tube or the rotor breaks.',
      'Do not open the lid while the rotor is still spinning, and do not brake it with your hand, because a spinning rotor causes injury.',
      'Use only tubes rated for the chosen centrifugal force, because thin glass tubes or tubes with cracks break easily.',
      'If a tube breaks or leaks, stop the machine, wait for the aerosol to settle and clean up following the procedure, because the sample can be harmful.',
    ],
    tips: [
      'Mark the position of the tube in the rotor so you know which way the pellet lies after spinning in a fixed-angle rotor.',
    ],
    specs: [
      { label: 'Unit of force', value: 'RCF (g), which depends on both rotation speed and rotor radius' },
      { label: 'Benchtop centrifuge speed', value: 'Usually a few thousand rpm' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'A test tube or force-rated centrifuge tube holds the sample.' },
      { id: 'balance', why: 'Weigh the two opposing tubes to the same mass.' },
      { id: 'micropipette', why: 'Transfers small samples into centrifuge tubes and draws off the supernatant.' },
      { id: 'dropper', why: 'Decants off the supernatant with a dropper after centrifuging.' },
    ],
  },

  'safety-goggles': {
    summary:
      'Safety goggles fit snugly around the eyes, with indirect vent holes, and protect the eyes from chemical splashes, fragments and dust in the laboratory.',
    uses: [
      'Protect the eyes when working with acid, base and solvent solutions.',
      'Guard against splashes when heating, diluting or pouring chemicals.',
      'Protect the eyes when crushing or grinding solids and when handling broken glass.',
    ],
    howTo: [
      'Check that the goggles are not cracked, badly scratched or clouded and that the strap is still elastic.',
      'Put the goggles on before entering the experiment area, slip the strap over your head and adjust for a snug fit.',
      'Make sure the seal fits closely around the face with no gaps, including when worn over prescription glasses if needed.',
      'Keep the goggles on your eyes the whole time you work, including when you are only observing.',
      'After use, wash with soapy water, dry and store in a clean place.',
    ],
    variants: [
      { name: 'Indirect-vent splash goggles', note: 'Shielded vents block liquid droplets while still allowing airflow; for liquid chemicals.' },
      { name: 'Non-vented sealed goggles', note: 'Also block vapor and fine dust, for hazardous chemicals, but they fog up easily.' },
      { name: 'Over-the-glasses goggles', note: 'Larger, to be worn over prescription glasses.' },
      { name: 'Face shield', note: 'Protects the whole face; worn in addition to goggles, not instead of them.' },
    ],
    alternatives: [
      'Wear a face shield over safety goggles for higher-risk work such as vigorous reactions or pressure.',
    ],
    cautions: [
      'Ordinary glasses or prescription glasses are not protection, because they do not block splashes from the side and do not withstand impact.',
      'Do not use badly scratched goggles or goggles with chemical residue, because vision is poor and the material may be damaged.',
      'Do not push goggles up onto your forehead or take them off while others are still working, because splashes can come from any direction.',
      'Contact lenses do not replace safety goggles, and chemicals can become trapped behind a contact lens, so act quickly if a splash reaches the eye.',
    ],
    tips: [
      'Use anti-fog wipes or choose goggles with an anti-fog coating for long experiments.',
    ],
    specs: [
      { label: 'Common standards', value: 'ANSI Z87.1 or EN 166, marked on the goggles' },
      { label: 'Lens material', value: 'Impact-resistant polycarbonate' },
    ],
    pairsWith: [
      { id: 'lab-coat', why: 'Together with a lab coat they form the basic protective kit.' },
      { id: 'lab-gloves', why: 'Gloves protect the hands and goggles protect the eyes when working with chemicals.' },
      { id: 'eyewash-station', why: 'The eyewash station is used when chemicals still reach the eyes despite the goggles.' },
      { id: 'fume-hood', why: 'Goggles are still needed when working in a fume hood.' },
    ],
  },

  'lab-coat': {
    summary:
      'A lab coat is a long-sleeved coat, usually made of cotton or a cotton–polyester blend, that shields clothing and skin from chemicals, splashes and stains in the laboratory.',
    uses: [
      'Protect clothing and skin from chemical splashes.',
      'Keep biological samples and chemicals off everyday clothes.',
      'Provide an extra layer of protection when working near flames or hot equipment.',
      'Mark the working area of the laboratory from the outside.',
    ],
    howTo: [
      'Choose a coat that fits, reaches nearly to the knee and has sleeves that cover the wrists.',
      'Put the coat on and fasten all the buttons from the neck down to the hem.',
      'Wear long trousers and closed-toe shoes under the coat, and tie back long hair.',
      'Take the coat off before leaving the laboratory; do not wear it to eating areas or offices.',
      'Launder the coat separately, not with everyday clothes, when it is contaminated.',
    ],
    variants: [
      { name: 'Cotton', note: 'Breathable and less flammable than synthetic fibers; suitable for a general chemistry lab.' },
      { name: 'Cotton and polyester', note: 'Durable and quick-drying, but polyester can melt and stick to the skin if it catches fire.' },
      { name: 'Flame-resistant coat', note: 'For work with open flames or flammable solvents.' },
      { name: 'Disposable coat', note: 'For microbiology or cleaning work; discard after use.' },
    ],
    alternatives: [
      'Wear a chemical-resistant apron over the lab coat when mixing or pouring large amounts of acid or base.',
    ],
    cautions: [
      'Keep the coat fully buttoned, because splashes that land in an opening reach clothing or skin.',
      'Do not wear easily melted synthetic clothing underneath when working with flames, because molten fibers stick to the skin.',
      'Take off a coat that has been splashed with chemicals immediately, because chemicals soak through the fabric to the skin.',
      'Do not wear the lab coat outside the laboratory, because it carries chemicals or microorganisms into clean areas.',
    ],
    tips: [
      'Fold the sleeves inward as you take the coat off so the contaminated side stays inside.',
    ],
    specs: [
      { label: 'Common materials', value: 'Cotton or cotton–polyester' },
      { label: 'Length', value: 'Near the knee, long sleeves' },
    ],
    pairsWith: [
      { id: 'safety-goggles', why: 'Goggles go with the coat to protect the eyes and the body.' },
      { id: 'lab-gloves', why: 'Gloves protect the hands and are worn over the coat cuffs.' },
      { id: 'fume-hood', why: 'Work with volatile chemicals in a fume hood while wearing a lab coat.' },
    ],
  },

  'lab-gloves': {
    summary:
      'Lab gloves are nitrile, latex or other material gloves that protect the hands from chemicals, biological samples and dirt.',
    uses: [
      'Protect the hands when handling corrosive or toxic chemicals.',
      'Work with biological and microbiological samples and in dissection.',
      'Avoid contaminating samples or clean equipment with your hands.',
      'Handle dirty equipment or laboratory waste.',
    ],
    howTo: [
      'Choose the glove material to suit the chemicals in use, checking the manufacturer\'s compatibility chart.',
      'Check that the gloves have no tears or holes by looking at them and stretching them gently.',
      'Put the gloves on and pull them over the cuffs of the lab coat so chemicals cannot run into the wrist.',
      'Change the gloves at once if they tear, are splashed with chemicals, or when you have finished.',
      'Remove the gloves by peeling them off inside out from the wrist, discard them in the proper bin and then wash your hands.',
    ],
    variants: [
      { name: 'Nitrile', note: 'The default choice for most chemicals and light solvents; durable and less likely to cause allergy.' },
      { name: 'Latex', note: 'Soft and gives good dexterity, but can cause allergy and resists many solvents poorly.' },
      { name: 'Neoprene or butyl', note: 'Resist concentrated acids, bases and some solvents that nitrile cannot withstand.' },
      { name: 'Heat-resistant gloves', note: 'Protect when handling hot objects; nitrile and latex gloves give no protection from heat.' },
    ],
    alternatives: [
      'Use tongs or forceps to avoid direct contact when you only need to pick up a small item.',
      'Wear two layers of gloves when working with toxic chemicals, but you must still check the compatibility chart.',
    ],
    cautions: [
      'No glove resists every chemical, because solvents such as dichloromethane pass through nitrile quickly; check the compatibility chart.',
      'Nitrile and latex gloves do not protect from heat, because they melt or stick to the skin.',
      'Remove gloves before touching door handles, phones or keyboards, because gloves can carry chemicals into clean areas.',
      'Do not wear gloves near an open flame, because they can burn or melt.',
      'Do not reuse disposable gloves, because chemicals can permeate through tiny pores.',
    ],
    tips: [
      'Change gloves regularly during long work with chemicals, because they are gradually permeated over time.',
    ],
    specs: [
      { label: 'Thickness of disposable nitrile gloves', value: 'About 0.1 mm' },
      { label: 'Common sizes', value: 'S, M, L, XL' },
    ],
    pairsWith: [
      { id: 'lab-coat', why: 'The lab coat protects the rest of the body, and the gloves go over the sleeves.' },
      { id: 'safety-goggles', why: 'Goggles protect the eyes alongside gloves protecting the hands.' },
      { id: 'fume-hood', why: 'Handle toxic chemicals in a fume hood while wearing gloves.' },
      { id: 'dissecting-kit', why: 'Wear gloves when dissecting and handling specimens.' },
    ],
  },

  'fume-hood': {
    summary:
      'A fume hood is a cabinet with a sliding glass sash and a fan that draws air through it and out of the building, keeping toxic vapors, dust and flammable gases inside and away from the person working.',
    uses: [
      'Work with toxic or corrosive volatile chemicals such as concentrated acids, bromine and ammonia.',
      'Run reactions that give off toxic gases, such as chlorine, nitrogen dioxide or hydrogen sulfide.',
      'Heat or concentrate volatile and flammable solvents.',
      'Handle fine toxic powders to avoid inhaling them.',
    ],
    howTo: [
      'Switch on the fan and check that the airflow or flow indicator is working before you start.',
      'Place the apparatus and chemicals inside, at least about 15 cm back from the sash opening.',
      'Pull the sash down to the lowest height at which you can still work, usually at the mark on the hood.',
      'Work through the gap under the sash, with your head and face outside the glass, so the sash is between your face and the reaction.',
      'Keep the equipment compact and do not block the slot at the back.',
      'When finished, leave the fan running for a few more minutes, close the sash and wipe down the surfaces.',
    ],
    variants: [
      { name: 'Ducted fume hood', note: 'Exhausts air to the outside through ductwork; widely used for volatile chemicals.' },
      { name: 'Ductless hood with activated carbon filter', note: 'Needs no ductwork, but suits only some chemicals and the filter must be replaced on time.' },
      { name: 'Variable air volume hood', note: 'Adjusts the airflow with the sash position, saving energy.' },
      { name: 'Biological safety cabinet', note: 'For microorganisms; different from a chemical fume hood, and the two are not interchangeable.' },
    ],
    alternatives: [
      'Use a gas absorption trap or a gas washing bottle at the outlet of the apparatus when you must work outside a hood, but only for very small amounts and with good ventilation still required.',
    ],
    cautions: [
      'Work at least about 15 cm inside the hood, because near the sash opening vapors escape easily through eddies in the airflow.',
      'Keep the sash as low as possible, because a high sash reduces the face velocity and raises the risk of escape.',
      'Do not use the hood to store chemicals or bottles, because they block the airflow and increase the fire risk.',
      'Do not put your head inside the hood while a reaction is running, because the toxic vapor is in there.',
      'Do not use the hood if the fan has failed or the indicator shows a fault, because it can no longer contain vapors.',
    ],
    tips: [
      'Tape a light strip of paper to the sash edge so you can see whether air is being drawn in.',
      'Raise large equipment on small blocks a few centimeters above the work surface so air can pass underneath.',
    ],
    specs: [
      { label: 'Face velocity', value: 'Usually about 0.4 to 0.6 m/s' },
      { label: 'Minimum working distance', value: 'At least about 15 cm back from the sash' },
    ],
    pairsWith: [
      { id: 'safety-goggles', why: 'Goggles are still needed when working in the hood.' },
      { id: 'lab-gloves', why: 'Protect the hands when working in the fume hood.' },
      { id: 'lab-coat', why: 'The lab coat protects you when working through the sash opening.' },
      { id: 'rotary-evaporator', why: 'A rotary evaporator is often placed in a fume hood when using toxic solvents.' },
    ],
  },

  'fire-extinguisher': {
    summary:
      'A fire extinguisher is a metal cylinder holding a pressurized extinguishing agent that is sprayed through a nozzle to put out a small fire in its early stage.',
    uses: [
      'Put out a small fire from solvents or flammable liquids in the laboratory.',
      'Put out a fire in electrical equipment that is still live.',
      'Put out a fire in ordinary solids such as paper, wood and fabric.',
    ],
    howTo: [
      'Raise the alarm, tell people nearby to evacuate, and fight the fire only if it is small and your escape route is behind you.',
      'Choose the right type of extinguisher for the fire: CO₂ or dry powder for flammable liquids and electrical fires.',
      'Pull the safety pin on the handle.',
      'Aim the nozzle at the base of the flames, not at the flames themselves.',
      'Squeeze the handle to discharge.',
      'Sweep the nozzle from side to side at the base of the fire, advancing slowly until the flames are out, then watch for re-ignition.',
    ],
    variants: [
      { name: 'CO₂ extinguisher', note: 'Leaves no residue, for electrical fires and flammable liquids; common in laboratories.' },
      { name: 'ABC dry powder extinguisher', note: 'For many types of fire, but the powder makes a mess and corrodes equipment.' },
      { name: 'Water extinguisher', note: 'Only for ordinary solid fires such as wood, paper and fabric; not for electrical fires, solvents or reactive metals.' },
      { name: 'Foam extinguisher', note: 'For solid and flammable liquid fires; not for live equipment.' },
      { name: 'Special powder extinguisher for metals (Class D)', note: 'Used only for fires of reactive metals such as sodium and magnesium.' },
    ],
    alternatives: [
      'Use a fire blanket to smother a small fire on a person or in a beaker by cutting off the oxygen.',
      'Cover a burning beaker with a lid or a dish to put it out when the flame is only at the mouth of a small beaker.',
    ],
    cautions: [
      'Do not use water on burning oil or solvent, on live electrical equipment or on reactive metals, because water spreads the fire, causes electric shock or makes the reaction flare up.',
      'If the fire is large, spreading fast or smoky, evacuate and call the fire service instead of trying to fight it, because an extinguisher is only enough for a small fire.',
      'Do not stand where you block the exit; always keep your escape route behind you.',
      'After use, report it so it can be recharged or replaced, even if only a little was used, because it has lost pressure.',
      'A CO₂ extinguisher gets very cold at the horn; do not hold the horn, because it can cause cold burns.',
    ],
    tips: [
      'Know in advance where the extinguishers near your workplace are and what type they are, and check that the pressure gauge is in the green zone.',
    ],
    specs: [
      { label: 'Typical discharge time', value: 'About 10 to 20 seconds for a portable unit' },
      { label: 'Discharge range', value: 'Usually a few meters, as given on the label' },
    ],
    pairsWith: [
      { id: 'eyewash-station', why: 'These two emergency devices are usually placed next to each other.' },
      { id: 'fume-hood', why: 'Flammable solvents are often used in a fume hood, so an extinguisher is needed nearby.' },
      { id: 'bunsen-burner', why: 'An open flame, a place with a high fire risk.' },
      { id: 'alcohol-lamp', why: 'An alcohol lamp is a fire risk if it is knocked over or refilled while lit.' },
    ],
  },

  'eyewash-station': {
    summary:
      'An eyewash station is a fixed unit or a portable bottle that delivers two gentle streams of water to flush the eyes immediately after a chemical splash.',
    uses: [
      'Flush the eyes after a splash of chemicals such as acid, base or solvent.',
      'Flush the eyes when dust or small foreign particles get in.',
      'Flush the whole face in an emergency in the event of a chemical incident.',
    ],
    howTo: [
      'Go quickly to the eyewash station, and have someone guide you if you cannot open your eyes.',
      'Turn it on by pushing the lever or opening the cover so that two streams of water flow.',
      'Put your face into the streams and use your fingers to hold your eyelids wide open.',
      'Remove contact lenses if you can, and roll your eyeballs in all directions so the water flushes everywhere.',
      'Flush continuously for at least 15 minutes, then go to a medical facility even if you feel fine.',
      'Tell the person in charge and take the name of the chemical or its safety data sheet with you.',
    ],
    variants: [
      { name: 'Wall-mounted or free-standing eyewash', note: 'Connected to the water supply and ready to use at once; the common type in laboratories.' },
      { name: 'Faucet-mounted eyewash', note: 'A flexible hose attached to a sink tap; inexpensive, but it needs adequate flow and leaves both hands free to hold the eyelids open.' },
      { name: 'Portable eyewash bottle', note: 'Holds sterile solution, for places without a fixed unit; the volume is small, so use it only for the first moments on the way to the main unit.' },
      { name: 'Combined with an emergency shower', note: 'Lets you flush the whole body if chemicals are spilled on you.' },
    ],
    alternatives: [
      'If there is no dedicated unit, flush the eye under a gentle stream of clean tap water with the head tilted, then get emergency care at once.',
    ],
    cautions: [
      'Flush for at least 15 minutes, because leftover chemicals keep damaging the eye; do not stop early.',
      'Keep the eyelids open while flushing, because the blink reflex stops the water from reaching the chemical.',
      'Do not use neutralizing solutions or eye drops instead of water, because the heat-releasing reaction can damage the eye further.',
      'Seek medical care after flushing, because eye damage can appear later.',
      'Do not put obstacles in front of the eyewash station, and check it weekly so the water is clean, because in an emergency there is no time to clear it.',
    ],
    tips: [
      'Run the unit briefly at regular intervals to flush out stagnant water and check that the flow is normal.',
      'Memorize the location of the unit from your own workstation and practice walking to it with your eyes closed.',
    ],
    specs: [
      { label: 'Minimum flushing time', value: '15 minutes' },
      { label: 'Distance to the station', value: 'Reachable within about 10 seconds from the work area' },
    ],
    pairsWith: [
      { id: 'safety-goggles', why: 'Goggles reduce the risk, and the eyewash station is the last line of defense when a splash still gets in.' },
      { id: 'fire-extinguisher', why: 'The two emergency devices are placed close together.' },
      { id: 'fume-hood', why: 'Work with toxic chemicals in a fume hood needs an eyewash station close by.' },
      { id: 'lab-gloves', why: 'Protect the hands in areas with hazardous chemicals.' },
    ],
  },
};
