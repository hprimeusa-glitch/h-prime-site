import { SERVICE_CALL_FEE } from '@/lib/utils';
import type { ServiceContent } from '@/lib/data/serviceContent';

/**
 * Home ice makers only: refrigerator ice makers and standalone undercounter units.
 * Commercial ice machines are deliberately not promised here (open question to the
 * client, 2026-11-10). Sources: Clients/H-Prime/SEO/sources-2026-11-10/ice-machine-sources.md.
 * The diagnostic how-to lives in the blog article below; this page stays the service page.
 */
const ARTICLE_PATH = '/blog/ice-maker-not-making-ice-denver';

export const content: ServiceContent = {
  slug: 'ice-machine',
  name: 'Ice maker',
  title: 'Ice Maker Repair Denver | Home Ice Machine Repair',
  description:
    `Ice maker repair in Denver Metro: refrigerator ice makers and undercounter ice machines with no ice, small cubes or leaks. ${SERVICE_CALL_FEE} service call, price first.`,
  intro: [
    'H-Prime repairs ice makers in homes across the Denver Metro area, including Denver, Cherry Creek, Aurora, Lakewood, Littleton, Centennial, Highlands Ranch and Parker. That covers the ice maker inside a refrigerator, in the freezer, the door or the fresh-food compartment, and standalone undercounter ice makers built into kitchens, islands, basement bars and wet bars.',
    `We are an independent appliance repair company, not factory service for any brand. The service call is ${SERVICE_CALL_FEE}: the technician finds the cause first and gives you a price before any work starts. Same-day or next-day appointments are available when the schedule allows.`,
  ],
  sections: [
    {
      id: 'what-we-fix',
      heading: 'Ice maker problems we repair',
      paragraphs: [
        'Tell us what the ice maker is doing and the technician works back from the symptom to the part. These are the problems a visit covers, and where the diagnosis starts for each:',
      ],
      bullets: [
        'No ice at all: the freezer temperature, the water valve that fills the mold, the fill line, the ice maker’s motor and controls, and the arm or sensor that tells it the bin is full. GE says its ice maker will not start a cycle until it is down to 16°F, so a freezer that runs warm is ruled out first.',
        'Slow production, small or hollow cubes: water flow, pressure and the filter. GE describes fewer cubes per batch, sometimes hollow or mushy, as the sign of a weak water supply, and lists 40 to 120 psi as the pressure its refrigerators need.',
        'Cloudy ice, white flecks or a bad taste: the filter, the water line and the bin, and on an undercounter unit the scale in its water system.',
        'Water leaking under the refrigerator or the unit: the fill line and the valve, and on an undercounter ice maker the drain line and the drain pump if it has one.',
        'Ice that will not dispense or a bucket frozen in place: the auger, the bin and the dispenser. Samsung advises against forcing a frozen bucket out or thawing it with a hair dryer, so leave it for the visit.',
        'An undercounter unit that slowed down or stopped: the cleaning cycle, the condenser, the room temperature and the bin thermostat, before any part is replaced.',
      ],
    },
    {
      id: 'fridge-or-undercounter',
      heading: 'Refrigerator ice makers and undercounter ice makers are different repairs',
      links: [{ href: '/services/refrigerator-repair', label: 'Refrigerator repair' }],
      paragraphs: [
        'A refrigerator ice maker depends on the refrigerator around it. It needs a freezer at about 0°F, which is the setting GE and Samsung both give for ice production, plus steady water pressure and a filter that is not clogged. That is why the technician checks the freezer before the ice maker: if the freezer is running warm, the repair belongs to the refrigerator’s cooling, and fixing the ice maker alone would not bring the ice back.',
        'An undercounter ice maker is a complete appliance with its own refrigeration, water system and drain. Some drain by gravity to a floor drain and some use a drain pump; Sub-Zero, for example, makes both versions of the same model. The diagnosis covers the water and drain side, the controls and the refrigeration system, and the place it is installed: a unit that is due for cleaning or sits in a cold room can stop with nothing broken.',
      ],
    },
    {
      id: 'before-you-book',
      heading: 'Before you book: three quick checks',
      links: [{ href: ARTICLE_PATH, label: 'Ice maker not making ice: the full guide' }],
      paragraphs: [
        'A few checks are worth a minute before you call, because they sometimes bring the ice back without a visit:',
      ],
      bullets: [
        'The ice maker is switched on: the wire arm is lowered, or the display does not show ice production as off.',
        'The freezer reads 0°F on a thermometer. A new refrigerator or ice maker needs time first: Whirlpool says to wait 24 hours for ice to start.',
        'The water filter is less than 6 months old, the interval GE gives.',
      ],
    },
    {
      id: 'undercounter-denver',
      heading: 'Undercounter ice makers in Denver: scale and cold rooms',
      paragraphs: [
        'Denver Water describes its water as soft to moderately hard and says it tends to form scale; its 2025 testing averaged 105 mg/L of total hardness. In an undercounter ice maker those minerals build up in the water system, and every manufacturer sets a cleaning schedule for it. Monogram warns that a unit overdue for cleaning can slow down significantly or stop. If the cleaning light is on, a cleaning cycle comes before any repair; if the unit still makes no ice afterwards, book a diagnosis.',
        'Location is the other Denver factor. Whirlpool and Monogram ask for a room above 55°F, and Monogram explains that in a colder room the bin thermostat can shut the unit off before the bin is full. An undercounter ice maker in a garage or an unheated space that stops in winter may need a different spot rather than a new part, and the technician will tell you which it is.',
      ],
    },
    {
      id: 'brands',
      heading: 'Ice maker brands we repair',
      links: [
        { href: '/brands/sub-zero-repair', label: 'Sub-Zero repair' },
        { href: '/brands/ge-repair', label: 'GE repair' },
        { href: '/brands/samsung-repair', label: 'Samsung repair' },
        { href: '/brands/lg-repair', label: 'LG repair' },
      ],
      paragraphs: [
        'Refrigerator ice makers in GE, GE Profile, Monogram, Whirlpool, KitchenAid, JennAir, Samsung, LG, Frigidaire, Sub-Zero, Thermador and Viking refrigerators. Undercounter ice makers from Sub-Zero, Monogram, GE Profile, KitchenAid, Whirlpool, U-Line and the Scotsman residential line.',
        'For built-in brands with their own factory service, warranty repairs go through the manufacturer. Sub-Zero is the clearest case: in-warranty work belongs to Sub-Zero Factory Certified Service, and we repair Sub-Zero ice makers once they are out of warranty. The Sub-Zero page has the brand’s own ice maker checks.',
      ],
    },
    {
      id: 'repair-or-replace',
      heading: 'Repair or replace an ice maker',
      paragraphs: [
        'On a refrigerator, the ice maker is a replaceable assembly. If the refrigerator keeps food at the right temperature, a failed ice maker, water valve or sensor is a parts repair, not a reason to buy a new refrigerator.',
        'An undercounter ice maker is built into its cabinet opening, so a replacement has to fit the same space and the same water and drain connections. When a repair on an older unit gets close to the price of a comparable new one, we will tell you before any work starts.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How much does ice maker repair cost in Denver?',
      a: `The service call is ${SERVICE_CALL_FEE}. The technician diagnoses the ice maker and gives you a price before any repair starts. A water valve, an ice maker assembly and a refrigeration repair on an undercounter unit are very different jobs, so call for a quote on your model.`,
    },
    {
      q: 'Do you repair ice makers near me?',
      a: 'We repair ice makers in homes across the Denver Metro area, including Denver, Cherry Creek, Aurora, Lakewood, Littleton, Centennial, Highlands Ranch and Parker. Book online on this page or call with the model number and the symptom.',
    },
    {
      q: 'Can you fix the ice maker in my refrigerator?',
      a: 'Yes. Ice makers in the freezer, in the door and in the fresh-food compartment are part of the repair, along with the water valve, the fill line and the dispenser. If the freezer itself runs warm, the technician diagnoses that too, because the ice maker cannot work without it.',
    },
    {
      q: 'Do you repair undercounter ice makers in homes?',
      a: 'Yes. We repair standalone undercounter ice makers in kitchens, islands, basement bars and wet bars, including units from Sub-Zero, Monogram, GE Profile, KitchenAid, Whirlpool, U-Line and the Scotsman residential line.',
    },
    {
      q: 'Do you repair Sub-Zero ice makers?',
      a: 'Yes, once they are out of warranty. We are an independent company, not Sub-Zero Factory Certified Service, so a Sub-Zero still under warranty should go through Sub-Zero first.',
    },
    {
      q: 'Do you repair GE and Monogram ice makers?',
      a: 'Yes. We repair GE, GE Profile and Monogram refrigerator ice makers and undercounter ice makers as an independent company, not GE factory service.',
    },
    {
      q: 'Can you come the same day?',
      a: 'Same-day or next-day appointments are available when the schedule allows. Call with the model number and the symptom and you get the earliest realistic slot.',
    },
    {
      q: 'Why is my ice maker not making ice?',
      a: 'Check the switch or wire arm, the freezer temperature (0°F), the water supply and a filter older than 6 months, then look for a cube stuck in the mold or clumped ice in the bin. A new ice maker can take 24 hours to start. If that does not help, the water valve, the ice maker assembly or its controls need a diagnosis.',
    },
  ],
};
