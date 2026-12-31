import type { ApparatusTexts } from '../../types.ts';

export const separation: ApparatusTexts = {
  funnel: {
    summary:
      'A conical glass funnel with a narrow stem, used to pour liquids into narrow-necked vessels or to hold filter paper for simple gravity filtration.',
    uses: [
      'Pour liquids or powdered solids into a narrow-necked flask without spilling.',
      'Gravity-filter a suspension through fluted or quarter-folded filter paper.',
      'Transfer a solution from a beaker into a reagent bottle or volumetric flask.',
      'Rest on an Erlenmeyer flask for hot filtration during recrystallization.',
    ],
    howTo: [
      'Choose a funnel so that the edge of the filter paper sits about 0.5–1 cm below the rim of the funnel.',
      'Fold the filter paper, place it in the funnel and wet it with the same solvent you will use, so it clings to the funnel wall.',
      'Rest the funnel in the ring of a retort stand or set it in the neck of the receiving flask, with the stem tip touching the flask wall.',
      'Pour the solution down a stirring rod and keep the liquid level below the edge of the filter paper.',
    ],
    variants: [
      { name: 'Short-stem funnel', note: 'Used for pouring or fast filtration; the short stem is less likely to clog with crystals when filtering hot solutions.' },
      { name: 'Long-stem funnel', note: 'The liquid column in the stem speeds up filtration in quantitative analysis, but it clogs easily with hot saturated solutions.' },
      { name: 'Polypropylene (PP) funnel', note: 'Cheap and unbreakable, suitable for dilute alkalis and general pouring; not for strong organic solvents or hot liquids.' },
    ],
    alternatives: [
      'If no funnel is available, cut the top off a plastic bottle to make a temporary funnel for pouring water or dilute solutions.',
      'For small amounts of solid, use a powder funnel (wide mouth, short stem) instead of an ordinary funnel to avoid jamming.',
    ],
    cautions: [
      'Do not let the funnel stem seal the neck of the flask. Trapped air cannot escape and will slow the flow or push liquid back.',
      'Do not filter hot solutions through a long-stem funnel, because crystals forming in the stem will block it.',
      'Do not pour boiling water into a cold, thick-walled glass funnel; the sudden temperature difference can crack it.',
    ],
    tips: [
      'Use a short-stem funnel and fluted filter paper for hot filtration to increase the filtering area and prevent crystallization in the stem.',
      'Place a small stick or a folded strip of paper between the funnel and the flask neck so air can escape easily.',
    ],
    specs: [
      { label: 'Material', value: 'Borosilicate glass or PP plastic' },
      { label: 'Common rim diameters', value: '40, 60, 75, 100 or 150 mm' },
      { label: 'Standard cone angle', value: '60 degrees' },
    ],
    pairsWith: [
      { id: 'filter-paper', why: 'Filter paper placed in the funnel retains the solid during gravity filtration.' },
      { id: 'ring-clamp', why: 'The ring on a retort stand holds the funnel steady above the receiving flask.' },
      { id: 'erlenmeyer', why: 'An Erlenmeyer flask collects the filtrate; its narrow neck fits the funnel stem.' },
      { id: 'glass-rod', why: 'A stirring rod guides liquid down the funnel wall to prevent splashing.' },
    ],
  },

  'filter-paper': {
    summary:
      'Porous cellulose paper with a defined pore size, used to retain solids during filtration and for some indicator tests.',
    uses: [
      'Gravity filtration in a glass funnel to separate a precipitate or solid impurities from a solution.',
      'Line a Büchner funnel for vacuum filtration.',
      'Collect crystals after recrystallization, then press them dry between two sheets of filter paper.',
      'Quantitative analysis: filter a precipitate, ash it by ignition and weigh it (ashless paper).',
    ],
    howTo: [
      'Choose the grade by particle size: fast paper for coarse precipitates, slow paper for fine ones.',
      'For an ordinary funnel, fold the paper in half twice into a quarter and open one side into a cone, or flute it for faster filtration.',
      'Place the paper in the funnel and wet it with the solvent so it clings to the funnel wall.',
      'For a Büchner funnel, cut a circle slightly smaller than the perforated plate that still covers every hole.',
      'Pour the solution down a stirring rod and keep the liquid level below the edge of the paper.',
    ],
    variants: [
      { name: 'Fast, medium and slow filter paper', note: 'Graded by particle retention; the finer the precipitate, the slower the paper you need, at the cost of filtration speed.' },
      { name: 'Ashless paper', note: 'Leaves very little ash on ignition; used in gravimetric analysis.' },
      { name: 'Pre-fluted paper', note: 'Has a large filtering area; used for hot filtration and for runny solutions that need speed.' },
    ],
    alternatives: [
      'If filter paper is not available, plug the funnel stem with glass wool or cotton wool for coarse filtration.',
      'For very fine particles, filter through a layer of Celite on a Büchner funnel instead of plain paper.',
    ],
    cautions: [
      'Do not use filter paper larger than the plate of the Büchner funnel; the edge folds up and lets solids bypass it.',
      'Do not filter concentrated acids or alkalis through ordinary paper, because the cellulose degrades and contaminates the filtrate.',
      'Do not apply suction to dry paper; it can shift and tear.',
    ],
    tips: [
      'Cut the paper so it lies flat and covers every hole of the plate, and wet it before switching on suction so it seals tightly.',
    ],
    specs: [
      { label: 'Material', value: 'Cellulose' },
      { label: 'Common diameters', value: '55, 70, 90, 110, 125, 150 mm' },
    ],
    pairsWith: [
      { id: 'funnel', why: 'Filter paper sits in the glass funnel for gravity filtration.' },
      { id: 'buchner-funnel', why: 'A round filter paper lines the perforated plate of the Büchner funnel for vacuum filtration.' },
      { id: 'filter-flask', why: 'The filter flask collects the filtrate during vacuum filtration through the paper.' },
    ],
  },

  'buchner-funnel': {
    summary:
      'A porcelain (or plastic) funnel with a perforated plate, fitted to a filter flask for vacuum filtration, which is much faster than gravity filtration.',
    uses: [
      'Collect crystals after recrystallization, keeping the solid on the filter paper.',
      'Filter suspensions with fine precipitates that gravity filtration handles too slowly.',
      'Wash a precipitate with cold solvent directly on the funnel.',
      'Filter a drying agent or activated charcoal out of a solution.',
    ],
    howTo: [
      'Fit the funnel to the filter flask with a rubber stopper or rubber adapter that seals tightly around the stem.',
      'Place a round filter paper that covers all the holes but does not fold up the wall, then wet it with solvent.',
      'Connect the flask side arm to the vacuum pump with thick-walled rubber tubing, then apply gentle suction so the paper seals.',
      'Pour the suspension into the center of the funnel and keep suction on until the stem stops dripping.',
      'Before turning off the pump, pull the tubing off the side arm to release the vacuum, then switch off the water or the pump.',
    ],
    variants: [
      { name: 'Porcelain Büchner funnel', note: 'Durable and chemical-resistant; plate diameters of about 40–150 mm, chosen according to the amount of solid.' },
      { name: 'Hirsch funnel', note: 'A small version with sloping walls, used for very small amounts of solid, a few grams or less.' },
      { name: 'Sintered glass funnel', note: 'The sintered glass disc needs no filter paper and suits substances that attack paper; rinse thoroughly after use.' },
    ],
    alternatives: [
      'If no vacuum pump is available, use an ordinary funnel with fluted filter paper for gravity filtration; it is slower but needs no extra equipment.',
      'For very small amounts of crystals, use a Hirsch funnel to reduce losses.',
    ],
    cautions: [
      'Release the vacuum (pull off the tubing) before switching off the pump; otherwise water or oil from the pump is sucked back into the filter flask.',
      'Use only thick-walled filter flasks; ordinary flasks can implode under vacuum.',
      'Do not let the filter paper climb up the funnel wall, because solid will creep along the edge of the paper into the receiver.',
      'Do not pull air through the solid for too long with volatile solvents, because solvent vapor is drawn into the pump and damages it.',
    ],
    tips: [
      'Pour slowly at first, apply gentle suction and then increase it, so the crystals are not packed so tightly that they clog the paper.',
      'Wash the crystals with a small amount of cold solvent: break the suction, wet the solid evenly, then reapply suction for a cleaner wash.',
    ],
    specs: [
      { label: 'Material', value: 'Porcelain, plastic or sintered glass' },
      { label: 'Common plate diameters', value: '40 to 150 mm' },
    ],
    pairsWith: [
      { id: 'filter-flask', why: 'The filter flask has a side arm for suction and withstands reduced pressure to collect the filtrate.' },
      { id: 'filter-paper', why: 'A round filter paper covers the porcelain plate and retains the solid.' },
      { id: 'vacuum-pump', why: 'The vacuum pump creates the pressure difference that pulls the filtrate through quickly.' },
      { id: 'rubber-tubing', why: 'Thick-walled rubber tubing connects the flask side arm to the pump without collapsing.' },
    ],
  },

  'separatory-funnel': {
    summary:
      'A pear-shaped or spherical glass funnel with a stopcock at the stem, used to separate two immiscible liquids such as water and an organic solvent.',
    uses: [
      'Extract an organic compound from an aqueous solution into an organic solvent.',
      'Wash the organic layer with water, saturated NaHCO₃ solution or brine.',
      'Separate two immiscible liquid layers after a reaction.',
      'Extract acids or bases by converting them into water-soluble salts.',
    ],
    howTo: [
      'Clamp the funnel in the ring of a retort stand, place a receiving flask underneath and check that the stopcock is closed and lightly greased.',
      'Pour in the solution and the extraction solvent, filling no more than about two-thirds of the volume, then insert the stopper.',
      'Invert the funnel, holding the stopper and stopcock, and open the stopcock at once to vent, with the stem pointing away from you and others.',
      'Shake gently, venting often, and repeat until the pressure stops building.',
      'Return the funnel to the ring and let the layers separate, then remove the top stopper before opening the stopcock and draining the lower layer slowly.',
      'Pour the upper layer out through the top opening, not through the stopcock, to avoid contamination by the lower layer.',
    ],
    variants: [
      { name: 'Pear-shaped', note: 'Gives a larger contact area between the two phases when shaken; the usual choice for extraction.' },
      { name: 'Spherical', note: 'Layers separate faster; often used for large-scale extractions or when emulsions form easily.' },
      { name: 'Cylindrical', note: 'Often used as a dropping funnel because the interface is easy to see.' },
      { name: 'PTFE stopcock', note: 'Needs no grease, so the sample is not contaminated with grease; a glass stopcock needs a light coat of grease.' },
    ],
    alternatives: [
      'For very small amounts, use a test tube or small vial and draw off the lower layer with a Pasteur pipette to separate the phases.',
      'If an emulsion forms, add saturated NaCl solution or filter through Celite instead of shaking harder.',
    ],
    cautions: [
      'Vent often, with the stem pointing away from people, because volatile solvents such as ether build up high pressure very quickly.',
      'Remove the top stopper before opening the stopcock; otherwise a vacuum forms and the lower layer drains very slowly or in spurts.',
      'Do not use a funnel with a loose or ungreased stopcock, because it can seize or leak solvent.',
      'Do not shake the funnel near a flame when using flammable solvents such as ether or acetone.',
    ],
    tips: [
      'Keep both layers until you are sure which one contains the product, because it is not always obvious which layer is denser.',
      'Add a few drops of water to test: the layer that mixes with the water is the aqueous layer.',
    ],
    specs: [
      { label: 'Common capacities', value: '60, 125, 250, 500, 1000 mL' },
      { label: 'Material', value: 'Borosilicate glass, glass or PTFE stopcock' },
    ],
    pairsWith: [
      { id: 'ring-clamp', why: 'The ring on a retort stand holds the separatory funnel upright while the layers separate.' },
      { id: 'erlenmeyer', why: 'An Erlenmeyer flask collects each layer as it is drained.' },
      { id: 'beaker', why: 'A beaker collects the aqueous layer or holds a layer you are not yet sure about.' },
      { id: 'glass-stopper', why: 'A ground-glass stopper seals the top opening while shaking.' },
    ],
  },

  'dropping-funnel': {
    summary:
      'A funnel with a stopcock, often with pressure equalization, used to add a liquid to a reaction flask at an adjustable rate.',
    uses: [
      'Add a reagent slowly to a reaction flask that is being stirred or cooled.',
      'Add acid to a metal or salt when generating a gas.',
      'Control an exothermic reaction by adjusting the dropping rate.',
      'Prepare a solution drop by drop when the temperature must be kept steady.',
    ],
    howTo: [
      'Close the stopcock and pour the reagent in through the top opening, filling to no more than about three-quarters of the capacity.',
      'Fit the lower ground-glass joint into the reaction flask, or pass the stem through a rubber stopper, and clamp it firmly to the stand.',
      'With a pressure-equalizing funnel, connect the two ends so they communicate; with an ordinary funnel, open the top stopper so the liquid can flow.',
      'Open the stopcock slowly to add dropwise, watching the temperature and the rate of reaction.',
      'Close the stopcock as soon as you need to stop, before the reagent runs out completely, so gas cannot escape backward.',
    ],
    variants: [
      { name: 'With pressure-equalizing tube', note: 'Used when the reaction flask is closed; the pressure is equal on both sides so the liquid flows evenly.' },
      { name: 'Without equalizing tube', note: 'Simple, used when the system is open; the top stopper must be open for the liquid to flow.' },
      { name: 'PTFE or glass stopcock', note: 'PTFE needs no grease; a glass stopcock is lightly greased and can seize if left dry.' },
    ],
    alternatives: [
      'If no dropping funnel is available, add the reagent in portions with a syringe and needle or a dropper; the rate is harder to keep even.',
      'For small amounts, use a burette as a graduated dropping funnel.',
    ],
    cautions: [
      'Do not use a completely closed system when adding reagent to a flask that generates gas, because the rising pressure can blow out the stopper or burst the flask.',
      'Do not let the stopcock run dry when using solvents, because a glass stopcock can seize and may break if forced.',
      'Do not add reagent too quickly to an exothermic reaction, because the temperature can run away.',
    ],
    tips: [
      'Apply a thin ring of grease around the stopcock, keeping it away from the bore so it does not contaminate the reagent.',
      'Clamp the funnel only at the upper neck and support the stopcock with your hand when turning it, so the ground joint is not twisted out of line.',
    ],
    specs: [
      { label: 'Common capacities', value: '25, 50, 100, 250, 500 mL' },
      { label: 'Lower ground-glass joint', value: '14/23 or 24/29' },
    ],
    pairsWith: [
      { id: 'three-neck-flask', why: 'A three-neck flask has room for a dropping funnel, a thermometer and a condenser at the same time.' },
      { id: 'claisen-adapter', why: 'A Claisen adapter adds a second neck so a dropping funnel can be fitted to a single-neck flask.' },
      { id: 'allihn-condenser', why: 'A reflux condenser keeps solvent vapor in while reagent is added to a hot solution.' },
      { id: 'keck-clip', why: 'A Keck clip stops the funnel from slipping off the flask.' },
    ],
  },

  'thistle-funnel': {
    summary:
      'A funnel with a long stem, often with a bulb or flared top, passed through a rubber stopper to add liquid to a closed reaction flask without gas escaping backward.',
    uses: [
      'Add acid to a gas-generating flask, for example for H₂ or CO₂, in school experiments.',
      'Add solution to a flask that is generating gas without removing the stopper.',
      'Act as a low-pressure safety valve when the stem dips into the liquid.',
    ],
    howTo: [
      'Wet the rubber stopper and the funnel stem, protect your hand with a cloth, then push the stem through the stopper hole with a gentle twisting motion.',
      'Place the lower end of the stem well below the liquid surface in the flask, so the liquid column blocks gas from rising.',
      'Seat the stopper tightly in the flask mouth and connect the gas delivery tube through the second hole.',
      'Pour liquid into the funnel slowly when topping up, keeping the stem outlet always submerged.',
    ],
    variants: [
      { name: 'Thistle funnel with bulb', note: 'The bulb holds a reserve of liquid and acts as a buffer when the pressure in the flask rises.' },
      { name: 'Straight thistle funnel', note: 'Simple and enough for small school experiments; the stem is long enough to reach near the bottom.' },
    ],
    alternatives: [
      'Use a dropping funnel with a stopcock, which can replace it and controls the addition rate better.',
      'If you need to add reagent only once, remove the stopper, pour it in through an ordinary funnel and restopper at once.',
    ],
    cautions: [
      'The end of the stem must always stay submerged in the liquid; otherwise gas escapes backward through the funnel instead of into the delivery tube.',
      'Do not use it when the gas is generated at high pressure or when you need to control the addition rate, because the liquid column is pushed back out.',
      'Wet the tube and protect your hand with a cloth when pushing it through the stopper, because glass can snap and cut your hand.',
    ],
    tips: [
      'Cut the end of the stem at a slight angle and fire-polish the edge, so it passes through the stopper more easily and is less likely to break.',
    ],
    specs: [
      { label: 'Material', value: 'Borosilicate glass' },
      { label: 'Stem', value: 'Long, passes through the stopper and reaches near the bottom of the flask' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'A rubber stopper with holes lets the funnel stem pass through and seals the flask mouth.' },
      { id: 'delivery-tube', why: 'The gas delivery tube leaves through another hole in the same stopper.' },
      { id: 'erlenmeyer', why: 'An Erlenmeyer flask is the usual reaction vessel for generating gas.' },
      { id: 'test-tube', why: 'A large test tube can also serve as a small gas-generating vessel.' },
    ],
  },

  'liebig-condenser': {
    summary:
      'A condenser with a straight inner tube surrounded by a water jacket, used to cool vapor and condense it into liquid, typically in simple distillation.',
    uses: [
      'Condense vapor in simple distillation to collect a solvent or product.',
      'Cool the vapor in steam distillation.',
      'Gentle reflux when the boiling point is low and a large cooling area is not needed.',
    ],
    howTo: [
      'Clamp the condenser at the water jacket, sloping downward, and join its upper end to the distillation head through a 24/29 ground joint.',
      'Attach rubber tubing to the water inlet at the lower end and run water from the tap; attach tubing to the outlet at the upper end and lead it to a sink.',
      'Turn the water on gently before heating, making sure water enters at the lower end and leaves at the upper end so the jacket stays full.',
      'Connect the lower end to a vacuum take-off adapter and receiving flask; leave the vent open, or connect it to a pump for vacuum distillation.',
      'When finished, stop heating and let the apparatus cool before turning off the water.',
    ],
    variants: [
      { name: 'Glass Liebig condenser', note: 'The most common type; the condensate is visible, and lengths are usually 200–600 mm.' },
      { name: 'Ground joints or plain ends', note: 'Ground 24/29 joints are used in standard kits; plain ends need rubber stoppers to connect.' },
      { name: 'Different lengths', note: 'A long tube cools volatile solvents better; a short one is more compact for ordinary distillation.' },
    ],
    alternatives: [
      'For substances boiling above about 150 °C, an air condenser (no water) can be used because the vapor cools by itself.',
      'When reflux is needed, use an Allihn or Graham condenser instead, which have a larger cooling area.',
    ],
    cautions: [
      'Water must enter at the lower arm and leave at the upper arm; if reversed, the jacket does not fill, cooling is poor and vapor escapes.',
      'Never close the distillation system completely; there must be a vent at the receiver to prevent pressure build-up and explosion.',
      'Secure the rubber tubing firmly to the water arms with clips or wire, because a loose hose will flood nearby electrical equipment.',
      'Do not run the water too hard, because the hose can slip off and the pressure can damage the joints.',
    ],
    tips: [
      'Open the water just enough for a thin but continuous flow; a strong flow is not needed for good cooling.',
      'For substances that crystallize and stick in the inner tube, reduce or stop the cooling water to avoid blockage.',
    ],
    specs: [
      { label: 'Common ground joint', value: '24/29' },
      { label: 'Water jacket length', value: '200–600 mm' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'still-head', why: 'The distillation head carries vapor from the flask to the upper end of the condenser.' },
      { id: 'receiver-adapter', why: 'The vacuum take-off adapter guides the condensate into the receiving flask and allows venting or vacuum.' },
      { id: 'rubber-tubing', why: 'Rubber tubing carries water to the inlet and away from the outlet.' },
      { id: 'keck-clip', why: 'Keck clips hold the ground joints of the distillation setup together.' },
    ],
  },

  'allihn-condenser': {
    summary:
      'A condenser whose inner tube has a series of bulbs inside a water jacket, increasing the cooling area; used mainly for reflux.',
    uses: [
      'Reflux a solvent during long heating of a reaction so the vapor condenses and runs back into the flask.',
      'Continuous extraction in a Soxhlet extractor when mounted above the extraction chamber.',
      'Condense vapor of solvents with low to moderate boiling points.',
    ],
    howTo: [
      'Clamp the condenser vertically at the water jacket, with the lower 24/29 ground joint fitted to the reaction flask.',
      'Attach rubber tubing to the water inlet at the lower end and the outlet at the upper end, and secure it with wire or clips.',
      'Turn on enough water before heating and check that the jacket is full.',
      'Heat until the solvent boils and adjust so the condensation ring stays within the lower third of the tube.',
      'Leave the top open to the atmosphere, through a drying tube or bare, never sealed, and let the apparatus cool before turning off the water.',
    ],
    variants: [
      { name: 'Joint size 14/23 or 24/29', note: 'Chosen to match the flask neck; 14/23 for small flasks, 24/29 for standard flasks.' },
      { name: 'Length 200–600 mm', note: 'A long tube cools better for strongly volatile solvents such as ether or dichloromethane.' },
    ],
    alternatives: [
      'A Graham (coil) condenser has a larger cooling area for strongly volatile solvents.',
      'For high-boiling solvents, use an air condenser (no water) to avoid condensation of moisture and the risk of leaks.',
    ],
    cautions: [
      'Use it vertically; laid at an angle, the bulbs hold liquid and it does not drain back to the flask.',
      'A reflux system must not be sealed, because the vapor raises the pressure and can pop the joint or burst the flask.',
      'Water enters at the lower arm and leaves at the upper arm; the other way round, the jacket does not fill and cooling is reduced.',
      'Do not heat flammable solvents with an open flame; use a heating mantle, hot plate stirrer or water bath.',
    ],
    tips: [
      'Watch the condensation ring; if it climbs too high, reduce the heat instead of increasing the water flow.',
    ],
    specs: [
      { label: 'Common ground joints', value: '24/29 or 14/23' },
      { label: 'Water jacket length', value: '200–600 mm' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A round-bottom flask is the usual reaction flask placed below the condenser.' },
      { id: 'heating-mantle', why: 'A heating mantle heats safely when flammable solvents are used.' },
      { id: 'drying-tube', why: 'A drying tube on top keeps moisture out while the system stays open.' },
      { id: 'rubber-tubing', why: 'Rubber tubing connects the water inlet and outlet.' },
    ],
  },

  'graham-condenser': {
    summary:
      'A condenser with a coiled tube inside a water jacket; its large contact area cools very efficiently, so it is used for reflux or for condensing volatile vapors.',
    uses: [
      'Reflux volatile solvents such as ether or dichloromethane.',
      'Condense vapor in distillation when the vapor flow is large.',
      'Cool vapor in a rotary evaporator or Soxhlet setup when strong cooling is needed.',
    ],
    howTo: [
      'Clamp the condenser vertically at the water jacket, with the lower ground joint fitted to the reaction flask.',
      'Connect the water inlet at the lower end and the outlet at the upper end with rubber tubing, and secure it firmly.',
      'Turn on enough water and check that the jacket is full before switching on the heat.',
      'Heat to a gentle boil so the vapor condenses and runs back down the coil into the flask.',
      'Keep the top open to the atmosphere through a drying tube, never sealed, and turn off the water only when the apparatus has cooled.',
    ],
    variants: [
      { name: 'Coil inside the water jacket', note: 'The usual design; vapor passes through the coil and cooling water surrounds it on the outside.' },
      { name: 'Coil outside the jacket (inverted type)', note: 'Water flows through the coil and the vapor is outside; used when a narrow coil would clog.' },
    ],
    alternatives: [
      'An Allihn condenser is sufficient for ordinary reflux and is easier to clean.',
      'When the vapor flow is small and the solvent boils high, a Liebig condenser is sufficient and cheaper.',
    ],
    cautions: [
      'Water enters at the lower arm and leaves at the upper arm; the other way round, the jacket does not fill and vapor escapes.',
      'Use it vertically; the coil traps liquid when tilted and blocks the return flow.',
      'Do not seal a reflux system, because the rising pressure can pop a joint or burst the flask.',
      'The coil is hard to clean, so avoid using it with substances that leave solid deposits in the tube.',
    ],
    tips: [
      'Rinse the tube with a suitable solvent right after use, before residue dries in the coil.',
    ],
    specs: [
      { label: 'Common ground joint', value: '24/29' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A round-bottom flask sits below the condenser in a reflux setup.' },
      { id: 'heating-mantle', why: 'A heating mantle heats safely when refluxing flammable solvents.' },
      { id: 'rubber-tubing', why: 'Rubber tubing connects the water inlet and outlet.' },
      { id: 'drying-tube', why: 'A drying tube keeps atmospheric moisture out of the reaction while the system stays open.' },
    ],
  },

  'vigreux-column': {
    summary:
      'A glass column with indentations pointing inward, which increase the contact between vapor and liquid so that substances with close boiling points can be separated by fractional distillation.',
    uses: [
      'Fractionally distill liquid mixtures whose boiling points differ by a few tens of degrees.',
      'Purify solvents or reaction products by distillation.',
      'Vacuum-distill heat-sensitive compounds that need several fractions.',
    ],
    howTo: [
      'Mount the column vertically between the distillation flask and the distillation head, joined with 24/29 ground joints and held with Keck clips.',
      'Clamp the column at its body to a retort stand so it does not lean.',
      'Wrap the column in aluminum foil or glass wool to reduce heat loss and maintain the temperature gradient.',
      'Heat slowly and evenly so the vapor rises gradually and a stable reflux ring forms in the column.',
      'Record the temperature at the head once distillate is coming over steadily, and collect each fraction separately when the temperature changes.',
    ],
    variants: [
      { name: 'Length 150–600 mm', note: 'A longer column separates better but needs a higher pot temperature and slower distillation.' },
      { name: 'Vacuum-jacketed column', note: 'The vacuum jacket reduces heat loss and works better than a foil wrap.' },
    ],
    alternatives: [
      'A column packed with glass rings or wire mesh separates more efficiently but holds up more material.',
      'If the boiling points differ by more than 70 °C, simple distillation without a column is enough.',
    ],
    cautions: [
      'Never seal the system completely; provide a vent or connect a vacuum pump through a trap, to avoid pressure build-up that could break the glass.',
      'Heating too fast floods the column, which sharply reduces separation efficiency.',
      'Insulate the column only with non-flammable material, to avoid a fire risk when distilling flammable solvents.',
      'Add boiling chips or a stir bar before heating to prevent bumping.',
    ],
    tips: [
      'Watch the reflux ring rise slowly to the top of the column; this shows that the column is working well.',
    ],
    specs: [
      { label: 'Common ground joint', value: '24/29' },
      { label: 'Common lengths', value: '150–600 mm' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'still-head', why: 'The distillation head sits on top of the column to carry vapor to the condenser and hold the thermometer.' },
      { id: 'round-bottom-flask', why: 'A round-bottom flask holds the mixture to be distilled.' },
      { id: 'liebig-condenser', why: 'A Liebig condenser condenses the vapor so the fractions can be collected.' },
      { id: 'boiling-chips', why: 'Boiling chips give smooth boiling and prevent bumping.' },
    ],
  },

  'soxhlet-extractor': {
    summary:
      'A glass extractor made up of a chamber for the solid sample, a siphon tube and a vapor tube, which circulates hot refluxing solvent for continuous extraction.',
    uses: [
      'Extract lipids, oils or fats from seeds, plant tissue or food.',
      'Extract natural products from solid material with an organic solvent.',
      'Clean a solid of impurities that dissolve in the solvent.',
    ],
    howTo: [
      'Place the ground solid sample in a filter-paper thimble and set it in the extraction chamber so that its rim is below the top of the siphon tube.',
      'Pour solvent into the round-bottom flask below, add boiling chips and fill the flask to about half its capacity.',
      'Assemble the flask, extraction chamber and an Allihn condenser vertically, connecting the water correctly, in at the lower end and out at the upper end.',
      'Heat gently with a heating mantle or water bath; solvent vapor rises through the side tube, condenses and drips onto the sample.',
      'The extraction repeats in cycles: when the solvent in the chamber is full it siphons back into the flask automatically. Stop when the liquid siphoning down is almost colorless.',
    ],
    variants: [
      { name: 'Extraction chamber 50, 100, 250, 500 mL', note: 'Chosen according to the amount of sample; a larger chamber takes more sample but needs more solvent.' },
      { name: 'Ground joints by chamber size', note: 'The lower 24/29 joint is common; the upper joint gets larger as the chamber capacity increases.' },
    ],
    alternatives: [
      'If no Soxhlet extractor is available, soak the sample in solvent and stir it, or reflux it repeatedly; this takes longer and uses more solvent.',
      'For small samples, ultrasonic extraction also works, but its efficiency varies with the compound.',
    ],
    cautions: [
      'Do not heat flammable solvents such as ether or hexane with an open flame; use a heating mantle or water bath.',
      'Do not seal the top of the condenser; keep the system open to the atmosphere to avoid pressure build-up.',
      'Secure the whole assembly firmly to the stand, because the heavy stack tips easily when the chamber is full of solvent.',
      'Do not let the solvent boil dry in the round-bottom flask, because the extract can scorch or the flask can overheat.',
    ],
    tips: [
      'Put the sample in a filter-paper thimble and plug the top with a little cotton wool, so fine particles are not carried into the siphon tube.',
    ],
    specs: [
      { label: 'Common chamber capacities', value: '50 to 500 mL' },
      { label: 'Lower ground joint', value: '24/29' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A round-bottom flask holds the solvent, below the extraction chamber.' },
      { id: 'allihn-condenser', why: 'An Allihn condenser condenses the solvent vapor and drips it back onto the sample.' },
      { id: 'heating-mantle', why: 'A heating mantle heats safely when the solvent is flammable.' },
      { id: 'boiling-chips', why: 'Boiling chips keep the solvent boiling smoothly.' },
    ],
  },

  'chromatography-column': {
    summary:
      'A long glass tube with a stopcock or outlet at the bottom, packed with a stationary phase such as silica gel, used to separate a mixture by polarity as solvent flows through.',
    uses: [
      'Purify the product of an organic reaction by silica gel column chromatography.',
      'Separate plant pigments such as chlorophyll and carotenoids into colored bands.',
      'Separate proteins or biological compounds by gel filtration or ion exchange.',
    ],
    howTo: [
      'Clamp the column vertically at its body to a retort stand, close the stopcock and place a plug of cotton wool or a fritted disc at the bottom.',
      'Mix silica gel with solvent into a slurry, pour it into the column and tap the wall gently to pack it tightly without trapping air bubbles.',
      'Drain solvent until its level just reaches the top of the silica, then load the sample gently onto the silica surface.',
      'Add the eluting solvent slowly, keeping its level above the silica surface and never letting the column run dry.',
      'Collect the eluate in fractions in test tubes and check them by thin-layer chromatography.',
    ],
    variants: [
      { name: 'Column with PTFE stopcock', note: 'The flow rate can be adjusted and no grease is needed; the most common type.' },
      { name: 'Column with fritted disc', note: 'A sintered glass disc holds the stationary phase without cotton wool.' },
      { name: 'Column with upper ground joint', note: 'Allows a solvent reservoir or gentle air pressure to be attached for fast (flash) running.' },
    ],
    alternatives: [
      'If no glass column is available, use a Pasteur pipette plugged with cotton wool and filled with silica gel for very small samples.',
      'A large plastic syringe can serve as a column for teaching experiments that do not use strong solvents.',
    ],
    cautions: [
      'Never let the solvent level fall below the surface of the stationary phase, because the silica cracks and air bubbles ruin the separation.',
      'Work in a fume hood with volatile or toxic solvents such as hexane or dichloromethane, because the vapors build up and are harmful.',
      'Do not load the sample in a large volume of solvent, because a wide sample band reduces the separation.',
      'Do not apply gas pressure beyond the limit of the glass column, because the column can burst.',
    ],
    tips: [
      'Keep the silica surface flat with a layer of sand or a thin disc of filter paper when adding solvent, so the sample is not disturbed.',
      'For routine separations, use a column height of about 10 times the diameter for good resolution.',
    ],
    specs: [
      { label: 'Common inner diameters', value: '10 to 50 mm' },
      { label: 'Material', value: 'Borosilicate glass, PTFE or glass stopcock' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Test tubes collect each fraction of eluate.' },
      { id: 'test-tube-rack', why: 'A test tube rack keeps the fractions in order.' },
      { id: 'clamp', why: 'A clamp on the retort stand holds the column upright.' },
      { id: 'funnel', why: 'A funnel is used to pour solvent or silica into the column.' },
    ],
  },

  'still-head': {
    summary:
      'A three-way glass adapter fitted on the distillation flask, with an upper neck for a thermometer and a side arm that carries vapor to the condenser.',
    uses: [
      'Connect the distillation flask to the condenser in a simple distillation setup.',
      'Measure the temperature of the vapor entering the condenser with a thermometer through a thermometer adapter.',
      'Sit on top of a Vigreux column to make a fractional distillation setup.',
    ],
    howTo: [
      'Clean the ground joints, apply a very thin film of grease or use a PTFE sleeve, then fit the lower 24/29 joint into the distillation flask.',
      'Fit a 14/23 thermometer adapter in the upper neck and insert the thermometer so that its bulb is level with the opening of the side arm.',
      'Connect the side arm to the upper end of the condenser with a ground joint.',
      'Hold all joints with Keck clips and clamp the distillation flask firmly to the stand before heating.',
    ],
    variants: [
      { name: 'Standard three-way distillation head', note: 'Used for simple distillation, with the thermometer in the upper neck.' },
      { name: 'Distillation head with reflux control', note: 'Lets you adjust the reflux ratio; used when precise fractional distillation is needed.' },
    ],
    alternatives: [
      'If no distillation head is available, use a Claisen adapter with a thermometer adapter and connect directly to the condenser.',
      'If the flask has a plain neck, use a rubber stopper with two holes for the thermometer and the vapor tube.',
    ],
    cautions: [
      'Place the thermometer bulb exactly level with the side-arm opening; higher or lower gives a wrong boiling point.',
      'Keep the system open to the atmosphere or connected to a pump, and never seal it completely while heating, because the pressure build-up can cause an explosion.',
      'Do not assemble dry or dirty ground joints, because they can seize and leak.',
    ],
    tips: [
      'Wrap the distillation head in glass wool when distilling high-boiling substances, so the vapor does not condense too early.',
    ],
    specs: [
      { label: 'Lower joint', value: '24/29' },
      { label: 'Upper neck', value: '14/23' },
      { label: 'Side arm', value: '24/29' },
    ],
    pairsWith: [
      { id: 'thermometer-adapter', why: 'A thermometer adapter in the upper neck holds the thermometer.' },
      { id: 'liebig-condenser', why: 'A Liebig condenser joins the side arm to condense the vapor.' },
      { id: 'round-bottom-flask', why: 'A round-bottom flask holds the mixture to be distilled.' },
      { id: 'keck-clip', why: 'Keck clips hold the ground joints firmly while the system is hot.' },
    ],
  },

  'claisen-adapter': {
    summary:
      'A two-neck glass adapter with one straight neck and one angled neck, which turns a single-neck flask into a two-neck flask so a thermometer, dropping funnel or capillary can be added.',
    uses: [
      'Add a second neck to a single-neck round-bottom flask so a dropping funnel and a condenser can be fitted together.',
      'Use in vacuum distillation to fit a capillary tube and a separate thermometer.',
      'Reduce bumping splashing over into the condenser, thanks to its bent shape.',
    ],
    howTo: [
      'Clean the ground joint, apply a very thin film of grease or use a PTFE sleeve, then fit the lower joint into the neck of the flask.',
      'Fit accessories in the two upper necks, for example a condenser in the straight neck and a dropping funnel in the angled neck.',
      'Close any unused neck with a ground-glass stopper if the setup needs to be sealed or the venting must be clearly defined.',
      'Hold the joints with Keck clips and clamp the flask to the stand before heating.',
    ],
    variants: [
      { name: 'Joints 14/23 and 24/29', note: 'Choose the same size as the flask neck so a reducing adapter is not needed.' },
      { name: 'Angled-neck type and type with a vapor tube', note: 'The angled neck is the standard pattern; improved designs reduce carry-over of bumping liquid.' },
    ],
    alternatives: [
      'Use a three-neck flask if several necks are needed from the start; it is more convenient but needs a dedicated flask.',
      'Use a multi-hole rubber stopper on a plain-neck flask to hold several accessories, but this is less safe with solvents.',
    ],
    cautions: [
      'Do not leave an unused neck open during vacuum work; close it with a ground-glass stopper to prevent leaks.',
      'Do not use too much grease, because it runs into the mixture and contaminates the product.',
      'Do not seal the system completely while heating; ensure a vent or connect it to a pump.',
    ],
    tips: [
      'When adding reagent from a dropping funnel, use the angled neck and put the condenser in the straight neck so the condensate does not touch the reagent.',
    ],
    specs: [
      { label: 'Common ground joints', value: '24/29 or 14/23' },
      { label: 'Number of necks', value: 'One lower joint, two upper necks' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'The Claisen adapter turns a single-neck round-bottom flask into a two-neck flask.' },
      { id: 'dropping-funnel', why: 'A dropping funnel fits in the angled neck to add reagent.' },
      { id: 'thermometer-adapter', why: 'A thermometer adapter fits in one neck to measure the temperature.' },
      { id: 'keck-clip', why: 'Keck clips keep the ground joints from slipping.' },
    ],
  },

  'receiver-adapter': {
    summary:
      'A bent adapter with a side arm that guides condensate from the condenser into the receiving flask; the side arm allows venting or connection to a vacuum pump.',
    uses: [
      'Guide condensate from the condenser into the receiving flask during distillation.',
      'Vent the distillation system to keep it at atmospheric pressure.',
      'Connect to a vacuum source in vacuum distillation.',
    ],
    howTo: [
      'Fit the inlet joint (female) onto the lower end of the condenser after cleaning it and applying a very thin film of grease.',
      'Fit the outlet joint (male) into the receiving flask and secure it with a Keck clip.',
      'Leave the vent arm open for ordinary distillation, or connect thick-walled rubber tubing to a trap and pump for vacuum distillation.',
      'Clamp the receiving flask firmly or rest it on a lab jack so it does not shift when the vacuum is applied.',
    ],
    variants: [
      { name: 'Type with vent arm', note: 'Used for ordinary or vacuum distillation; the side arm has a hose barb for slipping on rubber tubing.' },
      { name: 'Multi-flask type (cow or spider receiver)', note: 'Lets you collect several fractions without breaking the vacuum.' },
    ],
    alternatives: [
      'If no bent adapter is available, pass the condenser tip through a rubber stopper with a vent groove into the receiving flask.',
      'For simple distillation, the condenser tip can be held just above the mouth of the receiving flask, but solvent vapor is lost and it is hazardous when distilling toxic substances.',
    ],
    cautions: [
      'The vent arm must be open to the atmosphere or to the pump; if sealed while heating, the pressure rises and can cause an explosion.',
      'For vacuum distillation use thick-walled glass flasks, not thin-walled ones, because they can implode.',
      'When releasing the vacuum, do so slowly after the system has cooled, so that air flows in gently.',
    ],
    tips: [
      'Connect the vent arm to a drying tube when the distillate is sensitive to moisture.',
    ],
    specs: [
      { label: 'Inlet joint', value: '24/29 (female)' },
      { label: 'Outlet joint', value: '24/29 (male)' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'A Liebig condenser connects to the inlet joint of the adapter.' },
      { id: 'round-bottom-flask', why: 'A round-bottom flask serves as the receiving flask, attached to the outlet joint.' },
      { id: 'vacuum-pump', why: 'A vacuum pump connects to the vent arm for vacuum distillation.' },
      { id: 'drying-tube', why: 'A drying tube on the side arm keeps outside moisture out of the receiving flask.' },
    ],
  },

  'thermometer-adapter': {
    summary:
      'A glass adapter with a ground joint at the bottom and a bore at the top that holds a thermometer, positioning it correctly in a ground-glass setup.',
    uses: [
      'Place a thermometer in the upper neck of a distillation head to measure the vapor temperature.',
      'Measure the temperature inside a ground-joint reaction flask.',
      'Hold a thermometer in position in a reflux or distillation setup.',
    ],
    howTo: [
      'Clean the ground joint, apply a thin film of grease or use a PTFE sleeve, then fit the lower 14/23 joint into the neck of the distillation head.',
      'Pass the thermometer through the rubber seal or screw-cap seal of the adapter, keeping the thermometer straight.',
      'Adjust it so that the thermometer bulb is level with the opening of the side arm of the distillation head, then tighten the seal.',
      'Hold the joint with a Keck clip if the system is hot or under vacuum.',
    ],
    variants: [
      { name: 'Screw-cap rubber seal type', note: 'The thermometer depth is easy to adjust; widely used in laboratories.' },
      { name: 'Tapered-bore type', note: 'Holds a thermometer that already has a ground joint, or a thermocouple probe.' },
    ],
    alternatives: [
      'If no thermometer adapter is available, use a rubber stopper with a hole that fits the thermometer and insert it in a plain neck.',
      'Use a thermometer with a ground joint directly, with no adapter needed.',
    ],
    cautions: [
      'Tighten the seal only enough; overtightening can break the thermometer or the adapter.',
      'Wet the thermometer with water or oil before passing it through the seal and protect your hand with a cloth, to avoid cuts if the thermometer snaps.',
      'Do not pull the thermometer out while the system is still hot, because solvent vapor escapes and may catch fire.',
    ],
    tips: [
      'Mark the correct thermometer position with a small piece of tape on the stem, so it can be repeated quickly the next time you set up.',
    ],
    specs: [
      { label: 'Lower joint', value: '14/23' },
      { label: 'Material', value: 'Borosilicate glass with a rubber or silicone seal' },
    ],
    pairsWith: [
      { id: 'still-head', why: 'A thermometer adapter fits in the upper neck of the distillation head.' },
      { id: 'thermometer', why: 'The adapter holds the thermometer to measure the vapor temperature.' },
      { id: 'claisen-adapter', why: 'A Claisen adapter has a neck for fitting a thermometer adapter.' },
      { id: 'keck-clip', why: 'A Keck clip keeps the adapter from slipping while the system is hot.' },
    ],
  },

  'reducing-adapter': {
    summary:
      'A glass adapter with two ground joints of different sizes, for example 24/29 down to 14/23, used to connect apparatus with different joint sizes.',
    uses: [
      'Fit a 14/23 condenser or funnel to a flask with a 24/29 neck.',
      'Connect small apparatus to a large flask without changing the flask.',
      'Extend a setup when the pieces have different joint sizes.',
    ],
    howTo: [
      'Identify the joint size on the flask (for example 24/29) and on the piece to be fitted (for example 14/23).',
      'Clean the ground joints and apply a very thin film of grease or use a PTFE sleeve.',
      'Fit the larger lower joint into the neck of the flask, then fit the smaller piece into the upper joint.',
      'Hold both joints with Keck clips before heating.',
    ],
    variants: [
      { name: '24/29 to 14/23', note: 'The most common size; used to fit semi-micro apparatus to ordinary flasks.' },
      { name: '29/32 to 24/29', note: 'Used when a large wide-necked flask has to be connected to apparatus of the usual size.' },
      { name: 'Inverted type (male joint on top)', note: 'Used when the gender of the joint must be changed, for example to connect two male joints.' },
    ],
    alternatives: [
      'If no reducing adapter is available, use a rubber stopper that fits the flask neck, with a hole for a tube or thermometer.',
      'Buy apparatus with the right joint size to avoid an extra connection and reduce the risk of leaks.',
    ],
    cautions: [
      'An extra joint adds a possible leak point and raises the height of the setup, so clamp it firmly to prevent tipping.',
      'Never force joints of different sizes together, because the glass can crack.',
      'Do not use too much grease, because it runs into the mixture and contaminates it.',
    ],
    tips: [
      'Write the joint size on new flasks with a glass-marking pen, so the right reducing adapter can be found faster.',
    ],
    specs: [
      { label: 'Common example', value: '24/29 to 14/23' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A round-bottom flask with a large neck needs a reducing adapter to fit smaller apparatus.' },
      { id: 'allihn-condenser', why: 'A small Allihn condenser fits a large-necked flask through a reducing adapter.' },
      { id: 'thermometer-adapter', why: 'A 14/23 thermometer adapter fits a large-necked flask.' },
      { id: 'keck-clip', why: 'A Keck clip secures this additional joint.' },
    ],
  },

  'drying-tube': {
    summary:
      'A glass tube filled with a desiccant such as anhydrous CaCl₂, attached to the end of a system to keep atmospheric moisture out while letting gas escape.',
    uses: [
      'Keep outside moisture out of a moisture-sensitive reaction flask, such as a Grignard reaction.',
      'Place on top of a reflux condenser when using water-sensitive reagents.',
      'Dry a gas stream passing through it when connected to a gas flask.',
      'Keep moisture out of the receiving flask when distilling anhydrous solvents.',
    ],
    howTo: [
      'Put a plug of glass wool or cotton wool in the narrow end, then fill with a granular desiccant such as anhydrous CaCl₂.',
      'Close the other end with a cotton plug so the desiccant cannot fall out while gas still passes through.',
      'Fit the lower 24/29 joint into the top of the condenser, or push it into a rubber stopper with a hole.',
      'Replace the desiccant when it cakes or changes color, if it is an indicating type.',
    ],
    variants: [
      { name: 'Anhydrous CaCl₂ desiccant', note: 'Common and cheap; do not use with alcohols or amines because it forms complexes with them.' },
      { name: 'Indicating silica gel', note: 'Changes color when saturated and can be reused after drying; safe for many applications.' },
      { name: 'Straight or bent tube', note: 'Chosen according to where it is fitted; a bent tube is easier to set at an angle.' },
    ],
    alternatives: [
      'Use an inert gas (N₂ or Ar) balloon instead of a drying tube when both O₂ and moisture must be excluded.',
      'Use a gas washing bottle with concentrated H₂SO₄ for a dry gas stream, though it is more complicated to set up.',
    ],
    cautions: [
      'Do not pack the desiccant too tightly or block the tube, because gas cannot escape, which closes the system and raises the pressure.',
      'Do not use CaCl₂ to dry ammonia or alcohols, because it forms unwanted compounds.',
      'Replace the desiccant when it is saturated; otherwise moisture gets in without you noticing.',
    ],
    tips: [
      'Use a medium granular desiccant, not a fine powder, so gas flows out easily.',
    ],
    specs: [
      { label: 'Material', value: 'Glass, with a 24/29 ground end or plain end' },
      { label: 'Common desiccants', value: 'Anhydrous CaCl₂, silica gel' },
    ],
    pairsWith: [
      { id: 'allihn-condenser', why: 'A drying tube on top of a reflux condenser keeps moisture out.' },
      { id: 'round-bottom-flask', why: 'A moisture-sensitive reaction flask is protected from outside water vapor.' },
      { id: 'receiver-adapter', why: 'A drying tube on the side arm protects the receiving flask.' },
      { id: 'rubber-stopper', why: 'A rubber stopper with a hole attaches the drying tube to a plain-neck flask.' },
    ],
  },

  'glass-stopper': {
    summary:
      'A tapered, ground-glass stopper that fits a ground-glass neck to seal a flask or bottle without rubber.',
    uses: [
      'Close the neck of a round-bottom or three-neck flask when it is not in use.',
      'Close a separatory funnel while shaking and extracting.',
      'Store liquids or organic solvents that could attack rubber.',
    ],
    howTo: [
      'Choose a stopper with the same joint size as the flask neck (for example 24/29).',
      'Clean the ground surfaces of the stopper and the neck, and apply a very thin film of grease or use a PTFE sleeve if a gas-tight seal is needed.',
      'Insert the stopper into the neck and twist gently to spread the grease evenly, then hold it with a Keck clip when the flask is hot or under pressure.',
      'After use, wipe off the grease with solvent-moistened paper so the stopper does not stick.',
    ],
    variants: [
      { name: 'Sizes 14/23, 19/26, 24/29, 29/32', note: 'Chosen to match the flask neck; 24/29 is the most common.' },
      { name: 'Hollow-head or solid-head stopper', note: 'A hollow stopper is lighter; a solid one is stronger under pressure.' },
      { name: 'PTFE stopper', note: 'Needs no grease and resists strong chemicals; replaces a glass stopper in some applications.' },
    ],
    alternatives: [
      'A rubber or PTFE stopper when a perfect seal is not needed or when the chemicals do not attack it.',
      'Parafilm wrapped over the mouth for short-term storage only; it seals less well than a ground-glass stopper.',
    ],
    cautions: [
      'Do not leave a ground-glass stopper in concentrated alkaline solution, because alkali makes it fuse to the neck.',
      'Do not seal a flask that is being heated, because the pressure can pop the stopper or break the flask.',
      'Do not use force on a stuck stopper; soak in hot water or use a solvent to dissolve the grease first.',
    ],
    tips: [
      'Attach the stopper to the flask with a plastic cord or clip to avoid mix-ups and breakage.',
    ],
    specs: [
      { label: 'Common joint sizes', value: '14/23, 19/26, 24/29, 29/32' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A ground-glass stopper closes the neck of a round-bottom flask when that neck is not in use.' },
      { id: 'three-neck-flask', why: 'Ground-glass stoppers close the unused necks of a three-neck flask.' },
      { id: 'separatory-funnel', why: 'A ground-glass stopper closes the top opening of a separatory funnel while shaking.' },
      { id: 'keck-clip', why: 'A Keck clip holds the stopper when the flask is hot or under pressure.' },
    ],
  },

  'keck-clip': {
    summary:
      'A slotted plastic ring clip that holds two ground joints together so they do not slip apart during heating, stirring or vacuum.',
    uses: [
      'Hold a condenser to a round-bottom flask during reflux.',
      'Hold the distillation head, vacuum take-off adapter and receiving flask together in a distillation.',
      'Hold a ground-glass stopper or funnel on a flask neck while shaking or under vacuum.',
    ],
    howTo: [
      'Choose a clip of the right joint size, usually color-coded by size such as 14/23 or 24/29.',
      'Clean and assemble the ground joint, then place the clip around the connection.',
      'Snap the clip so it grips the outside of the female joint and the outside of the male joint.',
      'Once cool, remove the clip by gently flexing the latch, without pulling hard.',
    ],
    variants: [
      { name: 'Sizes 14/23, 19/26, 24/29, 29/32', note: 'Choose to match the joint size for a snug fit; the wrong size is loose or will not go on.' },
      { name: 'Acetal or polypropylene plastic', note: 'Acetal withstands heat better than polypropylene; choose according to the heating temperature and check the manufacturer\'s ratings.' },
    ],
    alternatives: [
      'A metal spring or rubber clip when no Keck clip is available; it fits less well and can scratch the joint.',
      'A strong rubber band tied around the two lugs, only for experiments without heating or vacuum.',
    ],
    cautions: [
      'Do not use a plastic clip close to a strong heat source, because the plastic softens and deforms, and the clip stops working.',
      'Do not use a clip of the wrong size, because a loose clip lets the joint slip and hot solvent can spray out.',
      'Do not rely on a clip to make up for a poor joint; a dirty or chipped joint will still leak.',
    ],
    tips: [
      'Learn the color for each size: each Keck size usually has its own color, for quick selection.',
    ],
    specs: [
      { label: 'Common joint sizes', value: '14/23, 19/26, 24/29, 29/32' },
      { label: 'Material', value: 'Acetal or polypropylene plastic' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A clip holds the condenser or distillation head to the neck of a round-bottom flask.' },
      { id: 'liebig-condenser', why: 'Clips hold the ground-joint connections of the condenser.' },
      { id: 'still-head', why: 'A clip holds the distillation head in place when heated.' },
      { id: 'glass-stopper', why: 'A clip holds the ground-glass stopper when the flask is hot or under pressure.' },
    ],
  },

  'rubber-stopper': {
    summary:
      'A tapered stopper made of rubber, with or without bored holes, used to seal the mouth of a flask or test tube and to hold glass tubing or a thermometer passing through it.',
    uses: [
      'Seal a test tube, Erlenmeyer flask or bottle for storage or shaking.',
      'Hold a gas delivery tube, thistle funnel or thermometer in place when preparing gases.',
      'Connect a plain-neck flask to an apparatus assembly through glass tubing.',
    ],
    howTo: [
      'Choose a stopper so that about one-half to two-thirds of its length goes into the mouth of the vessel.',
      'For a stopper with a hole, wet the glass tube and the hole with water or glycerol, protect your hand with a cloth, and push the tube through with a gentle twisting motion.',
      'Hold the tube close to the stopper as you push, not at the far end, to avoid snapping it.',
      'Seat the stopper in the mouth of the vessel with a twisting, gentle pressing motion; never hammer it in.',
    ],
    variants: [
      { name: 'Solid stopper', note: 'Used to seal test tubes or flasks for storage.' },
      { name: 'One- or two-hole stopper', note: 'Used to fit gas delivery tubes, thistle funnels and thermometers; the number of holes matches the number of tubes to pass through.' },
      { name: 'Silicone stopper', note: 'Withstands heat and chemicals better than rubber but costs more; used for hot work or strong solvents.' },
    ],
    alternatives: [
      'A ground-glass or PTFE stopper when using organic solvents that can attack rubber.',
      'A cork stopper for experiments without corrosive vapors; it is less elastic and more porous.',
    ],
    cautions: [
      'Never push dry glass tubing through a stopper, because friction snaps the tube and causes deep cuts to the hand.',
      'Do not seal a flask that is being heated or generating gas, because the rising pressure can pop the stopper or burst the flask.',
      'Organic solvents make rubber swell and strong oxidizing chemicals make it brittle, so avoid it where there is a lot of solvent vapor.',
    ],
    tips: [
      'Choose a bore slightly smaller than the tube and enlarge it with a cork borer, so the fit is tight.',
    ],
    specs: [
      { label: 'Stopper number', value: 'Given by the small-end and large-end diameters, for example 24 and 30 mm' },
      { label: 'Material', value: 'Natural rubber or silicone' },
    ],
    pairsWith: [
      { id: 'delivery-tube', why: 'A gas delivery tube passes through the stopper hole to lead gas out of the flask.' },
      { id: 'thistle-funnel', why: 'A thistle funnel passes through the stopper to add liquid to a closed flask.' },
      { id: 'erlenmeyer', why: 'An Erlenmeyer flask has a plain mouth that fits a rubber stopper.' },
      { id: 'test-tube', why: 'A test tube is closed with a rubber stopper when preparing gases.' },
    ],
  },

  'rubber-tubing': {
    summary:
      'Flexible tubing made of rubber or silicone, used to connect glass tube ends or gas, water and vacuum connections between pieces of apparatus.',
    uses: [
      'Carry cooling water into and out of a condenser.',
      'Connect a filter flask to a vacuum pump.',
      'Connect gas delivery tubes between flasks in a gas preparation setup.',
      'Connect a Bunsen burner to the gas tap.',
    ],
    howTo: [
      'Choose tubing whose inner diameter is slightly smaller than the outer diameter of the glass tube end or hose barb, so it grips tightly.',
      'Wet the end of the glass tube with water, protect your hand with a cloth, and push the rubber tubing up over the ridge.',
      'Secure the connection with wire or a clip if there is pressure or strong water flow.',
      'Use thick-walled tubing for vacuum and ordinary tubing for water and gas; check for leaks before use.',
    ],
    variants: [
      { name: 'Thin-walled rubber tubing', note: 'Used for water and gas at normal pressure; it collapses under vacuum.' },
      { name: 'Thick-walled rubber tubing (vacuum)', note: 'The thick wall keeps its shape under vacuum; used for filter flasks and pumps.' },
      { name: 'Silicone tubing', note: 'More inert and heat-resistant; used when cleanliness or heat resistance is needed.' },
    ],
    alternatives: [
      'Clear PVC tubing when heat and organic solvent resistance are not needed; it is cheap and the flow is easy to see.',
      'Tygon or PTFE tubing for corrosive chemicals that rubber cannot withstand.',
    ],
    cautions: [
      'Do not use thin-walled tubing for vacuum, because it collapses and blocks the suction line.',
      'Keep rubber tubing away from heat sources and flames, because it softens, melts or burns.',
      'Secure cooling-water tubing firmly, because a hose slipping off sends water onto electrical equipment.',
      'Replace tubing when it cracks or hardens, because gas or water leaks easily cause accidents.',
    ],
    tips: [
      'Dip the end of the tubing in warm water to soften it before pushing it onto a hose barb.',
    ],
    specs: [
      { label: 'Common inner diameters', value: '4, 6, 8, 10 mm' },
      { label: 'Material', value: 'Natural rubber, silicone or PVC' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Rubber tubing carries water into the lower arm and out of the upper arm.' },
      { id: 'filter-flask', why: 'Thick-walled tubing connects the filter flask side arm to the pump.' },
      { id: 'bunsen-burner', why: 'Rubber tubing connects the Bunsen burner to the gas supply.' },
      { id: 'delivery-tube', why: 'Rubber tubing joins sections of glass delivery tube together.' },
    ],
  },

  'gas-washing-bottle': {
    summary:
      'A glass bottle with a gas inlet tube dipping deep into the liquid and an outlet tube above it, used to wash, dry or absorb gases.',
    uses: [
      'Wash a gas with water or a solution to remove impurities such as HCl.',
      'Dry a gas with concentrated H₂SO₄.',
      'Absorb excess toxic gas into an alkaline or other suitable solution.',
      'Watch the gas flow rate from the bubbling, to adjust the flow.',
    ],
    howTo: [
      'Pour the washing liquid into the bottle, filling about one-third to one-half of the volume, so that the end of the long tube is fully submerged.',
      'Connect the long tube (submerged below the liquid surface) to the gas inlet and the short tube (above the liquid) to the outlet.',
      'Join the connections with rubber tubing and check that they are tight and the gas leaves as even bubbles.',
      'Adjust the gas flow so the bubbles rise slowly and steadily, and the liquid is not pushed back up the outlet tube.',
    ],
    variants: [
      { name: 'Drechsel type', note: 'The gas inlet tube has a fritted or flared end, which increases contact between gas and liquid.' },
      { name: 'Ground-joint head bottle', note: 'A one-piece ground-glass head seals better and avoids rubber stoppers when the gas is corrosive.' },
      { name: 'Bottle with fritted inlet', note: 'A sintered glass disc makes fine bubbles for more efficient absorption.' },
    ],
    alternatives: [
      'Use a U-tube filled with a solid desiccant such as CaCl₂ to dry gas when you do not want to use liquid acid.',
      'Use a test tube with a two-hole stopper as an improvised gas washing bottle for small experiments.',
    ],
    cautions: [
      'Connect the right way round: gas in through the long tube and out through the short tube; the other way round, liquid is forced out through the tube.',
      'When using concentrated H₂SO₄, wear goggles and gloves, and set up a safety trap so that if acid is sucked back it does not splash into another flask.',
      'Add an empty safety (suck-back) bottle between bottles when the gas flow may reverse.',
      'Work in a fume hood if the gas is toxic, such as Cl₂ or H₂S.',
    ],
    tips: [
      'Count the bubbles per second to estimate and adjust the gas flow rate.',
    ],
    specs: [
      { label: 'Common capacities', value: '100, 250, 500 mL' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'kipps-apparatus', why: 'Washes and dries the gas leaving a Kipp\'s apparatus.' },
      { id: 'delivery-tube', why: 'A gas delivery tube connects the gas generator to the washing bottle.' },
      { id: 'rubber-tubing', why: 'Rubber tubing connects the inlet and outlet of the bottle.' },
      { id: 'u-tube', why: 'A U-tube holding a solid desiccant gives further drying.' },
    ],
  },

  'u-tube': {
    summary:
      'A glass tube bent into a U shape with two straight arms, often with side arms; used to hold a solid desiccant or absorbent through which a gas stream passes.',
    uses: [
      'Dry a gas with a solid desiccant such as CaCl₂ or silica gel.',
      'Absorb CO₂ with soda lime or absorb water vapor in organic analysis.',
      'Serve as a simple liquid manometer when filled with water or mercury.',
      'Small-scale electrolysis between the two arms.',
    ],
    howTo: [
      'Pack a plug of glass wool at the bottom of each arm to hold the solid, then fill with a granular desiccant.',
      'Close each arm with a rubber stopper carrying a gas tube, or use a type with ground-glass stoppers.',
      'Connect the inlet to the gas generator and the outlet to the receiver, and check for leaks.',
      'Clamp the U-tube at its body to the stand so the gas passes through the solid slowly and evenly.',
    ],
    variants: [
      { name: 'U-tube without side arms', note: 'Used as a manometer or a simple electrolysis cell.' },
      { name: 'U-tube with side arms', note: 'The side arms carry gas in and out; used for desiccants in analysis.' },
      { name: 'U-tube with ground-glass stoppers', note: 'Seals better than rubber stoppers; used when the tube must be weighed in analysis.' },
    ],
    alternatives: [
      'A straight drying tube can be used instead when only a short bed of desiccant is needed.',
      'A gas washing bottle with concentrated H₂SO₄ dries gas better but requires care with the acid.',
    ],
    cautions: [
      'Do not pack too tightly, because the gas cannot pass and the rising pressure pops the stopper.',
      'Do not use CaCl₂ to dry NH₃, because NH₃ forms a complex with CaCl₂.',
      'Hold the tube by its body, not by the two arms, when filling, because the thin arms break easily.',
    ],
    tips: [
      'Use a medium-sized granular desiccant so gas flows through easily; fine powder can clog.',
    ],
    specs: [
      { label: 'Common arm heights', value: '100 to 200 mm' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'gas-washing-bottle', why: 'Connected after a gas washing bottle to dry the gas further with a solid desiccant.' },
      { id: 'delivery-tube', why: 'Gas delivery tubes connect to both ends of the U-tube.' },
      { id: 'rubber-stopper', why: 'Rubber stoppers close both ends and hold the tubes.' },
      { id: 'rubber-tubing', why: 'Rubber tubing connects the U-tube to other pieces in the setup.' },
    ],
  },

  'delivery-tube': {
    summary:
      'A bent glass tube pushed through a rubber stopper to lead gas from a reaction flask into a collecting vessel or another flask.',
    uses: [
      'Lead gas into a gas jar or an inverted test tube in a pneumatic trough.',
      'Connect the reaction flask to a gas washing bottle.',
      'Lead gas into a solution for a test, such as CO₂ into limewater.',
    ],
    howTo: [
      'Choose a tube that fits the stopper hole, and wet the tube and the hole with water or glycerol.',
      'Protect your hand with a cloth, hold the tube near the stopper and push it through with a gentle twisting motion until the end sticks out about 1–2 cm beyond the stopper.',
      'Fit the stopper into the reaction flask and lead the other end of the delivery tube into the collecting vessel or trough.',
      'Add rubber tubing to extend the line if needed, then check for leaks by warming the flask and watching for bubbles.',
    ],
    variants: [
      { name: 'Single-bend tube', note: 'Leads gas from the flask to the collecting vessel through a trough of water.' },
      { name: 'L- or Z-shaped tube', note: 'Allows heavier or lighter gases to be collected by displacement of air, depending on the direction of the tube.' },
      { name: 'Tube with a drawn-out tip', note: 'Used for blowing or dropwise testing, giving small even bubbles.' },
    ],
    alternatives: [
      'Use flexible rubber tubing connected directly to a hose barb when the flask already has a side arm.',
      'Use rigid plastic tubing when no glass tube is available, only for gases that are not hot or corrosive.',
    ],
    cautions: [
      'When using a trough of water, take the tube out of the water before you stop heating, because water sucked back into the hot flask can break it.',
      'Wet the tube and protect your hand with a cloth when pushing it through the stopper, because the tube snaps easily and causes deep cuts.',
      'Fire-polish the glass edges after cutting, because sharp edges cut hands and tear rubber tubing.',
      'Do not seal the system completely while gas is being generated; there must be an outlet for the gas.',
    ],
    tips: [
      'Keep the end of the tube about 1 cm below the water surface when collecting gas over water, so you can watch the bubbles.',
    ],
    specs: [
      { label: 'Common outer diameters', value: '6 to 8 mm' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'A rubber stopper with a hole holds the delivery tube and seals the flask mouth.' },
      { id: 'water-trough', why: 'A pneumatic trough collects gases of low solubility by displacing water.' },
      { id: 'gas-jar', why: 'A gas jar receives the gas from the delivery tube.' },
      { id: 'rubber-tubing', why: 'Rubber tubing flexibly joins lengths of delivery tube.' },
    ],
  },

  'kipps-apparatus': {
    summary:
      'A three-part glass apparatus for generating gases from a lump solid and a liquid at room temperature; it can be stopped by closing the tap so the acid is pushed away from the solid.',
    uses: [
      'Prepare H₂ from Zn with dilute acid.',
      'Prepare CO₂ from CaCO₃ with dilute HCl.',
      'Prepare H₂S from FeS with dilute HCl.',
      'Supply a steady gas flow that can be stopped or restarted at any time.',
    ],
    howTo: [
      'Put the lump solid (Zn, CaCO₃ or FeS) in the middle bulb, resting on a layer of glass wool or a support plate so it cannot fall into the bottom bulb.',
      'Close the tap and pour acid into the top funnel until the acid rises to touch the solid in the middle bulb.',
      'Open the tap and the gas produced flows out through the delivery tube; close the tap to stop, and the gas pushes the acid out of the middle bulb so the reaction ceases.',
      'Connect the outlet to a gas washing bottle or delivery tube, and check for leaks before use.',
      'For H₂, test its purity by collecting a test tube of gas and holding it near a flame, listening for the sound; ignite the gas only when it burns quietly.',
    ],
    variants: [
      { name: 'Capacity 250, 500, 1000 mL', note: 'Chosen according to the amount of gas needed; a large one suits long experiments.' },
      { name: 'Glass Kipp\'s apparatus', note: 'The most common type; the solid and the solution inside are clearly visible.' },
    ],
    alternatives: [
      'If no Kipp\'s apparatus is available, use an Erlenmeyer flask with a two-hole stopper and a thistle funnel or dropping funnel; the reaction cannot be stopped at once.',
      'Use a side-arm test tube with a rubber stopper for small amounts of gas in teaching experiments.',
    ],
    cautions: [
      'Test the purity of H₂ before igniting it, because mixtures of H₂ with air explode when lit.',
      'H₂S is highly toxic; work entirely inside a fume hood with an absorption bottle for excess gas, for example an alkaline solution.',
      'Do not use a powdered solid or a reaction that needs heating, because powder falls into the bottom bulb and the reaction cannot be stopped.',
      'Do not close the outlet while the tap is open, because the rising pressure can burst the glass.',
    ],
    tips: [
      'Use acid dilute enough for a steady reaction; acid that is too concentrated generates gas too fast and is hard to control.',
      'After use, drain out all the acid and wash the apparatus, so the solid is not attacked further.',
    ],
    specs: [
      { label: 'Common capacities', value: '250 to 1000 mL' },
      { label: 'Material', value: 'Borosilicate glass' },
    ],
    pairsWith: [
      { id: 'gas-washing-bottle', why: 'A gas washing bottle removes impurities such as acid vapor and dries the gas from a Kipp\'s apparatus.' },
      { id: 'delivery-tube', why: 'A delivery tube carries the gas to a gas jar or reaction flask.' },
      { id: 'rubber-tubing', why: 'Rubber tubing connects the Kipp\'s apparatus to other apparatus.' },
      { id: 'fume-hood', why: 'A fume hood gives protection when using toxic gases such as H₂S.' },
    ],
  },

  'hofmann-voltameter': {
    summary:
      'An assembly of three interconnected glass tubes with two electrodes at the bottom of the side tubes, used to electrolyze water and collect H₂ and O₂ separately to compare their volumes.',
    uses: [
      'Demonstrate the electrolysis of water into H₂ and O₂ in a 2 : 1 volume ratio.',
      'Collect the gas at each electrode separately to test with a splint.',
      'Teach Faraday\'s laws and electrode reactions.',
    ],
    howTo: [
      'Close the two stopcocks at the top of the side tubes, and pour water containing an electrolyte such as dilute H₂SO₄ or Na₂SO₄ into the middle tube until both side tubes are full.',
      'Open the top stopcocks so the water drives out all the air, then close them when the water level reaches the 0 mark.',
      'Connect the two electrodes to a DC supply, with the cathode on the tube collecting H₂ and the anode on the tube collecting O₂.',
      'Switch on and watch the bubbles in both tubes; the cathode tube collects twice the volume of gas as the anode tube.',
      'Switch off the power before opening the stopcocks; test H₂ with a burning splint near the opening and O₂ with a glowing splint.',
    ],
    variants: [
      { name: 'Platinum electrodes', note: 'Inert and give accurate results, but expensive.' },
      { name: 'Graphite or stainless steel electrodes', note: 'Cheaper, used for teaching experiments; may corrode slightly.' },
    ],
    alternatives: [
      'Use two inverted test tubes over a beaker of electrolyte with graphite electrodes to collect gas simply, without stopcocks.',
      'Use a ready-made plastic electrolysis kit with graduated tubes for the classroom.',
    ],
    cautions: [
      'Keep sparks and flames away from the tube holding H₂, because mixtures of H₂ with O₂ or air explode very easily.',
      'Use a dilute electrolyte and wear safety goggles, because acid or alkali can splash during electrolysis.',
      'Test the gas only in small amounts and in a ventilated place; do not fill a vessel with the gas and then ignite it.',
      'Set the power supply to a low voltage as instructed, because too high a current heats the cell and generates gas too fast.',
    ],
    tips: [
      'Add a few drops of dilute H₂SO₄ or use Na₂SO₄ so the water conducts well; pure water conducts poorly.',
    ],
    specs: [
      { label: 'Gas volume ratio', value: 'H₂ : O₂ = 2 : 1' },
      { label: 'Common tube volumes', value: '50 to 100 mL per tube' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'A DC power supply provides the current for electrolysis.' },
      { id: 'electrodes', why: 'Electrodes carry the current into the electrolyte solution.' },
      { id: 'connecting-wire', why: 'Connecting leads join the power supply to the electrodes.' },
      { id: 'safety-goggles', why: 'Safety goggles protect the eyes from splashing electrolyte.' },
    ],
  },

  'vacuum-pump': {
    summary:
      'A device that draws out air to reduce the pressure in a system, such as a diaphragm pump, rotary vane pump or water aspirator, used for vacuum filtration and vacuum distillation.',
    uses: [
      'Vacuum filtration through a Büchner funnel and filter flask.',
      'Vacuum distillation to lower the boiling point of heat-sensitive substances.',
      'Dry samples in a vacuum desiccator or on a vacuum line (Schlenk line).',
      'Vacuum evaporation in a rotary evaporator.',
    ],
    howTo: [
      'Connect the pump inlet to the filter flask or system with thick-walled rubber tubing, through a cold trap if needed to collect solvent vapor.',
      'Check that all joints are tight and use thick-walled glassware free of cracks or chips.',
      'Switch on the pump or open the water for the aspirator, watch the pressure fall, then carry out the filtration or distillation.',
      'When finished, pull the tubing off the filter flask to release the vacuum first, then switch off the pump or the water.',
    ],
    variants: [
      { name: 'Water aspirator (water-jet pump)', note: 'Cheap and attached to a water tap, sufficient for routine filtration; uses water and there is a risk of water sucking back.' },
      { name: 'Diaphragm pump', note: 'Oil-free and tolerant of solvent vapor; used for filtration and rotary evaporation.' },
      { name: 'Rotary vane pump (oil)', note: 'Reaches a deeper vacuum and needs a cold trap to protect the oil from solvent vapor.' },
    ],
    alternatives: [
      'If no pump is available, use gravity filtration through an ordinary funnel and fluted paper; it is slower but needs no vacuum.',
      'A large syringe connected to a small filter flask can serve as a hand pump for very small filtrations.',
    ],
    cautions: [
      'Release the vacuum before switching off the pump or water; otherwise water or pump oil is sucked back into the filter flask.',
      'Use only thick-walled glass vessels under vacuum; thin-walled vessels such as Erlenmeyer flasks can implode.',
      'Use a cold trap when drawing off solvent vapor, because the vapor damages the pump and escapes into the environment.',
      'Wear safety goggles when working with vacuum systems, because broken glass flies inward and then outward when a vessel implodes.',
    ],
    tips: [
      'Add a safety trap (empty bottle) between the filter flask and the aspirator to catch water that is sucked back.',
    ],
    specs: [
      { label: 'Water aspirator', value: 'Rough vacuum, limited by the vapor pressure of water' },
      { label: 'Diaphragm pump', value: 'Usually a few mbar to a few tens of mbar' },
    ],
    pairsWith: [
      { id: 'filter-flask', why: 'The filter flask has a suction side arm and connects directly to the pump.' },
      { id: 'buchner-funnel', why: 'A Büchner funnel fits on the filter flask for vacuum filtration.' },
      { id: 'rubber-tubing', why: 'Thick-walled rubber tubing connects the pump to the flask without collapsing.' },
      { id: 'receiver-adapter', why: 'A vacuum take-off adapter with a side arm connects the vacuum source in vacuum distillation.' },
      { id: 'manometer', why: 'A manometer measures the vacuum reached.' },
    ],
  },

  'bunsen-burner': {
    summary:
      'A gas burner with an upright tube and an adjustable air hole, giving a hot blue flame when the air hole is open and a bright yellow flame when it is closed.',
    uses: [
      'Heat solutions in test tubes or beakers that do not contain flammable solvents.',
      'Heat a crucible strongly or heat glass tubing for bending.',
      'Sterilize inoculating loops in a microbiology laboratory.',
      'Flame tests of metal salts.',
    ],
    howTo: [
      'Check that the gas hose is not cracked, connect it firmly to the gas tap and close the air hole at the base of the barrel before turning on the gas.',
      'Turn the gas tap on gently and light the gas at the top of the barrel with a match or lighter, giving a bright yellow flame.',
      'Slowly open the air hole until the flame turns blue with a sharply defined inner cone; the blue flame is hotter and produces less soot.',
      'Place the item to be heated on a tripod with a wire gauze, or hold a test tube with a holder in the hot part of the flame.',
      'When finished, close the gas tap and let the burner cool before putting it away.',
    ],
    variants: [
      { name: 'Bunsen burner', note: 'The air hole is adjusted with a rotating collar; the most common burner in laboratories with gas.' },
      { name: 'Meker or Teclu burner', note: 'Gives a broader, more evenly hot flame; used for high-temperature heating.' },
    ],
    alternatives: [
      'An alcohol lamp when there is no gas supply; the temperature is lower but it is simple and enough for small experiments.',
      'Use a hot plate stirrer or heating mantle when heating flammable solvents, which is safer than an open flame.',
    ],
    cautions: [
      'Never use an open flame to heat flammable solvents such as ether, ethanol or acetone; use a heating mantle, hot plate or water bath.',
      'Never leave a burner lit and unattended, because the blue flame is almost invisible and easy to overlook.',
      'Tie back long hair, roll up sleeves and keep the burner away from flammable materials to avoid fire.',
      'If the flame burns inside the tube (flashback), close the gas tap at once, let the burner cool, then relight with the air hole closed.',
    ],
    tips: [
      'Use the yellow flame for gentle warming and the blue flame for strong heating; the hottest region is just above the tip of the inner cone.',
    ],
    specs: [
      { label: 'Blue flame temperature', value: 'Can exceed 1000 °C in the hottest region' },
      { label: 'Fuel', value: 'Gas (propane, butane, natural gas)' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'A tripod supports the wire gauze and the item being heated above the flame.' },
      { id: 'wire-gauze', why: 'Wire gauze spreads the heat, so glass vessels are heated evenly.' },
      { id: 'test-tube-holder', why: 'A test tube holder holds the tube during heating without burning the hand.' },
      { id: 'rubber-tubing', why: 'Rubber tubing connects the Bunsen burner to the gas tap.' },
    ],
  },

  'alcohol-lamp': {
    summary:
      'A small glass or metal lamp with a wick dipped in alcohol, giving a moderately hot flame; commonly used in school labs where there is no gas supply.',
    uses: [
      'Gently heat a solution in a test tube or small beaker.',
      'Small-scale gas preparation experiments in school labs.',
      'Warm glass, or do simple flame-color tests.',
    ],
    howTo: [
      'Check that the lamp is cool and uncracked, the wick is dry and clean, and the lamp is filled with alcohol to about one-half to two-thirds of its capacity.',
      'Fill the lamp through a funnel only when it is out and cool, well away from any flame, and wipe up any spilled alcohol.',
      'Remove the cap, light the wick with a match or lighter, then adjust the wick height.',
      'Place the item to be heated on a stand or a tripod with a wire gauze (ceramic-centered), and keep it at a sensible distance from the flame.',
      'Put the lamp out by placing the cap over the flame; do not blow it out.',
    ],
    variants: [
      { name: 'Glass alcohol lamp', note: 'Common in school labs and the alcohol level is visible, but it breaks easily.' },
      { name: 'Metal alcohol lamp', note: 'More durable, often with a tight cap; check the alcohol level regularly.' },
    ],
    alternatives: [
      'A Bunsen burner when gas is available; the temperature is higher and steadier.',
      'A hot plate or hot plate stirrer is safer when heating for a long time or when a steady temperature is needed.',
    ],
    cautions: [
      'Never light this lamp by tilting it against another lit lamp, because the alcohol runs out and spreads the fire.',
      'Never add alcohol while the lamp is burning or still hot, because the alcohol ignites and causes severe burns.',
      'Do not heat flammable solvents with this lamp; use a hot water bath or heating mantle.',
      'Put it out with the cap, not by blowing, because blowing can push the flame into the lamp.',
    ],
    tips: [
      'Trim the wick flat and neat and keep it protruding about 5 mm, so the flame is steady and produces little soot.',
    ],
    specs: [
      { label: 'Fuel', value: 'Ethanol or denatured alcohol (methylated spirit)' },
      { label: 'Common capacities', value: '50 to 250 mL' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'A tripod holds the item being heated above the lamp.' },
      { id: 'wire-gauze', why: 'Wire gauze spreads the heat for glass vessels.' },
      { id: 'test-tube-holder', why: 'A test tube holder holds the tube during gentle heating.' },
      { id: 'test-tube', why: 'A test tube is the item most often heated with an alcohol lamp.' },
    ],
  },

  'hot-plate-stirrer': {
    summary:
      'An electric hot plate with a flat heating surface and a magnetic stirrer, which heats and stirs a solution at the same time with a stir bar; safer than an open flame.',
    uses: [
      'Heat and stir a solution in a beaker or Erlenmeyer flask.',
      'Heat an oil bath or sand bath to heat a round-bottom flask evenly.',
      'Dissolve solids quickly by stirring and warming at the same time.',
      'Stir at room temperature with the heating turned off.',
    ],
    howTo: [
      'Place the unit on a stable surface away from flammable materials, then plug it in.',
      'Put the stir bar in the vessel holding the liquid, then place the vessel in the center of the plate.',
      'Raise the stirring speed gradually until the stir bar spins smoothly, and only then raise the temperature.',
      'Set a temperature below the boiling point or flash point of the solvent, and monitor it with a thermometer.',
      'When finished, turn off the heating first, keep stirring for a while to cool evenly, then turn off the stirring and unplug.',
    ],
    variants: [
      { name: 'Ceramic top', note: 'Durable, easy to clean and chemical-resistant; widely used.' },
      { name: 'Aluminum top', note: 'Transfers heat quickly and is lighter, but is attacked by acids and alkalis.' },
      { name: 'With external temperature probe', note: 'Controls the temperature of the liquid with an immersed probe, which is more accurate than the plate temperature.' },
    ],
    alternatives: [
      'Use a water bath or oil bath on the hot plate to heat flammable solvents indirectly.',
      'When you only need stirring without heating, use a magnetic stirrer without a heated plate.',
    ],
    cautions: [
      'The plate stays hot after switching off; leave a warning sign and do not touch it until it has cooled.',
      'Do not heat low-flash-point solvents directly on a plate that glows red; use an oil or water bath and limit the temperature.',
      'Do not place a round-bottom glass flask directly on the plate without clamping it, because the flask tips over when the stir bar jumps.',
      'Do not let water or liquids spill into the unit, because of the risk of short circuit and electric shock.',
    ],
    tips: [
      'A vessel placed off-center makes the stir bar wobble; center the vessel on the plate so the stir bar spins evenly.',
    ],
    specs: [
      { label: 'Common maximum temperature', value: '300 to 500 °C depending on the model' },
      { label: 'Common stirring speed', value: '100 to 1500 rpm' },
    ],
    pairsWith: [
      { id: 'stir-bar', why: 'The stir bar spins in the magnetic field and stirs the liquid in the vessel.' },
      { id: 'beaker', why: 'A beaker is the usual vessel for heating and stirring.' },
      { id: 'water-bath', why: 'A water or oil bath gives safe indirect heating.' },
      { id: 'thermometer', why: 'A thermometer monitors the actual temperature of the liquid.' },
    ],
  },

  'heating-mantle': {
    summary:
      'A bowl-shaped heater with an electric resistance element, which fits snugly around a round-bottom flask and heats it evenly with no open flame; suitable for flammable solvents.',
    uses: [
      'Reflux flammable solvents in a round-bottom flask.',
      'Heat the distillation flask in simple and fractional distillation.',
      'Heat a Soxhlet extractor flask.',
      'Heat a large-volume reaction flask evenly.',
    ],
    howTo: [
      'Choose a mantle of the right size for the flask (for example 250 mL) so the flask fits snugly against the bottom.',
      'Place the mantle on a lab jack or a stable support, with the flask clamped separately to the stand and not resting entirely on the mantle.',
      'Connect the mantle to a power regulator (variable transformer or controller) and increase the power gradually.',
      'Watch the temperature or the boiling and adjust the power just enough for a steady reflux or distillation.',
      'When finished, reduce the power to zero, lower the mantle so the flask cools quickly, then unplug.',
    ],
    variants: [
      { name: 'Single-layer heating mantle', note: 'Common and fits snugly to a flask of the matching capacity.' },
      { name: 'Heating mantle with magnetic stirrer', note: 'Has a magnetic stirrer underneath the bowl to stir the solution while heating.' },
      { name: 'Mantles in several sizes', note: 'Used for flasks from 50 mL to several liters; choose the right size to avoid local overheating.' },
    ],
    alternatives: [
      'An oil or water bath on a hot plate stirrer; the temperature is steadier but it is slower and messier.',
      'A hot plate stirrer with an aluminum block with hemispherical wells for small round-bottom flasks.',
    ],
    cautions: [
      'Do not use a mantle with exposed heating wire or frayed fabric, because contact with solvent can cause a short circuit or fire.',
      'Do not let liquid spill into the mantle; if it does, disconnect the power and let it dry completely before use.',
      'Do not run the mantle with an empty flask or after the solvent has boiled away, because the overheated flask can crack.',
      'Do not connect it directly to mains voltage (for example 220 V) without a power regulator.',
    ],
    tips: [
      'Lower the mantle away from the flask to stop heating quickly, because the mantle holds heat for a long time after switching off.',
    ],
    specs: [
      { label: 'Common capacities', value: '50 mL to 5 L depending on the flask size' },
      { label: 'Common maximum temperature', value: 'About 400 °C depending on the model' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A round-bottom flask fits the well of the mantle for even heating.' },
      { id: 'allihn-condenser', why: 'An Allihn condenser refluxes solvent vapor when heating on a mantle.' },
      { id: 'lab-jack', why: 'A lab jack raises and lowers the mantle so heating can be stopped quickly.' },
      { id: 'boiling-chips', why: 'Boiling chips keep the solvent boiling smoothly in the heated flask.' },
    ],
  },

  'water-bath': {
    summary:
      'A tank of water that is heated and held at a set temperature, used for gentle indirect heating, with a maximum temperature close to 100 °C.',
    uses: [
      'Heat flammable solvents without an open flame.',
      'Hold samples at a steady temperature such as 37 °C or 60 °C.',
      'Gently evaporate solvent from a solution.',
      'Dissolve sparingly soluble solids in warm solvent.',
    ],
    howTo: [
      'Fill the bath with water to the marked level, about two-thirds of the depth, not too full.',
      'Plug it in, set the desired temperature and wait for the temperature to stabilize.',
      'Place the flask or test tubes in the bath, keeping the water level in the bath level with or above the liquid level in the vessel.',
      'Clamp the vessel or place it on a support so it does not tip over or touch the hot bottom.',
      'When finished, switch off, let it cool before emptying the water, and wipe the bath dry.',
    ],
    variants: [
      { name: 'Water bath with lid', note: 'Reduces evaporation and holds the temperature well; used for biology experiments.' },
      { name: 'Shaking water bath', note: 'Holds the temperature and shakes the sample at the same time; used in biochemistry.' },
      { name: 'Improvised water bath on a hot plate', note: 'A beaker of water heated on a hot plate; cheap but the temperature is hard to hold steady.' },
    ],
    alternatives: [
      'An oil bath for temperatures above 100 °C; take care because hot oil causes burns and can ignite.',
      'A heating mantle when a round-bottom flask must be heated to a higher temperature.',
    ],
    cautions: [
      'Do not use a water bath to heat substances that react with water, such as alkali metals, because water or steam makes the reaction flare up.',
      'Do not let the bath run out of water while plugged in, because the heating element burns out and the bath is ruined.',
      'Keep water away from live electrical parts; keep the plug and cable away from the bath.',
      'Wear heat-resistant gloves when taking hot flasks out, because steam causes burns.',
    ],
    tips: [
      'Cover the bath with a lid or floating plastic balls to reduce evaporation and keep the heat in.',
    ],
    specs: [
      { label: 'Common working temperature', value: 'Room temperature to nearly 100 °C' },
      { label: 'Temperature stability', value: 'About ±0.5 °C with an ordinary thermostatic bath' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'A beaker serves as a simple water bath on a hot plate.' },
      { id: 'hot-plate-stirrer', why: 'A hot plate stirrer heats an improvised water bath.' },
      { id: 'test-tube', why: 'Test tubes are dipped in the bath for gentle heating.' },
      { id: 'thermometer', why: 'A thermometer checks the actual temperature of the water.' },
    ],
  },

  tripod: {
    summary:
      'A three-legged metal stand with a ring on top, used to support a wire gauze or pipeclay triangle and the item being heated above a flame.',
    uses: [
      'Support a glass vessel on a wire gauze when heating with a Bunsen burner or alcohol lamp.',
      'Support a pipeclay triangle when heating a crucible.',
      'Support an evaporating dish in an evaporation experiment.',
    ],
    howTo: [
      'Place the tripod on a flat, solid bench, away from the edge and from flammable materials.',
      'Place the wire gauze or pipeclay triangle on the ring of the tripod.',
      'Place the vessel or crucible on the gauze or triangle, centering it.',
      'Position the burner under the tripod so that the flame reaches the gauze where it supports the vessel, and only then light it.',
    ],
    variants: [
      { name: 'Fixed tripod', note: 'Simple and durable; the fixed height suits an ordinary Bunsen burner.' },
      { name: 'Tripod with adjustable legs', note: 'Allows the height to be changed to suit the burner and the vessel.' },
    ],
    alternatives: [
      'Use a ring clamp on a retort stand, which is more flexible in height than a tripod.',
      'Use a hot plate or hot plate stirrer instead of a tripod when no flame is used.',
    ],
    cautions: [
      'Set the tripod on a level surface so it does not tip over when holding a vessel full of hot liquid.',
      'Do not load it with anything too heavy or too tall for the size of the tripod, because it tips easily.',
      'The tripod stays hot for a long time after heating; do not touch it with bare hands until it has cooled.',
    ],
    tips: [
      'If the burner sits too low, put a heat-resistant brick under the burner instead of raising the tripod too high.',
    ],
    specs: [
      { label: 'Material', value: 'Steel or cast iron with heat-resistant paint' },
      { label: 'Common height', value: 'About 18 to 25 cm' },
    ],
    pairsWith: [
      { id: 'wire-gauze', why: 'Wire gauze rests on the tripod to spread heat for glass vessels.' },
      { id: 'clay-triangle', why: 'A pipeclay triangle rests on the tripod to support a crucible.' },
      { id: 'bunsen-burner', why: 'A Bunsen burner is placed under the tripod for heating.' },
      { id: 'alcohol-lamp', why: 'An alcohol lamp is placed under the tripod for small experiments.' },
    ],
  },

  'wire-gauze': {
    summary:
      'A steel wire mesh with a ceramic center, placed on a tripod to spread heat evenly and protect the bottom of glass vessels from direct flame.',
    uses: [
      'Support a beaker or Erlenmeyer flask when heating with a Bunsen burner or alcohol lamp.',
      'Spread the heat and avoid local overheating at the bottom of the vessel.',
      'Heat non-flammable aqueous solutions more gently.',
    ],
    howTo: [
      'Set a tripod firmly on the bench and place the wire gauze on the ring of the tripod.',
      'Place a flat-bottomed vessel (beaker, Erlenmeyer flask) in the center of the gauze.',
      'Place the burner under the tripod, light it and adjust the flame to a moderate size.',
      'After use, let the gauze cool completely before putting it away.',
    ],
    variants: [
      { name: 'Gauze with ceramic center', note: 'The ceramic center spreads heat better; the common type.' },
      { name: 'Plain wire gauze', note: 'Cheaper, but rusts easily and can create hot spots on the bottom of the vessel.' },
    ],
    alternatives: [
      'A sand bath or water bath for more even heating.',
      'A hot plate or hot plate stirrer needs no wire gauze.',
    ],
    cautions: [
      'Do not use wire gauze to heat flammable solvents over an open flame; the solvent vapor can ignite.',
      'Do not use it with a round-bottom flask unless there is a support ring or cork ring, because the flask is unstable and rolls.',
      'Do not let a red-hot gauze touch water, because the ceramic center can crack.',
    ],
    tips: [
      'Replace the gauze when the ceramic center cracks or falls out, because the heat is then no longer even.',
    ],
    specs: [
      { label: 'Common sizes', value: '120 × 120 mm or 150 × 150 mm' },
      { label: 'Material', value: 'Steel wire mesh with a ceramic center' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'A tripod supports the wire gauze above the flame.' },
      { id: 'bunsen-burner', why: 'A Bunsen burner heats the gauze and the vessel on it.' },
      { id: 'beaker', why: 'A beaker is placed on the gauze for heating.' },
      { id: 'erlenmeyer', why: 'An Erlenmeyer flask is placed on the gauze for heating.' },
    ],
  },

  'clay-triangle': {
    summary:
      'A triangular frame of metal wire threaded with porcelain tubes, placed on a tripod to support a crucible when heating strongly.',
    uses: [
      'Support a porcelain crucible when heating a solid with a Bunsen burner.',
      'Heat a sample to constant mass in gravimetric analysis.',
      'Support an evaporating dish or small crucible during strong evaporation to dryness.',
    ],
    howTo: [
      'Set a tripod firmly on the bench and place the pipeclay triangle on the ring of the tripod.',
      'Place the crucible on the triangle, tilted slightly so vapors can escape or upright, depending on the experiment.',
      'Light the Bunsen burner, place the blue flame under the crucible and raise the heat gradually.',
      'When finished, turn off the burner and let the crucible cool completely on the triangle before lifting it with tongs.',
    ],
    variants: [
      { name: 'Triangle with porcelain tubes', note: 'The porcelain tubes insulate and withstand high temperatures; used for strong heating.' },
      { name: 'Small and large sizes', note: 'Chosen according to the crucible diameter; a small crucible needs a triangle with short sides.' },
    ],
    alternatives: [
      'Use a ring clamp or a wire gauze with a ceramic center for gentle heating or heating at low temperatures.',
      'Use a muffle furnace when a higher and steadier temperature than a Bunsen burner is needed.',
    ],
    cautions: [
      'The crucible must sit securely on the triangle, because a crucible falling when hot scatters hot material.',
      'Do not touch the triangle or a crucible that has just been heated; use heat-resistant crucible tongs.',
      'Do not let pieces of a cracked porcelain tube fall into the sample or the flame; replace the triangle when a tube breaks.',
    ],
    tips: [
      'Set the triangle so its three corners sit firmly on the ring of the tripod and cannot rotate during heating.',
    ],
    specs: [
      { label: 'Material', value: 'Steel or nickel-chromium wire with porcelain tubes' },
      { label: 'Common side length', value: 'About 5 to 10 cm' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'A tripod supports the pipeclay triangle above the flame.' },
      { id: 'crucible', why: 'A crucible sits on the pipeclay triangle for high-temperature heating.' },
      { id: 'crucible-tongs', why: 'Crucible tongs lift the hot crucible off the triangle.' },
      { id: 'bunsen-burner', why: 'A Bunsen burner gives a flame hot enough to heat the crucible strongly.' },
    ],
  },

  'stir-bar': {
    summary:
      'A small PTFE-coated bar with a magnetic core, placed in a vessel so that it spins with the field of a magnetic stirrer and stirs the liquid without a shaft.',
    uses: [
      'Stir a solution in a beaker or Erlenmeyer flask while dissolving or reacting.',
      'Stir evenly while heating or refluxing on a hot plate stirrer.',
      'Keep solids suspended in a slurry.',
      'Prevent mild bumping in a heated solution.',
    ],
    howTo: [
      'Choose a stir bar shorter than the inner diameter of the vessel base, usually about one-half to two-thirds of it.',
      'Drop the stir bar into the vessel (tilt the vessel so the bar slides down, to avoid cracking the bottom).',
      'Place the vessel in the center of the stirrer plate.',
      'Start stirring at a low speed and increase gradually until the stir bar spins steadily without jumping.',
      'After use, remove the stir bar with a retriever (magnetic rod) and wash it.',
    ],
    variants: [
      { name: 'Plain cylindrical', note: 'The most common; used for beakers and flat-bottomed flasks.' },
      { name: 'Oval or egg-shaped', note: 'Spins more steadily in round-bottom and concave-bottom flasks.' },
      { name: 'Cross-shaped or star-shaped', note: 'Stirs more vigorously and works well with thick slurries.' },
      { name: 'With pivot ring', note: 'The center ring helps the bar spin smoothly and reduces friction with the bottom.' },
    ],
    alternatives: [
      'Stir by hand with a stirring rod when no magnetic stirrer is available.',
      'Use an overhead (mechanical) stirrer when the liquid is viscous or the volume is large and a stir bar cannot turn.',
    ],
    cautions: [
      'Do not use a stir bar with reagents that attack PTFE, such as molten or dissolved alkali metals, because the PTFE coating is damaged.',
      'Do not start at high speed, because the bar decouples from the magnet and jumps, which can crack the bottom of a glass vessel.',
      'Do not use a stir bar in very viscous liquids or thick pastes, because the bar jams and stops.',
    ],
    tips: [
      'If the stir bar stalls, reduce the speed to zero and increase it again slowly so it picks up the magnetic field again.',
    ],
    specs: [
      { label: 'Material', value: 'PTFE-coated magnetic core' },
      { label: 'Common lengths', value: '10 to 50 mm' },
      { label: 'PTFE temperature limit', value: 'About 250 °C' },
    ],
    pairsWith: [
      { id: 'hot-plate-stirrer', why: 'The hot plate stirrer produces a rotating magnetic field that moves the stir bar.' },
      { id: 'beaker', why: 'A flat-bottomed beaker lets the stir bar spin steadily.' },
      { id: 'erlenmeyer', why: 'An Erlenmeyer flask is stirred with a stir bar when dissolving or titrating.' },
      { id: 'round-bottom-flask', why: 'A reaction round-bottom flask takes an egg-shaped stir bar when refluxing.' },
    ],
  },

  'boiling-chips': {
    summary:
      'Small porous granules (pumice, ceramic or glass) dropped into a liquid before heating to provide nucleation sites for vapor bubbles, so it boils smoothly and does not bump.',
    uses: [
      'Make a liquid boil smoothly in distillation.',
      'Prevent bumping when refluxing or heating a solvent in a flask.',
      'Use in place of a stir bar when no magnetic stirrer is available.',
    ],
    howTo: [
      'Drop a few boiling chips, usually 2 to 3 for a 100 mL flask, into the liquid while it is still cold.',
      'Assemble the distillation or reflux setup first, then start heating.',
      'If you have to stop heating, let the liquid cool completely and add fresh chips when you heat again.',
      'Do not reuse chips after use, because their pores have been filled with liquid.',
    ],
    variants: [
      { name: 'Pumice or porous ceramic granules', note: 'Cheap and common; used for non-corrosive liquids.' },
      { name: 'Glass or PTFE granules', note: 'More inert; used when contamination must be avoided or with strong chemicals.' },
      { name: 'Small pieces of broken porcelain', note: 'A makeshift substitute when no proper granules are available; less reliable.' },
    ],
    alternatives: [
      'Use a stir bar on a hot plate stirrer when stirring is possible; it works better and can be reused.',
      'Use a fine capillary bleeding air in during vacuum distillation, because boiling chips do not work under vacuum.',
    ],
    cautions: [
      'Add the chips before heating and never into a hot liquid, because a superheated liquid will suddenly boil over and spray out.',
      'If you forget the chips, stop heating and let the liquid cool completely before adding them, because adding them while hot is very dangerous.',
      'Do not use boiling chips in vacuum distillation, because the air in the pores is quickly drawn out and the chips stop working.',
    ],
    tips: [
      'Look for a steady stream of fine bubbles rising from the surface of the chips; it shows the liquid is boiling smoothly.',
    ],
    specs: [
      { label: 'Common materials', value: 'Pumice, porous ceramic, glass or PTFE' },
      { label: 'Suggested number', value: '2 to 3 chips for a flask of about 100 mL' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'A round-bottom flask is the usual vessel to which chips are added for distillation or reflux.' },
      { id: 'distilling-flask', why: 'A distilling flask needs chips so the liquid boils smoothly.' },
      { id: 'heating-mantle', why: 'A heating mantle supplies the heat, and the chips help the liquid boil evenly on this heat source.' },
      { id: 'liebig-condenser', why: 'A Liebig condenser serves simple distillation, where the chips help the distillation run smoothly.' },
    ],
  },
};
