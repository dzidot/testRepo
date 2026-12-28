// Centralized data, copy, and local image paths for Wander Bliss.
// All photographs are expected inside /public/images/ matching the paths below.

export const CONTACT_INFO = {
  brandName: 'Wander Bliss',
  email: 'hello@wanderbliss.in',
  phone: '+91 98450 21409',
  whatsappNumber: '919845021409',
  baseCity: 'Kochi & Bengaluru, South India',
  instagram: 'https://instagram.com',
  youtube: 'https://youtube.com',
  x: 'https://x.com',
};

export const NAV_LINKS = [
  { label: 'Packages', href: '#packages' },
  { label: 'Hidden Destinations', href: '#destinations' },
  { label: 'Custom Trips', href: '#custom-trip' },
  { label: 'Field Journal', href: '#journal' },
  { label: 'Travel Guides', href: '#guides' },
  { label: 'About & Contact', href: '#about' },
];

export const TERRAIN_VIBES = [
  'All Vibes',
  'Forest Jeep Trails',
  'Hidden Cascades',
  'Misty Plantations',
  'Quiet Reservoirs',
];

export const MAIN_STATES = [
  'All',
  'Kerala',
  'Karnataka',
  'Tamil Nadu',
  'Andhra Pradesh',
];

export const HERO_POLAROIDS = [
  {
    id: 'hero-rocky',
    image: '/images/hero-waterfall-rocky.jpg',
    alt: 'Tiered rocky waterfall cascading through mossy Western Ghats stone',
    title: 'Thoovanam Upper Tier',
    caption: 'Monsoon roar before 7 AM',
    state: 'Kerala',
    coords: '10.2968° N, 77.2692° E',
    elevation: '1,240m',
    tilt: -3.2,
    positionClass: 'top-[2%] left-[4%] w-[48%] z-10',
    aspectClass: 'aspect-[16/10]',
    floatOffset: 6,
    floatDuration: 7.2,
  },
  {
    id: 'hero-sunset',
    image: '/images/hero-waterfall-sunset.jpg',
    alt: 'Aerial view of a wide rainforest waterfall glowing under a golden sunset sky',
    title: 'Athirappilly Backwater Gorge',
    caption: 'Last light over Chalakudy river',
    state: 'Kerala',
    coords: '10.2851° N, 76.5698° E',
    elevation: '410m',
    tilt: 2.1,
    positionClass: 'top-[0%] right-[14%] w-[36%] z-20',
    aspectClass: 'aspect-[3/4]',
    floatOffset: -7,
    floatDuration: 8.1,
  },
  {
    id: 'hero-tea',
    image: '/images/hero-tea-hills.jpg',
    alt: 'Golden sunrise over contoured tea plantation hills in the Western Ghats',
    title: 'Megamalai High Wavy Ridge',
    caption: 'First cup above the cloud line',
    state: 'Tamil Nadu',
    coords: '9.6997° N, 77.3996° E',
    elevation: '1,520m',
    tilt: -3.8,
    positionClass: 'bottom-[4%] left-[0%] w-[37%] z-30',
    aspectClass: 'aspect-[3/4]',
    floatOffset: 8,
    floatDuration: 6.8,
  },
  {
    id: 'hero-jeep',
    image: '/images/hero-jeep-trail.jpg',
    alt: '4x4 safari jeeps winding down a muddy forest trail flanked by towering eucalyptus trees',
    title: 'Gavi Eucalyptus Corridor',
    caption: 'Permit-only 4x4 track, 42 km',
    state: 'Kerala',
    coords: '9.4357° N, 77.1656° E',
    elevation: '1,180m',
    tilt: 1.8,
    positionClass: 'bottom-[1%] left-[31%] w-[34%] z-25',
    aspectClass: 'aspect-[4/5]',
    floatOffset: -5,
    floatDuration: 7.7,
  },
  {
    id: 'hero-reservoir',
    image: '/images/hero-reservoir.jpg',
    alt: 'Calm golden sunrise reflecting across a quiet forest reservoir and dam bridge',
    title: 'Parambikulam Weir Crossing',
    caption: 'Dead-silent water at dusk',
    state: 'Tamil Nadu',
    coords: '10.4090° N, 76.7830° E',
    elevation: '615m',
    tilt: 2.6,
    positionClass: 'bottom-[6%] right-[0%] w-[35%] z-15',
    aspectClass: 'aspect-[10/9]',
    floatOffset: 5,
    floatDuration: 8.6,
  },
];

export const STATE_TILES = [
  {
    name: 'Kerala',
    image: '/images/state-kerala.jpg',
    alt: 'Misty mountain ridge and hidden forest waterfall in Kerala',
    packageCount: 2,
    bestSeason: 'Oct – Mar',
    coords: '10.8505° N, 76.2711° E',
    teaser: 'Sandalwood valleys, permit-only Cardamom Hills tracks, and orchid estates beyond Munnar.',
    caption: 'Quiet valleys past the hairpin bends',
    tilt: -1.8,
  },
  {
    name: 'Karnataka',
    image: '/images/state-karnataka.jpg',
    alt: 'Lush green rainforest valley and dramatic rock monoliths in Karnataka',
    packageCount: 2,
    bestSeason: 'Sep – Feb',
    coords: '13.5027° N, 75.0956° E',
    teaser: 'Monsoon research stations, karst limestone spires, and spice-town waterfalls.',
    caption: 'Where the Malnad rains never hurry',
    tilt: 1.4,
  },
  {
    name: 'Tamil Nadu',
    image: '/images/state-tamilnadu.jpg',
    alt: 'High-altitude cloud-covered tea estates in Tamil Nadu',
    packageCount: 2,
    bestSeason: 'Oct – Apr',
    coords: '9.6997° N, 77.3996° E',
    teaser: 'Forgotten colonial tea bungalows, wildlife corridors, and silent dam basins.',
    caption: 'Winding estates with zero tour buses',
    tilt: -1.2,
  },
  {
    name: 'Andhra Pradesh',
    image: '/images/state-andhra.jpg',
    alt: 'Red rock canyon gorge and bamboo forest stream in Andhra Pradesh',
    packageCount: 2,
    bestSeason: 'Nov – Feb',
    coords: '14.8152° N, 78.2882° E',
    teaser: 'Red-rock canyons, subterranean stalactite caverns, and bamboo-lined tribal creeks.',
    caption: 'Eastern Ghats carved in rust & water',
    tilt: 2.0,
  },
];

export const SECONDARY_REGIONS = [
  {
    name: 'Telangana',
    highlights: 'Ramappa Temple, Bogatha Waterfalls, Ananthagiri Ridge',
    season: 'Oct – Feb',
    note: 'Available as bespoke add-on circuits from Hyderabad.',
  },
  {
    name: 'Puducherry',
    highlights: 'Auroville Hidden Trails, Pichavaram Mangroves, Tranquebar Coast',
    season: 'Nov – Mar',
    note: 'Slow coastal extensions paired with Tamil Nadu hill loops.',
  },
];

export const PACKAGES = [
  {
    id: 'kanthalloor-marayoor',
    title: 'Kanthalloor & Marayoor Mist Trails',
    state: 'Kerala',
    vibes: ['Misty Plantations', 'Hidden Cascades'],
    image: '/images/pkg-kanthalloor.jpg',
    alt: 'Terraced fruit orchards and misty valleys in Kanthalloor, Kerala',
    coords: '10.2141° N, 77.1930° E',
    elevation: '1,530m',
    whySkip: 'No luxury mall resorts; tucked past Chinnar dry forests',
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    groupCap: 'Max 8 Travelers',
    price: 14500,
    caption: 'Apples, sandalwood & cold mountain rain',
    tilt: -1.6,
    summary:
      'Drive through Kerala’s only rain-shadow sandalwood reserve into high-altitude terraced farms growing apples, passionfruit, and garlic, ending at quiet stone waterfalls untouched by day-trippers.',
    quickFacts: {
      state: 'Kerala',
      bestSeason: 'Sep – Mar',
      idealStay: 'Orchard Stone Cottage & Mud Homestay',
      nearestHub: 'Cochin Intl. Airport (145 km) / Udumalpet Rail (52 km)',
      difficulty: 'Easy to Moderate',
    },
    itinerary: [
      {
        day: 1,
        title: 'Into the Sandalwood Reserve',
        detail:
          'Pick up from Udumalpet or Cochin early morning. Cross the Chinnar dry-deciduous forest checkpost with a local naturalist, spot grizzled giant squirrels along the river bend, and reach Marayoor for a late lunch of estate-grown rice and drumstick sambar. Evening walk through the century-old sandalwood groves and Megalithic dolmens.',
      },
      {
        day: 2,
        title: 'Orchard Lanes & Keezhanthoor Falls',
        detail:
          'Wake to mountain mist drifting through plum and apple orchards in Kanthalloor. Hike an old bridle path past garlic terraces to Keezhanthoor waterfall, where we picnic on warm pathiri and wild honey. Afternoon visit to a traditional wood-fired jaggery mill (Marayoor sharkara) run by third-generation farmers.',
      },
      {
        day: 3,
        title: 'Pampadum Shola Cloud Forest',
        detail:
          'Pre-dawn drive to the edge of Pampadum Shola National Park for a guided 6 km walk under moss-draped shola canopies. Spot Nilgiri flycatchers and watch valley fog peel off the Tamil Nadu border ridge. Sunset tea and campfire dinner at our stone cottage overlooking the valley.',
      },
      {
        day: 4,
        title: 'Hidden Dolmens & Scenic Return',
        detail:
          'Slow morning picking farm herbs before descending past Lakkam’s upper pool viewpoint and quiet eucalyptus lanes. Drop-off at Cochin Airport or Udumalpet Railway Station by early evening with packed estate jaggery and spice parcels.',
      },
    ],
    eatAndTips: [
      'Warm Marayoor jaggery poured over steamed jackfruit ada at sunset.',
      'Kanji with roasted garlic pickle made from high-altitude Kanthalloor cloves.',
      'Pack light woollens — even in March, night temperatures dip below 11°C.',
      'Cash is handy at the jaggery huts and village tea stalls; signal is patchy.',
    ],
    inclusions: [
      '3 nights in vetted orchard stone cottages (twin sharing)',
      'All breakfasts, dinners, and trail picnic lunches',
      'Private 4x4/SUV transfers from pickup hub',
      'Forest entry permits and resident naturalist guide',
    ],
    exclusions: [
      'Flights or train tickets to Cochin / Udumalpet',
      'Personal purchases (sandalwood oil, jaggery, spices)',
      'Camera fees imposed by forest checkposts',
    ],
  },
  {
    id: 'gavi-rainforest',
    title: 'Gavi Rainforest & Reservoir Expedition',
    state: 'Kerala',
    vibes: ['Forest Jeep Trails', 'Quiet Reservoirs'],
    image: '/images/pkg-gavi.jpg',
    alt: '4x4 jeep winding beside a misty emerald reservoir inside Gavi rainforest',
    coords: '9.4357° N, 77.1656° E',
    elevation: '1,180m',
    whySkip: 'Strict daily forest pass cap keeps crowds under 30 vehicles',
    duration: '3 Days / 2 Nights',
    daysCount: 3,
    groupCap: 'Max 6 Travelers',
    price: 16200,
    caption: 'Dawn mist & silent oars on Gavi lake',
    tilt: 1.5,
    summary:
      'Traverse the permit-regulated Angamoozhy-Gavi-Vandiperiyar jungle corridor in custom 4x4 jeeps. Paddle across mirror-still reservoirs surrounded by Cardamom Hills wildlife and sleep inside the buffer zone.',
    quickFacts: {
      state: 'Kerala',
      bestSeason: 'Oct – Mar',
      idealStay: 'Cardamom Planter’s Bungalow & Forest Eco-Camp',
      nearestHub: 'Kottayam Rail (118 km) / Cochin Intl. Airport (175 km)',
      difficulty: 'Moderate',
    },
    itinerary: [
      {
        day: 1,
        title: 'The Permit-Only Forest Gate',
        detail:
          'Enter the Moozhiyar checkpost with pre-arranged forest passes. Drive slowly past Kakki and Anathode reservoirs with frequent stops for Malabar giant squirrels, hornbills, and wild elephant sightings from a safe distance. Check into the heritage bungalow overlooking emerald cardamom valleys.',
      },
      {
        day: 2,
        title: 'Dawn Canoe & Sabarimala View Ridge',
        detail:
          'Slip wooden canoes onto Gavi reservoir as morning mist lifts off the water. After a hot appam and vegetable stew breakfast, take a guided forest trail with tribal trackers through evergreen canopy to a quiet ridge overlooking the valley floor. Late-afternoon jeep loop to Kochupampa dam.',
      },
      {
        day: 3,
        title: 'Vallakkadavu Exit & Spice Estate Walk',
        detail:
          'Sunrise birding around the bungalow garden, then exit through the scenic Vallakkadavu bamboo corridor toward Vandiperiyar. Stop at a small family-run pepper and cardamom drying yard for freshly brewed spiced black coffee before afternoon drop-off in Kottayam.',
      },
    ],
    eatAndTips: [
      'Kappa (tapioca) paired with spicy Travancore river-fish curry after the jeep ride.',
      'Cardamom-infused sulaimani tea brewed over wood fires at dusk.',
      'Avoid bright neon clothing inside the buffer zone — earth tones keep wildlife calm.',
      'No mobile network inside Gavi; inform family before entering Moozhiyar gate.',
    ],
    inclusions: [
      '2 nights in heritage planter bungalow & eco-stay',
      'Forest department entry & vehicle permits',
      '4x4 jeep charter for all jungle tracks',
      'Guided canoeing and local tracker fees',
    ],
    exclusions: [
      'Travel to Kottayam or Cochin pickup points',
      'Personal rain gear or leech socks (available to borrow)',
      'Extra snacks or bottled beverages',
    ],
  },
  {
    id: 'agumbe-barkana',
    title: 'Agumbe Rainforest & Barkana Falls',
    state: 'Karnataka',
    vibes: ['Hidden Cascades', 'Forest Jeep Trails'],
    image: '/images/pkg-agumbe.jpg',
    alt: 'Thick emerald rainforest canopy dropping down to Barkana Falls in Agumbe',
    coords: '13.5027° N, 75.0956° E',
    elevation: '820m',
    whySkip: 'Most travelers rush past on the highway toward Udupi beaches',
    duration: '3 Days / 2 Nights',
    daysCount: 3,
    groupCap: 'Max 8 Travelers',
    price: 12800,
    caption: 'Tin roofs, monsoon tea & rainforest frogs',
    tilt: -1.3,
    summary:
      'Stay in a 130-year-old heritage red-tile Malnad home inside the "Cherrapunji of the South." Hike to Barkana and Onake Abbi falls, join night-time amphibian walks, and watch Arabian Sea sunsets from misty cliffs.',
    quickFacts: {
      state: 'Karnataka',
      bestSeason: 'Sep – Feb (Post-Monsoon Lush)',
      idealStay: '130-Year Heritage Malnad Thotti Mane',
      nearestHub: 'Mangaluru Airport (102 km) / Udupi Rail (55 km)',
      difficulty: 'Moderate',
    },
    itinerary: [
      {
        day: 1,
        title: 'Ghat Curves & Sunset Point',
        detail:
          'Ascend the winding 14 hairpin bends from Udupi into Agumbe’s misty ridge. Settle into our traditional courtyard home with hot neer dosa and jaggery-coconut milk. Walk to the quiet forest clearing near Sunset Point before dusk and enjoy an evening storytelling session on Malnad architecture.',
      },
      {
        day: 2,
        title: 'Onake Abbi & Barkana Gorge',
        detail:
          'Early trek through wet evergreen forest to Onake Abbi waterfall—descend mossy steps to view the ribbon cascade plunging through red laterite cliffs. After lunch at a local home kitchen, drive via backroads to Barkana Falls viewpoint, followed by a guided dusk herpetology walk to spot bush frogs and vine snakes.',
      },
      {
        day: 3,
        title: 'Kundadri Cloud Peak & Coffee Return',
        detail:
          'Pre-sunrise drive to Kundadri hill’s 17th-century stone Jain shrine perched above rolling cloud beds. Sip fresh estate filter kaapi with piping-hot akki roti at a family homestay in Sringeri foothills before returning to Udupi or Mangaluru by afternoon.',
      },
    ],
    eatAndTips: [
      'Authentic Malnad kashaya (herbal pepper-cumin tonic) after a damp forest walk.',
      'Pathrode (colocasia leaves steamed with spiced rice paste) at the village home.',
      'Leech socks are provided for post-monsoon trails; wear quick-dry trail shoes.',
      'Agumbe is best experienced slowly — don’t skip the afternoon veranda rain.',
    ],
    inclusions: [
      '2 nights in a restored heritage Malnad homestay',
      'Home-cooked Malnad breakfasts, lunches, and dinners',
      'Certified rainforest guide and night-walk naturalist',
      'Private AC vehicle transfers from Udupi / Mangaluru',
    ],
    exclusions: [
      'Intercity rail or flight fare',
      'Personal trekking boots and rain jackets',
      'Optional temple donations',
    ],
  },
  {
    id: 'yana-sirsi',
    title: 'Yana Caves & Sirsi Cascade Trail',
    state: 'Karnataka',
    vibes: ['Hidden Cascades', 'Forest Jeep Trails'],
    image: '/images/pkg-yana-sirsi.jpg',
    alt: 'Towering dark crystalline karst monoliths rising above lush forest in Yana',
    coords: '14.5882° N, 74.5600° E',
    elevation: '610m',
    whySkip: 'Overshadowed by Gokarna’s beach strip just 55 km west',
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    groupCap: 'Max 8 Travelers',
    price: 13900,
    caption: 'Black limestone spires hidden in Sahyadri green',
    tilt: 1.9,
    summary:
      'Leave the coastal crowds behind to explore the jagged black karst monoliths of Yana, swim beneath secluded forest falls like Sathodi and Vibhooti, and wander quiet areca-nut farms around Sirsi.',
    quickFacts: {
      state: 'Karnataka',
      bestSeason: 'Oct – Feb',
      idealStay: 'Areca-Nut Plantation Eco-Stay',
      nearestHub: 'Hubballi Airport (105 km) / Kumta Rail (52 km)',
      difficulty: 'Moderate',
    },
    itinerary: [
      {
        day: 1,
        title: 'Into the Areca Valleys of Sirsi',
        detail:
          'Depart Hubballi or Kumta through winding spice country into Sirsi. Check in to an eco-stay tucked amid towering betel-nut palms and vanilla vines. Late-afternoon walk to Sahasralinga’s sculpted riverbeds where hundreds of ancient stone carvings sit inside the Shalmala stream.',
      },
      {
        day: 2,
        title: 'Bhairaveshwara & Mohini Monoliths',
        detail:
          'Start early at Yana before local pilgrims arrive. Walk the quiet 3 km forest corridor into towering 120-meter jagged black limestone peaks rising straight out of dense green canopy. Cool off at nearby Vibhooti Falls pool before heading back for a banana-leaf Havyaka thali.',
      },
      {
        day: 3,
        title: 'Sathodi & Unchalli Thunder',
        detail:
          'Jeep excursion to Sathodi Falls, tucked inside a pristine forest clearing beside a natural swimming lagoon. After a riverside picnic, continue through thick bamboo tracts to witness the dramatic drop of Unchalli (Lushington) Falls glowing in golden afternoon light.',
      },
      {
        day: 4,
        title: 'Mirjan Fort & Coastal Farewell',
        detail:
          'Morning stop at the moss-covered laterite walls of 16th-century Mirjan Fort near Kumta, almost always empty save for kingfishers and banyan roots. Wrap up with coastal fish or jackfruit thali and drop-off at Kumta station or Hubballi airport.',
      },
    ],
    eatAndTips: [
      'Try Havyaka-style tambli (spiced yogurt cooling drink with forest herbs) every afternoon.',
      'Toddy-free fresh kokum juice sold by backyard farmers near Kumta road.',
      'Wear shoes with solid grip — limestone steps at Yana stay slick after morning dew.',
      'Keep bags zipped near Yana forest trail where bonnet macaques linger.',
    ],
    inclusions: [
      '3 nights at a plantation eco-homestay',
      'All home-style Havyaka meals & trail snacks',
      'Private SUV/jeep transfers & local forest guides',
      'Entry fees to Sathodi, Unchalli & Vibhooti',
    ],
    exclusions: [
      'Air/train tickets to Hubballi or Kumta',
      'Personal swimwear & quick-dry towels',
      'Extra bottled drinks or souvenirs',
    ],
  },
  {
    id: 'megamalai-high-wavy',
    title: 'Megamalai High Wavy Mountains',
    state: 'Tamil Nadu',
    vibes: ['Misty Plantations', 'Quiet Reservoirs'],
    image: '/images/pkg-megamalai.jpg',
    alt: 'Cloud-covered tea plantations and calm high-altitude reservoir in Megamalai',
    coords: '9.6997° N, 77.3996° E',
    elevation: '1,520m',
    whySkip: 'Unpaved estate lanes deter big tourist coaches and day tours',
    duration: '3 Days / 2 Nights',
    daysCount: 3,
    groupCap: 'Max 8 Travelers',
    price: 11900,
    caption: 'Still skies & tea slopes above Madurai',
    tilt: -1.7,
    summary:
      'Known locally as the High Wavy Mountains, Megamalai offers everything people loved about Ooty and Munnar decades ago: mist rolling across quiet tea dams, wild gaur grazing at dusk, and nearly zero traffic.',
    quickFacts: {
      state: 'Tamil Nadu',
      bestSeason: 'Oct – Apr',
      idealStay: 'Restored Tea Estate Bungalow',
      nearestHub: 'Madurai Airport & Rail (125 km)',
      difficulty: 'Easy',
    },
    itinerary: [
      {
        day: 1,
        title: '18 Hairpins into the Clouds',
        detail:
          'Leave Madurai’s temple plains behind and climb past Theni’s grape vineyards into the 18 sharp bends of Megamalai. Pause at Chinna Suruli outer stream, then ascend straight into silver-oak tea country. Evening walk around Highwavys Dam watching wild mist swallow the water.',
      },
      {
        day: 2,
        title: 'Manalar Dam & Maharajamettu Ridge',
        detail:
          'Golden-hour estate jeep drive along the ridgeline connecting Manalar, Venniar, and Iravangalar reservoirs. Stop at Maharajamettu viewpoint looking down sheer cliffs into the emerald Periyar valley of Kerala. Afternoon tea-tasting walk with an estate supervisor who has worked these slopes for 30 years.',
      },
      {
        day: 3,
        title: 'Grape Vineyards & Slow Return',
        detail:
          'Watch sunrise bounce off the mirror-calm waters of Highwavys lake with fresh Madurai-style filter coffee. Descend lazily through Cumbum Valley’s organic vineyard lanes, stopping for fresh seedless grapes and wood-pressed sesame oil before afternoon drop-off in Madurai.',
      },
    ],
    eatAndTips: [
      'Hot kara kuzhi paniyaram with fiery tomato-onion chutney at dawn.',
      'Small-batch estate orthodox black tea bought directly from the Highwavys outlet.',
      'Roads can be rugged — we always use high-clearance SUVs or 4x4s.',
      'Carry extra batteries; cold hill air drains phone charges quickly.',
    ],
    inclusions: [
      '2 nights in a colonial tea estate bungalow',
      'Breakfast, dinner, and afternoon estate high tea',
      'Private high-clearance SUV from Madurai',
      'Guided ridge walk and tea-estate tour',
    ],
    exclusions: [
      'Flights or trains to Madurai',
      'Lunches on transit days',
      'Personal purchases (tea, spices, grapes)',
    ],
  },
  {
    id: 'valparai-sholayar',
    title: 'Valparai Wilderness & Sholayar Backroads',
    state: 'Tamil Nadu',
    vibes: ['Misty Plantations', 'Quiet Reservoirs'],
    image: '/images/pkg-valparai.jpg',
    alt: 'Sweeping emerald tea slopes and silent Sholayar reservoir in Valparai',
    coords: '10.3270° N, 76.9554° E',
    elevation: '1,190m',
    whySkip: '40 hairpin bends keep weekend highway crowds away',
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    groupCap: 'Max 6 Travelers',
    price: 15400,
    caption: '40 bends up to lion-tailed macaque country',
    tilt: 1.3,
    summary:
      'Drive the dramatic 40-hairpin ascent through Anamalai Tiger Reserve to an island of emerald tea plateaus, tracking endangered lion-tailed macaques, Nilgiri tahrs, and serene dam backwaters.',
    quickFacts: {
      state: 'Tamil Nadu',
      bestSeason: 'Oct – Mar',
      idealStay: '1920s Heritage Planter Bungalow',
      nearestHub: 'Coimbatore Airport & Rail (105 km)',
      difficulty: 'Easy to Moderate',
    },
    itinerary: [
      {
        day: 1,
        title: 'The 40-Hairpin Ascent',
        detail:
          'Start from Coimbatore via Pollachi’s coconut groves. Climb the scenic Aliyar–Valparai ghat road, pausing at Loam’s Viewpoint and scanning rocky slopes for Nilgiri tahr. Settle into a wood-paneled 1920s bungalow surrounded by clipped tea gardens and silver oaks.',
      },
      {
        day: 2,
        title: 'Wildlife Tracking & Sholayar Backwaters',
        detail:
          'Join a local conservation biologist at dawn to observe lion-tailed macaques moving through rainforest fragments near Puduthottam. Afternoon drive along the quiet perimeter of Sholayar Dam—one of Asia’s deepest reservoirs—ending at a tucked-away sunset cliff over misty tea valleys.',
      },
      {
        day: 3,
        title: 'Nallamudi Ridge & Athirappilly Forest Link',
        detail:
          'Morning walk through tea pluckers’ paths to Nallamudi Poonjolai for unobstructed views of the Western Ghats escarpment. Optional scenic forest-edge drive down toward Malakkappara and the upper reaches of Athirappilly rainforest before returning for a fireplace dinner.',
      },
      {
        day: 4,
        title: 'Morning Mist & Pollachi Descent',
        detail:
          'Relaxed final morning on the bungalow lawn with estate scones and Nilgiri orange-pekoe tea. Descend early, pausing at a heritage Pollachi jaggery and coconut-oil mill, arriving in Coimbatore by late afternoon.',
      },
    ],
    eatAndTips: [
      'Kongunadu-style mutton or mushroom kola urundai served warm on the veranda.',
      'Fresh Pollachi elaneer (tender coconut) on the drive back down.',
      'Maintain strict 30-meter distance around lion-tailed macaques and wild elephants.',
      'Binoculars are a huge plus here — we lend a pair per two travelers.',
    ],
    inclusions: [
      '3 nights in a heritage 1920s planter bungalow',
      'All estate meals, evening snacks & campfire tea',
      'Private SUV transfers and naturalist guide',
      'Reserve entry fees and binocular loan',
    ],
    exclusions: [
      'Air/rail travel to Coimbatore',
      'Personal purchases & staff tips',
      'Alcoholic beverages',
    ],
  },
  {
    id: 'maredumilli-circuit',
    title: 'Maredumilli Bamboo & Waterfall Circuit',
    state: 'Andhra Pradesh',
    vibes: ['Hidden Cascades', 'Forest Jeep Trails'],
    image: '/images/pkg-maredumilli.jpg',
    alt: 'Clear mountain stream flowing through bamboo forests in Maredumilli, Andhra Pradesh',
    coords: '17.6003° N, 81.7165° E',
    elevation: '440m',
    whySkip: 'Remote Eastern Ghats location far off golden-triangle routes',
    duration: '3 Days / 2 Nights',
    daysCount: 3,
    groupCap: 'Max 8 Travelers',
    price: 11200,
    caption: 'Bamboo chicken & jungle creeks in the East',
    tilt: -1.5,
    summary:
      'Discover the lush, overlooked side of Andhra Pradesh in the Eastern Ghats. Splash through clear bamboo-shaded streams, sample wood-fired tribal cuisine, and camp beneath starry jungle skies.',
    quickFacts: {
      state: 'Andhra Pradesh',
      bestSeason: 'Oct – Feb',
      idealStay: 'Community-Run Forest Bamboo Cottages',
      nearestHub: 'Rajahmundry Airport & Rail (85 km)',
      difficulty: 'Easy to Moderate',
    },
    itinerary: [
      {
        day: 1,
        title: 'Into the Eastern Ghats Canopy',
        detail:
          'Morning pickup from Rajahmundry crossing the Godavari rail bridge into rising green bamboo hills. Stop at Jalatharangini stream for a forest lunch, then check into community-run wooden cottages tucked beside a murmuring creek. Evening demo of traditional bamboo-cooked chicken and jackfruit.',
      },
      {
        day: 2,
        title: 'Amruthadhara & Gudisa Grasslands',
        detail:
          'Pre-dawn 4x4 climb across rugged laterite tracks to Gudisa—a sweeping, wind-blown hilltop grassland floating above sea-like clouds with zero buildings in sight. Later descend to swim near Amruthadhara and Rampa forest cascades, stopping at coffee-pepper tribal hamlets.',
      },
      {
        day: 3,
        title: 'Coffee Estates & Papikondalu View',
        detail:
          'Easy birding walk along the river bank, followed by a visit to the local tribal cooperative selling wild forest honey and shade-grown Eastern Ghats coffee. Return drive to Rajahmundry by late afternoon.',
      },
    ],
    eatAndTips: [
      'Bongulo chicken (or baby corn/jackfruit) slow-roasted inside green bamboo hollows over embers.',
      'Wild honey collected sustainably by Konda Reddi tribal cooperatives.',
      'No ATMs past Rampachodavaram — bring enough cash for local crafts.',
      'Gudisa hilltop gets surprisingly brisk at sunrise; bring a light windbreaker.',
    ],
    inclusions: [
      '2 nights in community-run eco cottages',
      'All meals including authentic bamboo-fired dinner',
      '4x4 jeep charter for Gudisa hilltop track',
      'Local tribal guide & forest entry permits',
    ],
    exclusions: [
      'Flights/trains to Rajahmundry',
      'Personal purchases (honey, coffee)',
      'Individual travel insurance',
    ],
  },
  {
    id: 'gandikota-belum',
    title: 'Gandikota Canyon & Belum Caves',
    state: 'Andhra Pradesh',
    vibes: ['Quiet Reservoirs', 'Forest Jeep Trails'],
    image: '/images/pkg-gandikota.jpg',
    alt: 'Dramatic red rock gorge of Gandikota with the Pennar river glowing at sunset',
    coords: '14.8152° N, 78.2882° E',
    elevation: '320m',
    whySkip: 'Few know South India hides a red-rock river canyon',
    duration: '3 Days / 2 Nights',
    daysCount: 3,
    groupCap: 'Max 8 Travelers',
    price: 12400,
    caption: 'Red-rock gorges & deep limestone caverns',
    tilt: 1.7,
    summary:
      'Witness sunrise over India’s dramatic sandstone gorge carved by the Pennar River, sleep beside the 13th-century fort ramparts under dense desert skies, and descend into the country’s second-largest natural caves.',
    quickFacts: {
      state: 'Andhra Pradesh',
      bestSeason: 'Nov – Feb',
      idealStay: 'Boutique Courtyard Camp & Heritage Guest House',
      nearestHub: 'Kadapa Airport (78 km) / Bengaluru Drive (280 km)',
      difficulty: 'Moderate',
    },
    itinerary: [
      {
        day: 1,
        title: 'Fort Ramparts & Red-Rock Dusk',
        detail:
          'Arrive from Bengaluru or Kadapa by afternoon. Walk past the silent 13th-century Madhavaraya Temple and old granary toward the Pennar gorge rim. Climb flat red boulders for sunset as the horseshoe river canyon turns deep copper and indigo. Night stargazing session away from city glare.',
      },
      {
        day: 2,
        title: 'Canyon Sunrise & Belum Subterranean World',
        detail:
          'Watch first light fill the gorge from the far bastion, then descend safely along the rocky path for quiet riverside kayaking on the still backwaters. After a Rayalaseema lunch, drive across rocky scrublands to Belum Caves—explore 1.5 km of vaulted limestone galleries and stalactite halls.',
      },
      {
        day: 3,
        title: 'Tadipatri Stone Carvings & Return',
        detail:
          'Stop on the return route at the astonishing Chintala Venkataramana temple in Tadipatri, famed for delicate granite carvings almost untouched by tour crowds. Traditional peanut-chutney breakfast before heading back to Kadapa or Bengaluru.',
      },
    ],
    eatAndTips: [
      'Spicy Rayalaseema ragi sangati paired with fiery peanut-garlic podi and natukodi or lentil stew.',
      'Start canyon walks before 7:30 AM — sandstone radiates strong midday heat.',
      'Wear breathable linen layers, a wide-brimmed hat, and grippy trail sandals.',
      'Pack a headlamp if you love exploring the darker outer ramparts at dusk.',
    ],
    inclusions: [
      '2 nights in boutique canyon-edge camp / guesthouse',
      'Breakfast, dinner, and guided stargazing session',
      'Private AC SUV transfers & local historian guide',
      'Kayaking slot & Belum Caves entry tickets',
    ],
    exclusions: [
      'Flights or trains to Kadapa / Bengaluru',
      'Mid-day lunches during road transfers',
      'Personal cameras and tips',
    ],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'No Tour Buses (Max 8 Explorers)',
    description:
      'Every departure is capped at six to eight travelers—small enough to eat at family kitchens, stay silent by a forest stream, and keep a single dinner conversation going.',
    detail: 'Avg. group size: 6 travelers',
  },
  {
    number: '02',
    title: '4x4 Backcountry & Forest Access',
    description:
      'Most coaches turn around where the tarmac ends. We hold seasonal permits, work with local estate drivers, and charter high-clearance jeeps into restricted buffer tracks.',
    detail: '14 permit-only tracks',
  },
  {
    number: '03',
    title: 'Vetted Local Naturalists & Guides',
    description:
      'Our trails are led by conservation biologists, tribal trackers, and retired estate supervisors who grew up beside these hills—not scripted megaphone guides.',
    detail: '100% regional hosts',
  },
  {
    number: '04',
    title: 'Eco-Homestays & Heritage Bungalows',
    description:
      'We skip glass-box chain hotels for 1920s planter bungalows, Malnad tiled courtyard homes, and community-run bamboo cottages where your fare stays in the valley.',
    detail: 'Direct rural stays',
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: 'skip-ooty-megamalai',
    category: 'Hidden Gems',
    readTime: '6 min read',
    date: 'February 2026',
    title: 'Skip Ooty: Why Megamalai Is South India’s Best-Kept Secret',
    excerpt:
      'Eighteen steep hairpins above Madurai’s grape vineyards sits a mist-soaked plateau of colonial tea dams where wild gaur outnumber cars.',
    image: '/images/journal-1.jpg',
    alt: 'Misty tea plantation slopes curving above a quiet mountain dam in Megamalai',
    caption: 'Notes from Highwavys Dam, 6:15 AM',
    linkedPackageId: 'megamalai-high-wavy',
    paragraphs: [
      'Most travelers driving west out of Madurai set their GPS straight for Kodaikanal or Munnar, joining the slow weekend crawl of tour buses climbing into overcrowded viewpoints. Almost no one takes the small fork past Chinnamanur toward the High Wavy Mountains.',
      'By bend number twelve, the eucalyptus scent turns sharp and cold. By bend eighteen, the road opens onto a silent green shelf where five emerald reservoirs sit stitched between clipped tea estates. There are no boating queues here, no candy-colored peddle swans, and no loudspeaker announcements.',
      'The best hour in Megamalai is right around 6:00 AM along the narrow ridge connecting Manalar and Venniar dams. Mist slips down from the Kerala border in slow ribbons, and the only sound is a distant tea-plucking basket shifting against silver-oak bark.',
      'Because the upper estate tracks remain rugged, visit between October and April in a high-clearance vehicle. Carry warm woollens, pack a thermos for sunrise at Maharajamettu, and leave room in your bag for fresh orthodox tea directly from the Highwavys counter.',
    ],
    pullQuote:
      'There are no boating queues here, no souvenir stalls, and no loudspeakers—just silver oak mist and still reservoir water.',
  },
  {
    id: 'quiet-villages-detour',
    category: 'Hills & Nature',
    readTime: '8 min read',
    date: 'January 2026',
    title: '7 Quiet Villages in Tamil Nadu & Kerala Worth the Detour',
    excerpt:
      'From sandalwood orchards in Kanthalloor to red-tiled hamlets edging the Anamalai reserve—slow stops where nobody asks to sell you a magnet.',
    image: '/images/journal-2.jpg',
    alt: 'Winding rural lane framed by traditional tiled roofs and misty green hills',
    caption: 'Morning smoke over Keezhanthoor valley',
    linkedPackageId: 'kanthalloor-marayoor',
    paragraphs: [
      'The magic of southern hill travel rarely lives inside major hill-station towns. It hides thirty kilometers past the last petrol bunk, where one winding tarmac ribbon narrows into concrete tire tracks bordered by wild cardamom and pepper vines.',
      'In Kerala’s Kanthalloor and Keezhanthoor, rain-shadow microclimates allow apple, plum, and winter-garlic orchards to thrive just over the ridge from tropical rainforest. Further south, the tiny border settlement of Vandiperiyar hides dusty jaggery yards and bamboo crossings into Gavi.',
      'Across the Tamil Nadu line, villages like Sethumadai at the foot of the Anamalai climb and tiny estate hamlets around Valparai’s Sholayar rim preserve a slower pace of architecture—verandas wide enough for drying nutmeg and morning conversations over stainless-steel tumblers.',
      'Take your time through these places: turn off the dashboard playlist, greet people sitting on stone steps, leave zero plastic wrappers behind, and buy your spices directly from the farm veranda.',
    ],
    pullQuote:
      'The magic of southern hill travel rarely lives inside major hill stations—it begins thirty kilometers past the last petrol bunk.',
  },
  {
    id: 'western-ghats-food-trails',
    category: 'Food Trails',
    readTime: '5 min read',
    date: 'December 2025',
    title: 'What to Eat on the Road Across the Western Ghats',
    excerpt:
      'A field notebook of wood-fired jaggery mills, Malnad pathrode leaves, Kongunadu spice stops, and where to pull over for real highway kaapi.',
    image: '/images/journal-3.jpg',
    alt: 'Traditional South Indian banana-leaf meal beside steaming brass filter coffee',
    caption: 'Roadside kitchen near Sirsi, noon',
    linkedPackageId: 'agumbe-barkana',
    paragraphs: [
      'Road trips through the Western Ghats should be mapped around morning kitchens instead of tourist pins. Every hundred kilometers of elevation shift changes the grain on the plate, the oil in the pan, and the spice in your tea.',
      'In the Malnad belt around Agumbe and Sirsi, look for small home-run kitchens serving pathrode—tender colocasia leaves layered with tamarind, red chili, and jaggery rice paste, steamed and seared in fresh coconut oil—followed by cooling herbal tambli.',
      'Drop down into Kerala’s high ranges around Marayoor and you’ll smell boiling sugarcane juice long before seeing the wooden shed. Freshly poured Marayoor sharkara eaten warm over jackfruit ada beats every commercial dessert shop on the highway.',
      'And in the Eastern Ghats of Maredumilli, nothing rivals dusk by an open ember pit watching fresh chicken or young jackfruit slow-roast sealed inside a freshly cut section of green forest bamboo.',
    ],
    pullQuote:
      'Every hundred kilometers of elevation shift changes the grain on the plate, the oil in the pan, and the spice in your tea.',
  },
];

export const SEASON_MATRIX = [
  {
    state: 'Kerala (High Ranges & Forests)',
    peak: 'Oct – Mar',
    monsoon: 'Jun – Sep (Lush, heavy leeches)',
    summer: 'Apr – May (Warm, misty evenings)',
    idealFor: 'Gavi canoeing, Kanthalloor orchards, birding',
  },
  {
    state: 'Karnataka (Malnad & Karst)',
    peak: 'Sep – Feb',
    monsoon: 'Jun – Aug (Peak waterfalls, slick rock)',
    summer: 'Mar – May (Warm afternoons, dry caves)',
    idealFor: 'Agumbe night walks, Yana & Sirsi cascades',
  },
  {
    state: 'Tamil Nadu (Cloud Estates)',
    peak: 'Oct – Apr',
    monsoon: 'Jul – Sep (Dramatic valley fog)',
    summer: 'May (Cool high-altitude escape)',
    idealFor: 'Megamalai dams, Valparai wildlife tracking',
  },
  {
    state: 'Andhra Pradesh (Eastern Ghats & Gorge)',
    peak: 'Nov – Feb',
    monsoon: 'Jul – Oct (Roaring bamboo creeks)',
    summer: 'Mar – Jun (Very hot at Gandikota)',
    idealFor: 'Gandikota stargazing, Maredumilli bamboo camps',
  },
];

export const BUDGET_TIERS = [
  {
    tier: 'Backpacker Trail',
    range: '₹3,200 – ₹4,500 / day',
    stays: 'Simple community cottages & forest dorms',
    transport: 'Shared estate jeeps & state bus links',
    meals: 'Local mess tiffin, trail lunches, home kitchens',
    bestFor: 'Solo explorers & agile small groups',
  },
  {
    tier: 'Boutique Explorer (Wander Bliss Signature)',
    range: '₹4,200 – ₹5,800 / day',
    stays: '1920s planter bungalows, Malnad tiled homes, eco-camps',
    transport: 'Private high-clearance SUV & permit-only 4x4 charters',
    meals: 'All estate breakfasts, wood-fired dinners, trail picnics',
    bestFor: 'Couples, photographers & small friend circles',
  },
  {
    tier: 'Private Bespoke Charter',
    range: '₹7,500 – ₹11,000 / day',
    stays: 'Exclusive wing buyouts & private heritage estates',
    transport: 'Dedicated expedition 4x4 + senior naturalist throughout',
    meals: 'Curated regional tasting menus & private campfire evenings',
    bestFor: 'Families, filmmakers & milestone retreats',
  },
];

export const PACKING_LISTS = [
  {
    terrain: 'Rainforest & Monsoon Trails',
    items: [
      'Quick-dry synthetic trekking trousers (skip heavy denim)',
      'Grippy rubber-sole trail shoes + extra wool socks',
      'Breathable poncho or packable rain shell',
      'Dry bags / zip pouches for camera gear & phones',
      'Headlamp or compact warm-beam torch for dusk walks',
    ],
  },
  {
    terrain: 'Misty Tea Hills & High Ranges',
    items: [
      'Light fleece or merino layer (nights drop to 9–12°C)',
      'Windbreaker jacket for open jeep ridgelines',
      'Insulated steel water bottle (zero single-use plastic)',
      'Binoculars for hornbills, tahrs, and giant squirrels',
      'Lip balm & light moisturizer for dry mountain wind',
    ],
  },
  {
    terrain: 'Canyons, Caves & Eastern Ghats',
    items: [
      'Breathable linen or cotton shirts in earth tones',
      'Wide-brimmed sun hat & polarized sunglasses',
      'Grippy closed-toe hiking sandals for rocky river rims',
      'Electrolyte sachets & reusable 1.5L hydration flask',
      'Compact power bank (patchy charging at canyon camps)',
    ],
  },
];

export const RESPONSIBLE_RULES = [
  {
    title: 'Zero Trace & Zero Plastic',
    body: 'We supply filtered refill jugs in every vehicle. Carry home every wrapper, peel, and tissue—forest edges are never garbage pits.',
  },
  {
    title: 'Wildlife Distance & Silence',
    body: 'No loud playlists, drone buzzing, or feeding macaques. Our naturalists hold a strict 30-meter buffer from wild elephants, gaur, and endemic primates.',
  },
  {
    title: 'Temple & Village Etiquette',
    body: 'Wear modest shoulder-and-knee-covering layers inside historic stone shrines. Always ask before photographing local farmers, tribal elders, or ceremonies.',
  },
  {
    title: 'Fair Local Economics',
    body: 'Every homestay host, jeep driver, and forest tracker is paid fair direct rates without middleman markups, keeping rural conservation rewarding.',
  },
];

export const TRAVELER_STORIES = [
  {
    id: 'story-1',
    name: 'Ananya Nair',
    role: 'Architect · Bengaluru',
    trip: 'Megamalai High Wavy Mountains',
    image: '/images/traveler-1.jpg',
    alt: 'Traveler smiling with warm tea overlooking misty green hills at dawn',
    caption: 'First time hearing actual silence in a hill town.',
    quote:
      'We booked Wander Bliss because we were exhausted by Ooty traffic. Sitting on a silent dam wall at 6 AM watching cloud ribbons drift across Megamalai felt like stepping thirty years back in time.',
    tilt: -2.1,
  },
  {
    id: 'story-2',
    name: 'Rohan & Meera Kulkarni',
    role: 'Documentary Filmmakers · Pune',
    trip: 'Gavi Rainforest & Reservoir',
    image: '/images/traveler-2.jpg',
    alt: 'Couple standing beside a wooden canoe on a calm forested lake',
    caption: 'Only six of us on the whole lake that morning.',
    quote:
      'Our forest tracker spotted three Malabar giant squirrels and a flock of great hornbills before breakfast. No megaphone guides, no rushed checklists—just deep local knowledge and extraordinary homemade food.',
    tilt: 1.6,
  },
  {
    id: 'story-3',
    name: 'Vikramaditya Rao',
    role: 'Product Designer · Hyderabad',
    trip: 'Gandikota Canyon & Belum Caves',
    image: '/images/traveler-3.jpg',
    alt: 'Solo traveler sketching on a red sandstone cliff overlooking a winding river gorge',
    caption: 'Stargazing by the fort wall felt unreal.',
    quote:
      'I had lived in Hyderabad for eight years without realizing a sandstone canyon like Gandikota existed a day away. The sunrise kayak and Tadipatri temple detour made it my favorite trip in India.',
    tilt: -1.4,
  },
];

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: January 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you request a custom itinerary or join our monthly Secret Spot Dispatch, we collect only your name, email or phone number, and trip preferences. We do not sell, rent, or trade traveler data with third-party ad networks.',
      },
      {
        heading: 'Permit & Safety Records',
        body: 'Certain protected forest circuits (such as Gavi and Anamalai reserve corridors) require government ID details solely for issuing official forest entry passes. These records are deleted within 30 days of trip completion.',
      },
      {
        heading: 'Communication Preferences',
        body: 'Our dispatch email arrives at most once a month. You can unsubscribe instantly by replying with “Unsubscribe” or emailing hello@wanderbliss.in.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    updated: 'Last updated: January 2026',
    sections: [
      {
        heading: 'Small-Group Booking & Caps',
        body: 'Wander Bliss departures strictly cap group sizes at 6–8 travelers to protect fragile ecosystems. A seat is confirmed only once written itinerary approval and deposit are completed.',
      },
      {
        heading: 'Weather & Forest Permits',
        body: 'Mountain routes and forest tracks remain subject to district forest department regulations and heavy monsoon safety advisories. If a track closes temporarily, we substitute an equivalent offbeat trail or offer full date rescheduling.',
      },
      {
        heading: 'Cancellations & Transfers',
        body: 'Cancel up to 21 days before departure for a full credit or refund minus permit fees already issued. Seat transfers to a friend are welcome up to 7 days prior to pickup.',
      },
    ],
  },
  pledge: {
    title: 'Responsible Tourism Pledge',
    updated: 'Our Charter Across 4 Southern States',
    sections: [
      {
        heading: 'Community First',
        body: 'At least 70% of every trip budget flows directly to regional homestay owners, estate drivers, family kitchens, and tribal trackers inside the destinations we visit.',
      },
      {
        heading: 'Leave No Trace in Fragile Ghats',
        body: 'Every vehicle travels with reusable steel drinking canisters, cloth garbage sacks, and red-light torches for dusk wildlife walks to prevent habitat disruption.',
      },
      {
        heading: 'Low-Volume Protection',
        body: 'We intentionally cap departures per trail each month and avoid publishing GPS coordinates of delicate nesting sites or sacred village shrines on public social feeds.',
      },
    ],
  },
};
