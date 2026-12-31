import type { ApparatusTexts } from '../../types.ts';

export const physics: ApparatusTexts = {
  'power-supply': {
    summary:
      'A DC power supply has an adjustable output voltage and gives a steady supply to experimental circuits in place of batteries.',
    uses: [
      'Supply a variable voltage to investigate Ohm\'s law for a resistor or a lamp.',
      'Charge and discharge a capacitor through a resistor to plot the time curve.',
      'Supply current to a coil when making an electromagnet or investigating magnetic fields.',
      'Power an electrolysis cell or the electrodes in small electrochemical experiments.',
    ],
    howTo: [
      'Turn the voltage control to 0 V and switch the supply off before connecting any leads.',
      'Build the circuit with the switch open, connecting the positive (+) terminal to the positive side of the circuit and the negative (−) terminal to the negative side.',
      'Have the teacher or a lab partner check the circuit before you switch on.',
      'Close the switch, raise the voltage slowly to the value you need and watch the ammeter.',
      'When you have finished measuring, return the voltage to 0 V, open the switch, then switch off the supply and disconnect the leads.',
    ],
    variants: [
      { name: 'Fixed 3–12 V supply', note: 'Has fixed voltage steps; inexpensive and durable, suitable for basic classroom experiments.' },
      { name: 'Continuously variable supply', note: 'Has a voltage control and usually a current limit; use it when you need to investigate characteristic curves.' },
      { name: 'Step-down AC supply', note: 'Gives 6–12 V AC through a transformer, for electromagnetic induction experiments and the oscilloscope.' },
    ],
    alternatives: [
      'Use a battery or battery holder when you need a small, steady current and want no interference from the mains.',
      'Connect batteries in series for a higher voltage, but the voltage falls as the batteries run down.',
    ],
    cautions: [
      'Never use mains electricity directly in student experiments; use only a safe step-down supply of about 12–24 V or less.',
      'Never connect the two terminals directly with a lead; this short-circuits the supply, overheats the lead and damages the supply.',
      'Connect positive and negative correctly when the circuit contains an ammeter, a voltmeter or a polarized capacitor; wrong polarity can damage the components.',
      'Always start at a low voltage and increase it gradually, because a sudden high voltage can burn out a lamp or a resistor.',
    ],
    tips: [
      'If the supply has a current limit, set it low when trying out a new circuit to protect the components.',
      'Use red leads for positive and black leads for negative so the circuit is easy to check by eye.',
    ],
    specs: [
      { label: 'Typical output voltage', value: '0–12 V DC' },
      { label: 'Typical maximum output current', value: '1–3 A' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Connected in series to measure the current the supply delivers.' },
      { id: 'voltmeter', why: 'Connected in parallel to check the supply voltage and the voltage across each component.' },
      { id: 'switch', why: 'Makes and breaks the circuit safely so it can be checked before it is live.' },
      { id: 'rheostat', why: 'Adjusts the current or divides the voltage from a fixed supply.' },
      { id: 'connecting-wire', why: 'Connects the supply to the components of the circuit.' },
    ],
  },

  battery: {
    summary:
      'Cells in a battery holder are a small, portable DC source giving an almost constant voltage at low load current.',
    uses: [
      'Power a simple circuit of a lamp, a resistor and a switch.',
      'Power a coil when making an electromagnet or testing magnetic induction.',
      'Act as a quiet, low-noise source for capacitor charging and discharging experiments.',
      'Provide power for electrolysis or for home-made electrochemical cells.',
    ],
    howTo: [
      'Fit the cells in the holder the right way round, matching the (+) and (−) marks printed on it.',
      'With the switch open, connect the positive (+) and negative (−) terminals of the holder to the circuit with leads.',
      'Check the circuit, then close the switch to run the experiment.',
      'Open the switch as soon as you have taken the reading so the cells are not drained.',
      'Remove the cells from the holder when storing it for a long time to prevent leakage.',
    ],
    variants: [
      { name: '1.5 V cells (AA, D)', note: 'Common dry cells; connect 2–4 in series to get 3–6 V.' },
      { name: '9 V battery', note: 'Compact and enough voltage for many digital circuits, but its internal resistance is fairly high so the output current is small.' },
      { name: '6 V or 12 V lead-acid battery', note: 'Gives a large current and is rechargeable, but it is heavy and contains acid, so use it only under supervision.' },
    ],
    alternatives: [
      'Use a DC power supply when you need an adjustable voltage or a larger current.',
      'Use rechargeable NiMH cells if the experiment is repeated many times; their nominal voltage is slightly lower than alkaline cells.',
    ],
    cautions: [
      'Never connect the two terminals of a cell directly with a lead; the large short-circuit current heats the lead and the cell.',
      'Do not mix old and new cells, or different types, in the same holder; a weak cell is driven in reverse and may leak.',
      'Do not recharge ordinary dry cells and do not burn cells; they may leak or explode.',
      'Do not use a swollen or leaking cell; the electrolyte corrodes skin and meters.',
    ],
    tips: [
      'Measure the cell voltage under load, because the open-circuit voltage of a weak cell is higher than its real working voltage.',
    ],
    specs: [
      { label: 'Nominal voltage per AA/D cell', value: '1.5 V' },
      { label: 'Voltage of a rectangular battery', value: '9 V' },
    ],
    pairsWith: [
      { id: 'switch', why: 'Makes and breaks the circuit so the cells are not drained when you are not measuring.' },
      { id: 'bulb', why: 'A simple load for observing current and brightness.' },
      { id: 'resistor', why: 'Limits the current and forms a simple circuit for Ohm\'s law measurements.' },
      { id: 'multimeter', why: 'Measures the cell voltage and the current in the circuit.' },
    ],
  },

  ammeter: {
    summary:
      'An ammeter measures electric current. It is connected in series in the circuit and has a very small internal resistance.',
    uses: [
      'Measure the current through a resistor or a lamp to verify Ohm\'s law.',
      'Determine the current–voltage characteristic of a filament lamp or a diode.',
      'Measure the charging or discharging current of a capacitor over a short time.',
      'Check the current in each branch of a parallel circuit to verify Kirchhoff\'s current law.',
    ],
    howTo: [
      'Select the largest range, then use the adjusting screw to set the needle to zero if it is off.',
      'Break the circuit at the point you want to measure and connect the ammeter in series there.',
      'Connect the positive (+) terminal toward the positive terminal of the supply, so that current enters the (+) terminal and leaves by the (−) terminal.',
      'Check the circuit and close the switch, then step down the range until the needle deflects past half scale.',
      'Read the scale with your eye directly in front of the pointer, using the mirror under the needle to avoid parallax error.',
    ],
    variants: [
      { name: 'Analog ammeter (moving-coil)', note: 'Inexpensive and durable, read directly on the dial, and often has several ranges such as 0.6 A and 3 A.' },
      { name: 'Milliammeter', note: 'Ranges from a few milliamperes to a few hundred milliamperes, for small circuits.' },
      { name: 'Digital ammeter', note: 'Shows a numerical reading with high resolution; needs its own power supply or a battery.' },
    ],
    alternatives: [
      'Use a multimeter in current mode if you have no separate ammeter; remember to move the test lead to the A socket.',
      'Measure the potential difference across a known standard resistor and calculate the current from I = V/R, which avoids breaking the circuit.',
    ],
    cautions: [
      'Never connect an ammeter in parallel or directly across the terminals of a supply; its very low resistance causes a short circuit and burns it out.',
      'Connect with the correct polarity: current enters the (+) terminal; if reversed, the needle is thrown against the stop and may bend.',
      'Always start from the largest range, because a current beyond the range burns out the coil or damages the needle.',
      'Do not use a DC ammeter in an AC circuit; the needle only vibrates around zero and is easily damaged.',
    ],
    tips: [
      'Choose a range that gives about two-thirds deflection for the smallest relative error.',
      'Also note the value of the smallest scale division so you can work out the instrument uncertainty.',
    ],
    specs: [
      { label: 'Common ranges', value: '0–0.6 A and 0–3 A' },
      { label: 'Common accuracy class', value: '1.5 or 2.5' },
    ],
    pairsWith: [
      { id: 'voltmeter', why: 'Measures V and I together to calculate resistance or power.' },
      { id: 'power-supply', why: 'The supply can be adjusted to change the current being measured.' },
      { id: 'resistor', why: 'The component whose current is measured in an Ohm\'s law experiment.' },
      { id: 'rheostat', why: 'Adjusts the current to give many data points.' },
      { id: 'switch', why: 'Keeps the circuit open until it has been checked.' },
    ],
  },

  voltmeter: {
    summary:
      'A voltmeter measures the potential difference between two points. It is connected in parallel with the component being measured and has a very large internal resistance.',
    uses: [
      'Measure the potential difference across a resistor, a lamp or a coil.',
      'Measure the e.m.f. of a cell or supply in open circuit.',
      'Build a current–voltage characteristic together with an ammeter.',
      'Monitor the voltage across a capacitor as it charges or discharges.',
    ],
    howTo: [
      'Select the largest range; check the needle and set it to zero if necessary.',
      'Connect the voltmeter in parallel with the component to be measured, without breaking the circuit.',
      'Connect the positive (+) terminal toward the point at the higher potential and the negative (−) terminal toward the lower.',
      'Close the switch and step down the range until the needle deflects past half scale.',
      'Read the scale with your eye directly in front of the pointer and record the unit as well.',
    ],
    variants: [
      { name: 'DC voltmeter (analog)', note: 'Common ranges are 0–3 V and 0–15 V; read directly, and watch the polarity.' },
      { name: 'AC voltmeter', note: 'Measures the r.m.s. value of an AC voltage and is not polarized.' },
      { name: 'Digital voltmeter', note: 'Very large internal resistance (typically 10 MΩ), so it disturbs the circuit very little.' },
    ],
    alternatives: [
      'Use a multimeter in voltage mode, choosing DC or AC correctly.',
      'Use an oscilloscope to measure voltage when the signal changes quickly or you need to see the waveform.',
    ],
    cautions: [
      'Never connect a voltmeter in series in the circuit; its very large resistance makes the current almost zero and the reading wrong.',
      'Connect positive and negative correctly; if reversed, the needle is thrown against the stop and may bend.',
      'Start from the largest range, because a voltage beyond the range damages the meter movement.',
      'Do not use a DC voltmeter to measure AC or the reverse; the reading is wrong and the instrument may be damaged.',
    ],
    tips: [
      'When measuring a circuit with a large resistance, use a voltmeter whose internal resistance is much larger, so the error caused by connecting it in parallel is small.',
    ],
    specs: [
      { label: 'Common ranges', value: '0–3 V and 0–15 V' },
      { label: 'Internal resistance of a digital voltmeter', value: 'typically 10 MΩ' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Measures V and I at the same time to calculate resistance.' },
      { id: 'resistor', why: 'The component whose voltage is to be measured.' },
      { id: 'power-supply', why: 'Provides a variable voltage to investigate.' },
      { id: 'bulb', why: 'Measure the voltage across the lamp to plot its characteristic curve.' },
    ],
  },

  galvanometer: {
    summary:
      'A galvanometer is a very sensitive instrument for detecting very small currents or potential differences; it usually has a center-zero scale to show the direction of the current.',
    uses: [
      'Detect the induced current when a magnet is moved into or out of a coil.',
      'Determine the direction of the induced current and verify Lenz\'s law.',
      'Act as a null (zero-reading) indicator in a Wheatstone bridge.',
      'Detect small currents from home-made electrochemical cells or thermocouples.',
    ],
    howTo: [
      'Place the galvanometer horizontally and set the needle to the central zero if it is off.',
      'Connect the galvanometer in series in the circuit, usually with a large protective resistor for safety.',
      'When the circuit is newly built, keep the protective resistor at a large value, then reduce it gradually to increase the sensitivity.',
      'Watch which way the needle deflects: deflection toward a terminal shows that current is entering that terminal.',
      'Read the scale when the needle has settled, looking at it perpendicular to the dial.',
    ],
    variants: [
      { name: 'Moving-coil galvanometer', note: 'Center zero, sensitivity of a few tens of microamperes; used mainly in induction experiments.' },
      { name: 'Demonstration galvanometer', note: 'Large dial that can be seen from a distance; used when teaching a whole class.' },
      { name: 'Microammeter', note: 'Has zero at the end of the scale and is used to measure small currents quantitatively.' },
    ],
    alternatives: [
      'Use a multimeter on its microampere or millivolt range if you have no sensitive galvanometer.',
      'Use an oscilloscope or a computer-linked voltage sensor to observe very brief induced signals.',
    ],
    cautions: [
      'Never connect a galvanometer directly to a source such as a cell; the large current burns the coil or bends the needle.',
      'Always use a protective resistor when trying a new circuit, because the sensitivity is very high and even a small current can send the needle off scale.',
      'Avoid knocks or strong vibration, because the moving coil and suspension are easily damaged.',
      'Keep it away from strong magnets when not in use, because an external magnetic field deflects the needle and shifts the zero.',
    ],
    tips: [
      'The faster the magnet is moved, the larger the induced current and the clearer the deflection.',
      'Note whether the needle deflects left or right before reversing the poles, so you can compare current directions.',
    ],
    specs: [
      { label: 'Zero position', value: 'center of the dial (the type commonly used for induction)' },
    ],
    pairsWith: [
      { id: 'coil', why: 'Connected to a coil to detect the induced current.' },
      { id: 'bar-magnet', why: 'Moved into or out of the coil to induce an e.m.f.' },
      { id: 'resistor', why: 'A protective resistor in series to prevent too large a current.' },
      { id: 'connecting-wire', why: 'Connects the galvanometer to the coil and the measuring circuit.' },
    ],
  },

  multimeter: {
    summary:
      'A multimeter is a multi-purpose instrument that measures voltage, current and resistance, and usually has a continuity mode as well.',
    uses: [
      'Measure DC or AC voltage across the components of a circuit.',
      'Measure the current in a series circuit on the low ranges.',
      'Measure the resistance of a resistor, a wire or a coil once it is disconnected from the circuit.',
      'Test the continuity of leads, fuses and switches.',
    ],
    howTo: [
      'Plug the black lead into the COM socket and the red lead into the V/Ω socket (or the A socket when measuring current).',
      'Turn the dial to the right quantity (DC V, AC V, A, Ω) and choose the largest range if the meter is not autoranging.',
      'To measure voltage, connect in parallel with the component; to measure current, break the circuit and connect in series through the A socket.',
      'Read the value when it is steady, then reduce the range until you get the best resolution.',
      'After measuring current, move the red lead back to the V/Ω socket and set the dial to a voltage range or OFF.',
    ],
    variants: [
      { name: 'Digital multimeter (DMM)', note: 'Numerical display, high accuracy and a large input resistance on voltage ranges; the most common type today.' },
      { name: 'Analog multimeter (VOM)', note: 'The needle shows trends in a changing signal, but the input resistance is lower and it is less accurate to read.' },
      { name: 'Autoranging type', note: 'Selects the range automatically, convenient for beginners and reduces over-range errors.' },
    ],
    alternatives: [
      'Use a separate ammeter and voltmeter when you need to measure current and voltage at the same time.',
      'Use an oscilloscope when you need to see the waveform or frequency rather than just an average value.',
    ],
    cautions: [
      'Never measure resistance while the circuit is live; an external source spoils the result and may damage the meter.',
      'Never connect the leads in the A socket across a supply or in parallel with a component; this short-circuits the circuit and blows the fuse.',
      'Move the leads back to the V/Ω socket after measuring current; if you forget, the next voltage measurement will cause a short circuit.',
      'Do not measure a voltage above the maximum marked on the meter, and do not measure the mains unless you have been trained to do so.',
    ],
    tips: [
      'Touch the two leads together on the resistance range to check the meter and the leads before measuring.',
      'When measuring a small resistance, subtract the lead resistance you measured in the step above.',
    ],
    specs: [
      { label: 'Input resistance on V ranges (digital)', value: 'typically 10 MΩ' },
      { label: 'Common number of display digits', value: '3½ digits' },
    ],
    pairsWith: [
      { id: 'resistor', why: 'Check the resistance value once it is removed from the circuit.' },
      { id: 'power-supply', why: 'Measure the output voltage and the current drawn by the circuit.' },
      { id: 'connecting-wire', why: 'Test the continuity of leads.' },
      { id: 'battery', why: 'Measure the open-circuit voltage and the voltage under load to assess a cell.' },
      { id: 'capacitor', why: 'Monitor the voltage across the capacitor as it charges and discharges.' },
    ],
  },

  resistor: {
    summary:
      'A resistor is a component with a defined resistance, used to limit current, divide voltage or act as a load in a circuit.',
    uses: [
      'Investigate Ohm\'s law V = IR with a known value of R.',
      'Limit the current through an LED or a galvanometer.',
      'Act as a standard resistor to determine current from a potential difference.',
      'Connect in series and in parallel to verify the formulas for equivalent resistance.',
    ],
    howTo: [
      'Read the resistance from the color bands or the label on the body, and check it with a multimeter once it is removed from the circuit.',
      'Connect the resistor into the circuit with leads, with the switch open.',
      'Choose a resistor whose power rating is higher than the power it dissipates, P = I²R.',
      'Close the switch, measure the voltage in parallel and the current in series, then calculate R = V/I to check.',
    ],
    variants: [
      { name: '1/4 W carbon resistor', note: 'Small and inexpensive, for low-current circuits; tolerance is usually ±5%.' },
      { name: 'Wire-wound power resistor', note: 'Withstands higher power such as 5–10 W and gets hot in use.' },
      { name: 'Resistance box', note: 'Offers many values selected by plugs, convenient when investigating many values of R.' },
    ],
    alternatives: [
      'Use a rheostat set to a fixed value when you do not have a resistor of the exact value, and measure the value again with a multimeter.',
      'Combine available resistors in series or in parallel to make the value you need.',
    ],
    cautions: [
      'Do not let the current exceed the power rating; the resistor overheats, changes color or burns out.',
      'Do not touch a resistor that has just carried a large current, because its body can be very hot.',
      'Do not measure the resistance of a component that is still in a live circuit, because the result is wrong.',
      'Resistance changes with temperature, so take the reading soon after switching on to reduce the error from heating.',
    ],
    tips: [
      'Remember the color code black, brown, red, orange, yellow, green, blue, violet, gray, white for 0 to 9.',
    ],
    specs: [
      { label: 'Common power ratings', value: '1/4 W, 1/2 W, 1 W' },
      { label: 'Common tolerances', value: '±5% or ±1%' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Measures the current through the resistor.' },
      { id: 'voltmeter', why: 'Measures the voltage across the resistor.' },
      { id: 'power-supply', why: 'Supplies a variable voltage to investigate V against I.' },
      { id: 'capacitor', why: 'Forms an RC circuit with time constant τ = RC.' },
    ],
  },

  rheostat: {
    summary:
      'A slide rheostat has a resistance that varies as the slider C moves along the coil; it is used to adjust current or to divide voltage.',
    uses: [
      'Adjust the current in a circuit to get many data points.',
      'Act as the variable resistor in a circuit investigating the power of a lamp.',
      'Divide voltage (potentiometer) to supply a voltage that varies from 0 up to the supply value.',
      'Adjust the brightness of a lamp or the speed of a small motor in an experiment.',
    ],
    howTo: [
      'Read the total resistance and the rated current marked on the rheostat.',
      'To use it as a variable resistor, connect one end of the coil and the slider C into the circuit, for example terminals A and C.',
      'To use it as a potential divider, connect the two ends of the coil, A and B, across the supply and take the output voltage between one end and the slider C.',
      'Before closing the switch, set the slider to the position of maximum resistance (series connection) or zero output voltage (potential divider).',
      'Close the switch and move the slider slowly, watching the ammeter so you do not exceed the rated current.',
    ],
    variants: [
      { name: 'Wire-wound slide rheostat', note: 'Carries large currents of about 1–5 A, with resistance from a few ohms to a few hundred ohms; widely used in experiments.' },
      { name: 'Carbon rheostat (potentiometer)', note: 'Small, for small currents such as in electronic circuits, and usually rotary.' },
      { name: 'Decade resistance box', note: 'Selects exact values with dials but does not vary continuously.' },
    ],
    alternatives: [
      'Use a resistance box when you need an exact, repeatable value.',
      'Use a variable power supply when you only need to change the voltage and do not need a potential divider.',
    ],
    cautions: [
      'Do not let the current exceed the rating marked on the rheostat, because the coil overheats and the insulation may burn.',
      'Do not connect both fixed terminals A and B into the circuit as a variable resistor without using the slider, because the resistance is then constant.',
      'Set the maximum resistance before switching on to avoid too large a current at the start.',
      'In variable-resistor mode, connect the slider and only one end of the coil; connecting the slider and the other end at the same time short-circuits part of the coil.',
    ],
    tips: [
      'Move the slider with the circuit off and use a multimeter to confirm that you have wired it so that resistance increases and decreases in the direction you expect.',
      'Use a coarse and a fine rheostat in series to adjust the current more precisely.',
    ],
    specs: [
      { label: 'Common total resistance', value: '10 Ω, 20 Ω, 50 Ω, 100 Ω' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Monitors the current as the slider moves.' },
      { id: 'voltmeter', why: 'Measures the output voltage when used as a potential divider.' },
      { id: 'power-supply', why: 'The supply\'s current or voltage is adjusted through the rheostat.' },
      { id: 'bulb', why: 'Adjusts the brightness and lets you observe the power of the lamp.' },
      { id: 'switch', why: 'Closes the circuit after the rheostat has been set to a safe position.' },
    ],
  },

  switch: {
    summary:
      'A switch closes or opens an electric circuit to let current flow or to cut it off when required.',
    uses: [
      'Make and break the circuit so that it is live only after it has been checked.',
      'Control the current quickly in capacitor charging and discharging experiments or when switching a coil on and off.',
      'Switch individual branches of a parallel circuit on and off to compare ammeter readings.',
      'Cut off the supply immediately if a fault occurs during an experiment.',
    ],
    howTo: [
      'Check that the switch is open before connecting it into the circuit.',
      'Connect the switch in series with the supply and the rest of the circuit, usually close to the positive terminal of the supply.',
      'After the group has checked the circuit, close the switch to let the current flow.',
      'Take the readings quickly, then open the switch to avoid overheated leads or drained cells.',
    ],
    variants: [
      { name: 'Single switch (SPST)', note: 'Two terminals, making or breaking a single path; the most common type.' },
      { name: 'Changeover switch (SPDT)', note: 'Three terminals, switching the current between two branches; used for capacitor charge and discharge experiments.' },
      { name: 'Push button', note: 'Closes only while held down; handy for quick measurements that avoid heating the components.' },
    ],
    alternatives: [
      'If there is no switch, pull one lead out of its terminal to break the circuit, but switch off the supply first.',
      'Use the switch built into the power supply if it has one.',
    ],
    cautions: [
      'Never use a student switch on the mains; its insulation is inadequate and it can cause electric shock.',
      'Do not leave the switch closed for long when the circuit carries a large current, because the contacts and leads heat up.',
      'Choose a switch with a current rating larger than the current in the circuit, otherwise the contacts burn.',
      'Always open the switch when building or changing a circuit, because a live circuit can cause an accidental short circuit.',
    ],
    tips: [
      'Put the switch in the positive lead so that, when it is open, the whole circuit is disconnected from the positive terminal.',
    ],
    specs: [
      { label: 'Common voltage for student use', value: 'up to 24 V' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'Switches the current from the supply on and off in a controlled way.' },
      { id: 'battery', why: 'Breaks the circuit when not measuring to save the cells.' },
      { id: 'bulb', why: 'Turns the lamp on and off to observe the effects in the circuit.' },
      { id: 'capacitor', why: 'A changeover switch chooses charging or discharging of the capacitor.' },
      { id: 'connecting-wire', why: 'Connects the switch to the other components.' },
    ],
  },

  bulb: {
    summary:
      'A small filament lamp in a lampholder is a visible load in a circuit; it shows that current is flowing and its resistance varies with temperature.',
    uses: [
      'Observe the current in a closed circuit through the brightness of the lamp.',
      'Compare brightness when lamps are connected in series and in parallel.',
      'Plot the current–voltage characteristic of the filament, which is non-linear because it heats up.',
      'Investigate the power P = VI and the efficiency of a filament lamp.',
    ],
    howTo: [
      'Read the rating printed on the lamp, for example 6 V – 3 W, and choose a supply that does not exceed it.',
      'Screw the lamp firmly into the holder, then connect the two terminals of the holder into the circuit with the switch open.',
      'Set the supply to a low voltage, then close the switch.',
      'Raise the voltage gradually to the value you need and record V and I at each point.',
    ],
    variants: [
      { name: '2.5 V – 0.3 A lamp', note: 'Used with cells in low-current circuits; dim but bright enough to see.' },
      { name: '6 V – 3 W lamp', note: 'Used with a student supply; clearly bright, and its current–voltage graph is easy to investigate.' },
      { name: '12 V – 21 W lamp', note: 'Higher power, used as a load or a light source; it gets very hot, so take care.' },
    ],
    alternatives: [
      'Use an LED with a current-limiting resistor when you want a load that is more economical and cooler.',
      'Use a resistor as the load when you only need a linear relationship and do not need a lit lamp.',
    ],
    cautions: [
      'Do not apply a voltage above the rating, because the filament glows too brightly and breaks.',
      'Do not touch the lamp after it has been lit for a while, because the glass and holder are very hot.',
      'The filament\'s resistance when cold is much lower than when lit, so the switch-on current is larger than the steady current.',
      'Do not change a lamp while the circuit is live, because you may touch the terminals and cause a short circuit.',
    ],
    tips: [
      'Increase the voltage slowly and wait a few seconds at each point so the filament temperature settles.',
    ],
    specs: [
      { label: 'Common rating', value: '6 V – 3 W' },
      { label: 'Rating for battery supply', value: '2.5 V – 0.3 A' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Measures the current through the lamp to investigate its power.' },
      { id: 'voltmeter', why: 'Measures the voltage across the lamp.' },
      { id: 'rheostat', why: 'Adjusts the brightness and the operating point.' },
      { id: 'power-supply', why: 'Supplies a variable voltage to plot the graph.' },
      { id: 'switch', why: 'Turns the lamp on and off once the circuit has been checked.' },
    ],
  },

  capacitor: {
    summary:
      'A capacitor stores charge and electric-field energy between its two plates, characterized by its capacitance C.',
    uses: [
      'Investigate the charging and discharging of a capacitor through a resistor and measure the time constant τ = RC.',
      'Act as a filter, or block direct current in an AC circuit.',
      'Form an LC oscillating circuit with a coil for AC experiments.',
      'Act as a short-pulse source, for example in a flash, by storing energy and then discharging it quickly.',
    ],
    howTo: [
      'Read the capacitance and the rated voltage on the body of the capacitor, and choose a supply below the rated voltage.',
      'For an electrolytic capacitor, identify the positive (+) and negative (−) leads and connect them to the circuit with the correct polarity.',
      'Charge the capacitor through a resistor using a switch, and measure the voltage across it against time.',
      'Discharge the capacitor through a resistor after each use, and only then remove it from the circuit.',
    ],
    variants: [
      { name: 'Electrolytic capacitor', note: 'Large capacitance from μF to mF; it is polarized, so the positive and negative leads must be connected correctly.' },
      { name: 'Ceramic capacitor', note: 'Small capacitance, from pF to a few hundred nF; not polarized, used in high-frequency circuits.' },
      { name: 'Film capacitor', note: 'Capacitance from a few nF to a few μF; not polarized and very stable.' },
    ],
    alternatives: [
      'Use a supercapacitor when you need a very large capacitance for slow-discharge experiments, with a low rated voltage of about 2.7 V.',
      'Use a capacitance sensor or a data logger to plot the charge and discharge graph instead of reading by hand.',
    ],
    cautions: [
      'An electrolytic capacitor connected the wrong way round can overheat, swell or burst, so always check the polarity before switching on.',
      'Do not exceed the rated voltage marked on the capacitor, because the dielectric breaks down.',
      'Discharge the capacitor through a resistor before touching or removing it, because it stays charged after the supply is disconnected.',
      'Do not short a charged capacitor directly with a metal wire; the large instantaneous discharge current causes sparks and damages the capacitor.',
    ],
    tips: [
      'Use a large capacitance and a large resistance so that charging and discharging are slow enough to time with a stopwatch.',
    ],
    specs: [
      { label: 'Capacitance commonly used in experiments', value: '100 μF to 4,700 μF' },
      { label: 'Common rated voltages', value: '10 V, 16 V, 25 V' },
    ],
    pairsWith: [
      { id: 'resistor', why: 'Forms the RC circuit and sets the charging and discharging time constant.' },
      { id: 'voltmeter', why: 'Monitors the voltage across the capacitor as it charges and discharges.' },
      { id: 'power-supply', why: 'Supplies the charging voltage for the capacitor.' },
      { id: 'switch', why: 'Switches between charging and discharging.' },
      { id: 'coil', why: 'Combined with a coil to form an LC oscillating circuit.' },
    ],
  },

  coil: {
    summary:
      'A coil consists of many turns of continuous copper wire; it produces a magnetic field when carrying current and generates an e.m.f. when the magnetic flux changes.',
    uses: [
      'Investigate electromagnetic induction by moving a magnet into or out of the coil.',
      'Produce a uniform magnetic field inside a current-carrying solenoid and map the field lines with a compass.',
      'Make an electromagnet by placing a soft iron core inside the coil.',
      'Serve as the primary and secondary coils in transformer experiments.',
    ],
    howTo: [
      'Read the number of turns and the rated current marked on the coil.',
      'Connect the two ends of the coil into the circuit with leads, through a switch that is open.',
      'To investigate induction, connect the coil to a galvanometer and move a magnet into or out of the coil at different speeds.',
      'To produce a magnetic field, pass a small current through the coil and place a compass near it to see the direction of the field.',
    ],
    variants: [
      { name: '300-, 600- and 1,200-turn coils', note: 'A set of coils with different numbers of turns, used for transformers and for investigating turns ratios.' },
      { name: 'Coil with a U-shaped iron core', note: 'The magnetic iron core strengthens the field and links the flux between two coils.' },
      { name: 'Long solenoid', note: 'Many turns over a large length; the field inside is nearly uniform.' },
    ],
    alternatives: [
      'Use a permanent magnet in place of a coil when you only need a static field and no switching on and off.',
      'Wind enamel-insulated copper wire around a plastic tube yourself if no ready-made coil is available.',
    ],
    cautions: [
      'Do not exceed the rated current, because the coil heats quickly and the enamel insulation burns.',
      'Do not open the switch abruptly at a large current, because the self-induced e.m.f. produces sparks and may damage the switch.',
      'Do not connect a coil to the mains in student experiments; it is not safe.',
      'Keep a current-carrying coil away from watches and magnetic cards, because the field can damage them.',
    ],
    tips: [
      'Change the speed of the moving magnet and compare the galvanometer deflections to see that the e.m.f. depends on the rate of change of flux.',
    ],
    specs: [
      { label: 'Common numbers of turns', value: '300, 600, 1,200 turns' },
    ],
    pairsWith: [
      { id: 'galvanometer', why: 'Detects the induced current produced in the coil.' },
      { id: 'bar-magnet', why: 'Produces a changing flux when moved through the coil.' },
      { id: 'power-supply', why: 'Supplies the current that produces the magnetic field.' },
      { id: 'compass', why: 'Shows the direction and shape of the coil\'s magnetic field.' },
    ],
  },

  'bar-magnet': {
    summary:
      'A bar magnet is a bar of magnetic material with a north and a south pole; it produces the magnetic field used in magnetism experiments.',
    uses: [
      'Observe magnetic field lines with iron filings or a compass.',
      'Investigate attraction and repulsion between magnetic poles.',
      'Produce a changing magnetic flux through a coil to observe electromagnetic induction.',
      'Identify the north and south poles of a magnet whose poles are unknown.',
    ],
    howTo: [
      'Use a compass near the magnet to identify the poles: the end that attracts the north-seeking end of the compass needle is the magnet\'s south pole.',
      'Lay a sheet of paper over the magnet, sprinkle iron filings evenly and tap gently to show the field lines.',
      'For electromagnetic induction, move one pole into or out of a coil connected to a galvanometer.',
      'After use, store two magnets side by side with opposite poles together and soft iron bars across the ends to preserve their magnetism.',
    ],
    variants: [
      { name: 'Bar magnet', note: 'Poles at the two ends; used for basic field-line investigations.' },
      { name: 'U-shaped (horseshoe) magnet', note: 'The two poles are close together and make a strong, nearly uniform field in the gap.' },
      { name: 'Neodymium magnet', note: 'Very strong for its small size, but brittle, and it can pinch fingers, so handle it carefully.' },
    ],
    alternatives: [
      'Use a current-carrying coil as an electromagnet when you need to switch the field on and off or change its strength.',
      'Use a compass or a magnetic field sensor to investigate fields when no iron filings are available.',
    ],
    cautions: [
      'Avoid dropping or knocking the magnet, because a hard impact destroys its magnetism or shatters a brittle magnet.',
      'Keep it away from bank cards, watches and electronic devices, because the field can corrupt data.',
      'Do not let neodymium magnets come together at close range; they attract strongly and can pinch fingers and shatter.',
      'Do not heat a magnet, because high temperature destroys its magnetism.',
    ],
    tips: [
      'Tap the paper gently as you sprinkle the iron filings so the grains turn and line up along the field lines more clearly.',
    ],
    specs: [
      { label: 'Common length of a bar magnet', value: '10–15 cm' },
    ],
    pairsWith: [
      { id: 'compass', why: 'Identifies the poles and the direction of the field lines.' },
      { id: 'coil', why: 'Electromagnetic induction when the magnet moves through the coil.' },
      { id: 'galvanometer', why: 'Detects the induced current.' },
      { id: 'electroscope', why: 'Distinguishes magnetism from static electricity by comparing the two phenomena.' },
    ],
  },

  compass: {
    summary:
      'A compass is a small magnetic needle that turns freely and always lines up with the magnetic field where it is placed; it is used to find direction and to map magnetic field lines.',
    uses: [
      'Find the approximate geographic north–south direction in an experiment.',
      'Map the field lines around a bar magnet by marking the ends of the needle.',
      'Detect the magnetic field of a current-carrying wire (Oersted\'s experiment).',
      'Identify the poles of a magnet whose poles are unknown.',
    ],
    howTo: [
      'Place the compass on a flat bench, away from iron objects and other magnets, and wait for the needle to settle.',
      'To map a field line, place the compass near one pole of the magnet and mark a dot at each end of the needle.',
      'Move the compass so that the tail of the needle is over the dot you just marked, and repeat to build up a series of points.',
      'Join the points into a curve, with arrows pointing from the north pole of the magnet to the south pole.',
    ],
    variants: [
      { name: 'Needle compass', note: 'A magnetic needle turning on a pivot; sensitive enough for field-line plotting.' },
      { name: 'Liquid-filled compass', note: 'The needle is immersed in oil so it settles quickly; used outdoors.' },
      { name: 'Electronic compass', note: 'An electronic magnetic field sensor with a digital reading, used in data-logging experiments.' },
    ],
    alternatives: [
      'Sprinkle iron filings on paper to see the shape of the field lines quickly without plotting each point.',
      'Suspend a magnetized sewing needle on a thread if no compass is available.',
    ],
    cautions: [
      'Avoid placing it near iron objects, phones or current-carrying wires, because they deflect the needle from the true direction.',
      'Do not keep the compass near a strong magnet, because its polarity may be reversed.',
      'Wait until the needle stops swinging before recording the direction, because a swinging needle gives wrong results.',
      'Keep the compass level; if it is tilted the needle rubs and points inaccurately.',
    ],
    tips: [
      'Tap gently on the compass case so the needle frees itself from friction on the pivot and swings to the correct direction.',
    ],
    specs: [
      { label: 'North end of the needle', value: 'usually painted red or marked with an arrow' },
    ],
    pairsWith: [
      { id: 'bar-magnet', why: 'Map the magnetic field lines around the magnet.' },
      { id: 'coil', why: 'Observe the magnetic field of a current-carrying solenoid.' },
      { id: 'connecting-wire', why: 'A straight current-carrying wire placed near the compass shows the magnetic field around the wire.' },
      { id: 'power-supply', why: 'Supplies the current that produces the magnetic field to be observed.' },
    ],
  },

  'connecting-wire': {
    summary:
      'Connecting leads are lengths of insulated copper wire with banana plugs or crocodile clips at each end, used to connect the instruments in a circuit.',
    uses: [
      'Connect the supply, switch, ammeter, resistor and other components into a closed circuit.',
      'Connect meters into the circuit in series or in parallel.',
      'Act as the conductor in experiments on the magnetic field of a straight current.',
      'Connect electrodes to the supply in electrolysis experiments.',
    ],
    howTo: [
      'Before use, check that the insulation is not cracked and the connectors are not corroded.',
      'Choose red leads for the positive side and black or blue leads for the negative side so the circuit is easy to check.',
      'Push the banana plug into the socket and tighten it, or clip the crocodile clip onto the point to be connected.',
      'Keep the circuit tidy with no crossed leads, and connect in order from the positive terminal of the supply through the components back to the negative terminal.',
    ],
    variants: [
      { name: '4 mm banana-plug leads', note: 'Plug into 4 mm terminals; quick and secure, common in laboratories.' },
      { name: 'Crocodile-clip leads', note: 'Clip onto electrodes or bare wire ends; convenient but they slip easily when vibrated.' },
      { name: 'Stackable-plug leads', note: 'Allow another lead to be plugged into the same terminal when a branch is needed.' },
    ],
    alternatives: [
      'Use bare copper wire with stripped ends if you have no proper leads, twisted tightly onto the terminals.',
      'Use a breadboard for low-current circuits so that fewer long leads are needed.',
    ],
    cautions: [
      'Do not let two bare ends touch while the supply is on; this makes a short circuit and heats the wires.',
      'Choose leads of sufficient cross-section for large currents; if too thin they heat up and the insulation burns.',
      'Do not use leads with cracked insulation or exposed conductor, because of the risk of a short circuit and a mild electric shock.',
      'Pull a lead out by gripping the plug, not by tugging the wire, because a hidden break in the wire is hard to detect.',
    ],
    tips: [
      'Keep leads just long enough and tidy so it is easier to trace the fault when the circuit does not work.',
    ],
    specs: [
      { label: 'Banana plug diameter', value: '4 mm' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'Connects the supply into the circuit through the terminals.' },
      { id: 'switch', why: 'Connects the switch in series with the supply.' },
      { id: 'ammeter', why: 'Connects the ammeter in series in the branch to be measured.' },
      { id: 'multimeter', why: 'Leads with crocodile clips allow hands-free measurement when needed.' },
    ],
  },

  oscilloscope: {
    summary:
      'An oscilloscope displays voltage against time on a screen, showing the waveform, amplitude, period and frequency of a signal.',
    uses: [
      'Observe the waveform of an AC supply or a signal generator.',
      'Measure the amplitude and period and calculate the frequency of an electrical signal.',
      'Display the sound signal from a microphone when using a tuning fork or a loudspeaker.',
      'Observe the charging and discharging of a capacitor in an RC circuit.',
    ],
    howTo: [
      'Switch on, set the appropriate DC or AC coupling and set the zero trace at the center of the screen.',
      'Connect the probe to the Y channel and clip the ground lead (the black one) to the zero-potential point of the circuit.',
      'Set the VOLTS/DIV and TIME/DIV ranges so that at least one large cycle is visible.',
      'Adjust the trigger level so the waveform holds steady on the screen.',
      'Count the divisions on the vertical and horizontal axes and multiply by the range settings to find the amplitude and period.',
    ],
    variants: [
      { name: 'Digital storage oscilloscope (DSO)', note: 'Stores and displays waveforms accurately and has automatic measurements; the most common type now.' },
      { name: 'Analog oscilloscope', note: 'Uses a cathode-ray tube; the waveform is displayed continuously and moves smoothly.' },
      { name: 'Computer-linked (USB) oscilloscope', note: 'Compact and inexpensive, uses the computer screen and makes data easy to save.' },
    ],
    alternatives: [
      'Use software on a computer with a microphone when you only need to see a sound signal and have no oscilloscope.',
      'Use a multimeter to measure the r.m.s. value when you do not need to see the waveform.',
    ],
    cautions: [
      'The probe ground is connected to the oscilloscope\'s earth, so connect it only to the earth point of the circuit; otherwise it can cause a short circuit.',
      'Do not apply a voltage above the channel\'s maximum rating to the probe, because it can damage the input.',
      'Do not leave a bright stationary spot on an analog oscilloscope for long, because it can burn the phosphor.',
      'Do not measure the mains directly without a differential probe and proper instruction, because of the risk of serious electric shock.',
    ],
    tips: [
      'Use the CAL calibration output on the instrument to check the probe and the scales before measuring.',
      'Set the ranges so the waveform fills about one half to two thirds of the screen for more accurate reading.',
    ],
    specs: [
      { label: 'Common bandwidth in schools', value: '20–100 MHz' },
      { label: 'Common number of channels', value: '2 channels' },
    ],
    pairsWith: [
      { id: 'tuning-fork', why: 'Observe the sound waveform by picking up the tuning fork with a microphone.' },
      { id: 'power-supply', why: 'Observe the AC waveform of a step-down supply.' },
      { id: 'capacitor', why: 'Observe the charging and discharging curves of the capacitor.' },
      { id: 'resistor', why: 'Forms the RC circuit or serves as a standard resistor for voltage measurement.' },
      { id: 'connecting-wire', why: 'Connects the signal and ground to the oscilloscope.' },
    ],
  },

  electroscope: {
    summary:
      'An electroscope detects whether an object is charged, by means of two thin metal leaves that spread apart when they carry charge of the same sign.',
    uses: [
      'Check whether an object has been charged.',
      'Distinguish positive from negative charge by watching whether the leaves spread further or collapse.',
      'Demonstrate charging by friction, by contact and by induction.',
      'Compare the size of charges roughly from how far the two leaves spread.',
    ],
    howTo: [
      'Touch the cap with your hand to discharge any old charge; the two leaves must hang together.',
      'Rub a plastic or glass rod with a dry cloth and bring it close to the cap without touching: the leaves spread by induction and collapse again when the rod is moved away.',
      'Charging by contact: touch the rod to the cap and stroke it along, then take the rod away; the leaves stay spread, and the electroscope carries charge of the same sign as the rod.',
      'Charging by induction: hold the rod near the cap, touch the cap with a finger, take the finger away first and only then remove the rod; the electroscope carries charge of the opposite sign to the rod.',
      'To find the sign of the charge on an object, bring it near an electroscope charged with a known sign: if the leaves spread further, the object has the same sign; if they collapse, it has the opposite sign or is uncharged, so test further.',
    ],
    variants: [
      { name: 'Gold-leaf electroscope', note: 'Very thin gold leaf; very sensitive but tears easily.' },
      { name: 'Aluminum-leaf electroscope', note: 'More durable than gold leaf, moderately sensitive and common in schools.' },
      { name: 'Needle electroscope', note: 'A needle pivoting on a metal rod; the deflection is read on a scale.' },
    ],
    alternatives: [
      'Use scraps of paper or a light thread to detect charged objects roughly when you have no electroscope.',
      'Use a charge sensor connected to a computer to measure charge quantitatively.',
    ],
    cautions: [
      'Electrostatics experiments work poorly in humid weather, because charge leaks quickly through moist air.',
      'Do not touch the cap with a damp hand when you want to keep the charge, because the charge will leak away through you.',
      'Do not use the electroscope with a high-voltage source, because it can discharge and damage the metal leaves.',
      'Avoid drafts or air currents that make the leaves sway, because you will misread how far they spread.',
    ],
    tips: [
      'Use a hair dryer, or put the objects out to dry, before the experiment to reduce the effect of moisture.',
    ],
    specs: [
      { label: 'Number of metal leaves', value: '2 leaves (leaf type)' },
    ],
    pairsWith: [
      { id: 'glass-rod', why: 'A glass rod rubbed with silk becomes positively charged and is used as the test object.' },
      { id: 'connecting-wire', why: 'Earths the electroscope to discharge it before testing.' },
    ],
  },

  electrodes: {
    summary:
      'Electrodes are a pair of conducting rods (graphite, copper, zinc and so on) dipped into a solution to carry current into or out of an electrolyte.',
    uses: [
      'Serve as the electrodes in electrolysis of solutions such as CuSO₄.',
      'Make a simple electrochemical cell from a pair of different metals dipped in an electrolyte.',
      'Investigate the conductivity of different solutions.',
      'Electroplate metal onto small objects.',
    ],
    howTo: [
      'Clean the electrodes with fine sandpaper or distilled water and dry them.',
      'Fix the two electrodes in a holder or lid so that they are parallel and do not touch.',
      'Connect the electrodes to the supply with leads, positive (+) to the anode and negative (−) to the cathode.',
      'Dip the electrodes into the solution, close the switch and watch what happens at each electrode.',
      'After the experiment, open the switch first, then lift out the electrodes, rinse them and dry them.',
    ],
    variants: [
      { name: 'Graphite electrodes', note: 'Chemically inert, suitable for the electrolysis of many solutions.' },
      { name: 'Copper electrodes', note: 'Used for electrolysis of copper(II) sulfate solution or as the positive electrode of an electrochemical cell.' },
      { name: 'Zinc electrodes', note: 'Used as the negative electrode of a Daniell cell or a lemon cell.' },
    ],
    alternatives: [
      'Use iron nails or copper rods instead if you only need to show conduction, but the electrode may dissolve into the solution.',
      'Use the graphite core of a pencil as a temporary electrode for simple experiments.',
    ],
    cautions: [
      'Make sure the two electrodes do not touch in the solution, because this short-circuits the supply.',
      'Use only a low voltage, usually below 12 V, because the solution conducts and a high voltage is dangerous.',
      'Electrolysis of some solutions produces toxic gases such as Cl₂, so work in a well-ventilated place or use a fume hood.',
      'Avoid letting the lead clips touch the solution, because the clips corrode and distort the current.',
    ],
    tips: [
      'Keep the electrode spacing the same between runs so you can compare currents between solutions.',
    ],
    specs: [
      { label: 'Voltage commonly used for electrolysis in schools', value: '6–12 V DC' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'Supplies the direct current for electrolysis.' },
      { id: 'ammeter', why: 'Monitors the current through the solution.' },
      { id: 'beaker', why: 'Holds the electrolyte solution.' },
      { id: 'hofmann-voltameter', why: 'Collects the gases at the two electrodes during electrolysis of water.' },
      { id: 'connecting-wire', why: 'Connects the electrodes to the supply.' },
    ],
  },

  'pendulum-bob': {
    summary:
      'A pendulum bob is a small, dense, heavy object hung on a light inextensible string to make a simple pendulum for investigating oscillations.',
    uses: [
      'Measure the period of a simple pendulum and check T = 2π√(l/g).',
      'Determine the acceleration of free fall g at the place of the experiment.',
      'Investigate how the period depends on string length, bob mass and amplitude.',
      'Illustrate the conversion between potential and kinetic energy.',
    ],
    howTo: [
      'Tie the bob to a light inextensible string and hang the other end from a clamp fixed firmly in place.',
      'Measure the length l from the suspension point to the center of the bob, using a ruler and adding the radius of the bob.',
      'Pull the bob aside from its equilibrium position by a small angle of no more than 10° and release it gently, without pushing.',
      'Start the stopwatch as the bob passes the equilibrium position, count 10–20 oscillations, then divide to get the period T.',
      'Repeat with several different lengths and plot T² against l to find g.',
    ],
    variants: [
      { name: 'Metal sphere', note: 'Copper or steel; compact and little affected by air resistance.' },
      { name: 'Bob with a hook', note: 'Easy to hang and to change the mass; used to investigate the effect of mass.' },
      { name: 'Pendulum with a photogate', note: 'A photogate measures the period accurately in place of a stopwatch.' },
    ],
    alternatives: [
      'Tie a small heavy object such as a nut or a key to a thread if you have no standard bob.',
      'Use a photogate in place of a stopwatch to reduce human reaction-time error.',
    ],
    cautions: [
      'Keep the amplitude small (no more than 10°), because for larger angles the period depends on amplitude and the formula no longer holds.',
      'Hang the string with a fixed clamp, not a loose knot, because a loose suspension point changes the length during the swing.',
      'Release the bob gently so that it swings in one plane, and avoid a conical pendulum.',
      'Start counting as the bob passes the equilibrium position, because its speed is greatest there, so the timing is least affected by error.',
    ],
    tips: [
      'Time 20 oscillations and repeat 3 times, then take the average to reduce error.',
      'Choose a string about 1 m long, which gives a period of about 2 s that is easy to measure.',
    ],
    specs: [
      { label: 'Common string length', value: '50–100 cm' },
      { label: 'Permitted angular amplitude', value: 'no more than 10°' },
    ],
    pairsWith: [
      { id: 'stopwatch', why: 'Times many oscillations, then divide to get the period.' },
      { id: 'ruler', why: 'Measures the string length to the center of the bob.' },
      { id: 'retort-stand', why: 'Holds the suspension point fixed at a height.' },
      { id: 'photogate', why: 'Measures the period automatically and more accurately.' },
      { id: 'clamp', why: 'Grips the string at the suspension point so the length stays constant.' },
    ],
  },

  spring: {
    summary:
      'A helical spring is an elastic object that deforms when a force acts on it; it is used to investigate Hooke\'s law and simple harmonic motion.',
    uses: [
      'Verify Hooke\'s law F = kΔl and measure the spring constant k.',
      'Investigate the oscillations of a mass on a spring and the period T = 2π√(m/k).',
      'Connect springs in series and in parallel to find the equivalent spring constant.',
      'Serve as a simple force meter to compare small forces.',
    ],
    howTo: [
      'Hang the spring vertically from a stand and measure its natural length l₀ with no mass attached.',
      'Hang masses of known value one after another from the lower end and measure the corresponding length l.',
      'Wait until the spring is at rest before reading, then calculate the extension Δl = l − l₀ and the force F = mg.',
      'Plot F against Δl; the slope of the straight line is the spring constant k.',
      'To investigate oscillations, pull the mass down a small distance, release it and time 10–20 oscillations.',
    ],
    variants: [
      { name: 'Extension spring', note: 'The coils touch when unstretched; used for tension forces and hanging masses.' },
      { name: 'Compression spring', note: 'The coils are spaced apart and can take compressive forces, as in a shock absorber.' },
      { name: 'Springs of different stiffness', note: 'A set of springs, for example 20 N/m and 50 N/m, for comparing or combining.' },
    ],
    alternatives: [
      'Use a rubber band holding a small mass for a demonstration if you have no spring, but it does not follow Hooke\'s law exactly.',
      'Use a ready-made spring balance if you only need to measure force and not investigate the spring constant.',
    ],
    cautions: [
      'Do not stretch the spring beyond its elastic limit, because it will deform permanently and k will change.',
      'Hold the suspension point firmly and do not let the mass fall, because the spring recoils sharply if the mass jerks suddenly.',
      'Measure l at the same marked point on the spring, because measuring at different points gives the wrong Δl.',
      'Read the length when the mass is at rest, because a still-oscillating mass gives a wrong reading.',
    ],
    tips: [
      'Attach a small pointer to the lower end of the spring so the position is easier to read on the ruler.',
      'When calculating the period, add about one third of the spring\'s mass to the mass of the load for better accuracy.',
    ],
    specs: [
      { label: 'Spring constant commonly found in schools', value: '10–100 N/m' },
    ],
    pairsWith: [
      { id: 'slotted-masses', why: 'Hang masses of known value to produce the force.' },
      { id: 'ruler', why: 'Measures the length and extension of the spring.' },
      { id: 'retort-stand', why: 'Holds the suspension point fixed.' },
      { id: 'stopwatch', why: 'Measures the period of the mass on a spring.' },
      { id: 'spring-balance', why: 'Cross-checks the force measured with a spring balance.' },
    ],
  },

  'slotted-masses': {
    summary:
      'Slotted masses are metal masses of known value that stack on a hanger to provide the force or mass required.',
    uses: [
      'Hang from a spring to investigate Hooke\'s law.',
      'Provide a pulling force over a pulley in dynamics experiments.',
      'Balance a lever and investigate moments.',
      'Serve as a known mass when calibrating a spring balance.',
    ],
    howTo: [
      'Read the mass printed on each slotted mass, usually 10 g, 50 g or 100 g, and add the mass of the hanger.',
      'Stack the masses on the hanger, centered so the stack is balanced.',
      'Hook the hanger onto the spring, string or lever using its hook.',
      'Add or remove masses one at a time and record the total mass m, then calculate the weight W = mg with g ≈ 9.8 m/s².',
    ],
    variants: [
      { name: '10 g, 50 g and 100 g masses', note: 'Slotted so they stack on a hanger; suitable for soft springs and small forces.' },
      { name: 'Hooked masses', note: 'Have a hook built in, convenient for hanging directly from a spring or string.' },
      { name: 'Precision cylindrical masses', note: 'For analytical balances, with a very small mass tolerance; not used as heavy loads.' },
    ],
    alternatives: [
      'Use water bottles or sand bags weighed on an electronic balance if you have no standard masses.',
      'Use coins of known mass (checked on a balance) for very small forces.',
    ],
    cautions: [
      'Keep your feet out from under a hanging stack of masses, because a falling mass can cause injury or damage the bench.',
      'Do not overload so that the spring or string breaks, because the pieces that fly off are dangerous.',
      'Handle the masses with clean, dry hands, because sweat causes rust and changes the mass.',
      'Stack the masses with their slots turned in different directions, because with the slots aligned the masses slip off the hook easily.',
    ],
    tips: [
      'Place a piece of foam or a cloth underneath to cushion a falling mass.',
    ],
    specs: [
      { label: 'Common mass values', value: '10 g, 50 g, 100 g' },
      { label: 'Hanger', value: 'usually 50 g or 100 g' },
    ],
    pairsWith: [
      { id: 'spring', why: 'Hang masses on the spring to investigate the elastic force.' },
      { id: 'pulley', why: 'Provides a pulling force through a string over the pulley.' },
      { id: 'lever', why: 'Place masses on both sides to balance the moments.' },
      { id: 'dynamics-cart', why: 'A hanging mass pulls the trolley over a pulley.' },
      { id: 'balance', why: 'Checks the actual mass of the slotted masses.' },
    ],
  },

  pulley: {
    summary:
      'A pulley is a grooved wheel turning on an axle with a string passing over it, used to change the direction of a force or to reduce the effort needed.',
    uses: [
      'Change the direction of the pull from a hanging mass to the horizontal to pull a trolley.',
      'Investigate the Atwood machine to measure the acceleration of free fall.',
      'Illustrate the force advantage of a movable pulley.',
      'Calculate the work done and the efficiency of a pulley system.',
    ],
    howTo: [
      'Mount the pulley firmly on a stand or the edge of the bench, with the axle straight and the string running in the groove.',
      'Use a light, inextensible string, with one end tied to the mass and the other to the object to be pulled.',
      'Adjust the string to be parallel to the plane of motion of the trolley so the force is not skewed.',
      'Release the object from rest and measure the time or distance to calculate the acceleration.',
    ],
    variants: [
      { name: 'Fixed pulley', note: 'Only changes the direction of the force, not its size.' },
      { name: 'Movable pulley', note: 'Halves the effort but the string must be pulled twice as far.' },
      { name: 'Block and tackle', note: 'Combines fixed and movable pulleys to reduce the effort several times over.' },
    ],
    alternatives: [
      'Use a smooth round rod in place of a pulley to change the direction of the string, but the friction is greater.',
      'Use a lever to reduce the force when no pulley is available, with similar advantages and drawbacks regarding distance.',
    ],
    cautions: [
      'Check that the string does not slip out of the groove, because this ruins the experiment and may drop the load.',
      'Do not hang a load heavier than the stand can bear, because the stand may break or tip over.',
      'Keep fingers away from the pulley groove when it turns, because the string can trap them.',
      'Friction at the axle spoils the results, so the pulley should turn freely and, if necessary, can be oiled.',
    ],
    tips: [
      'Spin the pulley by hand to check that it runs smoothly before doing the experiment.',
    ],
    specs: [
      { label: 'Common pulley diameter', value: '3–6 cm' },
    ],
    pairsWith: [
      { id: 'slotted-masses', why: 'A mass hanging on the string provides the pulling force.' },
      { id: 'dynamics-cart', why: 'The trolley is pulled by a string over the pulley.' },
      { id: 'retort-stand', why: 'Holds the pulley at a height or at the edge of the bench.' },
      { id: 'clamp', why: 'Attaches the pulley to the stand rod.' },
      { id: 'stopwatch', why: 'Times the motion to calculate the acceleration.' },
    ],
  },

  'inclined-plane': {
    summary:
      'An inclined plane is a track or flat board set at an angle, used to investigate motion on a slope, friction and the resolution of forces.',
    uses: [
      'Measure the acceleration of a trolley or sliding object on an inclined plane.',
      'Determine the coefficient of sliding friction from the angle at which an object starts to slide.',
      'Resolve weight into components parallel and perpendicular to the plane.',
      'Show that an inclined plane reduces the force needed for lifting but increases the distance moved.',
    ],
    howTo: [
      'Rest one end of the inclined plane on a stand or a pile of books to get the angle you want.',
      'Measure the length l of the plane and the height h, and calculate sin α = h/l to find the angle.',
      'Place the trolley or object on the plane at a marked starting position and release it gently.',
      'Time the distance s with a stopwatch or photogate, then calculate the acceleration a = 2s/t².',
      'Repeat with several different angles and compare a with g sin α.',
    ],
    variants: [
      { name: 'Inclined track with scale', note: 'Has millimeter markings to read the distance directly.' },
      { name: 'Adjustable-angle inclined plane', note: 'Has a protractor scale and a lifting mechanism, so the angle changes quickly.' },
      { name: 'Air track', note: 'Almost frictionless, giving more accurate results on a level or inclined track.' },
    ],
    alternatives: [
      'Use a smooth flat board propped on a pile of books if you have no dedicated inclined plane.',
      'Use a motion sensor linked to a computer to plot motion graphs in place of timing by hand.',
    ],
    cautions: [
      'Secure the foot of the plane so that it does not slide when the object is released, because this can ruin the experiment and send things falling.',
      'Block the end of the slope with something soft, because a fast trolley can hit your hand or fall to the floor.',
      'Keep the angle small (below about 15–20°) so the motion is slow enough to time.',
      'Wipe dust from the slope, because dust changes the friction and spoils the results.',
    ],
    tips: [
      'Release the trolley by lifting the stop away, not by pushing, so the initial velocity is zero.',
    ],
    specs: [
      { label: 'Common length', value: '80–120 cm' },
    ],
    pairsWith: [
      { id: 'dynamics-cart', why: 'The object that moves down the inclined plane.' },
      { id: 'photogate', why: 'Measures the time and instantaneous velocity of the trolley at a point.' },
      { id: 'ruler', why: 'Measures the length and height to calculate the angle.' },
      { id: 'stopwatch', why: 'Times the motion when no photogate is available.' },
      { id: 'retort-stand', why: 'Holds the top of the slope at the height you want.' },
    ],
  },

  'dynamics-cart': {
    summary:
      'A dynamics trolley is a small cart running on nearly frictionless wheels, used as the moving object in one-dimensional dynamics experiments.',
    uses: [
      'Verify Newton\'s second law by changing the pulling force and the mass.',
      'Investigate uniformly accelerated motion on an inclined plane.',
      'Investigate collisions and conservation of momentum between two trolleys.',
      'Measure instantaneous velocity as the trolley passes a photogate with an interrupt card.',
    ],
    howTo: [
      'Place the trolley on a track or a flat bench, and check that the wheels turn freely and the track is level.',
      'Tie a string to the trolley and pass it over a pulley, with a mass hanging from the other end to pull the trolley.',
      'Fit the interrupt card to the trolley if you are using a photogate, and place the photogate at the measuring position.',
      'Release the trolley from rest and record the time or velocity, then change the hanging mass and repeat.',
    ],
    variants: [
      { name: 'Trolley with a spring plunger', note: 'Has a compressed spring that pops out; used in explosion and momentum conservation experiments.' },
      { name: 'Trolley with magnets or adhesive tape', note: 'Used for elastic collisions (repelling magnets) or inelastic ones (adhesive tape).' },
      { name: 'Trolley that can carry extra load', note: 'Has space for extra masses to change the total mass.' },
    ],
    alternatives: [
      'Slide a smooth wooden block over the bench if you have no trolley, but sliding friction is large and hard to account for.',
      'Use an air track if you need to remove friction almost completely.',
    ],
    cautions: [
      'Stop the end of the track, because a fast trolley can fall to the floor and be damaged or hurt a foot.',
      'Do not run the trolley on a rough bench, because the axles and wheels are easily damaged and the friction is uneven.',
      'Keep the string parallel to the track surface, because an angled string means the pull is not along the direction of motion.',
      'Do not use too large a hanging mass when the string passes over a pulley, because the trolley may jerk forward and crash at the end of the track.',
    ],
    tips: [
      'Compensate for friction by raising one end of the track slightly until a trolley given a gentle push keeps moving at constant speed.',
    ],
    specs: [
      { label: 'Common trolley mass', value: '0.5–1 kg' },
    ],
    pairsWith: [
      { id: 'inclined-plane', why: 'Provides a track that can be tilted.' },
      { id: 'pulley', why: 'Changes the direction of the string that pulls the trolley from the mass.' },
      { id: 'slotted-masses', why: 'Hanging masses provide the pulling force and change the mass.' },
      { id: 'photogate', why: 'Measures the instantaneous velocity of the trolley.' },
      { id: 'stopwatch', why: 'Times the motion when no photogate is available.' },
    ],
  },

  photogate: {
    summary:
      'A photogate detects when an object blocks an infrared beam and sends a signal to a digital timer, so that very short times can be measured.',
    uses: [
      'Measure the time an object takes to pass through the gate to calculate its instantaneous velocity.',
      'Measure the period of a simple pendulum more accurately than with a stopwatch.',
      'Measure the time of free fall to find g.',
      'Measure the velocity of a trolley before and after a collision.',
    ],
    howTo: [
      'Mount the photogate on a stand so that the horizontal beam is interrupted by the path of the object, and connect it to the digital timer.',
      'Choose the timer mode: blocking time, time between two gates or period.',
      'Fit an interrupt card of known width d to the moving object.',
      'Do a trial run through the gate and check that the timer registers the signal, then record the blocking time Δt.',
      'Calculate the average velocity through the gate as v = d/Δt.',
    ],
    variants: [
      { name: 'Single photogate', note: 'Measures blocking time or period; velocity is calculated using a card of known width.' },
      { name: 'Two photogates', note: 'Measures the time an object takes between two gates; used for average velocity and acceleration.' },
      { name: 'Photogate with digital timer', note: 'The timer displays the time directly to 1 ms or 0.1 ms.' },
    ],
    alternatives: [
      'Use a stopwatch if you have no photogate, but human reaction time causes an error of about 0.1–0.2 s.',
      'Use an ultrasonic motion sensor or video analysis to track the motion.',
    ],
    cautions: [
      'Align the gate so the object blocks the beam properly, because if it is off, the timer gets no signal or counts wrongly.',
      'Avoid strong light shining directly on the sensor, because it can cause interference.',
      'Do not look directly into the emitter if it is a bright LED, and do not drop the photogate onto a hard floor.',
      'The interrupt card must have an accurately measured width, because an error in width passes straight into the velocity error.',
    ],
    tips: [
      'Use a narrower card so that the average velocity is closer to the instantaneous velocity, provided the timer has enough resolution.',
    ],
    specs: [
      { label: 'Common time resolution', value: '1 ms or 0.1 ms' },
    ],
    pairsWith: [
      { id: 'dynamics-cart', why: 'The trolley carries an interrupt card through the photogate to measure its velocity.' },
      { id: 'pendulum-bob', why: 'Measures the pendulum period as the bob passes through the gate.' },
      { id: 'inclined-plane', why: 'Measures velocity at different positions on the slope.' },
      { id: 'retort-stand', why: 'Holds the photogate at the right height.' },
      { id: 'ruler', why: 'Measures the distance between two photogates.' },
    ],
  },

  lever: {
    summary:
      'A lever is a rigid bar that turns about a pivot, used to investigate the condition for equilibrium of moments and the mechanical advantage.',
    uses: [
      'Verify the condition for equilibrium F₁d₁ = F₂d₂.',
      'Determine an unknown mass by balancing it against a known mass.',
      'Illustrate the three classes of lever in everyday life.',
      'Find the center of gravity of a non-uniform bar.',
    ],
    howTo: [
      'Place the bar on the pivot at its middle and adjust it to be horizontal with nothing hung from it.',
      'Hang a known mass on one side at a distance d₁ from the pivot.',
      'Hang a mass on the other side and move it until the bar is horizontal again, then measure d₂.',
      'Record F₁, d₁, F₂ and d₂ and compare F₁d₁ with F₂d₂.',
    ],
    variants: [
      { name: 'First-class lever', note: 'The pivot is in the middle, like scissors or a balance beam.' },
      { name: 'Second-class lever', note: 'The load is between the pivot and the effort, like a wheelbarrow.' },
      { name: 'Third-class lever', note: 'The effort is between the pivot and the load, like tweezers.' },
    ],
    alternatives: [
      'Rest a long ruler on the edge of a pencil as a makeshift lever if you have no dedicated set.',
      'Use an electronic balance to measure the force at each end of the bar and check the moments indirectly.',
    ],
    cautions: [
      'Adjust the bar to be horizontal before hanging masses, because a tilted bar gives the wrong lever arm.',
      'Measure the lever arm from the pivot to the point of suspension, perpendicular to the line of the force.',
      'Do not hang too large a mass, because the bar may break or tip and drop the mass.',
      'Keep hands and feet out from under the hanging masses, because a falling mass can cause injury.',
    ],
    tips: [
      'Vary the distances and masses on both sides to collect many sets of data, then find the general rule.',
    ],
    specs: [
      { label: 'Common bar length', value: '50–100 cm' },
    ],
    pairsWith: [
      { id: 'slotted-masses', why: 'Masses hung on both sides produce the moments.' },
      { id: 'ruler', why: 'Measures the lever arm from the pivot.' },
      { id: 'retort-stand', why: 'Holds the pivot fixed.' },
      { id: 'spring-balance', why: 'Measures the pulling force at one end in place of a mass.' },
    ],
  },

  'optical-bench': {
    summary:
      'An optical bench is a graduated rail for mounting and sliding optical components such as a lamp, lenses and a screen along a single axis.',
    uses: [
      'Measure the focal length of a converging lens by finding the position that gives a sharp image.',
      'Investigate images formed by a lens at different object distances.',
      'Set up a two-lens system as a simple model of a telescope.',
      'Investigate diffraction and interference by mounting a laser, slits and a screen.',
    ],
    howTo: [
      'Place the optical bench on a flat, stable bench, away from outside light.',
      'Mount the components on sliding carriers in the order light source, object, lens, screen.',
      'Adjust the heights so the centers of all the components are at the same height and on one axis.',
      'Read the position of each component on the bench scale and calculate the distances between them.',
      'Move each component to get a sharp image on the screen, then record u and v.',
    ],
    variants: [
      { name: '1 m bench', note: 'Long enough for experiments with lenses of focal length about 10–20 cm.' },
      { name: '50 cm bench', note: 'Compact, for short-focal-length lenses or basic experiments.' },
      { name: 'Bench with triangular rail', note: 'The carriers fit snugly and keep the axis more stable than on a flat rail.' },
    ],
    alternatives: [
      'Use a long ruler on the bench as a makeshift rail and hold the lens with modeling clay if you have no optical bench.',
      'Use a board with an aluminum rail and home-made carriers to slide the components.',
    ],
    cautions: [
      'Align the centers of the components at the same height, because misalignment distorts the image and causes errors in the focal length.',
      'Tighten the locking screws of the carriers after adjusting, because if loose the components slip and the positions are wrong.',
      'Do not let strong light or a laser shine into the eyes when observing the image, especially when mirrors are present.',
      'Do not touch the lens surface, because fingerprints blur the image.',
    ],
    tips: [
      'Measure distances from the vertical mark on the carrier, not from the edge of the base, and read every component the same way.',
    ],
    specs: [
      { label: 'Common bench length', value: '50 cm and 100 cm' },
      { label: 'Smallest scale division', value: '1 mm' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'Mount a converging lens to investigate images.' },
      { id: 'light-source', why: 'The light source or illuminated object at the end of the bench.' },
      { id: 'screen', why: 'Catches the real image and lets you judge its sharpness.' },
      { id: 'laser', why: 'A source of a parallel beam for diffraction experiments.' },
      { id: 'diffraction-grating', why: 'Mounts on a sliding carrier to investigate diffraction.' },
    ],
  },

  'convex-lens': {
    summary:
      'A converging lens is thick in the middle and thin at the edge; it brings a parallel beam to a focus and forms a real or virtual image depending on the object position.',
    uses: [
      'Measure the focal length by forming a sharp image on a screen.',
      'Investigate the properties of real and virtual images formed by a lens.',
      'Act as a magnifying glass when the object is placed within the focal length.',
      'Combine with another lens to make a model telescope or microscope.',
    ],
    howTo: [
      'Mount the lens on a sliding carrier of the optical bench, with its center at the same height as the object and the screen.',
      'Place the illuminated object at a distance u greater than the focal length and move the screen until the image is sharp at a distance v.',
      'Measure u and v from the lens, then calculate f from 1/f = 1/u + 1/v.',
      'Repeat for several different values of u, then take the average of f.',
    ],
    variants: [
      { name: 'Short focal length (5–10 cm)', note: 'High magnification, used for magnifying glasses or objective lenses, but the image is prone to measurement error.' },
      { name: 'Medium focal length (15–20 cm)', note: 'Easy to measure on a 1 m optical bench; the type most often used in experiments.' },
      { name: 'Long focal length (50 cm or more)', note: 'Used as the objective of a telescope; needs a long optical bench.' },
    ],
    alternatives: [
      'Estimate the focal length quickly by focusing the image of a very distant object (such as a window outdoors) on a screen; the distance to the screen is approximately f.',
      'Use a glass of water, or a round-bottom flask filled with water, as a temporary converging lens if you have no lens.',
    ],
    cautions: [
      'Never use a lens to look at the sun, because the focused light burns the eye and can set paper or skin alight.',
      'Do not touch the lens surface, because fingerprints blur the image; hold it by the edge.',
      'Set the lens so its principal axis coincides with the axis of the bench, because misalignment distorts the image.',
      'Store the lens in a box with a soft lining, because the glass scratches and breaks easily.',
    ],
    tips: [
      'Find the position of the sharpest image by moving the screen back and forth around that position several times and taking the average.',
      'Use Bessel\'s method, with two lens positions that each give a sharp image, to reduce the error in measuring f.',
    ],
    specs: [
      { label: 'Common focal lengths', value: '10 cm, 15 cm, 20 cm' },
      { label: 'Common diameter', value: '4–5 cm' },
    ],
    pairsWith: [
      { id: 'optical-bench', why: 'Holds the lens, object and screen on one axis.' },
      { id: 'light-source', why: 'Provides the illuminated object to form an image.' },
      { id: 'screen', why: 'Catches the real image to measure the image distance.' },
      { id: 'concave-lens', why: 'Combine two lenses to change the combined focal length or to make a telescope.' },
      { id: 'ruler', why: 'Measures distances when the bench has no scale.' },
    ],
  },

  'concave-lens': {
    summary:
      'A diverging lens is thin in the middle and thick at the edge; it spreads a parallel beam apart and, used alone, always forms a virtual image smaller than the object.',
    uses: [
      'Illustrate a diverging beam and the virtual image formed by a diverging lens.',
      'Determine the focal length of a diverging lens by combining it with a converging lens.',
      'Adjust the combined focal length of a lens system.',
      'Model corrective lenses to explain how nearsightedness is corrected.',
    ],
    howTo: [
      'Mount the diverging lens on the optical bench in contact with a converging lens of known focal length f₁.',
      'Place the illuminated object and move the screen to get a sharp image from the two-lens system, then measure the focal length f of the combination.',
      'Calculate the focal length of the diverging lens from 1/f = 1/f₁ + 1/f₂, with f₂ negative.',
      'Alternatively, use a converging lens to form a real image that acts as a virtual object for the diverging lens, and measure v on the screen.',
    ],
    variants: [
      { name: 'Double concave', note: 'The most common form; symmetrical, with a negative focal length.' },
      { name: 'Plano-concave', note: 'One flat face and one concave face; easy to make, used for basic experiments.' },
      { name: 'Different focal lengths (−10 cm to −20 cm)', note: 'Choose a magnitude of focal length larger than that of the converging lens so that the combination is still converging.' },
    ],
    alternatives: [
      'Use a pair of eyeglasses for nearsightedness as a diverging lens for qualitative experiments when no kit is available.',
      'Use a convex mirror to observe a virtual image smaller than the object, similar to a diverging lens.',
    ],
    cautions: [
      'A diverging lens alone does not form a real image on a screen, so combine it with a converging lens to make measurements.',
      'Do not touch the lens surface, because fingerprints blur it; hold it by the edge.',
      'Avoid using it with a converging lens of focal length greater than |f₂|, because the system then becomes diverging and no image can be caught on a screen.',
      'Do not look at the sun through a lens, because the concentrated light can damage the eyes.',
    ],
    tips: [
      'Keep the distance between the two lenses as small as possible so that the thin-lens-in-contact formula gives more accurate results.',
    ],
    specs: [
      { label: 'Sign of the focal length', value: 'negative (f < 0)' },
      { label: 'Common focal lengths', value: '−10 cm to −20 cm' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'Combined to measure the focal length or to build an optical system.' },
      { id: 'optical-bench', why: 'Holds the lenses on a common axis.' },
      { id: 'screen', why: 'Catches the real image of the combined system.' },
      { id: 'light-source', why: 'The illuminated object for the lens system.' },
    ],
  },

  'light-source': {
    summary:
      'A ray box is an enclosed light source that emits a narrow beam or an illuminated object of a defined shape for ray-optics experiments.',
    uses: [
      'Provide an illuminated object (an arrow or the letter F) to investigate images formed by a lens.',
      'Provide a narrow beam to investigate reflection and refraction of light.',
      'Provide a parallel beam when placed at the focal point of a lens.',
      'Investigate the dispersion of white light by a prism.',
    ],
    howTo: [
      'Connect the lamp to a supply of the voltage that suits it, for example 12 V, with the switch open.',
      'Place the lamp at the end of the optical bench and adjust it so the beam runs along the axis of the bench.',
      'Choose the slit, mask or illuminated object to suit the experiment.',
      'Switch on the lamp in a dim room so the light spot is sharper.',
      'Switch off the lamp when not in use to avoid overheating and wearing out the bulb.',
    ],
    variants: [
      { name: 'Single-slit ray box', note: 'Emits a single narrow ray, for reflection and refraction on a board.' },
      { name: 'Multi-slit ray box', note: 'Emits 3 to 5 parallel rays, so converging or diverging beams are clearly visible.' },
      { name: 'Arrow-shaped illuminated object', note: 'Has a shaped label to show whether the image is inverted or upright.' },
    ],
    alternatives: [
      'Use a flashlight with a slit mask made from cardboard if you have no ray box.',
      'Use a laser pointer for a very narrow ray, but follow the laser safety rules.',
    ],
    cautions: [
      'The lamp becomes hot after being on for a while; do not touch the housing and do not let paper or plastic touch it.',
      'Do not look directly at the lit bulb, because the bright light dazzles and harms the eyes.',
      'Supply the correct rated voltage, because overvoltage burns out the bulb.',
      'Let the lamp cool before changing the bulb, and do not touch the bulb with bare hands, because fingerprints cause local overheating.',
    ],
    tips: [
      'Use a white paper background under the ray to follow the path of the light.',
    ],
    specs: [
      { label: 'Common voltage', value: '6 V or 12 V' },
      { label: 'Common power', value: '12–25 W' },
    ],
    pairsWith: [
      { id: 'optical-bench', why: 'Holds the lamp on the optical axis with the other components.' },
      { id: 'convex-lens', why: 'Forms an image of the illuminated object.' },
      { id: 'prism', why: 'Disperses the white beam.' },
      { id: 'glass-block', why: 'Investigate refraction through the glass block.' },
      { id: 'power-supply', why: 'Powers the lamp.' },
    ],
  },

  screen: {
    summary:
      'A screen is a flat, white, matte plate used to catch a real image or a light spot and to judge how sharp the image is.',
    uses: [
      'Catch the real image of an illuminated object formed by a lens to measure the image distance.',
      'Observe diffraction and interference fringes of light.',
      'Catch the spectrum dispersed by a prism.',
      'Act as a backdrop to show the path of light rays.',
    ],
    howTo: [
      'Mount the screen on a sliding carrier of the optical bench, with its face perpendicular to the axis.',
      'Adjust the height so the center of the screen lies on the axis of the optical system.',
      'Move the screen along the bench to the position where the image is brightest and sharpest.',
      'Read the screen position on the scale to calculate its distance from the lens.',
    ],
    variants: [
      { name: 'Matte white screen', note: 'Scatters light evenly so the image can be seen from many directions; the most widely used.' },
      { name: 'Screen with a square grid', note: 'The grid lets you measure the image size directly and calculate the magnification.' },
      { name: 'Translucent screen', note: 'Lets you view the image from behind the screen, convenient for whole-class viewing.' },
    ],
    alternatives: [
      'Stick a sheet of white paper onto stiff cardboard if you have no dedicated screen.',
      'Use a white wall for a large image, when the light is weak or the room is dark.',
    ],
    cautions: [
      'Set the screen perpendicular to the axis, because a tilted screen distorts the image and makes the sharpest point hard to find.',
      'Do not let a laser shine into the eyes when looking at the screen from the front, because the reflected beam can still cause harm.',
      'Do not let the screen get dusty or creased, because an uneven surface blurs the image.',
      'Judge the sharpest image by moving the screen back and forth; do not stop at the first position.',
    ],
    tips: [
      'Darken the room and use a white screen to increase contrast, which helps locate the sharp image position more accurately.',
    ],
    specs: [
      { label: 'Common size', value: 'about 10 × 10 cm' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'Catches the real image formed by the lens.' },
      { id: 'light-source', why: 'The illuminated object is projected onto the screen through the lens.' },
      { id: 'optical-bench', why: 'Supports the screen and lets it slide along the axis.' },
      { id: 'diffraction-grating', why: 'Observe the diffraction fringes on the screen.' },
      { id: 'laser', why: 'The laser spot on the screen lets you measure the fringe spacing.' },
    ],
  },

  prism: {
    summary:
      'A triangular glass prism deviates light on refraction and disperses white light into a band of colors.',
    uses: [
      'Disperse white light into a continuous spectrum from red to violet.',
      'Measure the angle of minimum deviation to determine the refractive index of glass.',
      'Observe total internal reflection inside the prism.',
      'Investigate the path of a ray refracted through two faces.',
    ],
    howTo: [
      'Place the prism on a sheet of white paper and draw around its outline.',
      'Direct a narrow beam at one side face of the prism, with an angle of incidence of about 40–60°.',
      'Mark two points on the incident ray and two on the emergent ray, then remove the prism and join the points to draw the ray path.',
      'Rotate the prism to find the position of smallest deviation and measure the angle of minimum deviation D.',
      'Calculate the refractive index from n = sin((A + D)/2) / sin(A/2), where A is the apex angle.',
    ],
    variants: [
      { name: 'Equilateral prism (A = 60°)', note: 'The most common type, used for dispersion and for measuring refractive index.' },
      { name: 'Right-angled isosceles prism (45°–90°–45°)', note: 'Used for total internal reflection, turning a ray through 90° or 180°.' },
      { name: 'Acrylic prism', note: 'Inexpensive and durable, with a refractive index of about 1.49, but scratches easily.' },
    ],
    alternatives: [
      'Use a glass of water, or a shallow tray of water with a tilted mirror, to make a dispersion rainbow.',
      'Use a CD or a diffraction grating to observe a spectrum when you have no prism.',
    ],
    cautions: [
      'Hold the prism by the two end faces and do not touch the optical surfaces, because fingerprints blur and scatter the light.',
      'Do not use a prism to look directly at the sun, because the concentrated light can harm the eyes.',
      'Store the prism in a box with a soft lining, because the edges chip and break easily.',
      'Use a narrow beam for measurements, because a wide beam makes the ray path unclear.',
    ],
    tips: [
      'Observe the emergent ray by looking through the other face of the prism rather than viewing the blurred light spots directly.',
    ],
    specs: [
      { label: 'Common apex angle', value: '60°' },
      { label: 'Typical refractive index of crown glass', value: 'about 1.5' },
    ],
    pairsWith: [
      { id: 'light-source', why: 'Provides the narrow beam directed at the prism.' },
      { id: 'screen', why: 'Catches the dispersed spectrum.' },
      { id: 'glass-block', why: 'Compare refraction through a glass block and through a prism.' },
      { id: 'laser', why: 'A monochromatic beam for accurate measurement of refractive index.' },
      { id: 'ruler', why: 'Measures the distances between points when drawing the rays.' },
    ],
  },

  'plane-mirror': {
    summary:
      'A plane mirror reflects light according to the law of reflection, forming a virtual image the same size as the object and symmetrical with it about the mirror surface.',
    uses: [
      'Verify the law of reflection: the angle of reflection equals the angle of incidence.',
      'Locate the virtual image in a plane mirror by the no-parallax method.',
      'Redirect a beam in an optical system.',
      'Observe the multiple images formed by two mirrors set at an angle.',
    ],
    howTo: [
      'Stand the mirror upright on a sheet of white paper and draw a line along the reflecting surface.',
      'Draw the normal perpendicular to the mirror surface at the point of incidence.',
      'Direct a narrow ray at the point of incidence and mark two points on the incident ray and two on the reflected ray.',
      'Remove the mirror, join the points to draw the rays and measure the angle of incidence i and the angle of reflection r with a protractor.',
      'Repeat for different angles of incidence and compare i with r.',
    ],
    variants: [
      { name: 'Plane mirror with a stand', note: 'Has a base so it stands upright, convenient for experiments on paper.' },
      { name: 'Back-silvered mirror', note: 'The silver layer is behind the glass, and the secondary image can confuse measurements.' },
      { name: 'Front-surface mirror', note: 'Reflects at the front surface, giving a clean image and more accurate measurements.' },
    ],
    alternatives: [
      'Use a shiny metal sheet such as flat aluminum foil if you have no mirror, though it reflects less well and wrinkles easily.',
      'Use a still water surface as a horizontal mirror to observe reflection.',
    ],
    cautions: [
      'Do not let a laser beam or strong light reflect into the eyes, because a mirror sends the beam in unintended directions.',
      'Hold the mirror by its edges, because touching its surface leaves fingerprints and scratches.',
      'Place the mirror exactly on the drawn line, because misplacement gives wrong angles.',
      'Take care with sharp or broken mirror edges, because they can cut your hand.',
    ],
    tips: [
      'Use a narrow, sharp beam and mark points far apart to draw the rays more accurately.',
    ],
    specs: [
      { label: 'Law of reflection', value: 'angle of reflection = angle of incidence' },
    ],
    pairsWith: [
      { id: 'light-source', why: 'A narrow beam directed at the mirror.' },
      { id: 'laser', why: 'A very thin ray that is easy to observe on reflection; take care over safety.' },
      { id: 'screen', why: 'Catches the reflected light spot.' },
      { id: 'ruler', why: 'Draws the normal and the rays.' },
    ],
  },

  'glass-block': {
    summary:
      'A glass block is a parallel-sided slab or a semicircular block, used to investigate refraction of light and to determine refractive index.',
    uses: [
      'Verify Snell\'s law n₁ sin i = n₂ sin r.',
      'Determine the refractive index of glass from a graph of sin i against sin r.',
      'Observe the lateral shift of the emergent ray through a parallel-sided slab.',
      'Find the critical angle for total internal reflection with a semicircular block.',
    ],
    howTo: [
      'Place the glass block on a sheet of white paper and draw around it.',
      'Direct a narrow ray at a face of the block at the chosen angle of incidence and mark two points on the incident ray.',
      'Mark two points on the emergent ray on the far side of the block.',
      'Remove the block, join the points, draw the normal and measure the angle of incidence i and the angle of refraction r.',
      'Calculate the refractive index n = sin i / sin r, and repeat for several angles, taking the average or plotting a graph.',
    ],
    variants: [
      { name: 'Parallel-sided slab', note: 'The emergent ray is parallel to the incident ray but displaced sideways; used for basic refraction investigations.' },
      { name: 'Semicircular block', note: 'A ray aimed at the center passes straight through the curved face, making the angle of refraction and the critical angle easy to measure.' },
      { name: 'Acrylic block', note: 'Inexpensive, with a refractive index of about 1.49; scratches more easily than glass.' },
    ],
    alternatives: [
      'Use a rectangular tank of water to observe refraction through water in place of glass.',
      'Use a prism to investigate refraction when a larger deviation is needed.',
    ],
    cautions: [
      'Hold the block by its side edges, because touching the optical surface leaves fingerprints that blur the ray.',
      'Set the block down gently, because the glass edges chip easily on impact.',
      'Do not aim a strong laser straight into the eyes beyond the block, because the emergent and reflected rays can still cause harm.',
      'Use a narrow beam and mark points far apart, because a wide beam makes the direction hard to determine.',
    ],
    tips: [
      'With a semicircular block, make the ray enter through the center of the flat face so that it always passes straight out of the curved face without being refracted a second time.',
    ],
    specs: [
      { label: 'Typical refractive index of crown glass', value: 'about 1.5' },
      { label: 'Typical refractive index of acrylic', value: 'about 1.49' },
    ],
    pairsWith: [
      { id: 'light-source', why: 'Provides the narrow beam directed at the block.' },
      { id: 'laser', why: 'A thin, sharp ray for measuring angles.' },
      { id: 'prism', why: 'Compare refraction with a prism.' },
      { id: 'ruler', why: 'Draws the normal and measures distances between points.' },
    ],
  },

  laser: {
    summary:
      'A laser pointer emits a monochromatic, parallel and very narrow beam, used for experiments in ray optics, diffraction and interference.',
    uses: [
      'Provide a narrow ray to investigate reflection and refraction.',
      'Shine through a grating or slit to observe diffraction fringes.',
      'Measure the wavelength of light from the fringe spacing.',
      'Provide a straight reference beam for aligning optical systems.',
    ],
    howTo: [
      'Read the laser class label on the body; school lasers are Class 2 or lower, with a power below 1 mW.',
      'Fix the laser on a stand or the optical bench, aim the beam along the axis of the experiment, and make sure it cannot shine at anyone.',
      'Place a beam stop at the end of the beam path to block the ray.',
      'Switch on the laser only when everything is ready and everyone knows the direction of the beam.',
      'Switch off the laser immediately after collecting data and remove the batteries when storing it.',
    ],
    variants: [
      { name: '650 nm red laser', note: 'Common and inexpensive, with a wavelength of about 630–680 nm; easy to see on a dark screen.' },
      { name: '532 nm green laser', note: 'The eye is more sensitive to it, so it looks brighter at the same power, but it costs more.' },
      { name: 'He–Ne laser', note: 'A very stable beam with a wavelength of 632.8 nm, used for precise experiments.' },
    ],
    alternatives: [
      'Use a ray box with a narrow slit if you have no laser or want to avoid the risk to eyes.',
      'Use an LED with a slit and a lens to make a nearly parallel beam for basic experiments.',
    ],
    cautions: [
      'Never look directly into a laser beam or shine it at anyone, because it can damage the retina.',
      'Watch out for reflections from shiny surfaces such as mirrors, metal and glass, because the reflected beam can still reach the eye.',
      'Do not use high-power lasers (Class 3 and above) in the classroom, because of the risk of eye damage and fire.',
      'Store the laser where children cannot reach it, because it is easy to shine it into eyes by accident.',
    ],
    tips: [
      'Keep the laser beam below eye level when seated, and block the beam path with dark cardboard.',
    ],
    specs: [
      { label: 'School laser class', value: 'Class 2, below 1 mW' },
      { label: 'Wavelength of a red laser', value: 'about 630–680 nm' },
    ],
    pairsWith: [
      { id: 'diffraction-grating', why: 'Produces diffraction fringes for measuring the wavelength.' },
      { id: 'screen', why: 'Catches the light spot and the fringes on a screen.' },
      { id: 'optical-bench', why: 'Holds the laser and the components in line.' },
      { id: 'plane-mirror', why: 'Redirects the laser beam; watch out for reflections.' },
      { id: 'glass-block', why: 'Investigate refraction with a very narrow ray.' },
    ],
  },

  'diffraction-grating': {
    summary:
      'A diffraction grating is a plate with very many equally spaced parallel slits that splits light into diffraction maxima, used to measure wavelength.',
    uses: [
      'Measure the wavelength of a laser or monochromatic light from the positions of the maxima.',
      'Analyze the spectrum of a lamp by observing the diffraction orders.',
      'Illustrate interference of light through many slits.',
      'Compare the diffraction of different colors.',
    ],
    howTo: [
      'Mount the grating perpendicular to the laser beam on the optical bench, with the grating lines vertical.',
      'Place the screen at a measured distance L from the grating, usually 1–2 m.',
      'Switch on the laser (mind the safety precautions) and measure the distance x from the central maximum to the maximum of order m.',
      'Calculate the angle θ from tan θ = x/L, then the wavelength λ = d sin θ / m, where d is the grating spacing.',
      'Repeat for several orders and take the average of λ.',
    ],
    variants: [
      { name: '300 lines/mm grating', note: 'Small diffraction angles and higher orders are easy to see; suitable when you want many orders.' },
      { name: '600 lines/mm grating', note: 'A balance between number of orders and angle; common in experiments.' },
      { name: '1,000 lines/mm grating', note: 'Wide angles and better separation of lines, but only a few orders are visible.' },
    ],
    alternatives: [
      'Use a CD or DVD as an approximate reflection grating to observe diffraction.',
      'Place a single hair in a laser beam to measure its thickness from the single-slit-type diffraction pattern.',
    ],
    cautions: [
      'Do not touch the grating surface, because fingerprints ruin the very fine lines and cannot be cleaned off.',
      'Set the grating perpendicular to the incident beam, because tilting invalidates the formulas used.',
      'A laser beam passing through a grating produces many extra rays, so shield your eyes from the rays and reflections.',
      'Measure x at a large enough distance so that the reading error is small compared with x.',
    ],
    tips: [
      'Measure the distance between two symmetric maxima on either side and halve it to avoid error in the position of the center.',
    ],
    specs: [
      { label: 'Common line densities', value: '300, 600, 1,000 lines/mm' },
      { label: 'Maximum condition', value: 'd sin θ = mλ' },
    ],
    pairsWith: [
      { id: 'laser', why: 'A parallel monochromatic source for clearly visible maxima.' },
      { id: 'screen', why: 'Catches the diffraction lines to measure their spacing.' },
      { id: 'optical-bench', why: 'Holds the grating and screen in line with the laser.' },
      { id: 'ruler', why: 'Measures the distances L and x.' },
    ],
  },

  calorimeter: {
    summary:
      'A calorimeter is an insulated vessel with a stirrer and a thermometer, used to measure heat exchanged in thermal experiments.',
    uses: [
      'Measure the specific heat capacity of a metal by the method of mixtures.',
      'Measure latent heat of vaporization or fusion in simple experiments.',
      'Measure the heat released or absorbed in dissolving and neutralization reactions.',
      'Measure the power of an electric heater by observing the rise in temperature.',
    ],
    howTo: [
      'Weigh the calorimeter vessel (with the stirrer), then pour in a known mass of water.',
      'Measure the initial temperature of the water after stirring gently.',
      'Drop in the object or substance to be measured (of known mass and temperature) and quickly put on the lid.',
      'Stir evenly and read the maximum or steady temperature, and record the final temperature.',
      'Apply the heat balance equation, including the heat capacity of the vessel and the stirrer.',
    ],
    variants: [
      { name: 'Double-walled metal calorimeter', note: 'An inner copper or aluminum vessel sits inside an outer one, with insulating air between them.' },
      { name: 'Polystyrene cup calorimeter', note: 'Two polystyrene cups nested together; inexpensive, and well insulated for basic experiments.' },
      { name: 'Calorimeter with a heating coil', note: 'Has a resistance wire inside, used to measure specific heat capacity by electrical heating.' },
    ],
    alternatives: [
      'Use two nested polystyrene cups with a lid as a simple calorimeter if you have no dedicated vessel.',
      'Use a small insulated flask for qualitative experiments when equipment is short.',
    ],
    cautions: [
      'Stir evenly before reading the temperature, because uneven temperature distribution spoils the result.',
      'Read the maximum or steady temperature, because reading too early or too late gives an error from heat loss.',
      'Include the heat capacity of the calorimeter vessel and the stirrer, because neglecting it shifts the result considerably.',
      'When using hot or boiling water, take care against scalds and do not drop hot objects in so that water splashes.',
    ],
    tips: [
      'Put on the lid quickly after dropping the object in to reduce heat loss to the surroundings.',
      'Choose an initial water temperature slightly below room temperature to compensate for the heat lost during the exchange.',
    ],
    specs: [
      { label: 'Specific heat capacity of water', value: 'about 4,200 J/(kg·K)' },
      { label: 'Common capacity', value: '100–250 mL' },
    ],
    pairsWith: [
      { id: 'thermometer', why: 'Measures the initial and final temperatures of the water.' },
      { id: 'balance', why: 'Weighs the water, the object and the vessel.' },
      { id: 'beaker', why: 'Heats the water or object before it is added.' },
      { id: 'stopwatch', why: 'Records time when monitoring temperature against time.' },
      { id: 'power-supply', why: 'Powers the heating coil in an electrical calorimeter.' },
    ],
  },

  'tuning-fork': {
    summary:
      'A tuning fork is a U-shaped metal bar that vibrates at a definite frequency when struck, producing a pure tone.',
    uses: [
      'Produce a sound of standard frequency to investigate sound.',
      'Observe resonance between two tuning forks of the same frequency.',
      'Measure the speed of sound using a resonating air column.',
      'Observe the sound waveform on an oscilloscope through a microphone.',
    ],
    howTo: [
      'Hold the tuning fork by the stem and strike one prong gently on a rubber pad or your knee.',
      'Hold the fork near your ear or a microphone to listen or record.',
      'To measure the speed of sound, hold the vibrating fork above the mouth of a resonance tube.',
      'Adjust the length of the air column until the sound is loudest, then measure the length and calculate v = 4fL (adding the end correction).',
      'Stop the vibration by lightly touching a prong when you have finished.',
    ],
    variants: [
      { name: '440 Hz tuning fork', note: 'Standard concert A, the most common; easy to hear and to compare.' },
      { name: '256 Hz or 512 Hz tuning fork', note: 'The note C, often used in school tuning-fork sets.' },
      { name: 'Tuning fork on a resonance box', note: 'Mounted on a wooden box open at one end to amplify the sound, for resonance experiments.' },
    ],
    alternatives: [
      'Use a pure-tone generator app on a phone, or an audio-frequency signal generator with a loudspeaker, if you have no tuning fork.',
      'Use a guitar or an organ pipe as the sound source when you only need a qualitative observation.',
    ],
    cautions: [
      'Strike the fork on a rubber pad or your knee, not on the edge of a hard bench, because that can shift the frequency or crack the fork.',
      'Do not strike too hard, because the prongs can deform and change the frequency.',
      'Do not touch the prongs while they are vibrating, because this damps the sound and can cause a numb, tingling feeling.',
      'Keep the tuning fork clean and dry, because rust changes the mass and the frequency.',
    ],
    tips: [
      'Press the stem of the vibrating fork against a bench top or a wooden box to make the sound louder through resonance.',
    ],
    specs: [
      { label: 'Common frequencies', value: '256 Hz, 440 Hz, 512 Hz' },
      { label: 'Speed of sound in air at 20 °C', value: 'about 343 m/s' },
    ],
    pairsWith: [
      { id: 'oscilloscope', why: 'Observe the waveform of the tuning fork through a microphone.' },
      { id: 'stopwatch', why: 'Times how long the sound takes to die away.' },
      { id: 'ruler', why: 'Measures the length of the air column at resonance.' },
      { id: 'graduated-cylinder', why: 'A tube of water gives a resonating air column of variable length.' },
    ],
  },
};
