import { SERVICE_CALL_FEE } from '@/lib/utils';
import type { ServiceContent } from '@/lib/data/serviceContent';

/**
 * Ovens and ranges in homes: freestanding and slide-in ranges (gas, electric, dual fuel),
 * single and double wall ovens. Burner, glass-top and induction faults live on the cooktop
 * page. Written 2026-12-07 against the oven / range / stove queries in Search Console
 * (Clients/H-Prime/SEO/gsc-oven-2026-12-07.stdout.txt). Every fact is sourced in
 * Clients/H-Prime/SEO/factcheck-oven-hub-2026-12-07.md (raw pages:
 * Clients/H-Prime/SEO/sources-2026-12-07/oven/).
 */
export const content: ServiceContent = {
  slug: 'oven',
  name: 'Oven',
  title: 'Oven Repair Denver | Gas & Electric Ranges, Wall Ovens',
  description:
    `Oven and range repair in Denver Metro: gas and electric ovens, wall and double ovens that won’t heat, run hot or show a code. ${SERVICE_CALL_FEE} service call.`,
  intro: [
    'From Denver and Aurora to Lakewood, Littleton, Centennial, Englewood, Highlands Ranch and Parker, H-Prime fixes the ovens people cook on every day. The work covers freestanding and slide-in ranges, whether gas, electric or dual fuel, as well as single and double wall ovens: an oven that will not heat, takes forever to preheat, burns one side of the tray, refuses to unlock after a self-clean or shows a code on the display.',
    `H-Prime is an independent repair company, not a manufacturer’s factory service. Every visit starts with a diagnosis for the ${SERVICE_CALL_FEE} service call, and you agree to the repair price before a part is ordered or replaced. When the schedule has room, the visit can happen the same day or the next.`,
  ],
  sections: [
    {
      id: 'what-we-fix',
      heading: 'Oven problems we repair, and where the diagnosis starts',
      paragraphs: [
        'A clear description of what the oven does helps narrow the likely parts before anyone opens the range. These are the symptoms a visit covers, and the parts each one points to:',
      ],
      bullets: [
        'A gas oven that will not heat: the igniter, the oven safety valve and the gas supply to the range. GE asks owners to turn the oven on, open the door and look for a red glow; no glow points at the igniter or the electrical parts that feed it.',
        'An electric oven that stays cold: the bake and broil elements, the power reaching the range and the control that switches the elements. GE says the bake element should glow red during Bake, and that one with a visible crack or break has to be replaced.',
        'An oven that runs hot or cold, or bakes unevenly: the temperature sensor, the door gasket, the calibration and the control. Some swing is built in: GE describes the temperature moving about 30 degrees above and below the setting as the oven cycles.',
        'A preheat that takes too long: GE gives 15 to 20 minutes as normal for gas ovens and electric ovens with a hidden bake element, 5 to 10 minutes for a visible element, and about 25 percent longer for an electric oven on a 208 volt supply instead of 240.',
        'A door that stays locked after a self-clean, or a self-clean that will not start: the door latch, its switch and the controls.',
        'A code on the display, a display that went dark, a convection fan that stopped or got loud, or a door that no longer closes flat.',
      ],
    },
    {
      id: 'gas-or-electric',
      heading: 'Gas, electric and dual fuel ovens: how each one works and fails',
      links: [{ href: '/services/cooktop-repair', label: 'Cooktop repair: burners, glass tops and induction' }],
      paragraphs: [
        'A gas oven needs electricity as much as gas. Its igniter has to heat up before the safety valve lets gas through to the burner, and GE explains that when the igniter switches off, the valve closes and the flame goes out. So a short wait after you press Bake is normal: the installation manual for Café gas ranges, made by GE Appliances, gives 30 to 60 seconds for the bake burner to light, LG describes its igniter glowing red for about 30 to 60 seconds, and a Whirlpool manual says the burner lights within 8 seconds but can take up to 50 to 60 seconds under some conditions. GE also lists a slight poof and a click as the gas cycles as normal sounds. A loud boom, or a door that pops open, is delayed ignition, and GE’s advice is to contact service.',
        'The same dependence on power explains outages. GE states that a gas oven cannot be used during a power outage and cannot be lit with a match, because the igniter and the gas valve need power to open, and that the oven will not resume cooking when the power comes back. The surface burners on top can still be lit by hand.',
        'An electric oven heats with a lower bake element and a broil element, and GE states that electric ranges need 240 or 208 volts to operate. GE notes that many ranges are connected to a double breaker, and that with only partial voltage the clock may still work while the burners do not heat properly. A lit display therefore does not prove the range is getting full power. GE lists dual fuel ranges among the ovens that run on a 240 volt supply, so their ovens get the same electrical checks.',
        'Problems with the burners on top, a cracked glass surface or an induction zone that will not heat are covered on our cooktop page.',
      ],
    },
    {
      id: 'error-codes',
      heading: 'Oven error codes: what the manufacturers say they mean',
      links: [
        { href: '/brands/ge-repair', label: 'GE repair' },
        { href: '/brands/frigidaire-repair', label: 'Frigidaire repair' },
        { href: '/brands/lg-repair', label: 'LG repair' },
        { href: '/brands/samsung-repair', label: 'Samsung repair' },
      ],
      paragraphs: [
        'A code is the most useful thing you can give the technician, but codes are not shared between brands: F10 is thermal runaway on a Frigidaire electric range and a door locking failure on an LG. Write down the code and the model number, then compare it with your own manual. A few examples from the manufacturers’ support pages:',
      ],
      bullets: [
        'GE: F1 and F7 usually mean a problem with the keypanel; F2 means the oven temperature went past a preset threshold; F3 and F4 usually mean the oven sensor needs to be replaced; F9 points at a failed component in the door lock circuit.',
        'Frigidaire electric ranges: F10 is thermal runaway, which Frigidaire describes as the oven detecting higher than normal temperatures; F30 points at an open probe and F31 at a shorted one; F90 to F94 are door lock problems.',
        'LG: F1 is an upper oven thermistor error, F9 an upper oven that is not heating properly, F10 a failure of the upper oven door locking system and F11 a communication error.',
        'Samsung: C-24 means the sensor saw the oven temperature rising faster than normal, C-F0 is a communication error between electronic parts, and -dE- or -dC- means the oven divider is not installed properly.',
      ],
    },
    {
      id: 'before-you-book',
      heading: 'Before you book: five checks worth a few minutes',
      paragraphs: [
        'A lock, a special mode or a tripped breaker can stop an oven without any part failing. None of the checks below needs tools or opening up the range:',
      ],
      bullets: [
        'Look for a lock or a special mode on the display. Whirlpool says Control Lock usually resets by holding the button for 3 seconds. A backwards C on a GE display means Sabbath mode, and tESt on a Samsung means demo mode, in which the oven does not heat.',
        'Check the breaker, and check both of them. Because many ranges are on a double breaker, GE says to turn both off and back on, and that switching off for one minute resets the electronic controls on a range or wall oven. If a code was showing, Samsung, LG and Frigidaire suggest a 30 second power cut, GE a minute or two. If the same code is back after that, book a diagnosis instead of resetting again.',
        'Do not take a working cooktop as proof that the oven gets gas. GE points out that with the lever on the range’s gas regulator turned off, the top burners still work but the oven does not. The gas side is for the technician to check.',
        'Judge the temperature by results, not by a cheap thermometer. A GE manual warns that inexpensive thermometers can vary by 20 to 40 degrees, and Samsung says oven thermometers should not be used for calibrating at all. If every recipe comes out under or over, GE and Samsung let you offset the oven by up to 35°F either way, and GE notes that this does not change the broil or self-clean temperatures.',
        'After a self-clean, wait for the oven to cool. Whirlpool says the door unlocks once the oven cools and that the last 30 minutes of the cycle are cooldown. If it stays locked after that, GE suggests disconnecting power for 30 seconds and warns never to force the latch.',
      ],
    },
    {
      id: 'safety',
      heading: 'When to stop: gas smell, carbon monoxide, foil and a range that can tip',
      paragraphs: [
        'A smell of gas is an emergency for the gas utility, not an appliance repair call. Xcel Energy tells its Colorado customers who suspect a leak to leave immediately and call 911, and after that to call Xcel at 800-895-2999. Xcel also asks people not to turn electrical switches on or off and not to use phones of any kind or garage door openers while leaving, since an electric spark can set off an explosion. The oven repair comes after the home has been declared safe.',
        'A gas oven burns fuel inside the kitchen, which is why carbon monoxide alarms matter. Denver Fire Department states it as a State of Colorado and City and County of Denver requirement that every residence with fuel-burning appliances or an attached garage has at least one UL-listed carbon monoxide alarm, with one within 15 feet of each bedroom door. Xcel asks for a call to 911 or to Xcel in a suspected carbon monoxide emergency.',
        'Foil is the other common mistake. GE and Whirlpool both warn never to cover the slots and holes in a gas oven bottom with aluminum foil, because the blocked air flow may cause carbon monoxide poisoning. For electric ovens, GE says foil on the oven bottom can trap heat or melt, damaging the oven and creating a shock or fire hazard, and that foil damage is not covered by the warranty.',
        'If the range has been pulled out for cleaning or a repair, check the anti-tip bracket before using it. Whirlpool and GE print the same warning: a child or an adult can tip the range and be killed, and the bracket has to be re-engaged whenever the range is moved. GE explains that the bracket protects the range when weight or force lands on an open oven door. The gas connector behind it is yours to maintain: Xcel says connectors inside the home are the owner’s responsibility and recommends having them inspected by a qualified professional, since some older uncoated brass connectors are more prone to failure and can leak.',
      ],
    },
    {
      id: 'denver-altitude',
      heading: 'Gas ovens at 5,280 feet: what the manuals say',
      paragraphs: [
        'Denver’s official elevation is exactly one mile, 5,280 feet, and gas range makers do not agree on what that means for an oven burner. Their installation manuals show how far apart they are:',
      ],
      bullets: [
        'The installation manual for Café gas ranges from GE Appliances calls for a high altitude kit only above 6,000 feet.',
        'A Whirlpool gas range manual and an Electrolux guide for a 30 inch free-standing gas range both reduce the burner ratings by 4 percent for every 1,000 feet above 2,000 feet.',
        'Thermador Pro Harmony gas ranges ship with a high altitude packet for use above 2,000 feet; it is not needed if the flames perform well, and Thermador requires a Certified Professional to make the adjustments during installation.',
        'Bosch certifies one free-standing gas range to 10,000 feet on natural gas without modifications, while the manual for its slide-in gas and dual fuel ranges says to contact customer service for use above 2,000 feet.',
      ],
    },
    {
      id: 'flame-check',
      heading: 'Reading the burner flame',
      paragraphs: [
        'Because the rule depends on the exact model, the flame is the quickest check in the field. The Café installation manual describes soft blue flames as normal on natural gas and yellow tips on the outer cones as normal only on propane, and says long, bright yellow flames are not normal. For propane ranges with yellow flames and soot, GE’s support page points to air flow, gas pressure, bad gas or orifices that need to be changed.',
        'That is why the diagnosis compares the oven flame with your range’s own installation manual before an igniter or a valve is blamed: an altitude or gas-type setting can look like a failed part.',
      ],
    },
    {
      id: 'brands',
      heading: 'Oven and range brands we repair',
      links: [
        { href: '/brands/thermador-repair', label: 'Thermador repair' },
        { href: '/brands/wolf-repair', label: 'Wolf repair' },
        { href: '/brands/electrolux-repair', label: 'Electrolux repair' },
        { href: '/brands/bosch-repair', label: 'Bosch repair' },
        { href: '/brands/whirlpool-repair', label: 'Whirlpool repair' },
      ],
      paragraphs: [
        'Ranges and wall ovens from GE, GE Profile, Café and Monogram, Whirlpool, KitchenAid, Maytag and JennAir, Frigidaire and Electrolux, Samsung, LG, Bosch, Thermador, Wolf, Viking, Miele, Fisher & Paykel and Dacor: gas, electric and dual fuel, freestanding, slide-in and built in.',
        'If the oven is still under the manufacturer’s warranty, read the terms before booking an independent repair. Samsung is a clear example: its gas range manual gives one year of parts and labor and says warranty service can only be performed by a Samsung-authorized service center, and that unauthorized service voids the warranty.',
      ],
    },
    {
      id: 'repair-or-replace',
      heading: 'Repair or replace an oven',
      paragraphs: [
        'Igniters, bake and broil elements, temperature sensors, door gaskets, latches, relays and control boards are separate parts. GE’s own support pages call for replacing a cracked bake element, a failed oven sensor or a faulty keypanel, and GE notes that a failed element usually just opens the circuit and stops heating, and recommends not using the oven until it is replaced.',
        'Age is the other half of the decision. A 2021 report hosted by the National Association of Home Builders, citing NAHB’s 2007 study of the life expectancy of home components, lists 15 years for a gas range and 13 for an electric range. A younger range with one failed part is a strong case for repair; an older one that needs a control board is a closer call. Either way the quote comes before any work, which leaves you time to compare it with the price of a new range.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What does an oven repair cost in Denver?',
      a: `The visit starts with a ${SERVICE_CALL_FEE} service call for the diagnosis; the repair price comes next, and nothing is replaced until you approve it. An igniter, a bake element and a control board are very different parts, so the price depends on what failed and on your model.`,
    },
    {
      q: 'Do you repair gas ovens and gas stoves in Denver?',
      a: 'Yes: gas ranges, gas wall ovens and the oven in a dual fuel range, including igniters, safety valves, burners and controls. If you smell gas, leave the home, call 911 and then Xcel Energy at 800-895-2999 before booking a repair.',
    },
    {
      q: 'Do you repair wall ovens and double ovens?',
      a: 'Yes. Single and double wall ovens and wall oven and microwave combinations, from GE, GE Profile, Café, Monogram, Thermador, Electrolux, KitchenAid, JennAir, Bosch and others. On a double oven, tell us which oven shows the problem: LG, for example, uses separate codes for the upper oven.',
    },
    {
      q: 'Do you repair Thermador and Wolf ranges?',
      a: 'Yes, as an independent company. If the range is still under the manufacturer’s warranty, check its terms first; the Wolf and Thermador pages on this site cover each brand. Parts for both are ordered by model number, so have it ready when you call.',
    },
    {
      q: 'Do you repair GE, Frigidaire and Electrolux ovens?',
      a: 'Yes, gas and electric, including GE Profile, Café and Monogram. Their codes differ: F2 on a GE means the oven temperature went past a preset threshold, while F10 on a Frigidaire electric range is thermal runaway. Note the code and the model number before you call.',
    },
    {
      q: 'Is range repair different from oven repair?',
      a: 'A range is an oven and a cooktop in one appliance, so a range repair can involve either half. This page covers the oven. Burners that click or will not light, glass tops and induction zones are on the cooktop repair page.',
    },
    {
      q: 'Do you repair ovens in Aurora?',
      a: 'Yes. Aurora is part of our service area, along with Denver, Centennial, Englewood, Littleton, Lakewood, Parker and the rest of the metro. You can book on this page or call; have the model number and a short description of the problem ready.',
    },
    {
      q: 'Do you repair commercial ovens and ranges?',
      a: 'This page is about ovens in homes. Restaurant and commercial kitchen ovens and ranges are handled by our commercial service, described on the commercial repair page.',
    },
  ],
};
