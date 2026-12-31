import type { SetupText } from '../types.ts';

/** Text of each setup, by id. `notes` follow the order of diagram.notes; `links` are keyed by index in diagram.links. */
export const setups: Record<string, SetupText> = {
  'simple-distillation': {
    purpose: 'Separate a liquid from a non-volatile solute, or separate two liquids whose boiling points differ by more than about 25 °C.',
    principle: 'The mixture is heated to boiling; vapor of the more volatile component rises to the distillation head, meets the cold wall of the condenser, condenses and runs down into the receiving flask. The thermometer, level with the side arm, reads the temperature of the vapor passing to the condenser, which is the boiling point of the fraction being distilled.',
    assembly: [
      'Set up the retort stand, lab jack and heating mantle; put the mixture and a few boiling chips in the round-bottom flask and clamp the neck of the flask to the stand.',
      'Fit the distillation head to the flask neck, turning it gently so the ground-glass joint seats evenly; fit the thermometer adapter and thermometer so the bulb sits level with the side arm.',
      'Attach the condenser to the side arm of the distillation head and support it with a second clamp before letting go.',
      'Fit the vacuum take-off adapter and the receiving flask; fasten Keck clips on the joints that sit at an angle.',
      'Connect the water hoses: in at the lower arm, out at the upper arm; turn on a gentle flow and check for leaks.',
      'Final check: the system must be open to the atmosphere through the side arm of the take-off adapter.',
    ],
    procedure: [
      'Turn on the cooling water first, then switch on the mantle and raise the heat gradually.',
      'Keep the distillation rate at about 1–2 drops per second; record the temperature when the first drop falls into the receiver.',
      'Change the receiving flask when the temperature changes markedly, so each fraction is collected separately.',
      'Stop heating while a little liquid remains in the distilling flask; never distill to dryness.',
      'Lower the lab jack to remove the heat source, let the apparatus cool, then turn off the water and dismantle in reverse order.',
    ],
    variations: [
      {
        name: 'Fractional distillation',
        note: 'Insert a Vigreux column between the flask and the distillation head when the two boiling points are close.',
      },
      {
        name: 'Vacuum distillation',
        note: 'Connect the side arm of the take-off adapter to a pump through a trap to lower the boiling point of heat-sensitive compounds.',
      },
      {
        name: 'School version',
        note: 'Distilling flask, rubber stopper holding the thermometer, heated over a wire gauze with an alcohol lamp; for aqueous solutions only.',
      },
    ],
    cautions: [
      'The system must never be completely closed: pressure building up during heating will blow the joints apart or burst the flask.',
      'Never heat flammable solvents with an open flame; use a heating mantle, an enclosed hot plate or a water bath.',
      'Add boiling chips before heating; adding them to hot liquid causes sudden violent boiling.',
      'Never distill to dryness: an overheated dry residue can decompose violently, especially with old ether that contains peroxides.',
    ],
    mistakes: [
      'Placing the thermometer bulb too high or too low relative to the side arm, so the boiling point is misread.',
      'Connecting the water the wrong way round, so the condenser jacket does not fill and vapor escapes.',
      'Clamping only the distilling flask without supporting the condenser, so the ground-glass joint is levered and cracks.',
    ],
    roles: {
      stand: 'Holds the distilling flask; base under the load so it cannot tip.',
      jack: 'Lowering it removes the heat source at once.',
      mantle: 'Even heating with no open flame.',
      flask: 'Distilling flask: holds the mixture, no more than 2/3 full, with boiling chips.',
      head: 'Directs the vapor to the condenser and holds the thermometer.',
      tadapter: 'Seals around the thermometer stem.',
      thermo: 'Bulb level with the side arm of the distillation head.',
      cond: 'Condenses the vapor; water in at the low end, out at the high end.',
      recv: 'Guides the distillate down into the receiver; side arm left open.',
      pot: 'Receiving flask for the distillate.',
    },
    notes: ['Cooling water in', 'Water out', 'Leave this arm open'],
    links: {
      '0': 'Clamp at the flask neck, not on the bulb.',
      '1': 'Clamp loosely at the middle of the water jacket.',
      '3': 'From the tap.',
      '4': 'To the sink.',
    },
  },
  'fractional-distillation': {
    purpose: 'Separate liquids with close boiling points, differing by less than about 25 °C.',
    principle: 'In the fractionating column, rising vapor condenses and re-evaporates many times on the glass indentations. Each cycle is equivalent to one simple distillation, so the vapor reaching the top of the column is much richer in the more volatile component.',
    assembly: [
      'Assemble as for simple distillation, but insert a Vigreux column between the distilling flask and the distillation head.',
      'Add a second clamp on the upper joint of the column so it stands vertical and does not weigh on the flask neck.',
      'For high-boiling liquids, wrap the column in glass wool or aluminum foil to reduce heat loss.',
      'Connect the cooling water and check that the system is still open to the atmosphere.',
    ],
    procedure: [
      'Heat slowly so the ring of condensing vapor climbs the column gradually; if it climbs too fast, reduce the heat.',
      'Keep the rate at about 1 drop every 2–3 seconds; the slower the distillation, the better the separation.',
      'Collect each fraction separately by temperature range: forerun, main fraction, tail.',
      'If the temperature drops while heating continues, one component is exhausted; change the receiver before raising the heat.',
    ],
    variations: [
      {
        name: 'Packed column',
        note: 'A straight column packed with glass rings or beads separates better than a Vigreux column but holds back more liquid.',
      },
      { name: 'Reflux head', note: 'A distillation head with a valve to adjust the reflux ratio, used when high purity is needed.' },
    ],
    cautions: [
      'Heating too hard floods the column and removes the fractionating effect entirely.',
      'The apparatus is tall and top-heavy: always use two stands and clamp both the flask and the column.',
      'The cautions for simple distillation still apply: not closed, no open flame with flammable solvents, never distill to dryness.',
    ],
    mistakes: [
      'Distilling too fast to save time, giving a result no better than simple distillation.',
      'Not recording temperature against distillate volume, so the point to switch fractions is unknown.',
    ],
    roles: {
      stand: 'Holds the distilling flask and the column.',
      mantle: 'Even, slow heating.',
      flask: 'Distilling flask holding the mixture and boiling chips.',
      column: 'Fractionating column: where vapor condenses and re-evaporates many times.',
      head: 'Directs the vapor to the condenser.',
      tadapter: 'Holds the thermometer.',
      thermo: 'Measures the vapor temperature at the top of the column.',
      cond: 'Condenses the vapor.',
      recv: 'Guides the distillate; side arm left open.',
      pot: 'Receiving flask for each fraction.',
    },
    notes: ['Cooling water in', 'Water out'],
    links: { '1': 'Keeps the column vertical.' },
  },
  reflux: {
    purpose: 'Heat a reaction at the boiling point of the solvent for a long time without losing solvent.',
    principle: 'Solvent vapor rises into a vertical condenser, condenses and runs back into the flask. The reaction temperature is held at the solvent\'s boiling point, and the volume of the mixture stays almost constant.',
    assembly: [
      'Put the reagents, solvent and boiling chips (or a stir bar) in the round-bottom flask and clamp the neck of the flask to the stand.',
      'Apply a very thin layer of grease to the joint, fit the condenser vertically on the flask neck and clamp it lightly on the water jacket.',
      'Connect the water to the lower arm, out at the upper arm; start a steady flow before heating.',
      'Raise the heating mantle around the base of the flask with the lab jack.',
    ],
    procedure: [
      'Increase the heat until the solvent boils steadily and the condensation ring stays in the lower third of the condenser.',
      'Maintain for the reaction time; check the cooling water flow periodically.',
      'To finish, lower the lab jack, let it cool until reflux stops, and only then turn off the water and remove the condenser.',
    ],
    variations: [
      {
        name: 'Moisture protection',
        note: 'Fit a drying tube containing CaCl₂ on top of the condenser when the reaction is moisture-sensitive; the system stays open to air through this tube.',
      },
      { name: 'Reflux with addition', note: 'Use a three-neck flask or a Claisen adapter to fit a dropping funnel as well.' },
      { name: 'Magnetic stirring', note: 'Replace the mantle with a hot plate stirrer and an oil bath, and use a stir bar instead of boiling chips.' },
    ],
    cautions: [
      'Never stopper the top of the condenser: a closed system will explode when heated.',
      'If the condensation ring rises above half the condenser, you are heating too hard or the cooling water is too weak.',
      'A hose that slips off its arm will flood the electrical heater; secure hoses with cable ties or hose clips.',
    ],
    mistakes: [
      'Using a straight Liebig condenser for a low-boiling solvent, so vapor escapes.',
      'Forgetting boiling chips and adding them once the solution is already hot.',
    ],
    roles: {
      stand: 'Holds the flask and condenser on the same axis.',
      jack: 'Lower it to cut the heat quickly.',
      mantle: 'Heat source with no flame.',
      flask: 'Reaction flask, no more than half full.',
      cond: 'Allihn condenser, vertical: large condensing area, liquid runs back into the flask.',
    },
    notes: ['Cooling water in', 'Water out', 'Leave the top open'],
    links: { '1': 'Hold it straight only; do not tighten.' },
  },
  'soxhlet-extraction': {
    purpose: 'Exhaustively extract a sparingly soluble compound from a solid sample using a small amount of solvent, reused many times.',
    principle: 'Solvent boils in the flask; vapor travels up the side tube to the condenser, condenses and drips onto the sample in the thimble. When the extraction chamber fills to the top of the siphon tube, the whole extract siphons back into the flask and the cycle repeats with clean solvent.',
    assembly: [
      'Grind the dry sample, wrap it in a filter-paper thimble (or cellulose thimble) and place it in the extraction chamber, with the top of the thimble below the top of the siphon.',
      'Fill the flask with solvent to about 1.5–2 times the volume of the extraction chamber and add boiling chips.',
      'Assemble the flask, extractor and condenser in turn; clamp at the flask neck, at the upper joint of the extractor and at the condenser body.',
      'Connect the cooling water to the lower arm, out at the upper arm.',
    ],
    procedure: [
      'Heat so the solvent boils steadily; watch the fill and siphon cycles.',
      'Extract until the solvent in the chamber is colorless or the specified number of cycles is reached.',
      'Stop heating just after a siphon cycle so most of the extract is in the flask.',
      'Let it cool, dismantle, and recover the solvent by distillation or rotary evaporation.',
    ],
    variations: [
      {
        name: 'Maceration',
        note: 'Soak the sample in solvent, then filter: simpler but uses more solvent and does not extract exhaustively.',
      },
      { name: 'Reflux extraction', note: 'Reflux the sample directly in the solvent; fast but needs hot filtration afterwards.' },
    ],
    cautions: [
      'The apparatus is very tall and top-heavy: use a sturdy stand, clamp at no fewer than three points and work in a fume hood.',
      'Extraction solvents are often flammable (hexane, ethanol, ether): never use an open flame.',
      'Do not let the flask run low on solvent: the volume must exceed what one siphon cycle removes.',
    ],
    mistakes: [
      'A thimble taller than the siphon top, so its upper part is never soaked.',
      'A damp sample, so the solvent does not penetrate and water gets into the extract.',
    ],
    roles: {
      stand: 'Tall stand holding all three tiers.',
      mantle: 'Boils the solvent.',
      flask: 'Holds the solvent; the extracted compound accumulates here.',
      sox: 'Extraction chamber holding the thimble, with a vapor tube and a siphon tube.',
      cond: 'Condenses solvent vapor to drip onto the sample.',
    },
    notes: ['Cooling water in', 'Water out', 'Paper thimble with sample', 'Siphon tube'],
  },
  'vacuum-filtration': {
    purpose: 'Filter quickly and collect a dry solid, for example crystals after recrystallization.',
    principle: 'The pump lowers the pressure in the filter flask; the difference from atmospheric pressure forces the solution through the filter paper much faster than gravity filtration and removes nearly all solvent from the filter cake.',
    assembly: [
      'Clamp the neck of the filter flask to a stand or place it somewhere stable: the flask is light, tall and tips easily once the hose is attached.',
      'Fit the Büchner funnel into the flask neck through a rubber stopper so it seals.',
      'Connect the side arm to the pump with vacuum tubing; if using a water aspirator, add a trap flask in between.',
      'Place a filter paper slightly smaller than the funnel base but covering every hole.',
    ],
    procedure: [
      'Wet the paper with the same solvent as the sample and switch on the pump so the paper is drawn flat against the funnel base.',
      'Pour the mixture into the middle of the paper, along a stirring rod, without overflowing the paper edge.',
      'Wash the cake with a little cold solvent; keep suction on for a few minutes to dry it.',
      'Pull the tubing off the flask side arm to release the vacuum, and only then switch off the pump.',
    ],
    variations: [
      { name: 'Hirsch funnel', note: 'A small funnel with sloping walls for less than a few grams of solid.' },
      {
        name: 'Sintered-glass funnel',
        note: 'Needs no filter paper; use it when the solution attacks paper or when the solid must be weighed directly.',
      },
      {
        name: 'With trap flask',
        note: 'A second filter flask between the filter flask and the pump catches filtrate or water drawn back.',
      },
    ],
    cautions: [
      'Use only thick-walled filter flasks; an ordinary Erlenmeyer flask can implode under vacuum.',
      'Switching off a water aspirator while the system is still under vacuum draws water back into the filtrate.',
      'Do not vacuum-filter a hot solution of a low-boiling solvent: the solvent boils off violently at low pressure.',
    ],
    mistakes: [
      'Filter paper larger than the funnel base, with the edge folded up so solid slips past.',
      'Pouring before the pump is on, so the solid works its way under the paper.',
    ],
    roles: {
      flask: 'Thick-walled flask that withstands vacuum and collects the filtrate.',
      stopper: 'Rubber stopper with a hole (or a conical gasket) sealing around the funnel stem.',
      funnel: 'Flat-bottomed perforated porcelain funnel lined with a round filter paper.',
      pump: 'Diaphragm pump or water aspirator.',
    },
    notes: ['Paper covers every hole', 'Disconnect hose first, pump off after'],
    links: { '0': 'Thick-walled vacuum tubing that will not collapse.' },
  },
  'gravity-filtration': {
    purpose: 'Separate an insoluble solid from a liquid when a clear filtrate is needed.',
    principle: 'Liquid passes through the fine pores of the filter paper under gravity while solid particles larger than the pores are retained. The funnel stem touching the beaker wall creates a continuous liquid column that pulls the filtrate down faster.',
    assembly: [
      'Fold the filter paper in half twice, open it into a cone and place it in the funnel; the paper edge should sit 5–10 mm below the funnel rim.',
      'Wet the paper with distilled water and press it gently against the funnel wall so no air bubbles remain.',
      'Set the funnel in the ring clamp; lower the ring so the funnel stem touches the inside wall of the receiving beaker.',
    ],
    procedure: [
      'Let the mixture settle, pour the clear liquid first, then transfer the sediment.',
      'Pour along a stirring rod toward the three-layer side of the paper; keep the liquid level below the paper edge.',
      'Rinse the beaker with a jet from the wash bottle and transfer all the sediment to the funnel.',
      'If clean solid is needed, wash the residue on the paper several times with small amounts of distilled water.',
    ],
    variations: [
      { name: 'Fluted paper', note: 'Folded like a fan to increase filtering area; use when only the filtrate is needed.' },
      { name: 'Hot filtration', note: 'Use a short-stem funnel that has been warmed so the solute does not crystallize in the stem.' },
      { name: 'Decanting', note: 'Pour off only the upper liquid when the sediment is heavy and settles quickly; no funnel needed.' },
    ],
    cautions: [
      'Pouring above the paper edge lets unfiltered liquid run straight down between the paper and the funnel.',
      'Do not stir inside the funnel: wet paper tears very easily.',
    ],
    mistakes: [
      'Funnel stem hanging free in the middle of the beaker, so the filtrate splashes and flows slowly.',
      'Dry paper not pressed against the funnel, with air bubbles blocking the flow.',
    ],
    roles: {
      stand: 'Holds the ring clamp at a suitable height.',
      beaker: 'Beaker collecting the filtrate; the funnel stem touches its wall.',
      funnel: 'Funnel lined with filter paper folded in quarters, paper edge below the funnel rim.',
      rod: 'Guides the liquid stream, with its tip resting on the three-layer part of the paper.',
      beaker2: 'Beaker holding the mixture to be filtered, poured along the rod.',
    },
    notes: ['Liquid 5 mm below paper edge'],
  },
  'liquid-extraction': {
    purpose: 'Transfer a compound from an aqueous solution into an organic solvent (or the reverse), then separate the two layers.',
    principle: 'Two immiscible solvents separate into two layers according to density. The solute distributes between the layers according to its relative solubility, so shaking and separating several times with small portions of solvent removes almost all of it.',
    assembly: [
      'Check the stopcock: apply a thin layer of grease (glass stopcock) or tighten moderately (PTFE stopcock), and test with water for leaks.',
      'Set the funnel in the ring clamp with the stopcock closed and a receiving flask below.',
    ],
    procedure: [
      'Pour in the solution and the extraction solvent, no more than 2/3 of the funnel volume in total; insert the stopper.',
      'Hold the funnel in both hands, one hand on the stopper, tilt the stem up and away from you, and open the stopcock to vent.',
      'Shake gently for a few seconds, then vent; repeat until the hissing stops.',
      'Return it to the ring clamp, remove the stopper and wait for the two layers to separate clearly.',
      'Drain the lower layer through the stopcock into the receiver, slowing as the interface nears the stopcock; pour the upper layer out through the top.',
      'Keep both layers until you are certain you have the one containing the product.',
    ],
    variations: [
      {
        name: 'Multiple extractions',
        note: 'Three extractions with 1/3 of the solvent each recover more than one extraction with all of it.',
      },
      {
        name: 'Washing',
        note: 'Same technique, used to remove acid, base or salts from the organic layer with water or NaHCO₃ solution.',
      },
      {
        name: 'Breaking an emulsion',
        note: 'Add saturated NaCl solution, stir gently with a rod, or let it stand longer when the layers will not separate.',
      },
    ],
    cautions: [
      'Shaking without venting lets solvent vapor pressure pop out the stopper and spray chemicals, especially with ether or when washing with NaHCO₃.',
      'Draining with the stopper still in place makes the liquid flow poorly or in surges because of the vacuum above it.',
      'Never point the stem at anyone when venting.',
    ],
    mistakes: [
      'Mixing up the layers: chlorinated solvents (CH₂Cl₂, CHCl₃) are denser than water and form the lower layer.',
      'Discarding a layer too early and then finding the product was in it.',
    ],
    roles: {
      stand: 'Holds the ring clamp.',
      flask: 'Collects the lower layer.',
      funnel: 'Separatory funnel: the two liquid layers separate, and the lower layer is drained through the stopcock.',
    },
    notes: ['Light layer (usually organic)', 'Heavy layer (usually aqueous)', 'Remove stopper before draining'],
  },
  titration: {
    purpose: 'Determine the concentration of a solution by reacting it exactly with a standard solution of known concentration.',
    principle: 'The standard solution is added gradually from the burette to a precisely measured volume of the solution being analyzed, up to the equivalence point, recognized by the color change of an indicator. The concentration is calculated from the volume used and the reaction equation.',
    assembly: [
      'Rinse the burette twice with the standard solution itself and clamp it vertically on the stand.',
      'Fill with standard solution through a small funnel to above the 0 mark, remove the funnel, open the stopcock to expel all air bubbles from the tip, then adjust to 0 or record the initial volume.',
      'Pipette an exact volume of the solution to be titrated into the Erlenmeyer flask with a volumetric pipette and add 2–3 drops of indicator.',
      'Place the flask under the burette on a white background, with the burette tip a little below the flask mouth.',
    ],
    procedure: [
      'Do one rough titration to find the approximate equivalence volume.',
      'For the accurate titration, run in quickly to about 1–2 mL before the end point, then add drop by drop while swirling continuously.',
      'Near the end point, rinse the flask wall with a little distilled water and add half drops by touching the burette tip to the flask wall.',
      'Stop when the indicator color changes and persists for 30 seconds; read the volume at the bottom of the meniscus.',
      'Repeat until at least two results agree within 0.10 mL, then take the mean.',
    ],
    variations: [
      {
        name: 'Acid–base',
        note: 'Phenolphthalein (colorless → pink) or methyl orange indicator, depending on the acid–base pair.',
      },
      { name: 'Redox', note: 'KMnO₄ is its own indicator; the solution is deeply colored, so read the top of the meniscus.' },
      {
        name: 'Potentiometric titration',
        note: 'Replace the indicator with a pH meter and plot the titration curve to find the equivalence point.',
      },
    ],
    cautions: [
      'An air bubble in the burette tip gives a wrong volume; expel it completely before recording the initial reading.',
      'Remove the funnel from the burette before titrating: a drop hanging on the funnel falling in spoils the result.',
      'Alkaline solutions left standing jam glass stopcocks; wash the burette straight after use.',
    ],
    mistakes: [
      'Rinsing the Erlenmeyer flask with the solution to be titrated, which increases the amount of analyte in the flask.',
      'Reading the meniscus from above or from below, causing parallax error.',
      'Adding too fast near the end point and overshooting the equivalence point.',
    ],
    roles: {
      stand: 'Holds the burette vertical.',
      flask: 'Holds the solution to be titrated and the indicator; easy to swirl.',
      burette: 'Holds the standard solution; volume read to 0.01–0.05 mL.',
    },
    notes: ['Read at eye level, bottom of meniscus', 'Left hand on stopcock, right hand swirls', 'White paper to see the color clearly'],
    links: { '0': 'Burette clamp holds the tube vertical.' },
  },
  'standard-solution': {
    purpose: 'Prepare a solution of exactly known concentration from a pure solid.',
    principle: 'The concentration is exact only if both the amount of substance and the final volume are exact: weigh the solid on an analytical balance, transfer it quantitatively (without losing a drop) into a volumetric flask, then add solvent exactly to the mark.',
    assembly: [
      'Prepare a clean volumetric flask (it need not be dry), a beaker, a stirring rod, a funnel and a wash bottle of distilled water.',
      'Calculate the mass needed from the concentration, flask volume and molar mass.',
    ],
    procedure: [
      'Tare the watch glass, weigh the solid and record the actual mass.',
      'Transfer the solid to the beaker, rinse the watch glass into it with the wash bottle, and dissolve in less than half the flask volume of water.',
      'Pour the solution through the funnel into the volumetric flask along a stirring rod.',
      'Rinse the beaker, rod and funnel at least three times, adding all rinsings to the flask.',
      'Add water to about 1 cm below the mark, let it come to room temperature, then add dropwise with a dropper until the bottom of the meniscus touches the mark.',
      'Stopper, hold the stopper with a finger and invert the flask 10–15 times to mix thoroughly; label it.',
    ],
    variations: [
      {
        name: 'Dilution from a stock solution',
        note: 'Pipette an exact volume with a volumetric pipette into the volumetric flask, then add water to the mark.',
      },
      { name: 'Concentrated acid', note: 'Put water in the flask first, pour the acid into the water slowly, let it cool, and only then make up to the mark.' },
      {
        name: 'Non-primary standard',
        note: 'NaOH and KMnO₄ absorb moisture or are unstable: prepare an approximate solution and standardize it against a primary standard.',
      },
    ],
    cautions: [
      'Never pour water into concentrated acid; always pour acid into water.',
      'Do not heat or oven-dry a volumetric flask: the glass expands and the volume becomes inaccurate.',
      'Making up to the mark while the solution is still warm leaves it short of volume once it cools.',
    ],
    mistakes: [
      'Overshooting the mark and then removing some solution: the concentration is already wrong and it must be remade.',
      'Not inverting the flask enough times, so the solution in the neck is more dilute than at the bottom.',
      'Storing the solution long term in the volumetric flask instead of transferring it to a reagent bottle.',
    ],
    roles: {
      balance: 'Weighs the solid accurately.',
      glass: 'Holds the solid during weighing.',
      beaker: 'Dissolves the solid in part of the solvent.',
      rod: 'Stirs to dissolve and guides the stream when pouring.',
      vflask: 'Volumetric flask: exact volume when the meniscus touches the mark.',
      funnel: 'Transfers the solution into the narrow neck.',
      wash: 'Rinses the beaker, rod and funnel, and adds water.',
      dropper: 'Adds the last drops up to the mark.',
      done: 'Made-up solution: stopper and mix well.',
    },
    notes: ['1 · Weigh', '2 · Dissolve', '3 · Transfer, rinse', '4 · Fill to the mark', '5 · Mix'],
  },
  'gas-over-water': {
    purpose: 'Prepare a gas that is sparingly soluble in water (H₂, O₂, small amounts of CO₂) from a solid and a solution, collected by displacement of water.',
    principle: 'Solution poured down the long funnel reacts with the solid in the side-arm flask. The gas leaves through the side arm and delivery tube into an inverted jar full of water, pushing the water out. The funnel stem submerged in liquid forms a hydraulic seal: gas cannot escape back up the funnel.',
    assembly: [
      'Put the solid (granulated zinc, MnO₂, limestone) in the side-arm flask first, then fit the stopper carrying the long funnel so the stem almost touches the bottom.',
      'Connect the side arm to the delivery tube with a short piece of rubber tubing.',
      'Fill the trough with water; fill the gas jar with water and invert it in the trough with no air bubbles left.',
      'Check for leaks: pour a little water through the funnel to cover the stem; the water level in the funnel must stay still.',
    ],
    procedure: [
      'Slowly pour the solution (dilute HCl, H₂O₂) through the long funnel until the stem is submerged.',
      'Ignore the first bubbles, which contain air from the flask; only then place the end of the delivery tube under the collecting jar.',
      'When the water in the jar has been fully displaced, cover the jar mouth with a glass plate under water and remove it.',
      'For H₂, stand the jar mouth down; for O₂ and CO₂, stand it mouth up.',
      'To finish, take the delivery tube out of the trough first, and only then deal with the reaction flask.',
    ],
    variations: [
      {
        name: 'Heating a solid (KMnO₄, KClO₃)',
        note: 'Use a dry test tube clamped almost horizontally with the mouth tilted slightly down and a wad of cotton in the mouth; remove the delivery tube from the water before turning off the flame.',
      },
      {
        name: 'Displacement of air',
        note: 'Gases very soluble in water (NH₃, HCl, SO₂) must be collected by displacement of air: jar inverted for a light gas, upright for a heavy gas.',
      },
      { name: 'Kipp\'s apparatus', note: 'When gas is needed repeatedly and on demand: H₂, CO₂, H₂S from lumps of solid.' },
      { name: 'Gas syringe', note: 'Connect the delivery tube to a gas syringe to measure gas volume against time.' },
    ],
    cautions: [
      'Hydrogen mixed with air explodes violently: test purity in a small test tube before igniting, and keep flames away from the reaction flask.',
      'When heating, turning off the flame before removing the delivery tube sucks water back into the hot test tube and breaks it.',
      'Adding acid too fast makes the reaction froth violently and the liquid rushes up the delivery tube.',
    ],
    mistakes: [
      'Funnel stem not submerged in the liquid, so all the gas escapes through the funnel.',
      'Collecting the first bubbles immediately, so the gas contains a lot of air.',
    ],
    roles: {
      trough: 'Water trough in which the collecting jar is inverted.',
      flask: 'Reaction flask: solid at the bottom, gas leaves by the side arm.',
      stopper: 'One-hole stopper holding the long funnel.',
      thistle: 'Adds more solution; the stem end stays below the liquid surface.',
      tube: 'Delivery tube with its end curving upward inside the collecting jar.',
      jar: 'Gas jar inverted, initially full of water.',
    },
    notes: ['Gas', 'Stem below liquid surface'],
    links: { '0': 'Short rubber tubing joining the flask side arm to the delivery tube.' },
  },
  'gas-purification': {
    purpose: 'Remove impurities and water vapor from a freshly prepared gas before collecting it.',
    principle: 'The gas bubbles through a series of wash bottles: the first holds a solution that absorbs impurities but does not react with the desired gas, the next holds a drying agent. In each bottle the gas enters by the long tube, submerged in the liquid, and leaves by the short tube.',
    assembly: [
      'Set up the gas generator as in an ordinary gas preparation.',
      'Fill the wash bottles with washing solution and drying agent to about 1/3–1/2, enough to cover the end of the long tube by 2–3 cm.',
      'Connect in the correct direction: the long tube of each bottle is the inlet, the short tube the outlet.',
      'Place the end of the last delivery tube near the bottom of the collecting jar and loosely cover the jar mouth with cotton.',
    ],
    procedure: [
      'Let the reaction run slowly so the gas bubbles through the wash bottles in countable bubbles.',
      'Collect until the jar is full: test at the jar mouth with the characteristic test for that gas.',
      'To finish, disconnect the tube between the generator and the first wash bottle first, so liquid is not sucked back.',
    ],
    variations: [
      {
        name: 'Drying with a solid',
        note: 'Use a U-tube or drying tube containing CaCl₂ or silica gel; NH₃ must be dried with CaO because it reacts with H₂SO₄ and CaCl₂.',
      },
      {
        name: 'Chlorine',
        note: 'MnO₂ with concentrated HCl, washed through saturated NaCl and then concentrated H₂SO₄, with cotton soaked in NaOH at the jar mouth; only in a fume hood.',
      },
      { name: 'Safety bottle', note: 'Add an empty bottle right after the generator to catch liquid sucked back.' },
    ],
    cautions: [
      'Connecting a wash bottle the wrong way round lets gas pressure push all the liquid into the next bottle.',
      'Concentrated H₂SO₄ causes severe burns: wear goggles and gloves and never fill a bottle more than half.',
      'Toxic gases (Cl₂, SO₂, H₂S, NO₂) must be prepared only in a fume hood, with a step to absorb the excess gas.',
    ],
    mistakes: [
      'Choosing a drying agent that reacts with the gas to be collected, for example concentrated H₂SO₄ with NH₃.',
      'Putting the drying bottle before the washing bottle, so the gas becomes damp again.',
    ],
    roles: {
      flask: 'Gas generator flask.',
      stopper: 'Stopper holding the long funnel.',
      thistle: 'Adds the acid solution.',
      wash1: 'Wash bottle: retains impurities (for example, saturated NaHCO₃ keeps HCl out of CO₂).',
      wash2: 'Drying bottle: concentrated H₂SO₄ retains water vapor.',
      jar: 'Collects a gas heavier than air by displacement of air, jar upright.',
    },
    notes: ['In: long tube', 'Out: short tube', 'Tube end near jar bottom'],
    links: { '2': 'Tube end almost touches the bottom of the jar.' },
  },
  'heating-test-tube': {
    purpose: 'Heat a small amount of liquid to dissolve a solid, speed up a reaction or observe a phenomenon.',
    principle: 'A thin-walled test tube conducts heat quickly, so the liquid easily boils locally and spurts out. Holding the tube at an angle, shaking it gently and heating the upper part of the liquid column spreads the heat evenly and lets vapor escape smoothly.',
    assembly: [
      'Dry the outside of the test tube; water on the outside makes the tube crack in the flame.',
      'Slide the holder on from the bottom of the tube and grip it about 1/3 of the way down from the mouth.',
    ],
    procedure: [
      'Light the alcohol lamp with a match or lighter, never from another alcohol lamp.',
      'Pass the tube back and forth along its length a few times to warm it evenly, then concentrate the heat on the liquid.',
      'Hold the tube at 45°, shake gently and continuously, with the mouth pointing away from people.',
      'When finished, put the tube in the test tube rack; put out the lamp by placing the cap on it.',
    ],
    variations: [
      {
        name: 'Water-bath heating',
        note: 'Stand the test tube in a beaker of hot water when you need less than 100 °C or when the liquid is flammable.',
      },
      {
        name: 'Heating a solid',
        note: 'Clamp the tube almost horizontal with the mouth tilted slightly down so condensed water does not run back onto the hot bottom.',
      },
      { name: 'Bunsen burner', note: 'Use a small blue flame; it heats faster, so spurting is even more likely.' },
    ],
    cautions: [
      'Never look straight into the mouth of the tube and never point it at anyone.',
      'Do not heat the bottom of the tube and hold it still: vapor forming at the bottom pushes the whole column of liquid out.',
      'Never blow out an alcohol lamp, and never refill it while it is burning.',
    ],
    mistakes: [
      'Filling the tube more than half, leaving no room for the boiling liquid.',
      'Letting the bottom of the tube touch the wick: the cooler wick cracks the tube.',
    ],
    roles: {
      lamp: 'Heat with the upper third of the flame.',
      tube: 'Liquid no more than 1/3 of the tube, tilted at about 45°.',
      holder: 'Grips about 1/3 of the way down from the mouth.',
    },
    notes: ['Mouth pointing away from people', 'Warm the whole tube first'],
  },
  evaporation: {
    purpose: 'Drive off the solvent (usually water) to recover a dissolved solid, or concentrate a solution before crystallization.',
    principle: 'A shallow evaporating dish has a wide open surface, so the solvent evaporates quickly. The wire gauze with a ceramic center spreads the flame\'s heat evenly, avoiding local overheating that makes the solid spatter or decompose.',
    assembly: [
      'Stand the tripod on a heat-resistant bench top and place the wire gauze on it.',
      'Put the Bunsen burner under the tripod, connect the gas hose and check that the hose is not cracked.',
      'Pour the solution into the evaporating dish, no more than 2/3 full, and place the dish in the middle of the gauze.',
    ],
    procedure: [
      'Close the air hole, turn on the gas and light it; open the air hole gradually until the flame is blue.',
      'Heat moderately so the solution simmers gently; stir when it begins to thicken.',
      'When a little solution remains, turn off the flame and let the residual heat of the dish dry it completely.',
      'Use tongs to move the dish onto a heat-resistant mat, let it cool, and only then collect the product.',
    ],
    variations: [
      {
        name: 'Evaporation over a water bath',
        note: 'Stand the dish on the mouth of a beaker of boiling water when the solute decomposes easily or hydrated crystals are wanted.',
      },
      { name: 'Crystallization', note: 'Evaporate only until a crust of crystals appears, then cool slowly to get large crystals.' },
      {
        name: 'Rotary evaporation',
        note: 'For organic solvents, use a rotary evaporator to recover the solvent at low temperature.',
      },
    ],
    cautions: [
      'The solid spatters violently in the final stage: wear safety goggles, lower the flame and do not lean over the dish.',
      'Never evaporate a solution in a flammable solvent to dryness over an open flame.',
      'A hot evaporating dish looks identical to a cold one: always use tongs.',
    ],
    mistakes: [
      'Heating to complete dryness, so hydrated salts lose their water of crystallization or decompose.',
      'Putting a hot dish on a cold or wet bench, which cracks it.',
    ],
    roles: {
      tripod: 'Supports the gauze and dish above the flame.',
      burner: 'Blue flame, with the flame tip just touching the gauze.',
      gauze: 'Spreads the heat evenly to the base of the dish.',
      dish: 'Holds the solution, no more than 2/3 full.',
      rod: 'Stir when the solution has thickened, to prevent spattering.',
    },
    notes: ['Gas'],
    links: { '0': 'Gas hose to the tap.' },
  },
  'crucible-ignition': {
    purpose: 'Heat a solid strongly to decompose it, drive off water of crystallization or ash it, then weigh the residue accurately.',
    principle: 'A porcelain crucible can take direct flame; the pipeclay triangle holds the crucible in the hottest zone. A hot crucible absorbs moisture rapidly as it cools, so it must cool in a desiccator before weighing; repeat heating, cooling and weighing until the mass is constant.',
    assembly: [
      'Heat the empty crucible and lid for about 10 minutes, cool in a desiccator and weigh to get the tare mass.',
      'Put the sample in the crucible, weigh again, and set the crucible slightly tilted on the pipeclay triangle.',
      'Place the lid slightly ajar so gases and water vapor can escape.',
    ],
    procedure: [
      'Heat gently for the first few minutes to drive off moisture, then increase to strong heating for the specified time.',
      'Heat the tips of the tongs, lift the crucible and lid into the desiccator; open the desiccator lid a crack for a few seconds to let hot air out, then close it fully.',
      'Cool to room temperature (about 20–30 minutes) and weigh.',
      'Reheat for another 5–10 minutes, cool and weigh; repeat until two successive weighings differ negligibly.',
    ],
    variations: [
      {
        name: 'Muffle furnace',
        note: 'Gives higher, steadier temperatures than a Bunsen burner; use for ashing or when a defined temperature is needed.',
      },
      { name: 'Determining water of crystallization', note: 'Heat a hydrated salt gently and calculate the number of water molecules from the mass lost.' },
    ],
    cautions: [
      'A red-hot crucible looks no different from a cold one: handle it only with tongs.',
      'Putting a hot crucible on a cold bench cracks it; set it only on the pipeclay triangle, a gauze or a heat-resistant mat.',
      'If you seal the desiccator at once after putting in a hot crucible, the lid will be sucked tight as it cools and be very hard to open.',
    ],
    mistakes: [
      'Weighing while the crucible is still warm: convection currents make the reading lower than the true mass.',
      'Touching the heated crucible with bare hands: sweat and oils add mass.',
    ],
    roles: {
      tripod: 'Supports the pipeclay triangle.',
      burner: 'Blue flame heats the base of the crucible directly.',
      triangle: 'Holds the crucible in the flame.',
      crucible: 'Crucible holding the sample, lid slightly ajar.',
      tongs: 'Lift the hot crucible; heat the tips before gripping.',
      desiccator: 'Lets the crucible cool in dry air.',
      balance: 'Weighs the crucible after each heating.',
    },
    notes: ['1 · Heat', '2 · Lift', '3 · Cool', '4 · Weigh'],
  },
  'column-chromatography': {
    purpose: 'Separate and purify the components of a mixture based on their different adsorption onto a stationary phase.',
    principle: 'The mixture is loaded onto the top of a silica gel column. Solvent flowing through carries the compounds down; weakly adsorbed compounds move fast and strongly adsorbed ones move slowly, so they separate into bands and leave the column at different times.',
    assembly: [
      'Clamp the column vertically, close the stopcock, push a little cotton into the bottom and cover it with a thin layer of sand.',
      'Stir silica gel with solvent into a slurry and pour it into the column, opening the stopcock and tapping the column wall gently so it packs tightly with no air bubbles.',
      'Cover the silica with a thin layer of sand to protect the surface when solvent is added.',
      'Lower the solvent level until it just reaches the sand surface, then close the stopcock.',
    ],
    procedure: [
      'Dissolve the sample in the minimum amount of solvent, apply it evenly to the sand surface and open the stopcock to let it soak into the column.',
      'Add eluting solvent gently down the column wall, keeping the solvent level always above the sand.',
      'Collect the eluate in test tubes in equal volumes, numbering them in order.',
      'Check each tube by thin-layer chromatography, combine the tubes containing the same compound and evaporate off the solvent.',
    ],
    variations: [
      {
        name: 'Flash chromatography',
        note: 'Push the solvent through with low-pressure compressed gas to shorten the run and give sharper bands.',
      },
      {
        name: 'Solvent gradient',
        note: 'Gradually increase the polarity of the solvent to elute more strongly retained compounds in turn.',
      },
      {
        name: 'Thin-layer chromatography',
        note: 'The analytical version on a thin plate, used to choose the solvent system before running the column.',
      },
    ],
    cautions: [
      'Letting the column run dry (solvent dropping below the silica surface) cracks the column and ruins the separation.',
      'Silica gel dust harms the lungs: weigh and pour in a fume hood and wear a dust mask.',
      'Eluting solvents are usually flammable and volatile: keep away from heat and work in a fume hood.',
    ],
    mistakes: [
      'Loading the sample in too much solvent, so the starting band is wide and the compounds overlap.',
      'A tilted column or air bubbles making the bands run unevenly.',
    ],
    roles: {
      stand: 'Holds the column perfectly vertical.',
      flask: 'Collects the eluting solvent.',
      column: 'Column packed with silica gel between two layers of sand, with a stopcock to control the flow rate.',
      rack: 'Row of test tubes collecting each fraction.',
    },
    notes: ['Solvent always above the sand', 'Separating bands', 'Sand layer + cotton plug'],
  },
  'ohms-law': {
    purpose: 'Investigate how current depends on potential difference and determine the resistance of a conductor.',
    principle: 'The ammeter, connected in series, measures the current I through the resistor; the voltmeter, connected in parallel, measures the potential difference U across the resistor. Move the rheostat slider to change I and record pairs (U, I); the graph of U against I is a straight line through the origin whose gradient equals R.',
    assembly: [
      'Place the components on the bench as in the diagram, with switch K open and the supply off.',
      'Connect the main circuit as one loop: positive terminal of the supply → rheostat → switch K → ammeter → resistor → negative terminal of the supply.',
      'Connect the voltmeter in parallel with the resistor only, positive terminal toward the side connected to the positive terminal of the supply.',
      'Set the rheostat slider to maximum resistance and choose the largest range on both meters.',
      'Check the whole circuit against the diagram before switching on.',
    ],
    procedure: [
      'Switch on the supply and close switch K briefly to check that both meter needles deflect the right way.',
      'Move the slider to get 5–6 different values of current; record U and I each time.',
      'Open switch K between readings so the resistor does not heat up.',
      'Plot U against I, draw the best-fit line and calculate R from the gradient.',
    ],
    variations: [
      {
        name: 'Potential divider',
        note: 'Connect both ends of the rheostat coil across the supply and take the output between one end and the slider, so U can be varied from 0.',
      },
      {
        name: 'Voltmeter outside',
        note: 'For a large resistance, connect the voltmeter across the ammeter and resistor together to reduce the error caused by current through the voltmeter.',
      },
      { name: 'Using a multimeter', note: 'Set the Ω range and measure the resistance directly once it has been removed from the circuit.' },
      {
        name: 'Investigating a lamp',
        note: 'Replace the resistor with a lamp: the graph curves because the filament resistance rises with temperature.',
      },
    ],
    cautions: [
      'Never connect an ammeter in parallel with the supply or a component: its resistance is almost zero, causing a short circuit and burning out the meter.',
      'Do not exceed the rated current marked on the rheostat and resistor.',
      'Open switch K before changing any connection.',
    ],
    mistakes: [
      'Connecting the meters with reversed polarity so the needle deflects backward.',
      'Reading the needle at an angle, causing parallax error; look perpendicular to the dial.',
      'Forgetting to correct for zero error when the needle does not point to 0 with no current.',
    ],
    roles: {
      r: 'Resistor being measured.',
      a: 'Connected in series, current enters the positive terminal.',
      k: 'Switch K: keep it open while wiring the circuit.',
      v: 'Connected in parallel with the resistor, positive terminal toward the positive of the supply.',
      s: 'Low-voltage DC supply.',
      rh: 'Rheostat in series to vary the current.',
    },
    notes: ['I'],
  },
  electrolysis: {
    purpose: 'Decompose water into hydrogen and oxygen with an electric current, and verify the 2 : 1 volume ratio.',
    principle: 'Direct current passes through water containing an electrolyte. At the cathode (negative electrode) water is reduced to hydrogen; at the anode (positive electrode) water is oxidized to oxygen. The two gases push the solution down in two graduated arms; the volume of hydrogen is twice the volume of oxygen.',
    assembly: [
      'Clamp the electrolysis apparatus vertically on the stand and open the two stopcocks at the tops of the side arms.',
      'Pour dilute electrolyte solution (Na₂SO₄ or dilute H₂SO₄) through the filling reservoir until the solution fills both side arms, then close the two stopcocks.',
      'Connect the cathode to the negative terminal and the anode to the positive terminal of the supply; leave the supply off.',
    ],
    procedure: [
      'Switch on the supply and raise the voltage until bubbles stream steadily from both electrodes.',
      'Watch the solution level in the two arms; switch off when the cathode arm has collected enough gas to read.',
      'Read the gas volumes in both arms and compare the ratio.',
      'Test the gases: open the cathode arm stopcock into an inverted test tube and bring it to a flame (a gentle pop); a glowing splint bursts into flame in the anode gas.',
    ],
    variations: [
      {
        name: 'Beaker and two test tubes',
        note: 'Two graphite electrodes in a beaker of solution, with two test tubes full of solution inverted over the electrodes.',
      },
      {
        name: 'Electrolysis of salt solutions',
        note: 'CuSO₄ solution with graphite electrodes deposits copper at the cathode; NaCl solution gives chlorine at the anode and must be done in a fume hood.',
      },
      { name: 'Electroplating', note: 'The object to be plated is the cathode, the plating metal is the anode, and the solution is a salt of the plating metal.' },
    ],
    cautions: [
      'A mixture of hydrogen and oxygen explodes violently: test each gas separately, in small amounts, and never mix the two gases and ignite them.',
      'Do not use NaCl solution as the electrolyte: the anode releases toxic chlorine gas.',
      'Even dilute H₂SO₄ attacks skin; wear safety goggles and gloves.',
    ],
    mistakes: [
      'Using distilled water with no electrolyte, so almost no current flows.',
      'Collecting less than half as much oxygen because oxygen is more soluble in water than hydrogen; run for a few minutes before starting to measure.',
    ],
    roles: {
      cell: 'Three connected arms; the two side arms have stopcocks and platinum electrodes.',
      supply: 'DC supply, 6–12 V.',
    },
    notes: ['O₂', '1 volume', 'H₂', '2 volumes', 'Solution filling reservoir'],
  },
  'electromagnetic-induction': {
    purpose: 'Observe the induced current that appears when the magnetic flux through a coil changes.',
    principle: 'When a magnet moves relative to a coil, the number of field lines passing through the coil changes and an induced current appears in the closed circuit. The direction of the current reverses if the direction of motion or the magnet\'s poles are reversed; its size increases with faster motion or a coil with more turns.',
    assembly: [
      'Connect the two ends of the coil to the two terminals of the galvanometer to form a closed circuit.',
      'Place the coil flat, well away from iron objects and other magnets.',
    ],
    procedure: [
      'Push the north pole of the magnet quickly into the coil and watch which way the needle deflects.',
      'Hold the magnet still inside the coil: the needle returns to 0.',
      'Pull the magnet out: the needle deflects the opposite way.',
      'Repeat with the south pole, at different speeds and with a coil with a different number of turns.',
    ],
    variations: [
      {
        name: 'Two coils',
        note: 'Replace the magnet with a coil carrying current; closing and opening switch K in that coil deflects the galvanometer needle in the other coil.',
      },
      {
        name: 'Oscilloscope',
        note: 'Replace the galvanometer with an oscilloscope to see the voltage pulse as a magnet falls through the coil.',
      },
    ],
    cautions: [
      'Keep strong magnets away from phones, magnetic cards and mechanical watches.',
      'The galvanometer is very sensitive: never connect it directly to a power source.',
    ],
    mistakes: [
      'Moving the magnet too slowly so the needle barely deflects.',
      'An open circuit at one connection, so no induced current flows.',
    ],
    roles: {
      magnet: 'Pushed into and pulled out of the coil.',
      coil: 'Multi-turn coil connected in a closed circuit with the galvanometer.',
      meter: 'Galvanometer with zero at the center, showing the direction of the current as well.',
    },
    notes: ['Push in ⇄ pull out'],
  },
  'simple-pendulum': {
    purpose: 'Investigate the period of a simple pendulum and determine the acceleration due to gravity g.',
    principle: 'For small angles, the period of a simple pendulum is T = 2π√(l/g), depending only on the length l and g, not on the mass or amplitude. Measure T for several values of l and plot T² against l: the gradient is 4π²/g.',
    assembly: [
      'Clamp the end of the string between two pieces of wood or in a clamp so the pivot is fixed and cannot turn.',
      'Adjust the string length and measure l from the pivot to the center of the bob.',
      'Mark the equilibrium position with a line behind the string.',
    ],
    procedure: [
      'Pull the bob aside by no more than 10° and release it gently, without pushing.',
      'Ignore the first few swings; start the stopwatch as the bob passes the equilibrium position and count 10–20 oscillations.',
      'Divide the time by the number of oscillations to get T; repeat three times and take the mean.',
      'Change l through about five values, plot T² against l and calculate g from the gradient.',
    ],
    variations: [
      {
        name: 'Photogate',
        note: 'Place a photogate at the equilibrium position so the timer measures the period automatically, removing the observer\'s reaction-time error.',
      },
      { name: 'Investigating mass', note: 'Keep l the same and swap in a bob of different mass to show that T does not change.' },
      {
        name: 'Large amplitude',
        note: 'Increase the angle to 30–40° to see the period lengthen, showing that the small-angle formula no longer holds.',
      },
    ],
    cautions: [
      'The stand base must be on the side under the pendulum or weighted down so the stand does not tip when the bob swings.',
      'Do not stand in the plane of swing when using a large bob.',
    ],
    mistakes: [
      'Counting "one" at the moment of starting the stopwatch and so counting one oscillation too few; the first count must be "zero".',
      'Measuring l to the top or bottom of the bob instead of to its center.',
      'Timing at the extreme position, where the bob is almost stationary and the instant is hard to judge.',
    ],
    roles: {
      stand: 'Support stand; the clamp holds the pivot fixed.',
      ruler: 'Measures the length from the pivot to the center of the bob.',
      bob: 'Small, dense bob.',
      watch: 'Times 10–20 oscillations.',
    },
    notes: ['α ≤ 10°', 'l: to bob center', 'Equilibrium position'],
    links: {
      '0': 'Clamp the end of the string firmly so the pivot cannot shift.',
      '1': 'Thin, inextensible string; top end clamped firmly to the stand.',
    },
  },
  'hookes-law': {
    purpose: 'Investigate the relationship between the force applied to a spring and its extension, and determine the spring constant k.',
    principle: 'Within the elastic limit, the extension Δl of a spring is proportional to the force applied: F = k·Δl. Hang masses of known value in turn and measure each extension; the graph of F against Δl is a straight line through the origin whose gradient is k.',
    assembly: [
      'Hang the spring from the clamp on the stand and set the rule vertically right beside the spring.',
      'Attach a pointer, or use the bottom edge of the spring as the reference mark.',
      'Record the position of the mark with no masses hung (or with only the hanger).',
    ],
    procedure: [
      'Add one mass at a time, wait for the system to come to rest and read the position of the mark.',
      'Calculate the extension from the initial position and the force F = mg for each load.',
      'Remove the masses one by one and read again to check the spring returns to its original position.',
      'Plot F against Δl and find k from the gradient of the straight section.',
    ],
    variations: [
      { name: 'Oscillation method', note: 'Let the system oscillate vertically, measure the period T = 2π√(m/k) and deduce k.' },
      { name: 'Combining springs', note: 'Join two springs in series or in parallel to compare the effective spring constants.' },
      { name: 'Rubber band', note: 'Replace the spring with a rubber band to see a curved graph and a hysteresis loop.' },
    ],
    cautions: [
      'Do not overload: going past the elastic limit stretches the spring permanently.',
      'Put a pad under the masses and keep your feet out from under the hanging load.',
    ],
    mistakes: [
      'Reading the rule from above or below, causing parallax error.',
      'Reading while the system is still oscillating.',
      'Plotting the length of the spring instead of the extension.',
    ],
    roles: {
      stand: 'Stand from which the spring hangs.',
      ruler: 'Rule set vertically beside the spring to read the position of its lower end.',
      spring: 'The spring under investigation.',
      masses: 'Add or remove masses one at a time to change the force.',
    },
    notes: ['Read at eye level'],
  },
  'inclined-plane': {
    purpose: 'Measure the instantaneous velocity and acceleration of a trolley on an inclined track.',
    principle: 'A trolley released from rest accelerates uniformly down the track with a = g·sinθ when friction is neglected. The photogate measures the time t taken for a flag of width d to pass through it, giving v = d/t; for a distance s from the release point, a = v²/(2s).',
    assembly: [
      'Set the track on the bench, raise one end to the desired angle and measure the angle or the height.',
      'Mount the photogate perpendicular to the track so the flag on the trolley cuts the beam.',
      'Measure the flag width d and mark the release point of the trolley; place a soft stop at the foot of the track.',
    ],
    procedure: [
      'Hold the trolley at the release mark, reset the timer and let go without pushing.',
      'Record the time for the flag to pass the gate; repeat three times for each position.',
      'Move the photogate to different distances s and repeat.',
      'Plot v² against s; the gradient equals 2a. Compare a with g·sinθ.',
    ],
    variations: [
      {
        name: 'Two photogates',
        note: 'Measure the time between the two gates to find the average velocity and the acceleration directly.',
      },
      { name: 'Varying the angle', note: 'Plot a against sinθ to find g from the gradient.' },
      { name: 'Measuring friction', note: 'Replace the trolley with a wooden block and increase the angle until the block starts to slide: μ = tanθ.' },
      {
        name: 'Stopwatch and rule',
        note: 'Time the trolley over the whole distance s and calculate a = 2s/t²; the error is much larger.',
      },
    ],
    cautions: [
      'Always put a stop at the foot of the track so the trolley cannot run off the bench.',
      'Support the track firmly; a track that slips during a run changes the angle and can fall on your feet.',
    ],
    mistakes: [
      'Pushing the trolley on release, so it has an initial velocity.',
      'Photogate not perpendicular to the track, so the effective width of the interrupting flag is wrong.',
      'Measuring s to the edge of the trolley instead of to the flag.',
    ],
    roles: {
      gate: 'Measures the time the flag blocks the light.',
      plane: 'Inclined track with adjustable angle.',
      cart: 'Dynamics trolley carrying the flag.',
    },
    notes: ['Release from rest', 'θ'],
  },
  'lens-focal-length': {
    purpose: 'Determine the focal length of a convex lens from the object and real image positions on an optical bench.',
    principle: 'A luminous object placed beyond the focal length gives a real, inverted image that can be caught on a screen. The object distance d and image distance d′ satisfy the thin-lens equation 1/f = 1/d + 1/d′.',
    assembly: [
      'Mount the light source, the lens and the screen on the rail in that order.',
      'Adjust heights so the centers of the object, lens and screen lie on one straight line parallel to the rail.',
      'Turn the faces of the lens and screen perpendicular to the rail.',
    ],
    procedure: [
      'Estimate the focal length quickly: focus the image of a very distant object (a window) on the screen; the lens–screen distance is approximately f.',
      'Place the object farther from the lens than f, move the screen until the image is sharpest, and record d and d′.',
      'Move the screen back and forth around the sharp position to estimate the uncertainty in d′.',
      'Repeat for 5–6 values of d and calculate f each time, or plot 1/d′ against 1/d (the intercepts on both axes equal 1/f).',
    ],
    variations: [
      {
        name: 'Bessel\'s method',
        note: 'Fix the object and screen a distance L > 4f apart; two lens positions give sharp images, separated by a, and f = (L² − a²)/(4L).',
      },
      {
        name: 'Autocollimation',
        note: 'Place a plane mirror behind the lens; when a sharp image appears right beside the object, the object is at the focal plane.',
      },
      {
        name: 'Concave lens',
        note: 'Combine it closely with a stronger convex lens so the pair forms a real image, then calculate the focal length from the power of the combination.',
      },
    ],
    cautions: [
      'Never use a convex lens to look at the Sun or to focus sunlight onto paper or skin.',
      'Hold the lens by its edge and do not touch the glass surfaces.',
      'The lamp gets hot after a few minutes: do not touch the housing or cover the vents.',
    ],
    mistakes: [
      'Placing the object inside the focal length, so no image can ever be caught on the screen.',
      'Reading the position at the edge of the carrier instead of at the index mark.',
      'A room too bright, making the sharpest image position hard to judge.',
    ],
    roles: {
      bench: 'Rail with a scale, keeping all optical centers on one axis.',
      source: 'Luminous object (lamp with a slit or an arrow).',
      lens: 'Convex lens being measured.',
      screen: 'Screen catching the real image.',
    },
    notes: ['d', 'd′', 'F′', 'Real, inverted image'],
  },
  calorimetry: {
    purpose: 'Determine the specific heat capacity of a metal by letting it exchange heat with water in a calorimeter.',
    principle: 'A hot object dropped into cold water gives up heat to the water and the vessel until thermal equilibrium is reached. Neglecting heat loss to the surroundings, the heat lost by the object equals the heat gained by the water and the calorimeter\'s inner cup; the specific heat capacity of the object follows from the masses and temperatures.',
    assembly: [
      'Weigh the dry metal object, weigh the empty inner cup of the calorimeter, then weigh it again with water in it (enough to cover the object).',
      'Tie the object to a thread and hang it submerged in a beaker of boiling water for at least 5 minutes, without touching the bottom.',
      'Fit the inner cup into the insulating jacket, put on the lid, insert the thermometer and stirrer, and record the initial temperature of the water.',
    ],
    procedure: [
      'Record the temperature of the boiling water (the initial temperature of the object).',
      'Lift out the object, shake off the adhering water quickly, drop it into the calorimeter at once and cover.',
      'Stir gently and steadily; watch the thermometer and record the highest temperature reached.',
      'Write the heat balance equation, calculate the specific heat capacity of the object and compare it with the tabulated value.',
    ],
    variations: [
      {
        name: 'Electrical method',
        note: 'Heat the object or liquid with a heating coil and measure U, I and t to know the heat supplied exactly.',
      },
      {
        name: 'Latent heat of fusion of ice',
        note: 'Drop dried ice into warm water and calculate the specific latent heat of fusion from the fall in temperature.',
      },
      {
        name: 'Heat of reaction',
        note: 'In chemistry, use a lidded foam cup as the calorimeter to measure the enthalpy of neutralization or dissolution.',
      },
    ],
    cautions: [
      'Boiling water and steam cause burns: lift the object with tongs or a long thread and do not lean over the beaker.',
      'Do not use the thermometer to stir: its bulb is very thin.',
    ],
    mistakes: [
      'Transferring the object slowly so it cools in the air, giving a result lower than the true value.',
      'Carrying over a lot of boiling water on the object, giving a result higher than the true value.',
      'Ignoring the heat absorbed by the inner cup and the stirrer.',
    ],
    roles: {
      balance: 'Weighs the object, the inner cup and the water.',
      plate: 'Boils the water to heat the object.',
      beaker: 'Boiling water: the object is heated to about 100 °C.',
      cal: 'Inner cup holding cold water, insulating jacket, lid and stirrer.',
      thermo: 'Measures the initial and equilibrium temperatures.',
    },
    notes: ['1 · Weigh', '2 · Heat object in boiling water', '3 · Drop in quickly, stir, read'],
  },
  'density-measurement': {
    purpose: 'Determine the density of a water-insoluble solid of any shape.',
    principle: 'Density ρ = m/V. Mass is measured with a balance; the volume of an irregular object equals the volume of water it displaces when submerged in a graduated cylinder: V = V₂ − V₁.',
    assembly: [
      'Place the balance on a stable surface and level it; put a watch glass (or weighing paper) on the pan and tare to zero.',
      'Choose the smallest graduated cylinder the object will fit into, for the finest scale divisions.',
    ],
    procedure: [
      'Weigh the object while dry and record m.',
      'Pour in enough water to cover the object, read V₁ at the bottom of the meniscus with your eye level with the water surface.',
      'Tilt the cylinder and let the object slide gently down the wall (or lower it on a thread); tap gently to dislodge air bubbles.',
      'Read V₂, then calculate V = V₂ − V₁ and ρ = m/V.',
    ],
    variations: [
      { name: 'Eureka can', note: 'For an object too big for the cylinder, lower it into an overflow can and collect the displaced water to measure its volume.' },
      { name: 'Floating object', note: 'Use a heavy sinker, or push the object under with a thin rod, then subtract the volume of the sinker.' },
      {
        name: 'Liquids',
        note: 'Weigh the empty cylinder, pour in a volume V of liquid and weigh again; or use a hydrometer.',
      },
      {
        name: 'Regular shapes',
        note: 'Measure the dimensions with a vernier caliper or micrometer and calculate the volume from a geometric formula.',
      },
    ],
    cautions: [
      'Dropping a heavy object straight in can break the bottom of a glass cylinder.',
      'Do not weigh a wet object: adhering water adds mass and dirties the pan.',
    ],
    mistakes: [
      'Weighing after the object has been in water.',
      'Air bubbles clinging to the object, making the measured volume larger than the true volume.',
      'Reading the top edge of the meniscus instead of the bottom.',
    ],
    roles: {
      balance: 'Measures the mass m of the dry object.',
      dish: 'Placed under the object when weighing; tare before putting the object on.',
      c1: 'Initial water level V₁.',
      c2: 'Water level V₂ after the object is added.',
    },
    notes: ['1 · Weigh: m', '2 · Read V₁', '3 · Add object, read V₂', 'V = V₂ − V₁', 'ρ = m / V'],
  },
  'microscope-observation': {
    purpose: 'Make a temporary slide (for example onion epidermal cells) and observe it under a light microscope.',
    principle: 'A thin specimen in a drop of water between a slide and a coverslip lets light pass through. The objective lens forms an enlarged real image and the eyepiece magnifies that image further; the total magnification is the product of the two magnifications.',
    assembly: [
      'Put a drop of water in the middle of a clean slide.',
      'With forceps, peel off a very thin layer of specimen and lay it flat in the drop of water.',
      'Touch one edge of the coverslip to the edge of the drop, tilt it at 45° and lower it slowly so no air bubbles are trapped.',
      'Blot off excess water with paper; if staining, add a drop of stain at one edge of the coverslip and draw it through with blotting paper at the opposite edge.',
    ],
    procedure: [
      'Rotate the lowest-power objective into position, put the slide on the stage and clamp it, with the specimen over the aperture.',
      'Looking from the side, turn the coarse focus knob to bring the objective close to the slide.',
      'Looking through the eyepiece, turn the coarse focus knob to increase the distance until an image appears, then sharpen it with the fine focus knob.',
      'Move the area of interest to the center of the field, rotate the nosepiece to a higher-power objective and adjust only the fine focus knob.',
      'When finished, return to the lowest-power objective, lower the stage, remove the slide, clean up and switch off the light.',
    ],
    variations: [
      { name: 'Permanent slide', note: 'A stained, permanently mounted specimen that can be used again and again with no preparation.' },
      {
        name: '100× oil immersion objective',
        note: 'Put a drop of immersion oil on the coverslip; only the objective marked "oil" may touch the oil, and wipe it clean straight after use.',
      },
      { name: 'Hanging drop', note: 'Use a concave slide to watch living microorganisms in motion.' },
    ],
    cautions: [
      'Do not use the coarse focus knob with a high-power objective: the objective crushes the coverslip and scratches the lens.',
      'Carry the microscope with two hands: one holding the arm, one under the base.',
      'Broken slides and coverslips are very sharp; put them in a broken-glass container, not the ordinary waste bin.',
    ],
    mistakes: [
      'A specimen too thick, so only a dark mass is visible.',
      'Mistaking air bubbles under the coverslip for cells (bubbles have a thick dark outline and are perfectly round).',
      'Starting straight away with a high-power objective, so the specimen is never found.',
    ],
    roles: {
      scope: 'Light microscope.',
      slide: 'Slide on the stage with the coverslip on top, specimen over the aperture.',
      prep: 'Slide seen from above: water drop, specimen, coverslip laid over it.',
      dropper: 'Puts a drop of water or stain on the slide.',
      forceps: 'Peel off the thin specimen layer and lower the coverslip.',
    },
    notes: ['Lowest-power objective first', 'Coarse focus: low power only'],
  },
};
