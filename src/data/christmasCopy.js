export const BLESSING_MODES = {
  classic: {
    id: 'classic',
    label: 'Warm & Classic',
    verse:
      'May the quiet glow of Christmas morning fill your home with peace, generous laughter around the table, and memories you carry warmly into every season of the coming year.',
    signature: 'With love, gratitude & season’s blessings',
  },
  funny: {
    id: 'funny',
    label: 'Light & Funny',
    verse:
      'May your tree lights untangle on the very first try, your hot cocoa stay perpetually warm, your wrapping paper cut in one clean glide, and every alarm clock stay silent until January.',
    signature: 'With holiday cheer & zero calorie counting',
  },
};

export const HOLIDAY_MOMENTS = [
  {
    id: 'moment-01',
    number: '01',
    time: '08:00 AM',
    title: 'Hot Cocoa & Morning Lights',
    description:
      'First quiet sips by the glowing tree while frost sparkles on the windowpane and cinnamon drifts from the kitchen.',
    icon: 'cocoa',
  },
  {
    id: 'moment-02',
    number: '02',
    time: '10:30 AM',
    title: 'Unwrapping & Laughter',
    description:
      'Velvet ribbons untied, paper flying across the rug, and the unmistakable joy of finding the exact gift someone hoped for.',
    icon: 'gift',
  },
  {
    id: 'moment-03',
    number: '03',
    time: '02:00 PM',
    title: 'Feast Without Counting Calories',
    description:
      'A golden table crowded with warm dishes, clinking glasses, second helpings of dessert, and stories told twice.',
    icon: 'feast',
  },
  {
    id: 'moment-04',
    number: '04',
    time: '08:30 PM',
    title: 'Cozy Wishes for 2027',
    description:
      'Lantern light dimmed low, wool blankets pulled close, and bright toasts to health, peace, and new adventures ahead.',
    icon: 'lantern',
  },
];

export const GIFT_TAG_ENVELOPES = [
  {
    id: 'tag-01',
    label: 'GIFT NOTE · I',
    frontTitle: 'For Quiet Mornings',
    frontSubtitle: 'Tied in Velvet Ribbon',
    wishTitle: '“May stillness find you whenever you need it.”',
    wishBody:
      'Wishing you slow snow-bright mornings, steaming mugs, and zero reasons to check the clock before noon.',
  },
  {
    id: 'tag-02',
    label: 'GIFT NOTE · II',
    frontTitle: 'For Sweet Tables',
    frontSubtitle: 'Sealed in Brushed Gold',
    wishTitle: '“May every cookie bake golden & soft.”',
    wishBody:
      'Here is to overflowing dessert plates, warm candlelight, and laughter that lingers long after dinner ends.',
  },
  {
    id: 'tag-03',
    label: 'GIFT NOTE · III',
    frontTitle: 'For the Coming Year',
    frontSubtitle: 'Pressed on Cotton Stock',
    wishTitle: '“May 2027 open every bright door for you.”',
    wishBody:
      'Sending you twelve fresh months of good health, joyful surprises, and company that feels effortless.',
  },
];

export const SHARE_CARD_TONES = {
  heartfelt: {
    id: 'heartfelt',
    label: 'Heartfelt',
    salutation: (to) => `Dearest ${to || 'Friend'},`,
    message: (to) =>
      `Wishing ${
        to || 'you'
      } a truly magical Christmas filled with peace, candlelight, and the warmth of everyone you hold dear. May the new year bring abundant joy to your doorstep.`,
    closing: 'With warmest Christmas blessings,',
  },
  funny: {
    id: 'funny',
    label: 'Funny',
    salutation: (to) => `Merry Christmas, ${to || 'Legend'}!`,
    message: (to) =>
      `Here’s hoping ${
        to || 'your'
      } December includes zero tangled fairy lights, unlimited shortbread cookies, and polite amnesia regarding any New Year’s resolutions until February.`,
    closing: 'Warmly (and saving you a cookie),',
  },
  family: {
    id: 'family',
    label: 'Family',
    salutation: (to) => `To ${to || 'Our Favorite People'},`,
    message: (to) =>
      `Sending our love and brightest Christmas wishes to ${
        to || 'you and your family'
      }! Grateful for every shared memory this year and looking forward to many cozy moments ahead.`,
    closing: 'Merry Christmas & Happy New Year,',
  },
};
