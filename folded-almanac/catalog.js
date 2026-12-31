'use strict';

const bracelets = [
  {
    "id": "01",
    "imageClass": "bloom",
    "name": "Sharon’s Bloom",
    "price": 52,
    "element": "Wood",
    "han": "木",
    "term": "Grain Rain",
    "zh": "谷雨",
    "n": "06",
    "season": "Late Spring",
    "materials": "Flower agate, amazonite & garnet",
    "image": "images/lux-sharon-s-bloom.jpg",
    "url": "pdp.html",
    "alt": "Sharon’s Bloom with flower agate, green amazonite and garnet on ivory silk"
  },
  {
    "id": "02",
    "imageClass": "thread",
    "name": "Lydia’s Thread",
    "price": 56,
    "element": "Metal",
    "han": "金",
    "term": "White Dew",
    "zh": "白露",
    "n": "15",
    "season": "Autumn",
    "materials": "Amethyst, clear quartz & silver-tone caps",
    "image": "images/lux-lydia-s-thread.jpg",
    "url": "pdp.html?piece=02",
    "alt": "Lydia’s Thread with violet amethyst, clear quartz and silver-tone caps on ivory silk",
    "story": "White Dew marks the cooler mornings of early autumn. Autumn is a time of gathering in. In the Five Elements, it belongs to Metal. Beside deep violet amethyst, a thread of light in clear quartz looks like dew on the edge of a leaf. The fine edges of the silver-tone caps echo Metal’s clean lines.",
    "meaning": "Lydia’s Thread captures the clear, quiet light of early autumn. Give it as a thank-you to someone who always finds room for one more at the table."
  },
  {
    "id": "03",
    "imageClass": "ophir",
    "name": "Ophir Light",
    "price": 62,
    "element": "Earth",
    "han": "土",
    "term": "Major Heat",
    "zh": "大暑",
    "n": "12",
    "season": "Late Summer",
    "materials": "Golden rutilated quartz",
    "image": "images/lux-ophir-light.jpg",
    "url": "pdp.html?piece=03",
    "alt": "Ophir Light with golden rutilated quartz beads on ivory silk",
    "story": "Major Heat opens Late Summer. In the Five Elements, this season belongs to Earth, whose color is yellow. Fine golden strands of rutile run through the large quartz beads like ripe grain in late-summer light. As you turn your wrist, the light shifts from bead to bead. The gold stays constant, a reminder of Earth’s steadiness.",
    "meaning": "Ophir Light recalls the gold of late summer at harvest time. For a graduation gift, tuck in a note about a moment when the graduate made you proud."
  }
];

// The series has no catalog IDs or prices. Term numbers match the listing filters.
const seriesBracelets = [
  {slug:'wood-green', element:'Wood', terms:['01', '03'], name:'Green crystal bracelet'},
  {slug:'wood-spring', element:'Wood', terms:['02', '04'], name:'Pale green and blush pink crystal bracelet'},
  {slug:'fire-pink', element:'Fire', terms:['05', '08'], name:'Pale pink crystal bracelet'},
  {slug:'fire-amber', element:'Fire', terms:['07', '09'], name:'Amber-orange crystal bracelet'},
  {slug:'fire-red', element:'Fire', terms:['10', '11'], name:'Deep red crystal bracelet'},
  {slug:'earth-yellow', element:'Earth', terms:['13'], name:'Golden yellow crystal bracelet'},
  {slug:'earth-smoky', element:'Earth', terms:['14'], name:'Smoky brown crystal bracelet'},
  {slug:'metal-clear', element:'Metal', terms:['16'], name:'Clear and white crystal bracelet'},
  {slug:'metal-lavender', element:'Metal', terms:['17'], name:'Pale lavender crystal bracelet'},
  {slug:'metal-amethyst', element:'Metal', terms:['18'], name:'Deep purple amethyst bracelet'},
  {slug:'water-aquamarine', element:'Water', terms:['19'], name:'Pale aquamarine bracelet'},
  {slug:'water-white', element:'Water', terms:['20', '21'], name:'Milky white crystal bracelet'},
  {slug:'water-black', element:'Water', terms:['22', '24'], name:'Black crystal bracelet'},
  {slug:'water-blue', element:'Water', terms:['23'], name:'Deep and pale blue crystal bracelet'},
].map(piece => ({
  ...piece,
  alt: piece.name + ' on ivory silk',
  image: 'images/lux-' + piece.slug + '.jpg',
  url: 'pdp.html?series=' + piece.slug
}));

const elementCharacters = {Wood:'木',Fire:'火',Earth:'土',Metal:'金',Water:'水'};

const calendarTerms = [
  [
    "立春",
    "Beginning of Spring",
    "The first buds are still tightly folded. We look for the pale green just inside the scales."
  ],
  [
    "雨水",
    "Rain Water",
    "Raindrops gather on bare branches. In the studio, we set translucent stones against ivory silk."
  ],
  [
    "惊蛰",
    "Awakening of Insects",
    "The first thunder of spring carries across the fields. Small flecks of color appear in the grass."
  ],
  [
    "春分",
    "Spring Equinox",
    "Day and night draw level. A thin band of green divides the two halves of a cloudy bead."
  ],
  [
    "清明",
    "Pure Brightness",
    "The air clears after rain. New leaves show their veins when the sun comes through."
  ],
  [
    "谷雨",
    "Grain Rain",
    "In the last weeks of spring, a small garnet among green amazonite beads hints at the warmth to come."
  ],
  [
    "立夏",
    "Beginning of Summer",
    "Summer opens with a flash of garnet red, the small accent that first appeared at Grain Rain."
  ],
  [
    "小满",
    "Grain Buds",
    "Grain begins to fill its husk. The pale green of the field is taking on a yellow cast."
  ],
  [
    "芒种",
    "Grain in Ear",
    "The bristles on each ear of grain turn copper in the low evening sun."
  ],
  [
    "夏至",
    "Summer Solstice",
    "At the longest day, we hold garnet to the light to see how far the red goes."
  ],
  [
    "小暑",
    "Minor Heat",
    "Heat settles into the garden walls. Their red deepens just before dusk."
  ],
  [
    "大暑",
    "Major Heat",
    "Late Summer begins at Major Heat. Threads of rutile catch the light like ripe grain moving in the wind."
  ],
  [
    "立秋",
    "Beginning of Autumn",
    "The first evening breeze moves through the fields. Late summer gold still lingers at the edges."
  ],
  [
    "处暑",
    "End of Heat",
    "As the heat recedes, the last warm golds give way to the clear light of autumn."
  ],
  [
    "白露",
    "White Dew",
    "At first light, a line of dew traces the edges of leaves. A thread of clear quartz catches the same light."
  ],
  [
    "秋分",
    "Autumn Equinox",
    "On the second equinox, the first fallen leaves lie flat against the earth."
  ],
  [
    "寒露",
    "Cold Dew",
    "The air cools overnight. Morning dew turns a spider’s web into a fine silver net."
  ],
  [
    "霜降",
    "Frost’s Descent",
    "A thin rim of frost picks out every serration on a leaf. The garden takes on the look of an engraving."
  ],
  [
    "立冬",
    "Beginning of Winter",
    "At the opening of winter, we study the dark reflections of trees in still water."
  ],
  [
    "小雪",
    "Minor Snow",
    "A light snowfall softens the lines between stones along the path."
  ],
  [
    "大雪",
    "Major Snow",
    "Under deeper snow, the only dark lines left in the garden are the branches."
  ],
  [
    "冬至",
    "Winter Solstice",
    "On the shortest day, the sun lies low enough to carry a narrow beam across the worktable."
  ],
  [
    "小寒",
    "Minor Cold",
    "Clear ice gathers along the edge of a pond, trapping small pockets of air."
  ],
  [
    "大寒",
    "Major Cold",
    "The last term of the year closes with a bare branch. At its tip, the next bud is already taking shape."
  ]
];
