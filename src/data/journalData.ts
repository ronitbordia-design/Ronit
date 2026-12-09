import { BlogArticle, BlogCategory } from '../types/site';
import { SITE_IMAGES } from './assets';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Coffee Education',
  'Brewing Guides',
  'Coffee Culture',
  'Café Lifestyle',
  'Brunch, Bakery & Pairings',
  'Behind the Cup',
];

export const INITIAL_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-01',
    slug: 'art-of-specialty-coffee',
    title: 'The Art of Specialty Coffee: What Makes a Cup Truly Special?',
    category: 'Coffee Education',
    excerpt:
      'From ripe cherry selection to patient extraction and unhurried mornings around the table—discover what elevates everyday coffee into a memorable experience.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-11-18',
    status: 'published',
    readingTime: '6 min read',
    heroImage: SITE_IMAGES.heroEspressoPour,
    imageAlt: 'Slow-motion espresso pouring into a warm ceramic cup with golden crema',
    seoTitle: 'The Art of Specialty Coffee: What Makes a Cup Truly Special? | DAYBREAK SOCIAL',
    metaDescription:
      'Explore what separates specialty coffee from ordinary brews—from aroma, bean quality, and brewing precision to the warmth of modern brunch culture.',
    primaryKeyword: 'specialty coffee',
    secondaryKeywords: ['coffee quality', 'aroma and flavour', 'brewing techniques', 'coffee and brunch'],
    tags: ['Specialty Coffee', 'Craft', 'Morning Ritual'],
    sections: [
      {
        id: 'what-coffee-and-brunch-means',
        heading: 'What Coffee and Brunch Mean Together',
        level: 2,
        paragraphs: [
          'For many of us, the morning does not truly begin until a warm ceramic cup meets the table. When coffee is paired with unhurried brunch food—crisp sourdough toast, golden pancakes, or a still-warm croissant—the table slows down. Conversations stretch out, phones stay face-down a little longer, and ordinary mornings feel intentional.',
          'Specialty coffee sits right at the heart of this experience. Unlike commodity blends roasted dark to mask defects, specialty coffee celebrates transparency, balance, and clarity in every sip.',
        ],
      },
      {
        id: 'coffee-quality-from-seed',
        heading: 'Coffee Quality Starts Long Before the Espresso Machine',
        level: 2,
        paragraphs: [
          'Great coffee cannot be created by a barista alone. Quality begins with carefully tended coffee plants, selective harvesting of ripe red cherries, clean processing, and attentive drying. Every defect removed at the sorting table translates directly into cleaner sweetness in your mug.',
          'When green coffee arrives at a roastery, thoughtful roasting brings out its natural sugars rather than scorching them into generic bitterness.',
        ],
        internalLink: {
          label: 'Explore the 7 stages in our Farm to Cup guide',
          to: '/our-coffee',
        },
      },
      {
        id: 'aroma-and-flavour',
        heading: 'Understanding Aroma and Flavour Clarity',
        level: 2,
        paragraphs: [
          'Take a breath before your first sip and you will notice why specialty coffee captivates people. Freshly ground beans release hundreds of volatile aromatics—notes reminiscent of toasted nuts, caramel, stone fruit, citrus zest, or dark cocoa.',
          'Instead of tasting flat or ashy, a balanced cup feels layered: gentle brightness on the tip of the tongue, natural sweetness through the middle, and a lingering, pleasant finish.',
        ],
      },
      {
        id: 'brewing-techniques-precision',
        heading: 'Brewing Techniques and Daily Consistency',
        level: 3,
        paragraphs: [
          'Precision turns good beans into memorable drinks. Baristas weigh doses to the tenth of a gram, monitor water mineral balance and temperature, and adjust grinder burrs daily as humidity shifts.',
          'For milk-based favourites like a flat white or cappuccino, steaming milk just enough to create glossy microfoam preserves natural lactose sweetness—no syrups required to soften a harsh shot.',
        ],
      },
      {
        id: 'experience-of-good-coffee',
        heading: 'The Experience of Drinking Good Coffee',
        level: 2,
        paragraphs: [
          'Ultimately, a cup of coffee is only half liquid and half context. Warm sunlight across an oak table, unhurried hospitality, and sharing the moment with someone across from you turn simple technique into comfort. Good days start around the table.',
        ],
        internalLink: {
          label: 'Browse our proposed all-day café menu',
          to: '/menu',
        },
      },
    ],
  },
  {
    id: 'blog-02',
    slug: 'from-farm-to-cup',
    title: 'From Farm to Cup: The Journey Behind Your Favourite Coffee',
    category: 'Behind the Cup',
    excerpt:
      'Every morning espresso passes through dozens of careful hands across seven stages—harvesting, processing, drying, roasting, grinding, and brewing.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-11-14',
    status: 'published',
    readingTime: '7 min read',
    heroImage: SITE_IMAGES.baristaCraftHands,
    imageAlt: 'Barista hands preparing espresso after beans complete their journey from harvest to roaster',
    seoTitle: 'From Farm to Cup: The Journey Behind Your Favourite Coffee | DAYBREAK SOCIAL',
    metaDescription:
      'Follow coffee step by step from cultivation, harvesting, processing, and drying to roasting, grinding, and brewing.',
    primaryKeyword: 'from farm to cup coffee',
    secondaryKeywords: ['coffee cultivation', 'coffee processing', 'coffee roasting', 'coffee brewing'],
    tags: ['Coffee Origins', 'Processing', 'Roasting'],
    sections: [
      {
        id: 'coffee-cultivation',
        heading: '1. Coffee Cultivation and Environment',
        level: 2,
        paragraphs: [
          'Coffee trees flourish in tropical and subtropical highlands where warm days meet cool nights. Rich soil, gentle shade, and seasonal rains help coffee cherries mature at a measured pace, building dense seeds rich in natural sugars.',
        ],
      },
      {
        id: 'harvesting-ripe-cherries',
        heading: '2. Harvesting Peak-Ripe Cherries',
        level: 2,
        paragraphs: [
          'Because cherries on the very same branch ripen at different speeds, selective hand-harvesting ensures only mature, sweet fruit enters the basket. Under-ripe cherries taste grassy and astringent, while over-ripe cherries ferment unpredictably.',
        ],
      },
      {
        id: 'processing-and-drying',
        heading: '3. Processing and Sun Drying',
        level: 2,
        paragraphs: [
          'Once picked, fruit must be separated from seed quickly. Washed coffees remove the fruit pulp cleanly for crisp, tea-like clarity; natural coffees dry inside the whole cherry for jammy fruit body; honey-processed coffees keep part of the sticky mucilage intact for velvety sweetness.',
          'Beans then rest on raised beds or patios, turned frequently until moisture stabilizes around 10–12% so flavour stays vibrant during storage.',
        ],
        image: SITE_IMAGES.cafeSunlitInterior,
        imageAlt: 'Sunlit natural café setting highlighting botanical coffee heritage',
        imageCaption: 'Light, air, and patience shape both green coffee drying and sunlit café architecture.',
      },
      {
        id: 'roasting-grinding-brewing',
        heading: '4. Roasting, Grinding, and Brewing',
        level: 2,
        paragraphs: [
          'Roasting transforms grassy green seeds into fragrant brown beans through careful heat curves and Maillard browning. Right before service, grinding fractures beans into uniform particles sized for either high-pressure espresso or gentle filter percolation.',
          'When hot water meets freshly ground coffee, soluble flavours extract in seconds—completing a journey spanning continents in a single warm cup.',
        ],
        internalLink: {
          label: 'Walk through the interactive 7-stage Farm to Cup story',
          to: '/our-coffee',
        },
      },
    ],
  },
  {
    id: 'blog-03',
    slug: 'espresso-vs-americano-vs-cappuccino',
    title: "Espresso vs. Americano vs. Cappuccino: What's the Difference?",
    category: 'Coffee Education',
    excerpt:
      'Confused between a flat white, cappuccino, and Americano? Here is a clear, friendly breakdown of preparation, milk ratios, and flavour.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-11-10',
    status: 'published',
    readingTime: '5 min read',
    heroImage: SITE_IMAGES.brunchTableSpread,
    imageAlt: 'Velvety coffee cup served beside morning toast and sunlit brunch plates',
    seoTitle: 'Espresso vs. Americano vs. Cappuccino: Difference Guide | DAYBREAK SOCIAL',
    metaDescription:
      'Compare espresso, Americano, and cappuccino—learn how each drink is brewed, milk-to-water ratios, taste profiles, and how to pick your favourite.',
    primaryKeyword: 'espresso vs americano vs cappuccino',
    secondaryKeywords: ['espresso drinks', 'coffee guide', 'milk ratios'],
    tags: ['Espresso', 'Coffee Guide', 'Menu Basics'],
    sections: [
      {
        id: 'how-each-drink-is-prepared',
        heading: 'How Each Drink Begins With Espresso',
        level: 2,
        paragraphs: [
          'All three classics share the exact same foundation: a freshly pulled shot of espresso brewed under high pressure in roughly 25 to 30 seconds. What happens immediately after the shot finishes defines each drink’s personality.',
        ],
      },
      {
        id: 'water-and-milk-ratios',
        heading: 'Milk and Water Ratios Explained',
        level: 2,
        paragraphs: [
          'Espresso is served pure—about 30–40 ml for a double shot—crowned with golden crema. An Americano pours that double espresso into hot filtered water (typically 120–150 ml), giving you a full-sized black coffee with lighter body and rounded aromatics.',
          'A Cappuccino pairs a double espresso with steamed milk and a thick, airy layer of microfoam, traditionally balancing one-third espresso, one-third warm milk, and one-third plush foam.',
        ],
      },
      {
        id: 'taste-differences',
        heading: 'Taste and Texture Differences',
        level: 3,
        paragraphs: [
          'Espresso hits intensely—syrupy, rich, and bright. An Americano stretches those flavours out so you can sip slowly without losing roasted depth. A cappuccino tastes naturally sweeter and creamier because warm milk proteins soften espresso acidity and coat the palate.',
        ],
      },
      {
        id: 'choosing-your-preferred-cup',
        heading: 'How to Choose Your Preferred Coffee',
        level: 2,
        paragraphs: [
          'Pick Espresso when you want bold clarity in three sips. Reach for an Americano when you want a crisp, dairy-free companion for reading or desk work. Choose a Cappuccino when you crave warmth, foam texture, and effortless morning comfort alongside a butter croissant.',
        ],
        internalLink: {
          label: 'Compare 7 must-try coffee drinks in our next guide',
          to: '/journal/7-coffee-drinks-every-coffee-lover-should-try',
        },
      },
    ],
  },
  {
    id: 'blog-04',
    slug: 'why-coffee-and-conversations-just-go-together',
    title: 'Why Coffee and Conversations Just Go Together',
    category: 'Coffee Culture',
    excerpt:
      'There is a reason "let’s catch up over coffee" remains our favourite invitation—cafés create an unhurried middle ground for real human connection.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-11-06',
    status: 'published',
    readingTime: '5 min read',
    heroImage: SITE_IMAGES.storefrontCartoon,
    imageAlt: 'Illustrated corner café storefront with friends chatting on an outdoor sunlit bench',
    seoTitle: 'Why Coffee and Conversations Just Go Together | DAYBREAK SOCIAL',
    metaDescription:
      'Discover why coffee dates and neighbourhood cafés play an irreplaceable role in modern friendships, creative sparks, and everyday social connection.',
    primaryKeyword: 'coffee and conversations',
    secondaryKeywords: ['café culture', 'coffee dates', 'social connections'],
    tags: ['Community', 'Café Culture', 'Conversations'],
    sections: [
      {
        id: 'role-of-cafes-in-modern-life',
        heading: 'The Magic of a "Third Place" in Modern Lifestyles',
        level: 2,
        paragraphs: [
          'Between crowded schedules at work and quiet routines at home, cities thrive on welcoming third places—spaces where nobody is rushing you out the door and everyone shares the warmth of natural light and gentle background hum.',
          'Unlike formal dinners, grabbing a coffee carries zero stiffness. You can drop in for twenty minutes between errands or stay for two hours while the afternoon turns golden.',
        ],
      },
      {
        id: 'why-coffee-dates-disarm-us',
        heading: 'Why Coffee Dates Put People at Ease',
        level: 2,
        paragraphs: [
          'Holding a warm cup gives your hands something gentle to do during pauses in conversation. Unlike late-night venues where loud music forces shouting, a bright neighbourhood café lets friends hear nuances, laugh softly, and actually listen.',
        ],
      },
      {
        id: 'conversations-that-linger',
        heading: 'Building Real Social Connections Around the Table',
        level: 2,
        paragraphs: [
          'Some of life’s best decisions—new friendships, honest catch-ups, creative collaborations, and quiet apologies—happen across small wooden café tables with half-eaten pastries between two mugs. At DAYBREAK SOCIAL, every table is designed with that easy warmth in mind.',
        ],
        internalLink: {
          label: 'Take our playful Coffee Lover’s Corner quiz',
          to: '/coffee-lovers-corner',
        },
      },
    ],
  },
  {
    id: 'blog-05',
    slug: 'beginners-guide-to-coffee-flavours',
    title: "The Beginner's Guide to Understanding Coffee Flavours",
    category: 'Coffee Education',
    excerpt:
      'Acidity, body, sweetness, and flavour notes do not require a sommelier degree—here is how to taste coffee with confidence.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-11-01',
    status: 'published',
    readingTime: '6 min read',
    heroImage: SITE_IMAGES.heroEspressoPour,
    imageAlt: 'Close-up of rich golden espresso crema and aromatic steam',
    seoTitle: "Beginner's Guide to Understanding Coffee Flavours | DAYBREAK SOCIAL",
    metaDescription:
      'Learn what acidity, sweetness, bitterness, body, and aroma really mean in coffee tasting—and how to spot common flavour notes.',
    primaryKeyword: 'understanding coffee flavours',
    secondaryKeywords: ['coffee acidity and body', 'coffee tasting guide', 'coffee aroma notes'],
    tags: ['Tasting Notes', 'Coffee Science', 'Education'],
    sections: [
      {
        id: 'acidity-sweetness-bitterness',
        heading: 'Balancing Acidity, Sweetness, and Bitterness',
        level: 2,
        paragraphs: [
          'In specialty coffee, "acidity" is a positive quality—think of the lively crispness of a green apple, sweet orange, or ripe berry rather than sourness. Without gentle acidity, coffee tastes flat and chalky.',
          'Natural sweetness softens that brightness into caramel, honey, or dried fruit warmth, while controlled bitterness acts like dark chocolate—anchoring the cup so it never feels cloying.',
        ],
      },
      {
        id: 'body-and-mouthfeel',
        heading: 'What "Body" Feels Like on the Palate',
        level: 2,
        paragraphs: [
          'Body describes texture and weight—how heavy or light coffee feels across your tongue. A paper-filtered pour-over often feels crisp and tea-like, whereas espresso or French press feels creamy, coated, and plush.',
        ],
      },
      {
        id: 'spotting-common-flavour-notes',
        heading: 'How to Spot Common Flavour Notes',
        level: 3,
        paragraphs: [
          'When tasting notes mention "roasted hazelnut" or "stone fruit," nobody added syrup to the beans. Instead, natural sugars and acids formed during growing and roasting remind your nose of familiar foods.',
          'Try letting your black coffee cool for three minutes—as temperature drops, subtle sweetness and fruit notes open up dramatically compared to piping-hot sips.',
        ],
        internalLink: {
          label: 'Learn how to brew sweeter coffee at home',
          to: '/journal/how-to-make-better-coffee-at-home',
        },
      },
    ],
  },
  {
    id: 'blog-06',
    slug: '7-coffee-drinks-every-coffee-lover-should-try',
    title: '7 Coffee Drinks Every Coffee Lover Should Try',
    category: 'Coffee Education',
    excerpt:
      'From a concentrated espresso shot to silky flat whites and slow-steeped cold brew—explore seven essential café staples.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-10-27',
    status: 'published',
    readingTime: '6 min read',
    heroImage: SITE_IMAGES.brunchTableSpread,
    imageAlt: 'Specialty hot and iced coffee drinks served on a bright café table',
    seoTitle: '7 Coffee Drinks Every Coffee Lover Should Try | DAYBREAK SOCIAL',
    metaDescription:
      'Discover seven signature coffee drinks—Espresso, Cappuccino, Flat White, Latte, Mocha, Cold Brew, and Iced Latte—and what makes each special.',
    primaryKeyword: 'coffee drinks to try',
    secondaryKeywords: ['flat white vs latte', 'cold brew coffee', 'espresso drinks'],
    tags: ['Menu Guide', 'Espresso', 'Cold Brew'],
    sections: [
      {
        id: 'hot-classics',
        heading: 'The Four Hot Espresso Classics',
        level: 2,
        paragraphs: [
          '1. Espresso: Pure, intense, aromatic—the benchmark for any café’s roast and dial-in craft.',
          '2. Cappuccino: Balanced foam and warmth, ideal when you want airy texture on a cool morning.',
          '3. Flat White: Tight, glossy microfoam folded smoothly into espresso so coffee character stays front and centre.',
          '4. Café Latte: Extra steamed milk for gentle sweetness and relaxed, long-lasting comfort.',
        ],
      },
      {
        id: 'indulgent-and-chilled',
        heading: 'Three Crowd-Pleasing Sweet and Chilled Favourites',
        level: 2,
        paragraphs: [
          '5. Mocha: Espresso meets bittersweet dark cocoa—bridging dessert comfort and morning focus.',
          '6. Cold Brew: Steeped slowly in cold water without heat, creating chocolate-forward smoothness and low acidity.',
          '7. Iced Latte: Chilled milk poured over ice and fresh espresso—bright, refreshing, and endlessly adaptable to oat or dairy milk.',
        ],
        internalLink: {
          label: 'See these proposed drinks on the Menu page',
          to: '/menu',
        },
      },
    ],
  },
  {
    id: 'blog-07',
    slug: 'perfect-coffee-pairing-guide',
    title: 'The Perfect Coffee Pairing: What Goes Best With Your Cup?',
    category: 'Brunch, Bakery & Pairings',
    excerpt:
      'Butter croissants, dark brownies, cinnamon rolls, and savoury toasties—learn simple pairing principles that make both coffee and food shine.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-10-21',
    status: 'published',
    readingTime: '5 min read',
    heroImage: SITE_IMAGES.bakeryCroissantPastry,
    imageAlt: 'Flaky croissants, cinnamon rolls, dark fudge brownies, and baked cheesecake on a bakery counter',
    seoTitle: 'The Perfect Coffee and Food Pairing Guide | DAYBREAK SOCIAL',
    metaDescription:
      'Discover how to pair espresso, flat white, and cold brew with butter croissants, cookies, brownies, cheesecakes, and savoury brunch plates.',
    primaryKeyword: 'coffee and food pairing',
    secondaryKeywords: ['coffee and bakery favourites', 'coffee and croissants', 'brunch pairings'],
    tags: ['Bakery', 'Pairings', 'Brunch'],
    sections: [
      {
        id: 'croissants-and-morning-bakes',
        heading: 'Coffee, Butter Croissants, and Cinnamon Rolls',
        level: 2,
        paragraphs: [
          'Rich cultured butter in a flaky croissant coats the palate beautifully, which makes a crisp Americano or velvety cappuccino an ideal partner—the coffee cuts through richness while toasted pastry notes echo espresso caramelization.',
          'Warm spiced cinnamon rolls shine beside a balanced flat white, where milk sweetness mirrors brown sugar glaze without overwhelming spice.',
        ],
      },
      {
        id: 'cookies-brownies-cheesecake',
        heading: 'Cookies, Fudge Brownies, and Baked Cheesecake',
        level: 2,
        paragraphs: [
          'Dark chocolate fudge brownies demand a bold companion: double espresso or chilled cold brew intensifies deep cocoa notes instead of adding extra sweetness.',
          'Creamy baked cheesecake pairs wonderfully with an Americano or bright iced coffee, letting lemony tang and vanilla custard finish cleanly between sips.',
        ],
      },
      {
        id: 'sweet-and-savoury-balance',
        heading: 'Savoury Brunch Plates and Afternoon Coolers',
        level: 3,
        paragraphs: [
          'For savoury favourites like avocado sourdough toast or a pesto paneer sandwich, bright cold brew or a sparkling citrus cooler refreshes the palate between herbed, savoury bites.',
        ],
        internalLink: {
          label: 'Browse our proposed Bakery & Brunch items',
          to: '/menu',
        },
      },
    ],
  },
  {
    id: 'blog-08',
    slug: 'hot-coffee-or-iced-coffee-personality-test',
    title: 'Hot Coffee or Iced Coffee? The Ultimate Coffee Personality Test',
    category: 'Café Lifestyle',
    excerpt:
      'Are you fiercely loyal to steaming ceramic mugs regardless of summer heat, or ordering iced lattes in December? Let us unpack the habits behind your pour.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-10-16',
    status: 'published',
    readingTime: '4 min read',
    heroImage: SITE_IMAGES.brunchTableSpread,
    imageAlt: 'Both hot flat white and chilled citrus cooler side by side on a sunny limestone table',
    seoTitle: 'Hot Coffee or Iced Coffee? Personality Guide | DAYBREAK SOCIAL',
    metaDescription:
      'Hot coffee vs iced coffee—explore flavour differences, seasonal habits, and fun coffee personality traits.',
    primaryKeyword: 'hot coffee vs iced coffee',
    secondaryKeywords: ['coffee personality', 'iced latte habits', 'seasonal coffee'],
    tags: ['Lifestyle', 'Iced Coffee', 'Quiz'],
    sections: [
      {
        id: 'temperature-changes-flavour',
        heading: 'How Temperature Changes What You Taste',
        level: 2,
        paragraphs: [
          'Hot coffee unlocks booming aromatics immediately—warm steam carries chocolate, spice, and toasted nut notes straight to your senses, making every sip feel grounding.',
          'Iced coffee suppresses sharp bitterness and highlights crisp, refreshing clarity. Whether pulled directly over ice or steeped overnight as cold brew, chilled coffee turns caffeine into effortless daytime lift.',
        ],
      },
      {
        id: 'seasonal-and-personality-habits',
        heading: 'Seasonal Shifts and Playful Personality Types',
        level: 2,
        paragraphs: [
          'Of course, plenty of regulars refuse to let weather dictate their order: steaming cappuccinos in warm afternoons for pure comfort, or clinking iced vanilla lattes through winter sunbeams for bright optimism.',
          'Curious where your daily habits land on our playful spectrum? Our 12-question interactive quiz matches your answers to a custom DAYBREAK SOCIAL coffee persona.',
        ],
        internalLink: {
          label: 'Take the 12-question Coffee Lover’s Corner quiz now',
          to: '/coffee-lovers-corner',
        },
      },
    ],
  },
  {
    id: 'blog-09',
    slug: 'why-specialty-coffee-shops-are-more-than-cafes',
    title: 'Why Specialty Coffee Shops Are Becoming More Than Just Cafés',
    category: 'Coffee Culture',
    excerpt:
      'Modern neighbourhood cafés now serve as sunlit creative studios, weekend brunch tables, and community living rooms rolled into one.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-10-10',
    status: 'published',
    readingTime: '5 min read',
    heroImage: SITE_IMAGES.cafeSunlitInterior,
    imageAlt: 'Sunlit modern café interior with oak communal tables, plants, and people reading or conversing',
    seoTitle: 'Why Specialty Coffee Shops Are More Than Just Cafés | DAYBREAK SOCIAL',
    metaDescription:
      'Explore how contemporary specialty cafés evolved into design-led community hubs for slow mornings, remote creativity, and all-day social connection.',
    primaryKeyword: 'specialty coffee shop culture',
    secondaryKeywords: ['modern café culture', 'work-friendly café', 'creative community'],
    tags: ['Design', 'Community', 'Modern Cafés'],
    sections: [
      {
        id: 'evolution-of-cafes',
        heading: 'From Quick Caffeine Stop to Design-Led Sanctuary',
        level: 2,
        paragraphs: [
          'For decades, grabbing coffee meant standing in a dim queue, picking up a paper cup, and rushing back out to traffic. Contemporary specialty cafés flipped that rhythm completely—inviting natural daylight, tactile materials, open counters, and thoughtful acoustics into the room.',
        ],
      },
      {
        id: 'work-and-creativity',
        heading: 'Work-Friendly Spaces and Creative Communities',
        level: 2,
        paragraphs: [
          'Whether someone opens a sketchbook for forty quiet minutes or two founders outline an idea over flat whites, a well-designed café balances gentle ambient energy with genuine comfort. You feel connected to the neighbourhood without feeling crowded.',
        ],
      },
      {
        id: 'changing-cafe-experience',
        heading: 'All-Day Hospitality Around One Table',
        level: 2,
        paragraphs: [
          'Add thoughtful all-day food—fresh salads, warm grain bowls, sourdough toasties, and house coolers—and the café naturally bridges morning focus, midday lunch, and late-afternoon catch-ups seamlessly.',
        ],
        internalLink: {
          label: 'Explore our illustrative Café Experience tour',
          to: '/cafe-experience',
        },
      },
    ],
  },
  {
    id: 'blog-10',
    slug: 'how-to-make-better-coffee-at-home',
    title: 'How to Make Better Coffee at Home: A Beginner’s Guide',
    category: 'Brewing Guides',
    excerpt:
      'Better home coffee rarely needs expensive machines—just fresh whole beans, clean water, a reliable ratio, and avoiding four common mistakes.',
    author: 'DAYBREAK SOCIAL Editorial',
    publishedAt: '2026-10-04',
    status: 'published',
    readingTime: '7 min read',
    heroImage: SITE_IMAGES.baristaCraftHands,
    imageAlt: 'Careful coffee preparation highlighting grind consistency and water balance',
    seoTitle: "How to Make Better Coffee at Home: Beginner's Guide | DAYBREAK SOCIAL",
    metaDescription:
      'Master coffee selection, water quality, grind size, coffee-to-water ratios, and home brewing methods without guesswork.',
    primaryKeyword: 'how to make better coffee at home',
    secondaryKeywords: ['coffee to water ratio', 'home brewing guide', 'coffee grinding'],
    tags: ['Home Brewing', 'Ratios', 'Tips'],
    sections: [
      {
        id: 'beans-and-water',
        heading: 'Start With Whole Beans and Clean Water',
        level: 2,
        paragraphs: [
          'Coffee is roughly 98% water. If your tap water tastes overly chlorinated or chalky, your brew will mirror that immediately. Filtered, balanced water lets coffee sweetness shine cleanly.',
          'Pair clean water with freshly roasted whole beans stored in an opaque airtight jar away from sunlight—never in the freezer where condensation dulls aroma.',
        ],
      },
      {
        id: 'grinding-and-ratio',
        heading: 'Dialing In Your Grind and Coffee-to-Water Ratio',
        level: 2,
        paragraphs: [
          'Invest in a burr grinder before upgrading any brewer. Grinding right before brewing keeps volatile aromatics intact and creates even particle sizes so flavours extract uniformly.',
          'A reliable starting ratio for filter coffee or French press is 1:16—roughly 15 grams of ground coffee (about two generous tablespoons) to 240 ml of hot water just off the boil (92–95°C).',
        ],
      },
      {
        id: 'common-home-mistakes',
        heading: 'Four Common Home Brewing Mistakes to Skip',
        level: 3,
        paragraphs: [
          '1. Using boiling water straight on dark grounds—let the kettle rest 30 seconds first to avoid scorching.',
          '2. Eyeballing scoops inconsistently—a simple digital kitchen scale instantly removes guesswork.',
          '3. Skipping a quick paper filter rinse—rinsing removes papery taste and pre-warms your mug.',
          '4. Letting brewed coffee sit on a hot plate—pour only what you will enjoy fresh, or decant into a warm carafe.',
        ],
        internalLink: {
          label: 'Learn more about grind sizes in our Farm to Cup guide',
          to: '/our-coffee',
        },
      },
    ],
  },
];
