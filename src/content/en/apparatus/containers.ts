import type { ApparatusTexts } from '../../types.ts';

export const containers: ApparatusTexts = {
  beaker: {
    summary:
      'A cylindrical glass vessel with a flat bottom, a pouring spout on the rim and, usually, rough graduation marks. Used to hold, mix, stir and heat solutions when an accurate volume is not needed.',
    uses: [
      'Dissolve a solid in a solvent and stir with a stirring rod.',
      'Hold a solution and pour it into other apparatus through the spout.',
      'Heat or gently boil a liquid on a hot plate, wire gauze or water bath.',
      'Serve as a hot-water or ice bath for warming or cooling test tubes or small flasks.',
      'Collect filtrate, excess titrant or liquid waste.',
    ],
    howTo: [
      'Choose a beaker about 1.5 to 2 times larger than the liquid volume so it is easy to stir and does not overflow.',
      'Add the solid first, then pour in the solvent down a stirring rod held against the spout to avoid splashing.',
      'Stir with a stirring rod, avoiding knocking the tip against the bottom and walls of the beaker.',
      'To heat, place the beaker on a wire gauze on a tripod or immerse it in a water bath, then switch on the heat source.',
      'To pour, tilt the beaker and rest a stirring rod against the spout so the stream follows the rod.',
    ],
    variants: [
      { name: 'Low-form beaker (Griffin)', note: 'The most common type, short and wide; used for all everyday operations.' },
      { name: 'Tall-form beaker (Berzelius)', note: 'Taller and narrower, suited to small titrations and to limiting splashing.' },
      { name: 'PP or PTFE plastic beaker', note: 'Unbreakable; used with solutions containing HF or hot alkali. Not for organic solvents that attack plastic, or for strong heating.' },
    ],
    alternatives: [
      'If no beaker is available, use an Erlenmeyer flask to mix and heat, since the narrow neck limits evaporation and splashing.',
      'A household borosilicate glass measuring jug can substitute in experiments that do not need graduations, but not when an approximate volume matters.',
    ],
    cautions: [
      'Beaker markings are accurate only to a few percent, so do not use them to measure quantitative volumes.',
      'Do not place a beaker directly in a flame, as uneven heating of the base can crack it; always use a wire gauze or a water bath.',
      'Do not pour cold liquid into a very hot beaker or set a hot beaker on a cold or wet surface, as thermal shock will break it.',
      'Do not boil a solution to complete dryness in a glass beaker, as local overheating of the base can crack it.',
      'Discard any beaker with a crack or a chipped rim, as it can break when heated or cut your hand.',
    ],
    tips: [
      'Add boiling chips or stir gently while heating to prevent bumping.',
      'Cover the beaker with a watch glass while heating or evaporating to stop spattering and keep dust out.',
    ],
    specs: [
      { label: 'Common capacities', value: '25 mL to 2,000 mL' },
      { label: 'Material', value: 'Borosilicate glass 3.3, good thermal shock resistance' },
    ],
    pairsWith: [
      { id: 'glass-rod', why: 'Stirs the solution and guides the stream when pouring so it does not run down the outside of the beaker.' },
      { id: 'wire-gauze', why: 'Spreads heat evenly under the beaker when heating with an alcohol lamp or Bunsen burner.' },
      { id: 'tripod', why: 'Supports the wire gauze and beaker above the heat source.' },
      { id: 'hot-plate-stirrer', why: 'Heats and stirs magnetically at the same time with a stir bar in the beaker.' },
      { id: 'funnel', why: 'Sits on the beaker for filtering, or is used to pour into a narrow-necked vessel.' },
    ],
  },
  erlenmeyer: {
    summary:
      'A conical glass flask with a flat bottom and a narrow cylindrical neck. Used for titration, mixing, heating and holding solutions because liquid splashes out less when swirled.',
    uses: [
      'Hold the solution being titrated under the burette and swirl to mix.',
      'Heat or reflux solutions that may evaporate, thanks to the narrow neck.',
      'Dissolve samples and carry out reactions at room temperature when vigorous swirling is needed.',
      'Culture microorganisms in liquid medium when stoppered with a cotton plug.',
      'Collect filtrate in ordinary filtration through a funnel.',
    ],
    howTo: [
      'Add the solution to the flask, filling no more than about half its volume so it can be swirled.',
      'For titration, place the flask under the burette tip with a sheet of white paper under it to make the color change easy to see.',
      'Swirl with a circular wrist motion, holding the neck with one hand and operating the burette stopcock with the other.',
      'To heat, place the flask on a wire gauze on a tripod or on a hot plate, and cover the mouth with a small funnel or a watch glass.',
      'Rinse the flask with distilled water after use; a wet flask does not affect a titration because the number of moles of analyte is unchanged.',
    ],
    variants: [
      { name: 'Narrow neck', note: 'The standard type for titration, heating and mixing; little evaporation and easy to stopper.' },
      { name: 'Wide neck', note: 'Easier for adding solids and stirring; suited to crystallization and filtration.' },
      { name: 'Ground-glass joint', note: 'Connects directly to a condenser for reflux; the joint size is usually 24/29.' },
    ],
    alternatives: [
      'For titration without an Erlenmeyer flask, use a beaker, but stir with a rod or stir bar instead of swirling.',
      'For reflux, a round-bottom flask can be used if a heating mantle or water bath is available.',
    ],
    cautions: [
      'Do not stopper the flask tightly and heat it, as the expanding vapor can burst the flask or blow out the stopper.',
      'Ordinary flat-bottom flasks are not for vacuum use, as a flat base cannot withstand external pressure; use only special heavy-walled types.',
      'Do not set a hot flask directly on a cold or wet surface, as thermal shock will crack the base.',
      'Do not heat with an open flame when the flask contains flammable solvent, as the vapor can ignite.',
    ],
    tips: [
      'Place a sheet of white paper or a white background under the flask to see the indicator color change clearly.',
      'When swirling volatile solutions vigorously, cover the mouth with a suitable stopper or film.',
    ],
    specs: [
      { label: 'Common capacities', value: '50 mL to 2,000 mL' },
      { label: 'Material', value: 'Borosilicate glass 3.3' },
    ],
    pairsWith: [
      { id: 'burette', why: 'The flask holds the solution to be titrated, directly under the burette tip.' },
      { id: 'wire-gauze', why: 'Spreads heat evenly when the flask is heated over a burner.' },
      { id: 'funnel', why: 'Sits in the mouth for filtering or for adding material without spilling.' },
      { id: 'rubber-stopper', why: 'Seals the mouth while swirling or holding a solution temporarily.' },
      { id: 'stir-bar', why: 'Stirs continuously during a titration or a reaction at constant temperature.' },
    ],
  },
  'round-bottom-flask': {
    summary:
      'A spherical glass flask with a round bottom and a cylindrical neck, either plain or with a ground-glass joint. Its spherical shape withstands heat and pressure well, making it the standard reaction and distillation flask in organic chemistry.',
    uses: [
      'Reflux a reaction mixture with a condenser.',
      'Serve as the distilling flask or receiving flask in distillation.',
      'Evaporate solvent under vacuum on a rotary evaporator.',
      'Run reactions under vacuum or reduced pressure.',
      'Heat a solution evenly in a heating mantle or oil bath.',
    ],
    howTo: [
      'Choose a flask so that the liquid fills about one third to one half of its volume.',
      'Clamp the neck with a clamp attached to a retort stand, with the clamp pads gripping the neck snugly.',
      'Lower the flask into a heating mantle, oil bath or water bath so it just touches the surface, and keep it off the bottom of the mantle.',
      'Add boiling chips or a stir bar before heating to prevent bumping.',
      'Attach the condenser or distillation head to the ground-glass joint, lightly greased, and secure it with a Keck clip.',
    ],
    variants: [
      { name: 'Single neck', note: 'The basic type for reflux or rotary evaporation; volumes from 10 mL to 5 L, joint sizes usually 14/23, 19/26, 24/29, 29/32.' },
      { name: 'Two-neck and three-neck', note: 'Extra necks for a dropping funnel, thermometer or gas inlet.' },
      { name: 'Plain neck', note: 'Used with rubber stoppers; cheaper but harder to make as airtight as a ground-glass joint.' },
    ],
    alternatives: [
      'If no round-bottom flask is available, use an Erlenmeyer flask with a ground-glass joint or rubber stopper for reflux at normal pressure.',
      'A flat-bottom flask can substitute at low temperature on a hot plate, but not for vacuum or strong heating.',
    ],
    cautions: [
      'Do not leave a round-bottom flask standing unsupported on the bench, as it tips over easily; use a cork ring or a rubber stopper base.',
      'Do not heat an empty flask or one with very little liquid, as the overheated base can crack.',
      'Do not heat a closed system, as rising pressure can cause an explosion; always leave a vent.',
      'Check for star cracks before using a flask under vacuum, as a cracked flask can implode.',
      'Apply joint grease thinly and evenly, since too much grease contaminates the product.',
    ],
    tips: [
      'Twist gently when assembling a ground-glass joint so the grease spreads into a clear, even film.',
      'Use a heating mantle sized to the flask for even heating and lower energy use.',
    ],
    specs: [
      { label: 'Common capacities', value: '10 mL to 5,000 mL' },
      { label: 'Common ground-glass joint sizes', value: '14/23, 19/26, 24/29, 29/32' },
      { label: 'Material', value: 'Borosilicate glass 3.3' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Condenses vapor and returns the liquid to the flask during reflux.' },
      { id: 'heating-mantle', why: 'Heats evenly around the spherical body of the flask.' },
      { id: 'clamp', why: 'Holds the flask by the neck on the retort stand.' },
      { id: 'still-head', why: 'Fits on the flask neck for distillation, carrying the thermometer and condenser.' },
      { id: 'boiling-chips', why: 'Provide nucleation sites to prevent bumping when heating.' },
    ],
  },
  'flat-bottom-flask': {
    summary:
      'A spherical glass flask with a flat bottom and a plain or ground-glass neck. It stands on its own on a bench and is mainly used for holding liquids and for reactions at low to moderate temperature.',
    uses: [
      'Hold a solution that stands upright on the bench without a support.',
      'Heat a solution gently on a wire gauze or hot plate.',
      'Generate gases on a small scale in school labs, connected to a delivery tube through a rubber stopper.',
      'Prepare and temporarily store solutions.',
    ],
    howTo: [
      'Choose a flask with a capacity at least twice the liquid volume.',
      'Stand the flask on a stable flat surface, or clamp the neck on a retort stand when heating.',
      'To heat, place the flask on a wire gauze on a tripod and raise the temperature slowly.',
      'If a gas outlet or dropper is needed, close the mouth with a bored rubber stopper and check that it is airtight before adding chemicals.',
      'Let the flask cool naturally before washing it or setting it on a cold surface.',
    ],
    variants: [
      { name: 'Plain neck', note: 'Used with rubber stoppers; common in school labs, inexpensive and easy to re-stopper.' },
      { name: 'Ground-glass joint', note: 'Connects airtight to other apparatus, usually 24/29; used when a good seal is needed.' },
      { name: 'Thin-walled and thick-walled', note: 'Thick walls are sturdier to handle but tolerate thermal shock less well than evenly thin walls.' },
    ],
    alternatives: [
      'Use an Erlenmeyer flask when swirling or titrating, as its conical shape is stable and splashes less.',
      'Use a round-bottom flask for strong heating or vacuum.',
    ],
    cautions: [
      'Do not use a flat-bottom flask under vacuum, as the flat base resists external pressure poorly and can implode.',
      'Do not heat directly in a flame, as the unevenly heated flat base can crack; use a wire gauze.',
      'Do not heat quickly or let it boil dry, as thermal stress concentrates at the corner of the base.',
      'Do not keep a boiling liquid in a closed system, as rising pressure causes an explosion.',
    ],
    tips: [
      'Stand the flask on a ring support on the bench to keep it from sliding.',
    ],
    specs: [
      { label: 'Common capacities', value: '50 mL to 2,000 mL' },
      { label: 'Material', value: 'Borosilicate glass 3.3' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'Seals the mouth and carries the gas delivery tube when generating gases.' },
      { id: 'wire-gauze', why: 'Evens out the heat under the flask when heating.' },
      { id: 'delivery-tube', why: 'Carries the gas produced to a collecting jar or trough.' },
      { id: 'dropping-funnel', why: 'Adds reagent slowly into the flask when generating gases.' },
    ],
  },
  'three-neck-flask': {
    summary:
      'A round-bottom flask with three ground-glass necks, one central and two side necks. It allows several items, such as a condenser, dropping funnel, thermometer or gas inlet, to be fitted at the same time.',
    uses: [
      'Organic reactions that need reagent added dropwise during reflux.',
      'Reactions under inert gas with a gas inlet and an outlet bubbler.',
      'Monitor the solution temperature with a thermometer inserted through a neck.',
      'Mechanical stirring of viscous solutions, with the stirrer shaft through the center neck.',
    ],
    howTo: [
      'Clamp the flask firmly by the center neck with a clamp on a retort stand before fitting any accessories.',
      'Lower the flask into a heating mantle or oil bath, leaving enough room to lower the bath away quickly.',
      'Lightly grease the ground-glass joints, then fit the condenser in the center neck and the dropping funnel and thermometer in the side necks.',
      'Secure each joint with a Keck clip, and close any unused neck with a ground-glass stopper.',
      'Turn on the cooling water first, then begin heating and add the reagent slowly.',
    ],
    variants: [
      { name: 'Straight side necks', note: 'Easy to fit vertical accessories, but takes up height.' },
      { name: 'Angled side necks', note: 'The common type; the necks point outward, so several items can be fitted without getting in each other\'s way.' },
      { name: 'Joint sizes', note: 'The center neck is usually larger than the side necks, for example 24/29 and 19/26; use a reducing adapter when an accessory does not fit.' },
    ],
    alternatives: [
      'Use a single-neck flask with a Claisen adapter to get two necks, but only two accessories can be fitted.',
      'A two-neck flask is enough for reflux with a dropping funnel when no thermometer is needed in the solution.',
    ],
    cautions: [
      'Do not leave any neck open while heating, but do not seal all of them either; there must be a pressure relief path through the condenser or a bubbler.',
      'Clamp the flask at the center neck, not at a side neck, as the side necks are weaker and can snap.',
      'Do not raise the heat sharply while adding a reagent that reacts exothermically, as the reaction can run away.',
      'Do not heat the flask before turning on the condenser cooling water, as solvent vapor will escape.',
    ],
    tips: [
      'Position the thermometer so the bulb or probe is immersed in the solution but does not touch the bottom or the stir bar.',
      'Keep an ice-water bath ready beside the setup to cool quickly if the reaction becomes strongly exothermic.',
    ],
    specs: [
      { label: 'Common capacities', value: '50 mL to 5,000 mL' },
      { label: 'Number of necks', value: '3 ground-glass necks' },
      { label: 'Material', value: 'Borosilicate glass 3.3' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Returns condensed solvent vapor to the flask during reflux.' },
      { id: 'dropping-funnel', why: 'Adds reagent slowly to control the reaction rate.' },
      { id: 'thermometer-adapter', why: 'Lets a thermometer reach into the solution through a ground-glass joint.' },
      { id: 'heating-mantle', why: 'Heats evenly around the body of the flask.' },
      { id: 'glass-stopper', why: 'Closes an unused neck to keep the system sealed.' },
    ],
  },
  'test-tube': {
    summary:
      'A small glass tube, open at one end and round-bottomed at the other. Used to run reactions on a scale of a few milliliters, observe changes and heat small amounts.',
    uses: [
      'Run quick test reactions, such as identifying ions or testing a substance\'s properties.',
      'Gently heat a small amount of liquid or solid over a flame.',
      'Hold small samples to observe color and precipitate.',
      'Carry out simple biology experiments such as enzyme tests or cultures.',
    ],
    howTo: [
      'Fill the tube with no more than one third liquid, using a dropper or pouring gently down the wall.',
      'Hold the tube with a test tube holder about one third of the way down from the mouth, or keep it in a test tube rack.',
      'When heating, tilt the tube at about 45 degrees with the mouth pointing away from yourself and others.',
      'Heat the middle of the liquid first, then shake gently and move the tube back and forth through the flame to spread the heat.',
      'Let the tube cool in the rack before cleaning it with a test tube brush.',
    ],
    variants: [
      { name: 'Standard test tube', note: 'Common sizes are 16 × 150 mm or 18 × 180 mm, used for small reactions.' },
      { name: 'Heat-resistant test tube', note: 'Borosilicate glass, used when strong or repeated heating is needed.' },
      { name: 'Test tube with flared rim or screw cap', note: 'Easier to pour from, or sealable for storage and centrifuging.' },
      { name: 'Centrifuge tube', note: 'Conical or round-bottomed with thick walls, for use in a centrifuge.' },
    ],
    alternatives: [
      'When a volume larger than a few tens of milliliters is needed, use a small Erlenmeyer flask or a 50 mL beaker.',
      'For room-temperature experiments, a clear plastic tube with a cap can replace a glass tube.',
    ],
    cautions: [
      'Never point the mouth of a tube being heated toward anyone, as the liquid can spurt out if it bumps.',
      'Do not heat liquid at the bottom without shaking, as local boiling throws the liquid out.',
      'Do not add cold water to a hot tube, as thermal shock will break it.',
      'Do not sniff directly at the mouth of the tube; waft the vapor toward your nose with your hand, since the vapor can be toxic or corrosive.',
      'Do not overfill, as the liquid will overflow when heated or when gas is evolved.',
    ],
    tips: [
      'Mix a solution by flicking the bottom of the tube gently instead of covering the mouth with a finger and shaking it up and down.',
    ],
    specs: [
      { label: 'Common sizes', value: '16 × 150 mm, 18 × 180 mm' },
      { label: 'Working volume', value: 'About 1 to 5 mL per test' },
    ],
    pairsWith: [
      { id: 'test-tube-rack', why: 'Holds the tube upright while waiting for a reaction or cooling.' },
      { id: 'test-tube-holder', why: 'Holds the tube safely during heating.' },
      { id: 'alcohol-lamp', why: 'A common heat source for heating small test tubes.' },
      { id: 'test-tube-brush', why: 'Cleans the walls and bottom of the tube after use.' },
      { id: 'dropper', why: 'Adds reagent to the tube drop by drop.' },
    ],
  },
  'side-arm-test-tube': {
    summary:
      'A test tube with an extra side arm near the mouth. Used to generate and collect gases or to apply suction, depending on how the side arm is connected.',
    uses: [
      'Generate gas on a small scale, with the gas leaving through the side arm.',
      'Small-scale suction filtration, connecting the side arm to a vacuum pump and using a small funnel.',
      'React a solid with a solution and pass the gas to a collecting jar or gas washing bottle.',
    ],
    howTo: [
      'Add the solid or solution to the main tube, filling no more than one third of its volume.',
      'Close the mouth with a rubber stopper, and if needed fit a dropping funnel or delivery tube through the holes in the stopper.',
      'Connect the side arm with rubber tubing leading to a gas jar, a trough of water or a gas washing bottle.',
      'Check for leaks by dipping the end of the delivery tube in water and warming the main tube to see bubbles.',
      'Add the reagent and watch the gas leaving through the side arm.',
    ],
    variants: [
      { name: 'Straight side arm', note: 'Common; rubber tubing connects easily.' },
      { name: 'Side arm with a ribbed tip', note: 'The ridge holds the rubber tubing firmly; used when connecting to a vacuum pump.' },
    ],
    alternatives: [
      'Use an ordinary test tube with a stopper carrying a gas delivery tube when no side-arm tube is available.',
      'For larger volumes of gas, use a flask with a side arm or a flat-bottom flask.',
    ],
    cautions: [
      'Do not seal the side arm while gas is being produced, as rising pressure can blow out the stopper or break the tube.',
      'Do not use an ordinary thin-walled tube under vacuum, as it can implode; use a thick-walled type.',
      'Do not heat the tube strongly while rubber tubing is attached to the arm, as the rubber softens and leaks.',
      'When a delivery tube dips into water, remove it before stopping the heating, as water sucked back can break the tube.',
    ],
    specs: [
      { label: 'Common sizes', value: '20 × 150 mm to 25 × 200 mm' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'Seals the mouth of the main tube and holds a dropper or funnel.' },
      { id: 'rubber-tubing', why: 'Connects the side arm to a gas jar or vacuum pump.' },
      { id: 'water-trough', why: 'Collects gases that are insoluble in water by displacing the water.' },
      { id: 'test-tube-rack', why: 'Holds the tube steady while the setup is being prepared.' },
    ],
  },
  'distilling-flask': {
    summary:
      'A round-bottom flask with a side arm on the neck that carries vapor to a condenser. Used in simple distillation without a separate distillation head.',
    uses: [
      'Simple distillation to separate a liquid from a solid, or liquids whose boiling points differ widely.',
      'Distill water or solvents to purify them.',
      'Carry vapor through the side arm to a condenser for condensation.',
    ],
    howTo: [
      'Add the liquid to the flask, filling no more than half its volume, and add boiling chips.',
      'Clamp the flask by the neck on a retort stand and lower it into a heating mantle or heating bath.',
      'Fit a thermometer in a rubber stopper in the mouth so that the bulb is level with the opening of the side arm.',
      'Connect the side arm to a condenser, run cooling water in from the bottom up, and collect the product in a receiving flask.',
      'Heat slowly so that the distillate comes over at about one drop per second, and record the temperature during distillation.',
    ],
    variants: [
      { name: 'Wurtz flask', note: 'Another name for this type of flask, used in school and basic labs.' },
      { name: 'Claisen flask', note: 'Has two necks; used in vacuum distillation to hold a capillary and a thermometer.' },
    ],
    alternatives: [
      'An ordinary round-bottom flask with a distillation head and condenser can replace this flask and is more flexible to assemble.',
      'For better separation, fit a fractionating column on a round-bottom flask instead.',
    ],
    cautions: [
      'Do not heat a closed system with no outlet, as rising pressure causes an explosion; the receiving flask must be vented.',
      'Do not distill to dryness, as the residue can overheat, or explode if it contains peroxides.',
      'Do not use an open flame with flammable solvents, as escaping vapor can ignite.',
      'Do not feed the cooling water in at the top of the condenser, as the jacket will not fill with water.',
    ],
    specs: [
      { label: 'Common capacities', value: '50 mL to 1,000 mL' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Condenses the vapor leaving through the side arm.' },
      { id: 'thermometer', why: 'Measures the vapor temperature to follow the boiling point.' },
      { id: 'boiling-chips', why: 'Prevent bumping when heating.' },
      { id: 'receiver-adapter', why: 'Guides the distillate drops into the receiving flask.' },
      { id: 'erlenmeyer', why: 'Serves as the receiving flask for the distillate.' },
    ],
  },
  'filter-flask': {
    summary:
      'A heavy-walled conical flask with a side arm on the neck for connection to a vacuum pump. Used as the receiver for filtrate in suction filtration through a Büchner funnel.',
    uses: [
      'Rapid suction filtration of precipitates through a Büchner funnel.',
      'Collect the filtrate in vacuum filtration.',
      'Simple vacuum suction in a small desiccator or filtration setup.',
    ],
    howTo: [
      'Clamp the neck of the flask to a retort stand, or place it in a ring support so it does not tip over.',
      'Fit the Büchner funnel into the neck with a conical rubber ring or a rubber stopper, making sure the seal is airtight.',
      'Connect the side arm to the vacuum pump with thick-walled rubber tubing that can withstand suction.',
      'Cut the filter paper to fit exactly, wet it with solvent, then switch on the pump so the paper seats flat.',
      'Pour the mixture into the funnel; when filtration is finished, disconnect the vacuum tubing first, then switch off the pump.',
    ],
    variants: [
      { name: 'Glass filter flask', note: 'The standard heavy-walled type, with a side arm near the neck, in sizes from 100 mL to 2 L.' },
      { name: 'Plastic filter flask', note: 'Made of polypropylene; unbreakable but not for use with strong solvents.' },
    ],
    alternatives: [
      'Without a vacuum pump, use a glass funnel and ordinary filter paper; slower but adequate for small amounts.',
      'A water aspirator connected to a tap can replace a vacuum pump in school labs.',
    ],
    cautions: [
      'Do not substitute an ordinary Erlenmeyer flask, as its thin walls can implode under vacuum.',
      'Do not heat a filter flask, as unevenly heated thick glass cracks easily.',
      'Disconnect the vacuum tubing before switching off the pump, as liquid can be sucked back into the pump.',
      'Check for cracks before use, as a cracked flask can implode under suction.',
      'Do not let the flask fill too far, as filtrate will be drawn into the side arm and the pump.',
    ],
    tips: [
      'Place a trap flask between the filter flask and the pump to catch any filtrate that overflows.',
    ],
    specs: [
      { label: 'Common capacities', value: '100 mL to 2,000 mL' },
      { label: 'Material', value: 'Heavy-walled borosilicate glass' },
    ],
    pairsWith: [
      { id: 'buchner-funnel', why: 'Sits on the neck of the flask for suction filtration of precipitates.' },
      { id: 'vacuum-pump', why: 'Creates the vacuum that draws the liquid quickly through the filter paper.' },
      { id: 'filter-paper', why: 'Retains the precipitate on the Büchner funnel.' },
      { id: 'rubber-tubing', why: 'Connects the side arm to the vacuum pump.' },
      { id: 'clamp', why: 'Holds the flask steady while the funnel and tubing are attached.' },
    ],
  },
  'reagent-bottle': {
    summary:
      'A glass or plastic bottle with a narrow or wide mouth and a closure, used to hold and store chemicals and prepared solutions. Amber bottles are used for light-sensitive substances.',
    uses: [
      'Store solid chemicals or prepared solutions long term.',
      'Protect light-sensitive solutions in amber glass bottles.',
      'Prepare and keep standard solutions with a complete label.',
      'Hold shared reagents on the lab bench.',
    ],
    howTo: [
      'Wash the bottle and rinse it with distilled water, then let it dry, or rinse it with the solution it will hold.',
      'Pour the solution through a funnel, filling only to about 80 percent of the volume.',
      'Choose a closure suited to the chemical, for example a plastic cap for alkali, since alkali can seize a ground-glass stopper.',
      'Label it with the chemical name, concentration, date prepared, preparer and hazard symbols.',
      'Store the bottle in a cool place away from sunlight, keeping incompatible groups of chemicals apart.',
    ],
    variants: [
      { name: 'Clear glass bottle', note: 'For most solutions and solvents that are not light-sensitive.' },
      { name: 'Amber glass bottle', note: 'Blocks ultraviolet light; used for AgNO₃, iodine and other substances that decompose in light.' },
      { name: 'PE or PP plastic bottle', note: 'For strong alkali and solutions containing HF, which attack glass.' },
      { name: 'Wide mouth and narrow mouth', note: 'Wide mouth for solids, narrow mouth for liquids.' },
    ],
    alternatives: [
      'A clean household glass jar can hold a chemical temporarily, but it must be clearly labeled, and food containers should never be used for toxic chemicals.',
    ],
    cautions: [
      'Do not heat a reagent bottle, as thick glass cannot withstand thermal shock and the contents may react.',
      'Do not use a ground-glass stopper for concentrated alkali, as the alkali will fuse the stopper to the neck.',
      'Never keep chemicals in a drink bottle without replacing the label, as it can easily be drunk by mistake.',
      'Do not mix incompatible solutions in the same bottle, as they can release gas or explode.',
    ],
    tips: [
      'Smear a little petroleum jelly on the ground-glass stopper when storing neutral solutions so the stopper does not stick.',
    ],
    specs: [
      { label: 'Common capacities', value: '30 mL to 2,500 mL' },
      { label: 'Material', value: 'Clear glass, amber glass or PE/PP plastic' },
    ],
    pairsWith: [
      { id: 'funnel', why: 'Pours solution into the mouth of the bottle without spilling.' },
      { id: 'glass-stopper', why: 'Closes the bottle with a ground-glass stopper for neutral solutions.' },
      { id: 'dropper', why: 'Draws solution drop by drop when using it as a reagent.' },
      { id: 'volumetric-flask', why: 'Prepares the standard solution, which is then transferred to the bottle for storage.' },
    ],
  },
  'wash-bottle': {
    summary:
      'A soft plastic bottle with a small delivery tube; squeezing the body sends out a jet of water or solvent. Used to rinse apparatus, wash precipitates and deliver solvent into narrow spaces.',
    uses: [
      'Rinse apparatus with distilled water before and after use.',
      'Wash a precipitate on filter paper with a small amount of solvent.',
      'Quantitatively transfer solid or solution clinging to the walls of a beaker into a volumetric flask.',
      'Spray solvent (ethanol, acetone) to clean apparatus or dry it quickly.',
    ],
    howTo: [
      'Fill the bottle with distilled water or solvent, to no more than about 80 percent of its volume.',
      'Label it with its contents, for example distilled water or ethanol.',
      'Aim the nozzle at the spot to be rinsed and squeeze the body gently to get a fine jet.',
      'To wash a precipitate, spray from the edge of the filter paper spiraling toward the center, using small portions several times.',
      'Close the bottle after use and store it in a cool place.',
    ],
    variants: [
      { name: 'Distilled water wash bottle', note: 'The most common type, made of polyethylene, 250 to 500 mL.' },
      { name: 'Solvent wash bottle', note: 'Made of solvent-resistant PTFE or LDPE, with separate labels for ethanol, acetone and isopropanol.' },
      { name: 'Wash bottle with a valve', note: 'Dispenses only when squeezed, so it does not leak when tipped over.' },
    ],
    alternatives: [
      'If no wash bottle is available, use a large dropper or a plastic pipette to rinse with small amounts.',
      'Pour gently from a small beaker with a stirring rod to guide the stream, though the amount is harder to control.',
    ],
    cautions: [
      'Do not keep flammable solvent in a wash bottle near a flame, as the vapor can ignite.',
      'Do not change solvents in the same bottle without cleaning it thoroughly, as cross-contamination spoils results.',
      'Do not use an ordinary plastic wash bottle for aggressive solvents such as chloroform, as the plastic swells.',
      'Do not spray at your face or at other people, as a jet of solvent can burn the eyes.',
    ],
    tips: [
      'Keep a separate wash bottle for distilled water and give it a large label so it is not mistaken for a solvent bottle.',
    ],
    specs: [
      { label: 'Common capacities', value: '250 mL, 500 mL, 1,000 mL' },
      { label: 'Material', value: 'Low-density polyethylene (LDPE)' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Rinses the walls of the beaker so that everything is transferred elsewhere.' },
      { id: 'volumetric-flask', why: 'Rinses the beaker and stirring rod into the volumetric flask, then makes up to the mark.' },
      { id: 'filter-paper', why: 'Washes the precipitate on the filter paper.' },
      { id: 'funnel', why: 'Rinses the funnel and the precipitate clinging to it.' },
    ],
  },
  'watch-glass': {
    summary:
      'A shallow, dome-shaped glass dish a few centimeters across. Used to cover beakers, hold and weigh small amounts of solid, or slowly evaporate a little solution.',
    uses: [
      'Cover a beaker during heating or evaporation to prevent spattering and keep dust out.',
      'Hold and weigh small amounts of non-corrosive solids.',
      'Dry crystals or precipitates at low temperature.',
      'Observe a few crystals or a drop of solution.',
    ],
    howTo: [
      'Choose a watch glass slightly wider than the beaker mouth so that it covers the opening.',
      'When covering a beaker, put the convex side down so that condensed vapor runs to the center and drips back into the beaker.',
      'To weigh, place a dry watch glass on the balance, press tare, then add the substance with a spatula.',
      'To dry crystals, spread them thinly on the watch glass and leave it in a well-ventilated, dust-free place.',
      'Rinse with distilled water and let it dry after use.',
    ],
    variants: [
      { name: 'Small diameter (5 to 8 cm)', note: 'For weighing small amounts and observing crystals.' },
      { name: 'Large diameter (10 to 15 cm)', note: 'For covering large beakers or evaporating dishes.' },
      { name: 'Ground edge', note: 'The edge is ground flat so it does not scratch the hand and sits flush on the beaker rim.' },
    ],
    alternatives: [
      'Use a Petri dish as a cover or holding dish in place of a watch glass.',
      'Use weighing paper or a weighing boat for solids when no watch glass is available.',
    ],
    cautions: [
      'Do not heat a watch glass directly in a flame, as the thin glass cracks from thermal shock.',
      'Do not use it to weigh strongly corrosive or hygroscopic substances, as it can damage the balance or give a wrong mass.',
      'The thin edge chips easily, so handle with care and discard a chipped glass to avoid cutting your hand.',
      'Do not rely on it as an airtight cover, as vapor still escapes through the gap between the watch glass and the beaker rim.',
    ],
    specs: [
      { label: 'Common diameters', value: '50 mm to 150 mm' },
      { label: 'Material', value: 'Soda-lime or borosilicate glass' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Covers the beaker mouth while heating or evaporating a solution.' },
      { id: 'spatula', why: 'Transfers solid onto the watch glass for weighing.' },
      { id: 'balance', why: 'Sits on the balance pan to weigh small amounts.' },
      { id: 'evaporating-dish', why: 'Covers the dish during evaporation to limit spattering.' },
    ],
  },
  'evaporating-dish': {
    summary:
      'A porcelain dish with a round or flat bottom, a wide mouth and usually a pouring spout. It tolerates heat well and is used to evaporate solutions to obtain crystals.',
    uses: [
      'Evaporate a solution to dryness to obtain crystals or a dry residue.',
      'Melt or gently heat solids at moderate temperature.',
      'Dry a sample before ignition in a crucible.',
      'Evaporate solvent from a solution on a water bath.',
    ],
    howTo: [
      'Pour the solution into the dish, filling no more than half, to avoid overflow when it boils.',
      'Place the dish on a water bath, on a wire gauze on a tripod, or on a pipeclay triangle over a burner.',
      'Heat gently and stir with a stirring rod to prevent spattering as the solution reduces.',
      'When little liquid remains, lower the heat and let the residual heat dry the rest, avoiding heating to complete dryness.',
      'Let the dish cool, and move it with crucible tongs.',
    ],
    variants: [
      { name: 'Glazed porcelain dish', note: 'The most common; withstands high temperatures and dilute acids, but the glaze can be attacked by concentrated alkali and HF.' },
      { name: 'Glass dish', note: 'The contents are easy to see, but borosilicate glass only withstands about 500 °C, far less than porcelain; use it on a water bath or hotplate, never heat it to red heat.' },
      { name: 'Metal dish (nickel, platinum)', note: 'For alkali fusion or chemicals that attack porcelain.' },
    ],
    alternatives: [
      'Use a small glass beaker on a water bath to evaporate solutions at low temperature.',
      'Use a Petri dish or watch glass to evaporate small amounts naturally.',
    ],
    cautions: [
      'Do not heat strongly to dryness while the solution still contains salt, as salt spatters out, causing burns and loss of sample.',
      'Do not let a hot dish touch cold water or a cold surface, as porcelain cracks from thermal shock.',
      'Do not evaporate hot concentrated alkali or HF in a porcelain dish, as it damages the glaze and contaminates the sample.',
      'Do not pick up a dish with bare hands right after heating, as porcelain retains heat for a long time and looks no different when hot.',
    ],
    tips: [
      'Use a water bath to evaporate salts that spatter easily or decompose on heating.',
    ],
    specs: [
      { label: 'Common diameters', value: '60 mm to 150 mm' },
      { label: 'Material', value: 'Glazed porcelain' },
    ],
    pairsWith: [
      { id: 'water-bath', why: 'Evaporates gently at close to 100 °C, avoiding spattering.' },
      { id: 'tripod', why: 'Supports the wire gauze or pipeclay triangle together with the dish.' },
      { id: 'crucible-tongs', why: 'Lifts the hot dish safely.' },
      { id: 'glass-rod', why: 'Stirs the solution during evaporation to reduce spattering.' },
      { id: 'clay-triangle', why: 'Supports the dish when heated directly over a burner.' },
    ],
  },
  crucible: {
    summary:
      'A small truncated-cone cup of porcelain, metal or other refractory material, usually with a lid. Used to ignite or burn solids at very high temperature.',
    uses: [
      'Ignite a precipitate to constant mass in gravimetric analysis.',
      'Burn organic matter to determine ash content.',
      'Fuse or thermally decompose solids at high temperature.',
      'Determine the water of crystallization in a salt.',
    ],
    howTo: [
      'Heat the empty crucible to constant mass, cool it in a desiccator, then weigh it.',
      'Put the sample in the crucible and place it on a pipeclay triangle on a tripod, with the lid slightly ajar.',
      'Warm gently to dry the sample, then raise the temperature gradually to the ignition temperature specified in the procedure.',
      'Lift the hot crucible with crucible tongs, let it cool briefly in air, then transfer it to a desiccator.',
      'Weigh when cool, and repeat the heating, cooling and weighing until the mass is constant.',
    ],
    variants: [
      { name: 'Porcelain crucible', note: 'The common type; withstands very high temperatures but is attacked by molten alkali.' },
      { name: 'Nickel or iron crucible', note: 'For fusion with alkali or sodium peroxide.' },
      { name: 'Platinum crucible', note: 'For precise analysis; expensive and easily damaged by some metals.' },
      { name: 'Filtering crucible', note: 'Has a porous glass or porcelain base, used to filter and then ignite a precipitate.' },
    ],
    alternatives: [
      'Use a small porcelain dish when heating only to low or moderate temperatures.',
      'Use a porcelain boat in a tube furnace when heating in a gas stream.',
    ],
    cautions: [
      'Do not set a crucible fresh from heating on a cold or wet surface, as porcelain cracks from thermal shock.',
      'Do not close the lid tightly while heating, as the gas produced can throw off the lid or crack the crucible.',
      'Do not handle a hot crucible with bare hands; use only crucible tongs, and remember that a hot crucible looks the same as a cold one.',
      'Do not heat substances that form alloys with metals in a platinum crucible, as this ruins an expensive crucible.',
    ],
    tips: [
      'Mark each crucible with a special marking pen so that you always heat and weigh your own.',
    ],
    specs: [
      { label: 'Common capacities', value: '10 mL to 50 mL' },
      { label: 'Material', value: 'Glazed porcelain, tolerates about 1,000 °C or more' },
    ],
    pairsWith: [
      { id: 'clay-triangle', why: 'Supports the crucible on a tripod when heating with a burner.' },
      { id: 'crucible-tongs', why: 'Lifts the hot crucible safely.' },
      { id: 'desiccator', why: 'Cools the crucible in a dry atmosphere before weighing.' },
      { id: 'balance', why: 'Weighs the crucible and sample to establish constant mass.' },
      { id: 'bunsen-burner', why: 'Provides the hot flame for ignition.' },
    ],
  },
  'petri-dish': {
    summary:
      'A shallow cylindrical dish with a glass or plastic lid. Used mainly to culture microorganisms on agar, and to hold samples or evaporate small amounts of liquid.',
    uses: [
      'Culture bacteria and fungi on agar medium.',
      'Observe colony count results or antibiotic susceptibility tests.',
      'Hold small samples for viewing under a magnifier.',
      'Evaporate small amounts of solution or dry crystals.',
    ],
    howTo: [
      'Pour sterilized agar medium into the dish while still warm, about 15 to 20 mL for a 90 mm dish.',
      'Let the agar set in a biosafety cabinet or a clean area, with the lid slightly ajar so steam can escape.',
      'Inoculate the sample with a sterilized inoculating loop and close the lid immediately afterward.',
      'Label the base of the dish with the sample, date and your name; incubate the dish inverted so condensation does not drip onto the agar.',
      'After use, sterilize dishes containing microorganisms by autoclaving before discarding or washing them.',
    ],
    variants: [
      { name: 'Glass dish', note: 'Reusable after autoclaving and washing, and heat resistant.' },
      { name: 'Disposable polystyrene dish', note: 'Pre-sterilized, convenient and safer in a microbiology lab.' },
      { name: 'Diameter 60, 90 or 100 mm', note: 'The 90 mm dish is the most common for routine culture.' },
      { name: 'Compartment dish', note: 'Divided into two or three sections to grow several media in one dish.' },
    ],
    alternatives: [
      'Use a watch glass or another shallow dish to hold samples that need no culturing.',
      'Use agar slants or a cotton-plugged Erlenmeyer flask for culture when no dishes are available.',
    ],
    cautions: [
      'Do not leave the lid of a culture dish off in the open air for long, as spores and stray microorganisms will fall in and contaminate it.',
      'Do not open a dish suspected of containing harmful microorganisms outside a safety cabinet, as aerosols can cause infection.',
      'Do not heat plastic dishes in a microwave or a hot oven, as the plastic melts.',
      'Do not put inoculated dishes in ordinary trash without sterilizing them, as this spreads microorganisms.',
    ],
    tips: [
      'Write the label on the base, not the lid, since lids are easily mixed up when several dishes are open at once.',
    ],
    specs: [
      { label: 'Common diameters', value: '60 mm, 90 mm, 100 mm' },
      { label: 'Material', value: 'Glass or polystyrene' },
    ],
    pairsWith: [
      { id: 'inoculating-loop', why: 'Inoculates or streaks microorganisms onto the agar surface.' },
      { id: 'microscope', why: 'Examines colonies or culture samples taken from the dish.' },
      { id: 'fume-hood', why: 'Used when working with solvents or media containing toxic chemicals, in a ventilated space.' },
      { id: 'forceps', why: 'Picks up samples or antibiotic discs to place on the agar.' },
    ],
  },
  'gas-jar': {
    summary:
      'A wide-mouthed cylindrical glass jar with a ground-glass rim, closed by a flat glass cover. Used to collect and hold generated gases and to observe their reactions.',
    uses: [
      'Collect gases by displacement of water or displacement of air.',
      'Hold gas for combustion experiments, for example burning iron in oxygen.',
      'Observe the color and properties of gases such as Cl₂ and NO₂.',
      'Hold gas temporarily for diffusion experiments.',
    ],
    howTo: [
      'Check that the jar is clean and that the ground rim and glass cover are dry, and put the cover ready beside it.',
      'For a gas insoluble in water, fill the jar with water, invert it in a trough and insert the delivery tube.',
      'For a gas heavier than air, such as CO₂ or Cl₂, stand the jar upright and bring the delivery tube close to the bottom.',
      'For a gas lighter than air, such as H₂ or NH₃, hold the jar inverted and push the delivery tube right up to the top of the inverted jar.',
      'When the jar is full of gas, slide the glass cover across the mouth.',
    ],
    variants: [
      { name: 'Jar with a flat glass cover', note: 'The standard type; the cover slides sideways to close it.' },
      { name: 'Jar with a base', note: 'Has a flat foot so it stands firmly when collecting heavy gases.' },
      { name: 'Jar with a rubber stopper', note: 'Has a smaller neck, used with a rubber stopper carrying a gas delivery tube.' },
    ],
    alternatives: [
      'Use a large test tube or an Erlenmeyer flask when only a small amount of gas is needed.',
      'Use a gas syringe to collect the gas and measure its volume at the same time.',
    ],
    cautions: [
      'When burning something in a jar of oxygen or a combustible gas, put a layer of sand or water on the bottom, as hot molten fragments falling to the bottom can break the jar.',
      'Carry out experiments with Cl₂, NH₃ and NO₂ in a fume hood, as these gases are toxic and irritating.',
      'Do not collect a mixture of H₂ and air and ignite it, as it explodes; test the purity of H₂ first.',
      'Do not seal the jar while heating or a reaction is still going on, as rising gas pressure can break the jar.',
    ],
    specs: [
      { label: 'Common capacities', value: '100 mL to 1,000 mL' },
      { label: 'Material', value: 'Glass, with a ground-glass rim' },
    ],
    pairsWith: [
      { id: 'water-trough', why: 'Collects insoluble gases by displacement of water.' },
      { id: 'delivery-tube', why: 'Carries gas from the reaction flask into the jar.' },
      { id: 'flat-bottom-flask', why: 'The gas generating flask connected to the collecting jar.' },
      { id: 'fume-hood', why: 'Collects and observes toxic gases safely.' },
    ],
  },
  'water-trough': {
    summary:
      'A clear glass or plastic trough holding water, used for collecting gas by displacement of water. A jar or test tube filled with water is inverted in the trough to collect the gas.',
    uses: [
      'Collect gases that are sparingly soluble in water, such as O₂, H₂, N₂, CH₄ and C₂H₂.',
      'Measure the volume of gas collected by reading the volume of water displaced.',
      'Serve as a water bath in school labs for observing what happens when a jar is inverted.',
    ],
    howTo: [
      'Fill the trough with water to about two thirds of its height.',
      'Fill a gas jar or test tube with water, cover it with a glass plate or your finger, invert it into the trough, then let go.',
      'Put the end of the delivery tube under the mouth of the inverted jar, keeping the mouth of the jar under water at all times.',
      'Wait until the gas is coming off steadily before collecting it, and discard the first bubbles since they are mixed with the air in the reaction flask.',
      'When the jar is full of gas, cover its mouth under water with a lid or glass plate, then lift it out and turn it upright (keep it inverted for gases lighter than air, such as H₂).',
    ],
    variants: [
      { name: 'Glass trough', note: 'Gives a clear view inside; commonly used in school labs.' },
      { name: 'Clear plastic trough', note: 'Light and unbreakable, but scratches easily and can deform at high temperature.' },
      { name: 'Trough with a jar support', note: 'Has a perforated shelf or rods to hold the collecting jar steady.' },
    ],
    alternatives: [
      'Use a plastic basin or a large beaker of water when no dedicated glass trough is available.',
      'Use a gas syringe to collect and measure the gas volume without any water.',
    ],
    cautions: [
      'Withdraw the delivery tube from the trough before stopping the heating, as water sucked back into the hot flask will break it.',
      'Do not use this method for gases that are very soluble in water, such as NH₃, HCl and SO₂, as they dissolve in the water.',
      'Do not let the mouth of the inverted jar come out of the water, as gas escapes and air gets in.',
      'Place the trough on a stable surface, since a trough full of water is heavy and tips easily.',
    ],
    tips: [
      'Add a few drops of colored solution, or use a white background, so the water level in the jar is easy to see.',
    ],
    specs: [
      { label: 'Material', value: 'Glass or clear plastic' },
      { label: 'Common diameters', value: '150 mm to 300 mm' },
    ],
    pairsWith: [
      { id: 'gas-jar', why: 'The collecting jar is inverted in the trough so the gas displaces the water.' },
      { id: 'test-tube', why: 'A test tube filled with water collects small amounts of gas.' },
      { id: 'delivery-tube', why: 'Carries gas from the reaction flask into the jar in the trough.' },
      { id: 'graduated-cylinder', why: 'Inverted in the trough to measure the volume of gas collected.' },
    ],
  },
  desiccator: {
    summary:
      'A thick glass vessel with a tight-fitting ground lid, holding a desiccant in the lower part with a porcelain plate above it. Used to dry and keep samples dry, and to cool ignited samples before weighing.',
    uses: [
      'Cool crucibles and evaporating dishes in a dry atmosphere before weighing.',
      'Store hygroscopic chemicals and samples that must be kept dry.',
      'Dry solids at room temperature or under vacuum.',
      'Keep weighing bottles and other tared apparatus at a stable humidity.',
    ],
    howTo: [
      'Put a desiccant such as silica gel or anhydrous CaCl₂ in the lower compartment and set the porcelain plate on top.',
      'Spread a thin, even layer of grease on the ground rim of the lid and the body to make a seal.',
      'Put the sample or crucible, already partly cooled, on the plate and close the lid by sliding it across.',
      'To open, slide the lid sideways rather than lifting it straight up, especially when the vessel has been evacuated.',
      'Replace or regenerate the desiccant when it changes color or cakes.',
    ],
    variants: [
      { name: 'Ordinary desiccator', note: 'No side arm; used at normal pressure.' },
      { name: 'Vacuum desiccator', note: 'The lid has a stopcock and a connection for a pump, for faster drying.' },
      { name: 'Plastic desiccator', note: 'Unbreakable; used for storing samples but not for high vacuum.' },
    ],
    alternatives: [
      'A sealed plastic box with a silica gel packet can serve for temporary storage when no desiccator is available.',
      'A drying oven can dry heat-resistant samples when they do not need to be kept dry while cooling.',
    ],
    cautions: [
      'Do not put a crucible straight from the furnace while still red hot into the vessel, as the expanding hot air blows the lid off and thermal shock cracks the glass.',
      'Do not use an ordinary glass desiccator under vacuum if it has any crack, as it can implode.',
      'Do not lift the lid straight off while the vessel is under vacuum; release the vacuum first.',
      'Do not handle P₂O₅ or other strongly corrosive desiccants without goggles and gloves, as they cause burns.',
    ],
    tips: [
      'Use silica gel with a color indicator so you know when it needs replacing or regenerating.',
    ],
    specs: [
      { label: 'Common diameters', value: '150 mm to 300 mm' },
      { label: 'Common desiccants', value: 'Silica gel, anhydrous CaCl₂, P₂O₅' },
    ],
    pairsWith: [
      { id: 'crucible', why: 'Cools the crucible in a dry atmosphere before weighing.' },
      { id: 'crucible-tongs', why: 'Places the hot crucible in the vessel.' },
      { id: 'balance', why: 'Weighs the sample after it has cooled and dried.' },
      { id: 'vacuum-pump', why: 'Evacuates the vessel to dry samples faster.' },
    ],
  },
  'graduated-cylinder': {
    summary:
      'A tall cylindrical glass or plastic tube with a base and volume graduations. Used to measure liquids with moderate accuracy.',
    uses: [
      'Quickly measure out a volume of solution, water or solvent.',
      'Prepare solutions of approximate concentration.',
      'Measure the volume of a water-insoluble solid by dropping it in and reading the rise in level.',
      'Measure the volume of gas collected by water displacement when inverted in a trough.',
    ],
    howTo: [
      'Choose the nearest cylinder whose capacity is just larger than the volume needed, to keep the error small.',
      'Stand the cylinder on a level surface, or hold it vertically when reading.',
      'Pour the liquid in to just below the mark, wait for it to drain down, then add the last drops with a dropper.',
      'Bring your eye level with the liquid surface and read the bottom of the meniscus for a transparent liquid.',
      'Pour out or rinse; there is no need to dry it when measuring only for approximate preparations.',
    ],
    variants: [
      { name: 'Glass, class A and class B', note: 'Class A has a smaller tolerance than class B; glass is compatible with most organic solvents.' },
      { name: 'PP plastic', note: 'Unbreakable; used for solutions that attack glass or where breakage is likely.' },
      { name: 'Stoppered', note: 'Has a ground-glass stopper so the contents can be shaken to mix without leaking; known as a stoppered cylinder.' },
    ],
    alternatives: [
      'Use a graduated pipette or a burette when more accuracy than a cylinder is needed.',
      'Use a graduated beaker when only an approximate volume is needed.',
    ],
    cautions: [
      'Do not heat a graduated cylinder, as the volume changes and the cylinder cracks easily from thermal shock.',
      'Do not mix strongly exothermic substances in a cylinder, as the hot cylinder expands and may break or read the wrong volume.',
      'Do not use a cylinder in experiments with substances that attack glass, as the glass will be damaged.',
      'Do not read from above or below the meniscus, as parallax error gives a wrong result.',
    ],
    tips: [
      'Use a smaller cylinder for small amounts, since a wide cylinder has a larger error for the same volume.',
    ],
    specs: [
      { label: 'Common capacities', value: '10 mL to 2,000 mL' },
      { label: 'Accuracy', value: 'Lower than a pipette or burette; adequate for approximate preparations' },
    ],
    pairsWith: [
      { id: 'dropper', why: 'Adds the last drops to reach the mark exactly.' },
      { id: 'beaker', why: 'Receives the measured liquid for mixing or heating.' },
      { id: 'glass-rod', why: 'Guides the stream when pouring so it does not run down the outside of the cylinder.' },
      { id: 'funnel', why: 'Pours liquid into a narrow-mouthed cylinder.' },
    ],
  },
  burette: {
    summary:
      'A long glass tube with fine graduations and a stopcock at the lower end. It delivers precisely controlled amounts of liquid and is used mainly in titration.',
    uses: [
      'Titrations: acid-base, redox, precipitation and complexometric.',
      'Dispense a precisely measured volume of a known reagent.',
      'Measure the volume of standard solution used up to the equivalence point.',
    ],
    howTo: [
      'Clamp the burette vertically in a burette clamp attached to a retort stand.',
      'Rinse the burette two or three times with a little of the standard solution to be used.',
      'Fill with solution through a small funnel above the 0 mark, then open the stopcock to let solution run and expel all air bubbles from the tip.',
      'Adjust the level to the 0 mark or just below it and record the initial reading, reading the bottom of the meniscus with your eye level.',
      'Open the stopcock to run solution into the Erlenmeyer flask, swirling continuously; near the end point add it drop by drop and record the final reading.',
    ],
    variants: [
      { name: 'Glass-stopcock burette', note: 'Has a ground rotating stopcock that needs grease; not for alkali, which seizes the stopcock.' },
      { name: 'PTFE-stopcock burette', note: 'Needs no grease and can be used with most solutions, including alkali.' },
      { name: 'Burette with rubber tube and glass bead', note: 'The older type for alkaline solutions; not for strong oxidizers such as KMnO₄.' },
      { name: 'Automatic burette', note: 'Has a reservoir and a squeeze bulb for filling, convenient for repeated titrations.' },
    ],
    alternatives: [
      'Use a large graduated pipette with a pipette filler for rough titrations when no burette is available.',
      'Use a graduated syringe when small amounts must be dispensed dropwise with lower accuracy.',
    ],
    cautions: [
      'Do not leave air bubbles in the burette tip, as the volume of the bubble is wrongly counted as solution used.',
      'Do not use a glass-stopcock burette with concentrated alkali solutions, as the alkali seizes the stopcock.',
      'Do not rinse the burette with distilled water and then fill it straight away with standard solution, as the water dilutes the solution.',
      'Do not leave the funnel in the burette during titration, as drops falling from the funnel throw off the volume.',
      'Do not use a burette with a cracked or chipped top, as it breaks easily when clamped.',
    ],
    tips: [
      'Hold a sheet of white paper with a black stripe behind the burette to read the meniscus more accurately.',
      'Near the end point, add half a drop by letting a drop hang from the tip and washing it into the flask with a wash bottle.',
    ],
    specs: [
      { label: 'Common capacities', value: '10 mL, 25 mL, 50 mL' },
      { label: 'Smallest graduation (50 mL)', value: '0.1 mL, can be estimated to 0.01 mL' },
      { label: 'Class A tolerance (50 mL)', value: 'About ±0.05 mL' },
    ],
    pairsWith: [
      { id: 'burette-clamp', why: 'Holds the burette vertical on the retort stand.' },
      { id: 'erlenmeyer', why: 'The flask holding the solution to be titrated, placed under the burette.' },
      { id: 'retort-stand', why: 'The support that carries the burette clamp.' },
      { id: 'volumetric-pipette', why: 'Measures out an exact volume of the solution to be titrated into the flask.' },
      { id: 'funnel', why: 'Pours the standard solution into the burette.' },
    ],
  },
  'volumetric-pipette': {
    summary:
      'A glass tube with a bulb in the middle and a single mark on the upper stem. Used to deliver one fixed volume of liquid very accurately.',
    uses: [
      'Measure out an exact volume of solution for titration.',
      'Dilute a stock solution with a precise dilution factor.',
      'Add a known amount of internal standard or standard solution to a sample.',
    ],
    howTo: [
      'Attach a pipette filler to the top of the pipette; never pipette by mouth.',
      'Rinse the pipette two or three times with the solution to be taken.',
      'Draw the solution up slightly above the mark and close the top with your index finger or the valve of the filler.',
      'Wipe the outside of the tip, then lower the solution slowly until the bottom of the meniscus touches the mark, with your eye level with it.',
      'Let the solution drain freely into the flask with the tip against the wall of the tilted flask, wait about 15 seconds, then touch the tip to the wall.',
    ],
    variants: [
      { name: 'Class A and class B', note: 'Class A has a smaller tolerance and is used in quantitative analysis.' },
      { name: 'Capacities 1, 2, 5, 10, 20, 25, 50, 100 mL', note: 'Each pipette has only one fixed volume, set by its mark.' },
      { name: 'Two-mark pipette', note: 'Has an upper and a lower mark, used in some standards; note whether the last drop is to be blown out.' },
    ],
    alternatives: [
      'Use a graduated pipette when several different volumes are needed, at the cost of lower accuracy.',
      'Use a micropipette for amounts below 1 mL.',
    ],
    cautions: [
      'Never pipette by mouth, as toxic or corrosive solution can get into the mouth; always use a pipette filler.',
      'Do not blow out the last drop in the tip unless the pipette is marked for it, as a calibrated volumetric pipette already allows for the residue.',
      'Do not dry a volumetric pipette in a hot oven, as its volume can change.',
      'Do not use a pipette with a chipped tip, as it changes the flow rate and the volume delivered.',
    ],
    tips: [
      'Hold the pipette vertical when adjusting to the mark, and touch the tip to the wall of the beaker to avoid leaving a drop on the tip.',
    ],
    specs: [
      { label: 'Common capacities', value: '1 mL to 100 mL' },
      { label: 'Class A tolerance (25 mL)', value: 'About ±0.03 mL' },
    ],
    pairsWith: [
      { id: 'pipette-filler', why: 'Draws solution up into the pipette safely without using the mouth.' },
      { id: 'erlenmeyer', why: 'Receives the measured volume for titration.' },
      { id: 'volumetric-flask', why: 'Dilutes the stock solution to an exact volume.' },
      { id: 'beaker', why: 'Holds the solution to be drawn up with the pipette.' },
    ],
  },
  'graduated-pipette': {
    summary:
      'A straight glass tube with volume graduations along its length. It delivers different volumes with fairly good accuracy, though less than a volumetric pipette.',
    uses: [
      'Measure out different volumes of solution when preparing reagents and samples.',
      'Add a reagent in a known amount during an experiment.',
      'Take a sample from a flask for titration when the highest accuracy is not needed.',
      'Prepare solutions from a stock solution in a predetermined volume.',
    ],
    howTo: [
      'Attach a pipette filler to the top; do not pipette by mouth.',
      'Rinse the pipette two or three times with the solution about to be taken.',
      'Draw the solution up past the required mark, wipe the outside of the tip, then lower it to the starting mark.',
      'Dispense liquid from the starting mark to the end mark for the volume needed, with the tip touching the wall of the receiving flask.',
      'Read the bottom of the meniscus with your eye level at both the starting mark and the end mark.',
    ],
    variants: [
      { name: 'Delivery to the mark and blow-out types', note: 'One type delivers up to the last mark (graduated to the end), the other drains completely including the part in the tip; check the marking on the barrel.' },
      { name: 'Capacities 1, 2, 5, 10, 25 mL', note: 'Choose the pipette whose capacity is the nearest above the volume needed.' },
      { name: 'Disposable plastic pipette', note: 'Convenient for cell and microbial culture, supplied sterile.' },
    ],
    alternatives: [
      'Use a volumetric pipette when a fixed volume is needed more accurately.',
      'Use a micropipette for volumes below 1 mL.',
    ],
    cautions: [
      'Never pipette by mouth, as toxic or corrosive liquid can get into the mouth; use a pipette filler.',
      'Do not use a pipette with a chipped tip, as it gives the wrong flow rate and volume.',
      'Do not use one pipette for several solutions without rinsing or replacing it, as this causes cross-contamination.',
      'Do not read the volume with your eye off the level of the mark, as parallax gives an error.',
    ],
    tips: [
      'Whenever possible, dispense starting from the top 0 mark so that only one reading, at the end mark, is needed, which reduces reading error.',
    ],
    specs: [
      { label: 'Common capacities', value: '1 mL to 25 mL' },
      { label: 'Accuracy', value: 'Lower than a volumetric pipette, higher than a graduated cylinder' },
    ],
    pairsWith: [
      { id: 'pipette-filler', why: 'Draws liquid up into the pipette safely.' },
      { id: 'beaker', why: 'Holds the liquid to be drawn up with the pipette.' },
      { id: 'test-tube', why: 'Delivers a known volume of reagent into a test tube.' },
      { id: 'erlenmeyer', why: 'Receives a volume of sample for titration.' },
    ],
  },
  dropper: {
    summary:
      'A small glass or plastic tube tapered at one end, with a rubber bulb on the other. Used to draw up and dispense liquid drop by drop.',
    uses: [
      'Add reagent or indicator to a solution drop by drop.',
      'Transfer small amounts of liquid between vessels.',
      'Place a drop of solution on a microscope slide when preparing a specimen.',
      'Adjust the liquid level to the mark of a graduated cylinder or volumetric flask.',
    ],
    howTo: [
      'Squeeze the bulb before putting the tip into the liquid, keeping the tip vertical.',
      'Dip the tip into the liquid and slowly release the bulb to draw the liquid up.',
      'Hold the dropper vertical with the tip pointing down when moving it, so liquid does not run into the bulb.',
      'Squeeze gently to dispense drop by drop, without touching the tip to the receiving vessel, to avoid contamination.',
      'After use, rinse the dropper by drawing up and expelling water several times.',
    ],
    variants: [
      { name: 'Glass dropper with rubber bulb', note: 'Resists chemicals well; used for organic solvents where plastic must be avoided.' },
      { name: 'Plastic Pasteur pipette', note: 'One-piece, cheap and disposable, suited to aqueous solutions.' },
      { name: 'Dropper bottle', note: 'Holds the reagent, with the dropper built into the cap; amber bottles for light-sensitive reagents.' },
    ],
    alternatives: [
      'Use a graduated pipette when the volume taken needs to be known.',
      'Touch a stirring rod to the liquid to pick up a single drop when only a little is needed.',
    ],
    cautions: [
      'Do not let liquid run into the bulb, as the rubber is contaminated and damaged; do not lay the dropper on its side or tip-up.',
      'Do not use one dropper for several chemicals, as this causes cross-contamination.',
      'Do not use the dropper with concentrated acid or solvents that swell rubber, as the bulb is ruined.',
      'Do not drop liquid from a great height, as the solution spatters, especially with acids.',
    ],
    tips: [
      'Keep the drops even by holding the tip at a fixed angle and squeezing with steady pressure.',
    ],
    specs: [
      { label: 'Volume of one drop of water', value: 'About 0.05 mL' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Adds reagent drop by drop to a test tube.' },
      { id: 'indicator-paper', why: 'Places a drop of solution on indicator paper.' },
      { id: 'graduated-cylinder', why: 'Adjusts the volume exactly to the mark.' },
      { id: 'microscope-slide', why: 'Places a drop of sample on the slide.' },
    ],
  },
  micropipette: {
    summary:
      'A handheld piston device that draws up and dispenses very small liquid volumes, measured in microliters, using replaceable tips. Common in molecular biology and analysis.',
    uses: [
      'Pipette volumes from a few tenths of a microliter to a few hundred microliters.',
      'Prepare PCR reactions and samples for electrophoresis.',
      'Make small dilutions in analysis.',
      'Load or add small volumes into the wells of a 96-well plate.',
    ],
    howTo: [
      'Choose a micropipette whose range includes the required value, preferably with the value near the upper end of its range for better accuracy.',
      'Turn the adjustment knob to the required volume, without going beyond the limits of the range.',
      'Fit a tip of the right size, pressing it on firmly but not hammering it.',
      'Press the plunger to the first stop, dip the tip into the liquid and release the plunger slowly to draw up the liquid.',
      'Move to the receiving vessel, press to the second stop to expel everything, then eject the tip into the waste container.',
    ],
    variants: [
      { name: 'Range 0.1 to 2.5 µL; 0.5 to 10 µL', note: 'For very small volumes such as PCR.' },
      { name: 'Range 2 to 20 µL; 20 to 200 µL', note: 'Common for everyday reaction setup.' },
      { name: 'Range 100 to 1,000 µL', note: 'For larger volumes up to 1 mL.' },
      { name: 'Multichannel', note: 'Has 8 or 12 tips to load several wells of a plate at the same time.' },
    ],
    alternatives: [
      'Use a small graduated syringe when no micropipette is available, with much lower accuracy.',
      'Use a graduated pipette for volumes of 1 mL and above.',
    ],
    cautions: [
      'Do not use it without a tip fitted, as liquid enters the piston and damages the instrument.',
      'Do not lay the micropipette flat while there is liquid in the tip, as liquid can run back into the body.',
      'Do not set a volume outside the range of the micropipette, as this upsets the calibration and damages the mechanism.',
      'Do not reuse a tip for another sample, as cross-contamination spoils the results.',
      'Never pipette by mouth or blow into the tip.',
    ],
    tips: [
      'Pre-wet the tip by drawing up and expelling the solution once when using viscous or volatile liquids.',
      'Calibrate periodically with a balance and distilled water to check accuracy.',
    ],
    specs: [
      { label: 'Common ranges', value: '0.1 to 1,000 µL depending on the model' },
      { label: 'Tips', value: 'Polypropylene, replaced after each sample' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Delivers small volumes of reagent into a test tube or microtube.' },
      { id: 'centrifuge', why: 'Prepares samples in centrifuge tubes.' },
      { id: 'balance', why: 'Calibrates the micropipette by weighing water.' },
      { id: 'petri-dish', why: 'Spreads a small amount of microbial culture onto an agar plate.' },
    ],
  },
  'pipette-filler': {
    summary:
      'A three-valve rubber bulb fitted to the top of a pipette to draw liquid up and release it in a controlled way. It replaces pipetting by mouth, which is prohibited.',
    uses: [
      'Draw solution up into volumetric and graduated pipettes.',
      'Release solution from a pipette into a flask in a controlled way.',
      'Pipette toxic or corrosive solutions without using the mouth.',
    ],
    howTo: [
      'Fit the end of the filler firmly onto the top of the pipette, without pushing it too far into the tube.',
      'Squeeze the bulb while pressing the air-release valve (valve A) to expel all the air.',
      'Dip the pipette tip well below the surface of the solution and press the suction valve (valve S) to draw solution into the pipette.',
      'When the solution is slightly above the mark, release the valve, then adjust to the mark.',
      'Press the empty valve (valve E) to let the solution run out as desired.',
    ],
    variants: [
      { name: 'Three-valve bulb', note: 'The classic type for glass pipettes, operated with the fingers.' },
      { name: 'Thumbwheel pipette controller', note: 'Turning the wheel draws up and releases liquid more precisely; common for graduated pipettes.' },
      { name: 'Electric pipette pump', note: 'Battery-powered, draws up and releases with push buttons; convenient when pipetting a lot.' },
    ],
    alternatives: [
      'Use a thumbwheel pipette controller when fine control of lowering the level is needed.',
      'There is no safe substitute for mouth pipetting; if no filler is available, use a dropper or a syringe.',
    ],
    cautions: [
      'Do not let liquid enter the bulb, as it corrodes and contaminates it; stop drawing while the solution is still below the top of the pipette.',
      'Do not force the filler onto a glass tube, as a broken tube can cut your hand; protect your hand with a cloth and fit it gently.',
      'Do not use a filler that is cracked or has leaking valves, as it cannot hold the solution at the mark.',
      'Never pipette by mouth, even with a solution that seems harmless.',
    ],
    tips: [
      'Moisten the pipette end with a drop of water so it fits into the filler more easily.',
    ],
    specs: [
      { label: 'Number of valves', value: '3 valves (A, S, E)' },
      { label: 'Material', value: 'Rubber or silicone' },
    ],
    pairsWith: [
      { id: 'volumetric-pipette', why: 'Draws solution up into a volumetric pipette safely.' },
      { id: 'graduated-pipette', why: 'Draws up and releases solution in a controlled way with a graduated pipette.' },
      { id: 'beaker', why: 'Holds the solution to be drawn up.' },
    ],
  },
  'gas-syringe': {
    summary:
      'A glass or plastic syringe with a gas-tight sliding plunger and a volume scale. Used to measure directly the volume of gas produced in a reaction.',
    uses: [
      'Measure the volume of gas produced over time to determine the reaction rate.',
      'Measure the volume of gas to calculate the amount of substance in a reaction.',
      'Transfer small amounts of gas from one vessel to another.',
    ],
    howTo: [
      'Connect the gas syringe to the reaction flask with short rubber tubing or a bored stopper, and check that it is airtight.',
      'Push the plunger to the 0 mark or note its starting position.',
      'Add the reagent to the flask to start the reaction and close the stopper immediately so the gas does not escape.',
      'Read the volume of gas collected at set time intervals from the scale at the edge of the plunger.',
      'Record the temperature and atmospheric pressure if the volume needs to be converted to standard conditions.',
    ],
    variants: [
      { name: 'Glass gas syringe', note: 'Ground-glass plunger, low friction and chemical resistant; expensive and fragile.' },
      { name: 'Plastic syringe', note: 'Cheap and durable, used in school labs; higher friction can cause error.' },
      { name: 'Syringe of 50 or 100 mL', note: 'The common range for small reactions; choose a capacity larger than the expected gas volume.' },
    ],
    alternatives: [
      'Use water displacement with a graduated cylinder inverted in a trough when no gas syringe is available.',
      'Measure indirectly by the loss of mass on a balance when the gas escapes to the outside.',
    ],
    cautions: [
      'Do not use the syringe to collect gases that are very soluble in water or that attack plastic without checking first, as this causes errors and damages the apparatus.',
      'Do not let the reaction produce gas faster than the syringe capacity, as the plunger is pushed out and breaks.',
      'Do not use a ground-piston glass syringe dry, as it seizes; a thin layer of suitable lubricant can be applied.',
      'Do not measure flammable gases near a flame, as there is a risk of explosion.',
    ],
    tips: [
      'Rotate the plunger gently before reading to overcome friction if using a glass syringe.',
    ],
    specs: [
      { label: 'Common capacities', value: '50 mL, 100 mL' },
    ],
    pairsWith: [
      { id: 'flat-bottom-flask', why: 'The reaction flask producing the gas, connected to the syringe.' },
      { id: 'rubber-stopper', why: 'Closes the flask and holds the tubing connected to the syringe.' },
      { id: 'stopwatch', why: 'Records time when following the rate of gas production.' },
      { id: 'delivery-tube', why: 'Carries gas from the flask to the syringe.' },
    ],
  },
  'volumetric-flask': {
    summary:
      'A flat-bottomed flask with a long narrow neck bearing a single etched mark, closed with a ground-glass stopper. Used to prepare solutions of accurate volume, especially standard solutions.',
    uses: [
      'Prepare standard solutions of known concentration.',
      'Dilute solutions by an accurate factor.',
      'Make up a sample to volume after dissolving or digesting it.',
    ],
    howTo: [
      'Weigh out the primary standard accurately, dissolve it in a beaker with a little solvent and stir until completely dissolved.',
      'Transfer the solution through a funnel into the volumetric flask, rinse the beaker, rod and funnel several times and add the rinsings to the flask.',
      'Add solvent to about two thirds of the flask and swirl to mix roughly.',
      'Add solvent to just below the mark, then add drop by drop with a dropper until the bottom of the meniscus touches the mark.',
      'Insert the stopper and invert the flask at least 10 times to mix thoroughly, then transfer to a storage bottle.',
    ],
    variants: [
      { name: 'Class A and B', note: 'Class A has a smaller tolerance and is used for standard solutions; the class is marked on the flask.' },
      { name: 'Amber glass flask', note: 'For light-sensitive substances such as AgNO₃.' },
      { name: 'PP or PMP plastic flask', note: 'For HF and alkaline solutions; not for organic solvents.' },
      { name: 'Capacities 10, 25, 50, 100, 250, 500, 1,000 mL', note: 'Each flask has a single volume at the mark, normally at 20 °C.' },
    ],
    alternatives: [
      'Use a graduated cylinder when only an approximate concentration is needed.',
      'When only an accurate balance is available, preparing the solution by mass also gives a more accurate concentration than preparing it by approximate volume.',
    ],
    cautions: [
      'Do not heat a volumetric flask, as the glass expands, changing the volume, and the flask can crack.',
      'Do not dissolve a substance directly in the flask if it releases heat, as the heat makes the volume wrong; dissolve it in a beaker and let it cool.',
      'Do not dry the flask in a hot oven, as thermal expansion can shift its calibrated volume; let it dry naturally or rinse with alcohol.',
      'Do not use the flask for long-term storage of solutions, as alkali seizes the stopper; transfer to a storage bottle.',
      'Read the mark at the temperature printed on the flask (usually 20 °C), as a large difference causes error.',
    ],
    tips: [
      'After adding solvent to just below the mark, wait a minute for the liquid to drain down the neck before making up exactly to the mark.',
    ],
    specs: [
      { label: 'Common capacities', value: '10 mL to 2,000 mL' },
      { label: 'Class A tolerance (100 mL)', value: '±0.08 mL (ASTM) or ±0.10 mL (ISO)' },
      { label: 'Class A tolerance (250 mL)', value: '±0.12 mL (ASTM) or ±0.15 mL (ISO)' },
    ],
    pairsWith: [
      { id: 'funnel', why: 'Transfers solution into the narrow-necked flask without spilling.' },
      { id: 'wash-bottle', why: 'Rinses the beaker and makes up to the mark with solvent.' },
      { id: 'dropper', why: 'Adds the last drops so the meniscus touches the mark.' },
      { id: 'balance', why: 'Weighs out the primary standard accurately before preparation.' },
      { id: 'volumetric-pipette', why: 'Measures out the stock solution accurately for dilution.' },
    ],
  },
  'glass-rod': {
    summary:
      'A long solid glass rod with both ends fire-polished smooth. Used to stir solutions, guide liquid when pouring and pick up a drop.',
    uses: [
      'Stir to dissolve solids in a beaker or evaporating dish.',
      'Guide the stream when pouring liquid into a funnel or a narrow-necked flask.',
      'Touch a drop of solution onto pH indicator paper.',
      'Scratch the wall of a beaker to induce crystallization.',
    ],
    howTo: [
      'Choose a rod longer than the height of the vessel so there is a place to hold it.',
      'Stir gently in circles without striking the bottom and walls of the vessel hard.',
      'When pouring, lay the rod along the spout with its lower end resting on the wall of the receiving vessel so the stream follows it.',
      'To pick up a drop, touch the tip of the rod to the solution, then touch it to the indicator paper.',
      'Rinse with water after use to avoid cross-contamination.',
    ],
    variants: [
      { name: 'Rod with one flattened end', note: 'The flat end is for crushing or pressing small solids.' },
      { name: 'Rod with a rubber tip (policeman)', note: 'The rubber tip scrapes precipitate off the walls of a beaker.' },
      { name: 'Rod 150 to 300 mm long', note: 'Choose the length according to the size of the beaker or flask.' },
    ],
    alternatives: [
      'Use a plastic spoon, a clean plastic stirrer or a PTFE stirring rod when no glass rod is available.',
      'Use a stir bar and magnetic stirrer for continuous stirring.',
    ],
    cautions: [
      'Do not stir hard in a thin-walled glass vessel, as the rod can break the bottom.',
      'Do not use a rod with a chipped end, as the sharp edge scratches apparatus and cuts hands.',
      'Do not use the rod to stir substances containing HF, as HF attacks glass.',
      'Do not use one rod for several solutions without rinsing, as this causes cross-contamination.',
    ],
    tips: [
      'Scratch the tip of the rod against the wall of the beaker below the solution surface to seed crystals when a supersaturated solution will not crystallize.',
    ],
    specs: [
      { label: 'Common diameters', value: '3 to 8 mm' },
      { label: 'Common lengths', value: '150 to 300 mm' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Stirs to dissolve and guides the stream when pouring.' },
      { id: 'funnel', why: 'Guides the stream into the funnel so it does not splash.' },
      { id: 'indicator-paper', why: 'Touches a drop of solution onto the paper to test pH.' },
      { id: 'evaporating-dish', why: 'Stirs while evaporating a solution.' },
    ],
  },
  spatula: {
    summary:
      'A small spoon or flat blade of metal, porcelain or plastic. Used to pick up, scoop and transfer powdered or granular solid chemicals.',
    uses: [
      'Scoop and weigh solid chemicals onto a watch glass or weighing paper.',
      'Transfer solids into a test tube, flask or beaker.',
      'Scrape and level powder in a weighing boat.',
      'Scrape a precipitate off filter paper.',
    ],
    howTo: [
      'Choose a spatula made of a material that does not react with the chemical, for example plastic or PTFE for acids.',
      'Scoop a small amount, gently so the powder does not fly about.',
      'When weighing, add a little at a time until the mass is reached, and never return excess chemical to the stock bottle.',
      'Tap the handle lightly so all the powder falls into the receiving vessel.',
      'Wipe or wash clean with water or solvent and let it dry before using it for another chemical.',
    ],
    variants: [
      { name: 'Stainless steel spatula', note: 'Common and durable; not for strong acids or salts that corrode steel.' },
      { name: 'Plastic or PTFE spatula', note: 'Does not react with corrosive chemicals; used for trace-level weighing.' },
      { name: 'Porcelain spatula', note: 'For solids that attack metals, or when metal contamination must be avoided.' },
      { name: 'Double-ended spatula (spoon at one end, flat at the other)', note: 'One end scoops, the other levels and scrapes.' },
    ],
    alternatives: [
      'Use paper folded into a trough to pour solids into narrow spaces when no spatula is available.',
      'Use a disposable plastic spoon for low-contamination work.',
    ],
    cautions: [
      'Do not use a metal spatula with strong acids or oxidizers, as the spatula corrodes and contaminates the chemical.',
      'Do not use one spatula for several chemicals without cleaning it, as this causes cross-contamination.',
      'Do not return a used spatula to the stock chemical bottle, as it contaminates the whole bottle.',
      'Do not touch chemicals with bare hands in place of using a spatula; wear gloves when needed.',
    ],
    tips: [
      'Keep two separate spatulas for two commonly used chemicals so they are not mixed up when taking from several bottles in a row.',
    ],
    specs: [
      { label: 'Common lengths', value: '150 mm to 200 mm' },
      { label: 'Material', value: 'Stainless steel, porcelain, plastic or PTFE' },
    ],
    pairsWith: [
      { id: 'watch-glass', why: 'Holds the scooped solid for weighing or observation.' },
      { id: 'balance', why: 'Scoops solid onto the balance pan to weigh it a little at a time.' },
      { id: 'reagent-bottle', why: 'Takes solid from a wide-mouth reagent bottle.' },
      { id: 'test-tube', why: 'Adds solid to a test tube.' },
    ],
  },
  'mortar-pestle': {
    summary:
      'A set of a bowl-shaped mortar and a club-shaped pestle, usually of porcelain, agate or glass. Used to grind solids to a fine powder or to mix solids.',
    uses: [
      'Grind crystals or tablets to a fine powder so they dissolve faster.',
      'Mix two or more dry solids thoroughly before a reaction.',
      'Grind plant or biological samples with a grinding aid.',
      'Prepare powdered samples for analysis.',
    ],
    howTo: [
      'Put a small amount of solid in the mortar, no more than one third of its volume.',
      'Hold the mortar with one hand, and with the other hold the pestle and grind in a circular motion with light pressure.',
      'Use pressure to crush large grains; once the grains are smaller, use a gentle circular motion to grind finely.',
      'Scrape powder stuck to the wall of the mortar down with a spatula and continue grinding evenly.',
      'Wash the mortar and pestle with water or solvent after use and let them dry.',
    ],
    variants: [
      { name: 'Porcelain mortar', note: 'Common, cheap and chemical resistant; the surface is slightly porous, so powder can soak into the glaze.' },
      { name: 'Agate mortar', note: 'Hard and smooth, used in analysis to avoid contamination.' },
      { name: 'Glass mortar', note: 'Smooth surface, used for light grinding, and the sample is easy to see.' },
      { name: 'Stone or metal mortar', note: 'For grinding hard materials or spices.' },
    ],
    alternatives: [
      'Use a beaker and the thick base of a glass to grind lightly when no mortar is available, but it breaks easily and contaminates the sample.',
      'Use a ball mill or blender when large amounts or very fine powder are needed.',
    ],
    cautions: [
      'Do not grind a mixture of a strong oxidizer with a reducing agent, such as KClO₃ with sulfur or phosphorus, as it can explode.',
      'Do not grind explosives or substances that explode on friction or impact, as this causes an explosion.',
      'Do not grind a large amount at once in a small mortar, as powder spills out.',
      'Wear safety goggles when grinding, as crystal fragments can fly into the eyes.',
      'Wear a dust mask when grinding toxic powders, as the dust is harmful if inhaled.',
    ],
    tips: [
      'Grinding a little at a time gives a finer powder than grinding one large batch at once.',
      'Keep a separate mortar for each group of chemicals, since porous porcelain retains traces of the previous substance.',
    ],
    specs: [
      { label: 'Common mortar diameters', value: '60 mm to 150 mm' },
      { label: 'Material', value: 'Porcelain, agate or glass' },
    ],
    pairsWith: [
      { id: 'spatula', why: 'Scrapes and transfers powder into and out of the mortar.' },
      { id: 'watch-glass', why: 'Holds the ground powder for weighing or drying.' },
      { id: 'safety-goggles', why: 'Protects the eyes from crystal fragments flying during grinding.' },
      { id: 'balance', why: 'Weighs the powdered sample after grinding.' },
    ],
  },
  forceps: {
    summary:
      'A two-armed elastic pair of tweezers of metal or plastic, with pointed or flat tips. Used to pick up small objects, thin pieces and samples that are hard or unsafe to hold by hand.',
    uses: [
      'Pick up small pieces of metal such as Na or K from a bottle of kerosene once they have been cut.',
      'Pick up filter paper, litmus paper and thin specimens.',
      'Pick up biological specimens or coverslips when preparing slides.',
      'Lift small samples out of a solution or a culture dish.',
    ],
    howTo: [
      'Choose forceps with a suitable tip: pointed for small fine objects, flat or blunt for larger ones.',
      'Hold the forceps like a pen, about one third from the end, and squeeze lightly so the two arms close.',
      'Grip the object at its edge or a firm part, avoiding squeezing hard enough to break or deform the specimen.',
      'Move the object to where it is to be placed and release slowly.',
      'Wipe the tips clean after use, and sterilize them if used with biological samples.',
    ],
    variants: [
      { name: 'Pointed stainless steel forceps', note: 'For small objects, biological specimens and coverslips.' },
      { name: 'Flat-tipped or blunt steel forceps', note: 'For picking up filter paper and thin objects that tear easily.' },
      { name: 'Plastic or PTFE forceps', note: 'Do not react with acids and do not scratch soft objects.' },
    ],
    alternatives: [
      'Use a spatula to scoop solids when no picking up is needed.',
      'Use crucible tongs instead of small forceps for heavy, hot objects.',
    ],
    cautions: [
      'Do not use steel forceps with strong acid solutions or corrosive substances, as the forceps corrode and contaminate the sample.',
      'Do not use small forceps to pick up red-hot or heavy objects, as they slip and the object drops.',
      'Do not share forceps between different biological samples without sterilizing them, as this spreads contamination.',
      'Do not squeeze pointed tips too hard, as this bends them so that they no longer close tightly.',
    ],
    tips: [
      'Store forceps with the tips closed to avoid bending and damaging the points.',
    ],
    specs: [
      { label: 'Common lengths', value: '100 mm to 200 mm' },
      { label: 'Material', value: 'Stainless steel, plastic or PTFE' },
    ],
    pairsWith: [
      { id: 'petri-dish', why: 'Picks up samples or paper discs to place on the agar surface.' },
      { id: 'filter-paper', why: 'Takes filter paper from its box without leaving fingerprints.' },
      { id: 'microscope-slide', why: 'Picks up slides and coverslips when preparing specimens.' },
      { id: 'lab-gloves', why: 'Wear gloves when handling chemicals, since forceps are no substitute for gloves.' },
    ],
  },
  'test-tube-brush': {
    summary:
      'A stiff-bristled brush on a twisted wire handle, with a rounded bristle tip. Used to scrub the inside of test tubes, flasks and other tubular glassware.',
    uses: [
      'Scrub residue from inside test tubes after an experiment.',
      'Wash Erlenmeyer flasks, beakers, graduated cylinders and other narrow-mouthed apparatus.',
      'Scrub stubborn dirt with detergent or dilute soap.',
    ],
    howTo: [
      'Pour out all chemicals and rinse briefly with water to remove most of the remaining material.',
      'Add a little soapy water or laboratory detergent to the vessel.',
      'Insert the brush, then twist and push it up and down to scrub the walls and bottom evenly.',
      'Rinse several times with tap water, then again with distilled water.',
      'Invert the vessel on a drying rack to drain, then wash the brush after use and hang it up to dry.',
    ],
    variants: [
      { name: 'Round-bristle brush', note: 'The bristles are arranged in a circle; common for test tubes and cylindrical flasks.' },
      { name: 'Brush with a tip tuft', note: 'Has a tuft of bristles at the end that scrubs the rounded bottom of a test tube.' },
      { name: 'Nylon and synthetic bristle brushes', note: 'Durable and more chemical resistant than natural bristles.' },
      { name: 'Various diameters', note: 'Choose a brush that fits the inside diameter of the vessel so it reaches the walls.' },
    ],
    alternatives: [
      'Shake hard with sand or small porous beads and water when no brush is available, though this can scratch the glass.',
      'Soak the apparatus in laboratory cleaning solution when residue is hard to scrub off.',
    ],
    cautions: [
      'Do not scrub hard with the wire end against the bottom of a thin tube, as exposed wire can scratch or puncture the bottom.',
      'Do not scrub while the tube still contains acid or concentrated alkali, as the chemical can splash out; dilute by rinsing first.',
      'Do not use an old brush with exposed wire, as it scratches the glass and can cause injury.',
      'Do not use the same brush for microbiological culture ware and chemistry glassware, as this causes cross-contamination.',
    ],
    tips: [
      'Scrub right after the experiment while the residue is still wet; it is much easier than after it has dried hard.',
    ],
    specs: [
      { label: 'Material', value: 'Nylon bristles on a stainless steel handle' },
      { label: 'Common lengths', value: '200 mm to 300 mm' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'The main item that needs scrubbing inside.' },
      { id: 'erlenmeyer', why: 'Scrubs the walls and bottom of the Erlenmeyer flask.' },
      { id: 'beaker', why: 'Scrubs residue from inside the beaker.' },
      { id: 'test-tube-rack', why: 'Holds tubes inverted to drain after washing.' },
      { id: 'lab-gloves', why: 'Protects the hands from detergent and leftover chemicals.' },
    ],
  },
};
