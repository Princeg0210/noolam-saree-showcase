/* NOOLAM — catalogue data
   Everything the page renders: moods, looks, silks, the rack, reels, bridal.
   Product imagery is generated for this project; no third-party catalogue is used. */

const TICKER = [
  ['Try the Look', 'Eight Kanjivaram looks, styled head to toe'],
  ['Pure Zari', 'Silver-core zari in every temple border'],
  ['The Rack', 'Every silk on the rail, filterable by hand'],
  ['Bridal', 'Heirloom silks for the day that matters'],
  ['The Looms', 'Handwoven in Kanchipuram, one saree at a time']
];

const MOODS = [
  { label: 'Wedding Edit', img: 'assets/img/mood-1.jpg' },
  { label: 'Kanchipuram Icons', img: 'assets/img/mood-2.jpg' },
  { label: 'Banarasi Heirlooms', img: 'assets/img/mood-3.jpg' },
  { label: 'Festive Radiance', img: 'assets/img/mood-4.jpg' },
  { label: 'Zari Signatures', img: 'assets/img/mood-5.jpg' },
  { label: 'Bridal Élan', img: 'assets/img/mood-6.jpg' }
];

/* --- eight styled looks, each with its own six pieces --- */
const LOOKS = [
  {
    name: 'Ivory Elephant', img: 'assets/img/look-1.jpg',
    pieces: [
      { cat: 'Saree', name: 'Ivory Kanjivaram with Elephant Border', price: 32000 },
      { cat: 'Blouse', name: 'Dusty Rose Silk Blouse', price: 4200 },
      { cat: 'Choker', name: 'Pink Stone Temple Choker', price: 9400 },
      { cat: 'Jhumkas', name: 'Jhumkas with Pearl Drops', price: 4600 },
      { cat: 'Ottiyanam', name: 'Elephant Motif Ottiyanam', price: 15000 },
      { cat: 'Bangles', name: 'Gold and Dusty Rose Bangle Stack', price: 3800 }
    ]
  },
  {
    name: 'Emerald Temple', img: 'assets/img/look-2.jpg',
    pieces: [
      { cat: 'Saree', name: 'Emerald Kanjivaram with Gold Korvai', price: 34500 },
      { cat: 'Blouse', name: 'Marigold Silk Blouse', price: 3900 },
      { cat: 'Choker', name: 'Lakshmi Coin Choker', price: 11200 },
      { cat: 'Jhumkas', name: 'Temple Bell Jhumkas', price: 5200 },
      { cat: 'Ottiyanam', name: 'Vanki Waist Belt', price: 16800 },
      { cat: 'Bangles', name: 'Emerald Glass Bangle Set', price: 2400 }
    ]
  },
  {
    name: 'Saffron Dusk', img: 'assets/img/look-3.jpg',
    pieces: [
      { cat: 'Saree', name: 'Saffron Kanjivaram with Peacock Pallu', price: 29800 },
      { cat: 'Blouse', name: 'Deep Teal Silk Blouse', price: 4400 },
      { cat: 'Choker', name: 'Ruby Drop Choker', price: 12600 },
      { cat: 'Jhumkas', name: 'Kundan Jhumkas', price: 6400 },
      { cat: 'Ottiyanam', name: 'Peacock Ottiyanam', price: 14500 },
      { cat: 'Bangles', name: 'Antique Gold Bangle Pair', price: 4100 }
    ]
  },
  {
    name: 'Midnight Peacock', img: 'assets/img/look-4.jpg',
    pieces: [
      { cat: 'Saree', name: 'Peacock Blue Kanjivaram', price: 36800 },
      { cat: 'Blouse', name: 'Wine Silk Blouse', price: 4200 },
      { cat: 'Choker', name: 'Polki Temple Choker', price: 15400 },
      { cat: 'Jhumkas', name: 'Pearl Chandbali Jhumkas', price: 7200 },
      { cat: 'Ottiyanam', name: 'Kasu Malai Waist Chain', price: 17500 },
      { cat: 'Bangles', name: 'Peacock Kada Pair', price: 5600 }
    ]
  },
  {
    name: 'Rose Attar', img: 'assets/img/look-5.jpg',
    pieces: [
      { cat: 'Saree', name: 'Rose Kanjivaram with Zari Checks', price: 27400 },
      { cat: 'Blouse', name: 'Ivory Silk Blouse', price: 3600 },
      { cat: 'Choker', name: 'Rose Quartz Choker', price: 8800 },
      { cat: 'Jhumkas', name: 'Guttapusalu Jhumkas', price: 6900 },
      { cat: 'Ottiyanam', name: 'Rose Motif Ottiyanam', price: 13200 },
      { cat: 'Bangles', name: 'Rose Gold Bangle Stack', price: 3400 }
    ]
  },
  {
    name: 'Marigold Morning', img: 'assets/img/look-6.jpg',
    pieces: [
      { cat: 'Saree', name: 'Marigold Kanjivaram, Temple Border', price: 31200 },
      { cat: 'Blouse', name: 'Rust Raw Silk Blouse', price: 4000 },
      { cat: 'Choker', name: 'Mango Motif Choker', price: 10200 },
      { cat: 'Jhumkas', name: 'Mango Jhumkas', price: 4800 },
      { cat: 'Ottiyanam', name: 'Coin Ottiyanam', price: 15900 },
      { cat: 'Bangles', name: 'Marigold Bangle Stack', price: 2900 }
    ]
  },
  {
    name: 'Indigo Vine', img: 'assets/img/look-7.jpg',
    pieces: [
      { cat: 'Saree', name: 'Indigo Kanjivaram with Vine Pallu', price: 33400 },
      { cat: 'Blouse', name: 'Powder Blue Silk Blouse', price: 3800 },
      { cat: 'Choker', name: 'Silver Filigree Choker', price: 9600 },
      { cat: 'Jhumkas', name: 'Oxidised Jhumkas', price: 4200 },
      { cat: 'Ottiyanam', name: 'Silver Waist Chain', price: 11800 },
      { cat: 'Bangles', name: 'Indigo Bangle Set', price: 2600 }
    ]
  },
  {
    name: 'Pearl Monsoon', img: 'assets/img/look-8.jpg',
    pieces: [
      { cat: 'Saree', name: 'Pearl Grey Kanjivaram', price: 28900 },
      { cat: 'Blouse', name: 'Charcoal Silk Blouse', price: 4100 },
      { cat: 'Choker', name: 'Pearl and Gold Choker', price: 13400 },
      { cat: 'Jhumkas', name: 'Pearl Drop Jhumkas', price: 5800 },
      { cat: 'Ottiyanam', name: 'Pearl Ottiyanam', price: 14200 },
      { cat: 'Bangles', name: 'Pearl Bangle Stack', price: 3200 }
    ]
  }
];

/* --- pick a silk: flat colour cards --- */
const SILKS = [
  { title: 'Magenta Shop Silk', price: 29800, bg: '#7a2e9d', ink: '#3f1259', img: 'assets/img/model-1.webp' },
  { title: 'Palace Check', price: 19900, bg: '#8f1d22', ink: '#4a0c10', img: 'assets/img/model-2.webp' },
  { title: 'Bengal Garden', price: 24600, bg: '#dfa02a', ink: '#7a4a06', img: 'assets/img/model-8.webp' },
  { title: 'Kanchi Rani', price: 32400, bg: '#c0185c', ink: '#66082c', img: 'assets/img/model-3.webp' },
  { title: 'Benares Gold', price: 41800, bg: '#d9a72c', ink: '#7c5405', img: 'assets/img/model-6.webp' },
  { title: 'Korai Green', price: 18600, bg: '#1c7a4b', ink: '#0a3d24', img: 'assets/img/model-4.webp' },
  { title: 'Sindoor Orange', price: 27500, bg: '#d4612a', ink: '#732c09', img: 'assets/img/model-5.webp' },
  { title: 'Midnight Peacock', price: 34900, bg: '#12414f', ink: '#04212a', img: 'assets/img/model-7.webp' }
];

/* --- the rack: 25 pieces, category filters with live counts --- */
const RACK_CATS = [
  { id: 'all', label: 'All pieces' },
  { id: 'silk', label: 'Silk Sarees' },
  { id: 'half', label: 'Half Sarees' },
  { id: 'blouse-full', label: 'Full-Sleeve Blouses' },
  { id: 'blouse-half', label: 'Half-Sleeve Blouses' },
  { id: 'checked', label: 'Checked Sarees' },
  { id: 'zari', label: 'Zari & Brocade' }
];

const RACK = [
  { id: 's1', name: 'Noolam Temple Gold Brocade', price: 32000, kind: 'saree', cats: ['silk', 'zari'], img: 'assets/img/rack-s1.jpg', hue: 0 },
  { id: 's2', name: 'Neelam Blue Zari Saree', price: 28500, kind: 'saree', cats: ['silk'], img: 'assets/img/rack-s2.jpg', hue: 0 },
  { id: 's3', name: 'Ivory Korvai Kanjivaram', price: 26400, kind: 'saree', cats: ['silk', 'zari'], img: 'assets/img/rack-s3.jpg', hue: 0 },
  { id: 's4', name: 'Magenta Rani Border Saree', price: 31200, kind: 'saree', cats: ['silk'], img: 'assets/img/rack-s4.jpg', hue: 0 },
  { id: 's5', name: 'Marakatham Green Check', price: 22800, kind: 'saree', cats: ['silk', 'checked'], img: 'assets/img/rack-s5.jpg', hue: 0 },
  { id: 's6', name: 'Arasu Purple Silk', price: 29400, kind: 'saree', cats: ['silk'], img: 'assets/img/rack-s6.jpg', hue: 0 },
  { id: 's7', name: 'Sindoor Red Kanjivaram', price: 36500, kind: 'saree', cats: ['silk'], img: 'assets/img/rack-s7.jpg', hue: 0 },
  { id: 's8', name: 'Pavazham Coral Check', price: 24900, kind: 'saree', cats: ['silk', 'checked'], img: 'assets/img/rack-s8.jpg', hue: 0 },
  { id: 's9', name: 'Thamarai Lotus Brocade', price: 33600, kind: 'saree', cats: ['silk', 'zari'], img: 'assets/img/rack-s9.jpg', hue: 0 },
  { id: 'h1', name: 'Half Saree · Kanchi Green', price: 18700, kind: 'saree', cats: ['half'], img: 'assets/img/rack-h1.jpg', hue: 0 },
  { id: 'h2', name: 'Half Saree · Palace Check', price: 16400, kind: 'saree', cats: ['half', 'checked'], img: 'assets/img/rack-h2.jpg', hue: 0 },
  { id: 'h3', name: 'Half Saree · Zari Border', price: 21500, kind: 'saree', cats: ['half', 'zari'], img: 'assets/img/rack-h3.jpg', hue: 0 },
  { id: 'h4', name: 'Half Saree · Coral Plaid', price: 17300, kind: 'saree', cats: ['half', 'checked'], img: 'assets/img/rack-h4.jpg', hue: 0 },
  { id: 'b1', name: 'Saffron Raw Silk Blouse', price: 3600, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b1.jpg', hue: 0 },
  { id: 'b2', name: 'Teal Kanjivaram Blouse', price: 3900, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b2.jpg', hue: 0 },
  { id: 'b3', name: 'Rose Silk Blouse', price: 3400, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b3.jpg', hue: 0 },
  { id: 'b4', name: 'Sage Zari Blouse', price: 4100, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b4.jpg', hue: 0 },
  { id: 'b5', name: 'Wine Brocade Blouse', price: 4300, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b5.jpg', hue: 0 },
  { id: 'b6', name: 'Indigo Silk Blouse', price: 3700, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b6.jpg', hue: 0 },
  { id: 'b7', name: 'Ivory Pearl Blouse', price: 3900, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b7.jpg', hue: 0 },
  { id: 'b8', name: 'Marigold Silk Blouse', price: 3500, kind: 'blouse', sleeve: 'half', cats: ['blouse-half'], img: 'assets/img/rack-b8.jpg', hue: 0 },
  { id: 'f1', name: 'Full-Sleeve Saffron Blouse', price: 4600, kind: 'blouse', sleeve: 'full', cats: ['blouse-full'], img: 'assets/img/rack-f1.jpg', hue: 0 },
  { id: 'f2', name: 'Full-Sleeve Wine Blouse', price: 4900, kind: 'blouse', sleeve: 'full', cats: ['blouse-full'], img: 'assets/img/rack-f2.jpg', hue: 0 },
  { id: 'f3', name: 'Full-Sleeve Sage Blouse', price: 4700, kind: 'blouse', sleeve: 'full', cats: ['blouse-full'], img: 'assets/img/rack-f3.jpg', hue: 0 },
  { id: 'f4', name: 'Full-Sleeve Rose Blouse', price: 4500, kind: 'blouse', sleeve: 'full', cats: ['blouse-full'], img: 'assets/img/rack-f4.jpg', hue: 0 }
];

/* --- muse reels --- */
const REELS = [
  { n: '04', title: 'Pachai Pattu', fabric: 'Kanjivaram Silk', place: "The bride's chamber", time: '0:15', img: 'assets/img/reel-1.jpg', video: 'assets/video/reel-1.mp4' },
  { n: '05', title: 'Galli Sindoor', fabric: 'Georgette Silk', place: 'Old-city lanes', time: '0:38', img: 'assets/img/reel-2.jpg', video: 'assets/video/reel-2.mp4' },
  { n: '03', title: 'Kaali Banarasi', fabric: 'Banarasi Katan', place: 'Studio, Varanasi red', time: '0:17', img: 'assets/img/reel-3.jpg', video: 'assets/video/reel-3.mp4' },
  { n: '02', title: 'Marina Morning', fabric: 'Hand-block Cotton', place: 'Mylapore to the sea', time: '0:31', img: 'assets/img/reel-4.jpg', video: 'assets/video/reel-4.mp4' },
  { n: '01', title: 'Ponni Kanjivaram', fabric: 'Tissue Kanjivaram', place: 'Lamp room, Kanchipuram', time: '0:18', img: 'assets/img/reel-5.jpg', video: 'assets/video/reel-5.mp4' }
];

/* --- bridal --- */
const BRIDAL = [
  { name: 'Rakta Kalyana Pattu', meta: 'Pattu · Gold zari pallu', price: 41500, img: 'assets/img/bridal-1.jpg', disc: '' },
  { name: 'Manjal Kalyanam Pattu', meta: 'Pattu · Red-gold pallu', price: 27300, img: 'assets/img/bridal-2.jpg', disc: '-8%' },
  { name: 'Pavazha Muhurtham', meta: 'Kanjivaram · Coral border', price: 38900, img: 'assets/img/mood-1.jpg', disc: '-10%' },
  { name: 'Kumkum Heirloom', meta: 'Pattu · Temple pallu', price: 46200, img: 'assets/img/bridal-3.jpg', disc: '' },
  { name: 'Neelambari Bridal', meta: 'Kanjivaram · Zari korvai', price: 52800, img: 'assets/img/mood-3.jpg', disc: '-10%' },
  { name: 'Thanga Vow', meta: 'Tissue · Gold on gold', price: 33700, img: 'assets/img/mood-5.jpg', disc: '-8%' },
  { name: 'Malligai Dawn', meta: 'Pattu · Ivory pallu', price: 29900, img: 'assets/img/mood-2.jpg', disc: '' }
];
