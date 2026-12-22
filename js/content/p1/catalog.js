// Year 1 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in Malaysia.
// kp: 'core' = most of the page is in the new Year 1 curriculum (KP2027, from January 2027); 'extra' = an extra challenge.
// The reasons are in docs/KSSR-ALIGNMENT.md.
// Topic ids carry a "p1" prefix so they never clash with other levels (progress is stored by id).
export const PARTS = [
  { id: 'A', title: 'Maths Abilities', blurb: 'Build your number sense, sense of size, symbol sense, calculation power, shape sense, logical thinking and modelling skills.', color: '#0f9d94' },
  { id: 'B', title: 'Maths Methods', blurb: 'Learn two powerful methods: draw a diagram and work backwards.', color: '#ff6b5b' },
  { id: 'C', title: 'Everyday Maths', blurb: 'Eight pages written for the new 2027 curriculum: places in a line, comparing numbers, money, time, the calendar, measuring and pictographs.', color: '#7b61ff' },
];
export const UNITS = [
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#0f9d94',
    topics: [
      { id: 'p1t01', n: 1, title: 'Tens and Ones: Place Value', kp: 'core' },
      { id: 'p1t02', n: 2, title: 'Writing Numbers', kp: 'core' },
      { id: 'p1t03', n: 3, title: 'Reading Numbers', kp: 'extra' },
    ] },
  { id: 2, part: 'A', title: 'Sense of Size', icon: 'bar', color: '#4aa8ff',
    topics: [
      { id: 'p1t04', n: 4, title: 'Longer or Shorter?', kp: 'core' },
      { id: 'p1t05', n: 5, title: 'Heavier or Lighter?', kp: 'extra' },
      { id: 'p1t06', n: 6, title: 'Faster or Slower?', kp: 'extra' },
      { id: 'p1S1', n: 'Story', title: 'Maths Story: Weighing the Baby Elephant', feature: true, kp: 'extra' },
      { id: 'p1S2', n: 'Story', title: 'Maths Story: Breakfast in Record Time', feature: true, kp: 'extra' },
    ] },
  { id: 3, part: 'A', title: 'Symbol Sense', icon: 'logic', color: '#7b61ff',
    topics: [
      { id: 'p1t07', n: 7, title: 'Using + and − Signs', kp: 'core' },
      { id: 'p1t08', n: 8, title: 'Filling In with > and <', kp: 'extra' },
    ] },
  { id: 4, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#ff6b5b',
    topics: [
      { id: 'p1t09', n: 9, title: 'How Adding Works', kp: 'extra' },
      { id: 'p1t10', n: 10, title: 'Making Tens', kp: 'core' },
      { id: 'p1L1', n: 'Life', title: 'Maths in Life: Why Is There No RM3 Coupon?', feature: true, kp: 'core' },
    ] },
  { id: 5, part: 'A', title: 'Shape Sense', icon: 'geometry', color: '#f2a516',
    topics: [
      { id: 'p1t11', n: 11, title: 'Points, Lines, Faces and Solids', kp: 'extra' },
      { id: 'p1t12', n: 12, title: 'Solid Shapes', kp: 'extra' },
      { id: 'p1t13', n: 13, title: 'Counting Cubes', kp: 'extra' },
      { id: 'p1t14', n: 14, title: 'Flat Shapes', kp: 'core' },
      { id: 'p1t15', n: 15, title: 'Cutting and Joining Shapes', kp: 'core' },
      { id: 'p1L2', n: 'Life', title: 'Maths in Life: Why Are Wheels Round?', feature: true, kp: 'extra' },
      { id: 'p1L3', n: 'Life', title: 'Maths in Life: The Strong Triangle', feature: true, kp: 'extra' },
    ] },
  { id: 6, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#7b61ff',
    topics: [
      { id: 'p1t16', n: 16, title: 'Number Patterns', kp: 'extra' },
      { id: 'p1t17', n: 17, title: 'Shape Patterns', kp: 'core' },
      { id: 'p1t18', n: 18, title: 'Missing Digits in + and −', kp: 'extra' },
    ] },
  { id: 7, part: 'A', title: 'Maths Modelling', icon: 'model', color: '#3dbb6b',
    topics: [
      { id: 'p1t19', n: 19, title: 'Counting Shapes', kp: 'extra' },
      { id: 'p1t20', n: 20, title: 'Counting Line Segments', kp: 'extra' },
      { id: 'p1t21', n: 21, title: 'Making Numbers with Cards', kp: 'extra' },
      { id: 'p1L4', n: 'Life', title: 'Maths in Life: How Many Games?', feature: true, kp: 'extra' },
    ] },
  { id: 8, part: 'B', title: 'Draw a Diagram', icon: 'bar', color: '#0f9d94',
    topics: [
      { id: 'p1t22', n: 22, title: 'Queue Problems', kp: 'extra' },
      { id: 'p1t23', n: 23, title: 'Give and Make Equal', kp: 'extra' },
      { id: 'p1t24', n: 24, title: 'Sum and Difference', kp: 'extra' },
    ] },
  { id: 9, part: 'B', title: 'Work Backwards', icon: 'back', color: '#4aa8ff',
    topics: [
      { id: 'p1t25', n: 25, title: 'Undoing Number Sentences', kp: 'core' },
    ] },
  { id: 10, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#3dbb6b',
    topics: [{ id: 'p1CZ', n: '★', title: 'Mixed Challenge Problems', feature: true, kp: 'extra' }] },
  { id: 11, part: 'C', title: 'Numbers in Order', icon: 'number', color: '#0f9d94',
    topics: [
      { id: 'p1t26', n: 26, title: 'First to Tenth', kp: 'core' },
      { id: 'p1t27', n: 27, title: 'More, Less and in Order', kp: 'core' },
      { id: 'p1t28', n: 28, title: 'Add and Take Away up to 30', kp: 'core' },
    ] },
  { id: 12, part: 'C', title: 'Money, Time and Measuring', icon: 'model', color: '#ff6b5b',
    topics: [
      { id: 'p1t29', n: 29, title: 'Coins and Notes', kp: 'core' },
      { id: 'p1t30', n: 30, title: 'What Time Is It?', kp: 'core' },
      { id: 'p1t31', n: 31, title: 'Days, Months and the Calendar', kp: 'core' },
      { id: 'p1t32', n: 32, title: 'Hand Spans and Rulers', kp: 'core' },
    ] },
  { id: 13, part: 'C', title: 'Pictures That Count', icon: 'bar', color: '#4aa8ff',
    topics: [{ id: 'p1t33', n: 33, title: 'Tally Marks and Pictographs', kp: 'core' }] },
];
