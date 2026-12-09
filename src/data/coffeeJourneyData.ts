import { QuizProfile, QuizQuestion } from '../types/site';
import { SITE_IMAGES } from './assets';

export interface CoffeeStage {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  keyTakeaway: string;
  image: string;
  imageAlt: string;
}

export const FARM_TO_CUP_STAGES: CoffeeStage[] = [
  {
    number: '01',
    title: 'Coffee Origins',
    subtitle: 'Elevation, climate & terroir',
    summary:
      'Specialty coffee thrives along the equatorial Coffee Belt, where high-altitude slopes, volcanic or mineral-rich soils, and balanced rainfall allow coffee cherries to mature slowly and develop complex sugars.',
    details: [
      'Higher elevations slow cherry ripening, concentrating organic acids and aromatic precursors inside the seed.',
      'Shade canopies and local microclimates protect delicate Arabica plants while nurturing biodiversity.',
    ],
    keyTakeaway: 'Cool nights and warm sunlit mornings create denser beans with livelier sweetness.',
    image: SITE_IMAGES.cafeSunlitInterior,
    imageAlt: 'Sunlit architectural space celebrating coffee origins and natural botany',
  },
  {
    number: '02',
    title: 'Farming & Harvesting',
    subtitle: 'Coffee plants, cherries & selective picking',
    summary:
      'Every cup begins as a bright red or golden coffee cherry growing along flowering Coffea branches. Inside each cherry sit two green seeds—the coffee beans—protected by sweet mucilage and skin.',
    details: [
      'Selective hand-picking gathers only peak-ripe cherries, leaving unripe green fruit on the branch to mature.',
      'Ripe cherries bring natural fruit sweetness and clean balance, whereas under-ripe fruit introduces harsh astringency.',
    ],
    keyTakeaway: 'Great coffee cannot be roasted into existence—it starts with ripe cherry selection.',
    image: SITE_IMAGES.baristaCraftHands,
    imageAlt: 'Hands-on craft from botanical harvest to espresso bar',
  },
  {
    number: '03',
    title: 'Processing',
    subtitle: 'Washed, natural & honey methods',
    summary:
      'Immediately after harvest, producers separate the seed from the fruit using distinct post-harvest methods that shape the cup’s body, clarity, and fruit expression.',
    details: [
      'Washed Process: Fruit pulp is removed before fermentation and rinsing, yielding crisp acidity and clean clarity.',
      'Natural Process: Whole cherries dry intact in the sun, infusing the seed with lush berry-like sweetness and heavier body.',
      'Honey Process: Skin is removed while sticky fruit mucilage remains during drying, balancing washed brightness with natural sweetness.',
    ],
    keyTakeaway: 'Processing is the producer’s signature—deciding whether a cup feels crisp like tea or plush like jam.',
    image: SITE_IMAGES.brunchTableSpread,
    imageAlt: 'Balanced flavours reflected across coffee and fresh café fare',
  },
  {
    number: '04',
    title: 'Drying',
    subtitle: 'Raised beds, airflow & moisture stability',
    summary:
      'Once processed, green seeds are spread in thin layers across raised mesh beds or sunlit patios and turned regularly until internal moisture drops to an ideal 10–12%.',
    details: [
      'Even airflow above and below raised drying beds prevents uneven fermentation or over-drying.',
      'Careful drying locks in cellular structure so beans travel cleanly and respond predictably to heat in the roaster.',
    ],
    keyTakeaway: 'Slow, even drying preserves freshness and sweetness long before the beans ever reach a roaster.',
    image: SITE_IMAGES.bakeryCroissantPastry,
    imageAlt: 'Golden roasted tones and careful artisanal preparation',
  },
  {
    number: '05',
    title: 'Roasting',
    subtitle: 'Maillard caramelization & aroma development',
    summary:
      'Inside a heated drum, pale green seeds transform through moisture evaporation, Maillard browning, and caramelization—expanding in size and releasing hundreds of volatile aromatic compounds.',
    details: [
      'Lighter roasts highlight origin florals, citrus, and stone-fruit vibrancy.',
      'Medium roasts balance bright sweetness with toasted hazelnut, milk chocolate, and caramel body.',
      'After roasting, beans rest so excess carbon dioxide degasses gently for stable brewing extraction.',
    ],
    keyTakeaway: 'Roasting translates raw agricultural potential into the aromas of cocoa, fruit, and toasted sugar.',
    image: SITE_IMAGES.baristaCraftHands,
    imageAlt: 'Freshly roasted whole coffee beans resting by the espresso bar',
  },
  {
    number: '06',
    title: 'Grinding',
    subtitle: 'Particle size, surface area & flow',
    summary:
      'Grinding unlocks flavor by fracturing roasted beans into uniform particles right before brewing. Even a fraction of a millimeter changes how fast water dissolves sugars, acids, and bitters.',
    details: [
      'Fine grind (espresso): High surface resistance suited to pressurized 25–30 second extractions.',
      'Medium grind (pour-over): Balanced flow for crisp, layered filter clarity.',
      'Coarse grind (cold brew / French press): Slow immersion extraction without over-bitterness.',
    ],
    keyTakeaway: 'Freshly ground coffee loses volatile aromatics within minutes—grinding to order makes the difference.',
    image: SITE_IMAGES.baristaCraftHands,
    imageAlt: 'Barista tamping freshly ground specialty coffee into a portafilter',
  },
  {
    number: '07',
    title: 'Brewing',
    subtitle: 'Espresso extraction, filter craft & the finished cup',
    summary:
      'Brewing is the final conversation between ground coffee, clean water, temperature, and time. Whether pulled under 9 bars of pressure or poured steadily in concentric circles, precision turns craft into comfort.',
    details: [
      'Espresso extraction balances syrupy body, caramelized sweetness, and golden crema.',
      'Filter brewing emphasizes transparent aromatics and lingering tea-like sweetness.',
      'Steamed milk at 60–65°C caramelizes natural lactose, creating silky sweetness without scalding.',
    ],
    keyTakeaway: 'Every stage before brewing sets the stage—the final pour simply lets the cup speak.',
    image: SITE_IMAGES.heroEspressoPour,
    imageAlt: 'Finished espresso and velvety latte art poured in warm morning light',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Are you a coffee person or just pretending to have your life together?',
    options: [
      { id: '1a', label: 'Genuine coffee devotee—I smell the cup before I sip.', reaction: 'Respect. Your morning ritual has actual standards.', trait: 'philosopher' },
      { id: '1b', label: 'Mostly pretending, and iced latte is my emotional support prop.', reaction: 'Honestly, holding an iced coffee adds 40% perceived competence.', trait: 'optimist' },
      { id: '1c', label: 'I come for the warm table and good company; coffee seals the deal.', reaction: 'You understand what a café table is truly built for.', trait: 'connector' },
      { id: '1d', label: 'Both—my calendar is chaotic, my flat white is consistent.', reaction: 'Balance achieved, one saucer at a time.', trait: 'sunlit' },
    ],
  },
  {
    id: 2,
    question: "What's your personality before and after your first coffee?",
    options: [
      { id: '2a', label: 'Before: buffering at 2%. After: warm, eloquent, unstoppable.', reaction: 'Caffeine as a software update for human politeness.', trait: 'sunlit' },
      { id: '2b', label: 'Before: silent observer. After: ready to pitch three weekend trips.', reaction: 'From quiet corner to chief social planner in six sips.', trait: 'connector' },
      { id: '2c', label: 'Before: squinting at sunlight. After: romanticizing my whole Tuesday.', reaction: 'Sunlight hits differently with steamed milk.', trait: 'creative' },
      { id: '2d', label: 'Pretty steady—I just enjoy the ritual of slowing down first.', reaction: 'Calm energy. Rare and deeply admirable.', trait: 'philosopher' },
    ],
  },
  {
    id: 3,
    question: 'If your coffee could talk, what would it reveal about you?',
    options: [
      { id: '3a', label: '"They open their notebook, write two lines, and people-watch."', reaction: 'The café creative archetype in full bloom.', trait: 'creative' },
      { id: '3b', label: '"They always ask their friends how the week actually went."', reaction: 'Everyone needs a friend like you at the table.', trait: 'connector' },
      { id: '3c', label: '"They care deeply about crema, roast balance, and cup temperature."', reaction: 'Your barista secretly loves brewing for you.', trait: 'philosopher' },
      { id: '3d', label: '"They ordered something bright and sunny even on a Monday."', reaction: 'Optimism in a glass.', trait: 'optimist' },
    ],
  },
  {
    id: 4,
    question: 'Why would you happily spend ₹300 on one cup of coffee?',
    options: [
      { id: '4a', label: 'Because a two-hour sunlit conversation is worth far more than ₹300.', reaction: 'You are renting a sunny morning, not just buying caffeine.', trait: 'connector' },
      { id: '4b', label: 'For craft: careful roasting, clean extraction, zero burnt bitterness.', reaction: 'Quality you can taste in the very first sip.', trait: 'philosopher' },
      { id: '4c', label: 'Because a good iced latte + croissant turns a grey day bright.', reaction: 'Small daily joys deserve their own budget line.', trait: 'optimist' },
      { id: '4d', label: 'It buys me an hour of uninterrupted creative focus away from home.', reaction: 'Best studio desk in the neighbourhood.', trait: 'creative' },
    ],
  },
  {
    id: 5,
    question: 'What makes a coffee shop your favourite hangout spot?',
    options: [
      { id: '5a', label: 'Big sunny windows, warm timber tables, and unhurried playlists.', reaction: 'Atmosphere is half the menu.', trait: 'sunlit' },
      { id: '5b', label: 'Consistent espresso and baristas who genuinely care about craft.', reaction: 'You know a dialed-in grinder when you taste it.', trait: 'philosopher' },
      { id: '5c', label: 'Space where friends linger well past finishing their plates.', reaction: 'Good days really do start around the table.', trait: 'connector' },
      { id: '5d', label: 'A quiet corner table where ideas finally start flowing.', reaction: 'Coffee + daylight = instant clarity.', trait: 'creative' },
    ],
  },
  {
    id: 6,
    question: 'Do you go out for coffee, conversations or just an escape from everything?',
    options: [
      { id: '6a', label: 'A little reset button between emails and real life.', reaction: 'Stepping out for 30 minutes saves the whole afternoon.', trait: 'creative' },
      { id: '6b', label: 'Conversations! Nothing beats catching up across a warm table.', reaction: 'Coffee is the world’s best social excuse.', trait: 'connector' },
      { id: '6c', label: 'First for the coffee itself—everything else is a bonus.', reaction: 'Pure, principled espresso appreciation.', trait: 'philosopher' },
      { id: '6d', label: 'For the bright morning energy of being around happy people.', reaction: 'Neighbourhood warmth beats solo kitchen counters.', trait: 'sunlit' },
    ],
  },
  {
    id: 7,
    question: 'Do the best conversations happen over coffee?',
    options: [
      { id: '7a', label: 'Always—there is something disarming about holding a warm mug.', reaction: 'Zero pressure, endless honesty.', trait: 'connector' },
      { id: '7b', label: 'Yes, especially when a cinnamon roll lands in the middle of the table.', reaction: 'Shared pastry guarantees a good conversation.', trait: 'sunlit' },
      { id: '7c', label: 'The best creative brainstorms definitely start on café napkins.', reaction: 'Half of great ideas begin beside a flat white.', trait: 'creative' },
      { id: '7d', label: 'And the best quiet solo thoughts happen over coffee, too.', reaction: 'Good company with yourself counts just as much.', trait: 'philosopher' },
    ],
  },
  {
    id: 8,
    question: 'Is coffee cheaper than therapy?',
    options: [
      { id: '8a', label: 'Coffee + a sunny bench + a good friend = instant perspective.', reaction: 'Not medical advice, but undeniably effective.', trait: 'connector' },
      { id: '8b', label: 'Nothing beats the calm of watching an espresso pour in slow motion.', reaction: 'Micro-mindfulness at the coffee bar.', trait: 'philosopher' },
      { id: '8c', label: 'If it comes with buttermilk pancakes, absolutely yes.', reaction: 'Brunch solves at least 60% of minor crises.', trait: 'sunlit' },
      { id: '8d', label: 'It definitely makes journaling my thoughts way more pleasant.', reaction: 'Ink, paper, and an iced Americano.', trait: 'creative' },
    ],
  },
  {
    id: 9,
    question: 'Perfect coffee with your favourite person or an entire day without responsibilities?',
    options: [
      { id: '9a', label: 'Perfect coffee with my favourite person—makes the week feel worth it.', reaction: 'Heart-first answer.', trait: 'connector' },
      { id: '9b', label: 'Zero responsibilities, starting at a sunny window seat with a book.', reaction: 'Pure unhurried luxury.', trait: 'creative' },
      { id: '9c', label: 'Slow morning brunch with no alarm clock and a second cappuccino.', reaction: 'You know how to protect a Sunday.', trait: 'sunlit' },
      { id: '9d', label: 'An unhurried morning tasting different brews side by side.', reaction: 'Coffee nerd bliss.', trait: 'philosopher' },
    ],
  },
  {
    id: 10,
    question: 'If someone cancels your coffee plan, is that friendship over?',
    options: [
      { id: '10a', label: 'Forgiven only if they reschedule with brunch attached.', reaction: 'Fair and legally sound compromise.', trait: 'sunlit' },
      { id: '10b', label: 'I still go anyway and turn it into a solo treat-myself date.', reaction: 'Unshakeable energy. Croissant for one, please.', trait: 'optimist' },
      { id: '10c', label: 'A little dramatic heartbreak, then immediate calendar negotiation.', reaction: 'You protect coffee time seriously.', trait: 'connector' },
      { id: '10d', label: 'More uninterrupted reading time with my pour-over!', reaction: 'Every cloud has an aromatic lining.', trait: 'creative' },
    ],
  },
  {
    id: 11,
    question: 'How many coffees does it take to fix a bad day?',
    options: [
      { id: '11a', label: 'One really good morning cup, plus stepping away from screens.', reaction: 'Quality over quantity.', trait: 'philosopher' },
      { id: '11b', label: 'Morning hot coffee for comfort, afternoon iced drink for revival.', reaction: 'The classic two-act recovery.', trait: 'optimist' },
      { id: '11c', label: 'Just one—as long as someone funny sits across from me.', reaction: 'Company multiplies the caffeine.', trait: 'connector' },
      { id: '11d', label: 'One flat white and something warm straight from the bakery tray.', reaction: 'Pastry + espresso = undefeated duo.', trait: 'sunlit' },
    ],
  },
  {
    id: 12,
    question: 'Is your coffee order more complicated than your relationship status?',
    options: [
      { id: '12a', label: 'Super simple: double espresso or classic flat white. No drama.', reaction: 'Clean, grounded, refreshing.', trait: 'philosopher' },
      { id: '12b', label: 'Iced oat latte, light ice, seasonal mood check—so maybe a tie.', reaction: 'Knows exactly what makes them happy.', trait: 'optimist' },
      { id: '12c', label: 'Depends on the weather, the pastry tray, and who I am catching up with.', reaction: 'Spontaneous and open to good surprises.', trait: 'sunlit' },
      { id: '12d', label: 'Consistent morning order, unpredictable creative tangents.', reaction: 'Steady anchor, curious mind.', trait: 'creative' },
    ],
  },
];

export const QUIZ_PROFILES: Record<QuizProfile['id'], QuizProfile> = {
  sunlit: {
    id: 'sunlit',
    title: 'The Sunlit Regular',
    subtitle: 'Warm mornings, shared plates & unhurried optimism',
    description:
      'You treat a café as your favourite sunlit ritual—somewhere between home and adventure. You love crisp morning light, comforting classics done thoughtfully, and turning ordinary weekdays into something worth lingering over.',
    proposedDrinkMatch: 'Flat White or Cinnamon-Spiced Café Latte (Proposed)',
    pairingSuggestion: 'Flaky Butter Croissant or Warm Buttermilk Pancakes',
  },
  philosopher: {
    id: 'philosopher',
    title: 'The Espresso Purist',
    subtitle: 'Quiet precision, aroma first & respect for the craft',
    description:
      'You notice water temperature, crema colour, and balanced acidity without ever making a fuss about it. For you, great coffee is an anchor of calm—proof that patience and attention to detail still matter.',
    proposedDrinkMatch: 'Double Espresso or Clean Cold Brew (Proposed)',
    pairingSuggestion: 'Dark Chocolate Fudge Brownie or Banana Walnut Loaf',
  },
  connector: {
    id: 'connector',
    title: 'The Table Connector',
    subtitle: 'Best conversations, easy laughter & never rushing the bill',
    description:
      'For you, coffee is simply the finest excuse to gather people together. You turn quick catch-ups into two-hour conversations, share plates down the middle of the table, and make everyone feel welcome.',
    proposedDrinkMatch: 'Cappuccino or Berry Hibiscus Fizz (Proposed)',
    pairingSuggestion: 'Loaded Potato Wedges & Pesto Paneer Sandwich to share',
  },
  optimist: {
    id: 'optimist',
    title: 'The Iced-All-Year Optimist',
    subtitle: 'Bright energy, playful taste & main-character mornings',
    description:
      'Rain or shine, Monday or Sunday, you bring bright energy into every room—usually with a chilled glass in hand. You believe life is too short for dull drinks or rushed mornings.',
    proposedDrinkMatch: 'Iced Vanilla Latte or Citrus Mint Cooler (Proposed)',
    pairingSuggestion: 'Avocado Sourdough Toast & Chocolate Chip Cookie',
  },
  creative: {
    id: 'creative',
    title: 'The Quiet Corner Creative',
    subtitle: 'Notebooks open, daydreaming softly & café playlists',
    description:
      'You come alive in the gentle hum of an espresso bar. A corner seat near the window, warm daylight, and a well-made cup are all it takes for your best ideas and clearest thoughts to surface.',
    proposedDrinkMatch: 'Americano or Peach Iced Tea (Proposed)',
    pairingSuggestion: 'Baked Cheesecake or Cinnamon Roll',
  },
};
