// Unit 15 · Smart Money — original content, Malaysian context.
// KSSR Year 4 Money: saving and spending records, budgets, needs and wants, payment instruments, foreign currency (3.1 to 3.7).
import { grid } from './chart.js';

// ---------- t29 · My money plan ----------
const t29 = {
  id: 't29',
  title: 'My Money Plan',
  intro: 'A <b>budget</b> is a plan for your money: how much comes in, how much goes out and how much you save. Write it down, and a big wish becomes a few small steps.',
  skills: ['Keep a money record', 'Plan savings for a goal', 'Put needs before wants'],
  img: { src: 'img/p4/t29-banner.webp', alt: 'A family sits around a kitchen table with a coin tin, a notebook and a pot of tea.' },
  explore: {
    setup: 'Wei Ming wants a badminton racket that costs <b>RM60</b>. He gets <b>RM25</b> pocket money every week and spends <b>RM15</b> on food at school. How many weeks must he save?',
    img: { src: 'img/p4/t29-explore.webp', alt: 'Wei Ming drops a coin into a hen-shaped clay tabung, with a badminton shuttlecock on the table beside him.' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'RM60 is so much. I will never have it!' },
      { who: 'leo', mood: 'teach', text: `Make a plan. Write what comes <b>in</b> and what goes <b>out</b> each week. What is left is your <b>saving</b>.${grid(['Each week', 'RM'], ['money in', 25], ['money out', 15], ['saving', 10])}` },
      { who: 'weiming', text: 'I can save RM10 a week. 60 ÷ 10 = <b>6 weeks</b>. That is not so long!' },
      { who: 'aisyah', text: 'You also got RM20 in angpau. If you save that first, you need only RM60 − RM20 = RM40 more.' },
      { who: 'weiming', mood: 'happy', text: '40 ÷ 10 = <b>4 weeks</b>. I will put the angpau in my tabung today!' },
      { who: 'leo', mood: 'teach', text: 'Keep a record every week. If you spend more one week, you will see it at once and can change your plan.' },
    ],
  },
  keys: [
    { title: 'Saving', text: 'Saving = money in − money out.' },
    { title: 'How long?', text: 'Weeks needed = goal ÷ saving each week.' },
    { title: 'Needs first', text: 'Pay for what you need, save a little, then think about wants.' },
    { title: 'Write it down', text: 'A record shows where your money goes.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nurul gets <b>RM20</b> pocket money a week. She spends <b>RM14</b>. How much can she save each week?', template: 'RM{0}', blanks: [{ answer: 6 }],
      hint: 'Saving = money in − money out.', solution: ['20 − 14 = 6.', 'She saves <b>RM6</b> a week.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Kavin saves <b>RM9</b> every week. He wants a set of story books that costs <b>RM45</b>. How many weeks must he save?', template: '{0} weeks', blanks: [{ answer: 5 }],
      hint: 'How many groups of RM9 are in RM45?', solution: ['45 ÷ 9 = 5.', 'He must save for <b>5</b> weeks.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Why is it useful to write down what you spend?', options: ['The money grows by itself.', 'You can see where your money goes and plan better.', 'Shops give you a lower price.'], answer: 1,
      hint: 'Think about what Wei Ming does with his record.', solution: ['A record does not change prices or make money grow.', '<b>You can see where your money goes and plan better.</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `This is Arjun's record for one week. How much came in? How much went out? How much is left?${grid(['Item', 'In (RM)', 'Out (RM)'], ['pocket money', 25, ''], ['helping at the stall', 10, ''], ['food', '', 18], ['bus fare', '', 4])}`, template: 'in: RM{0}<br>out: RM{1}<br>left: RM{2}', blanks: [{ answer: 35 }, { answer: 22 }, { answer: 13 }],
      hint: 'Add each column on its own. Then subtract.', solution: ['In: 25 + 10 = <b>RM35</b>. Out: 18 + 4 = <b>RM22</b>.', 'Left: 35 − 22 = <b>RM13</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Dayang has <b>RM30</b>. She <b>needs</b> exercise books for RM8 and a bus card for RM12. She also <b>wants</b> a toy for RM15. She buys the needs first. Can she buy the toy too?', options: ['Yes, with RM5 left.', 'Yes, with nothing left.', 'No, she needs RM5 more.'], answer: 2,
      hint: 'How much is left after the exercise books and the bus card?', solution: ['8 + 12 = 20, and 30 − 20 = RM10 left.', 'The toy costs RM15, and 15 − 10 = 5. <b>No, she needs RM5 more.</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Encik Rahim plans <b>RM500</b> for Hari Raya: <b>RM220</b> for food, <b>RM180</b> for clothes, and the rest for duit raya. How much is for duit raya?', template: 'RM{0}', blanks: [{ answer: 100 }],
      hint: 'Add food and clothes. Take the total away from RM500.', solution: ['220 + 180 = 400.', '500 − 400 = <b>RM100</b> for duit raya.'] },
    { id: 'g', level: 2, type: 'blanks', think: 'error', prompt: `Suresh made a mistake in the last line of his record. What should the last balance be?${grid(['What happened', 'RM', 'Balance (RM)'], ['start', '', 40], ['birthday gift', '+15', 55], ['school trip', '−22', 33], ['snacks', '−8', 30])}`, template: 'RM{0}', blanks: [{ answer: 25 }],
      hint: 'Start from the line before: RM33. What happens next?', solution: ['40 + 15 = 55 ✓ and 55 − 22 = 33 ✓.', '33 − 8 = <b>RM25</b>, not RM30.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Aisyah wants to save <b>RM90</b> in <b>6 weeks</b> for a school camp. She gets <b>RM25</b> a week. What is the <b>most</b> she can spend each week?', template: 'RM{0}', blanks: [{ answer: 10 }],
      hint: 'First find how much she must save each week.', solution: ['She must save 90 ÷ 6 = RM15 a week.', '25 − 15 = <b>RM10</b> is the most she can spend.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Hafiz has <b>RM18</b> in his tabung and saves <b>RM4</b> a week. Mei Ling has <b>RM6</b> and saves <b>RM7</b> a week. After how many weeks do they have the <b>same amount</b>?', template: '{0} weeks', blanks: [{ answer: 4 }],
      hint: 'How much more does Hafiz have now? How much of that gap does Mei Ling close each week?', solution: ['The gap is 18 − 6 = RM12. Mei Ling closes 7 − 4 = RM3 of it each week.', '12 ÷ 3 = <b>4</b> weeks. Check: 18 + 16 = 34 and 6 + 28 = 34 ✓.'] },
  ],
  adult: '<b>Curriculum link:</b> KSSR Mathematics Year 4, Money (standards 3.3 and 3.4: plan a budget, keep a record of savings and spending, put needs before wants). Questions h and i are KBAT.<br><b>Common mistakes:</b> dividing the goal by the pocket money instead of by the saving; forgetting money already saved.<br><b>Tip:</b> give your child a small notebook and keep a real savings and spending record together for two weeks.',
};

// ---------- t30 · Smart spending ----------
const t30 = {
  id: 't30',
  title: 'Smart Spending',
  intro: 'A smart buyer asks three questions. What does <b>one</b> cost? Do I <b>need</b> that many? What do I <b>really pay</b> at the counter, by cash, card or e-wallet?',
  skills: ['Find the price of one', 'Round cash to 5 sen', 'Know ways to pay'],
  img: { src: 'img/p4/t30-banner.webp', alt: 'A lively morning market with vegetable sellers, spices and shoppers carrying woven baskets.' },
  explore: {
    setup: 'At the market in Kuching, Dayang and her mother want belacan crackers. A pack of <b>3 packets costs RM5.40</b>. A pack of <b>5 packets costs RM8.50</b>. Which is the better buy?',
    img: { src: 'img/p4/t30-explore.webp', alt: 'Dayang and her mother compare two packs of crackers at a market stall.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'RM5.40 is less than RM8.50. So the small pack is cheaper?' },
      { who: 'leo', mood: 'teach', text: 'You pay less, but you also get less. Find the price of <b>one packet</b> in each pack.' },
      { who: 'chloe', text: 'Small pack: 5.40 ÷ 3 = <b>RM1.80</b> each. Big pack: 8.50 ÷ 5 = <b>RM1.70</b> each. The big pack is cheaper for each packet!' },
      { who: 'leo', mood: 'teach', text: 'Now the second question. How many packets do you <b>need</b>?' },
      { who: 'chloe', text: 'Only 3, for our picnic. If we buy 5, we pay 8.50 − 5.40 = <b>RM3.10</b> more, and two packets may go soft.' },
      { who: 'chloe', mood: 'happy', text: 'So today the small pack is the smart choice. Cheaper for each packet is good only if we use them all!' },
    ],
  },
  keys: [
    { title: 'Price of one', text: 'Total price ÷ number of items. Then compare.' },
    { title: 'Need it?', text: 'A cheap price is a waste if you do not use the extra.' },
    { title: 'Cash and 5 sen', text: 'There is no 1 sen coin, so a cash total is rounded to the nearest 5 sen. Card and e-wallet payments are exact.' },
    { title: 'Count everything', text: 'Online, add the delivery fee before you compare.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Uncle Lim sells <b>4 mangoes for RM10</b>. What is the price of one mango?', template: 'RM{0}', blanks: [{ answer: 2.5 }],
      hint: 'Share RM10 equally among 4 mangoes.', solution: ['10 ÷ 4 = 2.50.', 'One mango costs <b>RM2.50</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Farah has <b>RM50</b> in her mother\'s e-wallet. She pays <b>RM12.30</b> for lunch and <b>RM8.70</b> for a book. How much is left?', template: 'RM{0}', blanks: [{ answer: 29 }],
      hint: 'Add the two payments. The sen make a whole ringgit.', solution: ['12.30 + 8.70 = 21.00.', '50 − 21 = <b>RM29</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'With which way to pay do you <b>buy now and pay the bank later</b>?', options: ['cash', 'debit card', 'credit card'], answer: 2,
      hint: 'A debit card takes money from your own bank account straight away.', solution: ['Cash and a debit card use money you already have.', 'With a <b>credit card</b>, you borrow from the bank and must pay it back on time.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which is cheaper <b>for each bottle</b>: <b>6 bottles for RM9.00</b> or <b>4 bottles for RM6.40</b>?', options: ['6 bottles for RM9.00', '4 bottles for RM6.40', 'They are the same.'], answer: 0,
      hint: 'Find the price of one bottle in each pack.', solution: ['9.00 ÷ 6 = RM1.50. 6.40 ÷ 4 = RM1.60.', '<b>6 bottles for RM9.00</b> is cheaper for each bottle.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'When you pay by <b>cash</b>, the total is rounded to the <b>nearest 5 sen</b>. How much cash do you pay for a bill of <b>RM7.43</b>? And for a bill of <b>RM12.61</b>?', template: 'RM7.43 → RM{0}<br>RM12.61 → RM{1}', blanks: [{ answer: 7.45 }, { answer: 12.6 }],
      hint: 'Is 43 sen nearer to 40 sen or 45 sen? Is 61 sen nearer to 60 sen or 65 sen?', solution: ['43 is nearer to 45, so you pay <b>RM7.45</b>.', '61 is nearer to 60, so you pay <b>RM12.60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Ravi buys <b>3 notebooks</b> at <b>RM2.35</b> each. He pays with a <b>RM10</b> note. How much change does he get?', template: 'RM{0}', blanks: [{ answer: 2.95 }],
      hint: 'Find the cost of 3 notebooks first.', solution: ['3 × 2.35 = RM7.05.', '10.00 − 7.05 = <b>RM2.95</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A school bag costs <b>RM70</b> at the shop. Online, it costs <b>RM80</b> with <b>RM15 off</b>, but delivery is <b>RM6.50</b>. What is the online total? How much do you <b>save</b> by buying at the shop?', template: 'online: RM{0}<br>save: RM{1}', blanks: [{ answer: 71.5 }, { answer: 1.5 }],
      hint: 'Take away the discount. Then add the delivery fee.', solution: ['80 − 15 = 65, and 65 + 6.50 = <b>RM71.50</b>.', '71.50 − 70 = 1.50. You save <b>RM1.50</b> at the shop.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A stall says, "Buy 2 karipap, get 1 free!" One karipap costs <b>RM1.20</b>. Puan Siti takes <b>9</b> karipap. How much does she pay?', template: 'RM{0}', blanks: [{ answer: 7.2 }],
      hint: 'In every group of 3 karipap, she pays for 2.', solution: ['9 karipap make 3 groups of 3. She pays for 3 × 2 = 6 karipap.', '6 × 1.20 = <b>RM7.20</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two friends each have a bill of <b>RM2.42</b>. They pay cash. How much do they pay altogether if they pay <b>one by one</b>? How much if they pay the two bills <b>together</b> as one total?', template: 'one by one: RM{0}<br>together: RM{1}', blanks: [{ answer: 4.8 }, { answer: 4.85 }],
      hint: 'Round only when someone pays. RM2.42 is rounded to RM2.40.', solution: ['One by one: 2.40 + 2.40 = <b>RM4.80</b>.', 'Together: 2.42 + 2.42 = 4.84, which is rounded to <b>RM4.85</b>. A 5 sen surprise!'] },
  ],
  adult: '<b>Curriculum link:</b> KSSR Mathematics Year 4, Money (standards 3.1, 3.4, 3.6 and 3.7: calculate with money, decide wisely, ways to pay, solve problems). Rounding a cash total to 5 sen is how Malaysian shops work. Questions h and i are KBAT. Prices are made up for practice.<br><b>Common mistakes:</b> comparing total prices when the packs are different sizes; forgetting delivery fees.<br><b>Tip:</b> at the supermarket, choose two sizes of the same item and find which is cheaper for each unit.',
};

// ---------- t31 · Money around the world ----------
const t31 = {
  id: 't31',
  title: 'Money Around the World',
  intro: 'Every country has its own money, called its <b>currency</b>. To travel or shop, we <b>exchange</b> ringgit for it. The <b>rate</b> tells us how much we get. Real rates change every day, so this page uses easy <b>practice rates</b>.',
  skills: ['Know our neighbours\' money', 'Change ringgit to other money', 'Change it back to compare'],
  img: { src: 'img/p4/t31-banner.webp', alt: 'Travellers with suitcases walk through a bright airport hall with tall glass walls.' },
  explore: {
    setup: 'Arjun\'s family is taking the train from Padang Besar to Hat Yai in Thailand. At the money changer, the practice rate is <b>RM1 = 8 baht</b>. Arjun has <b>RM50</b> of his own savings. How many baht will he get?',
    img: { src: 'img/p4/t31-explore.webp', alt: 'Arjun and his father stand at a money changer\'s counter and talk to a friendly woman.' },
    steps: [
      { who: 'arjun', text: 'Each ringgit becomes 8 baht. So I <b>multiply</b>: 50 × 8 = <b>400 baht</b>. I am rich!' },
      { who: 'leo', mood: 'teach', text: 'The number is bigger, but the <b>value is the same</b>. 400 baht buys about what RM50 buys.' },
      { who: 'arjun', mood: 'think', text: 'In Hat Yai, a bowl of noodles costs 64 baht. Is that expensive?' },
      { who: 'leo', mood: 'teach', text: 'Change it back to ringgit. Every 8 baht is RM1, so <b>divide</b> by 8.' },
      { who: 'arjun', text: '64 ÷ 8 = 8. The noodles cost <b>RM8</b>. That is about the same as at home!' },
      { who: 'arjun', mood: 'happy', text: 'To get baht, I multiply. To go back to ringgit, I divide. Now I can compare any price.' },
    ],
  },
  keys: [
    { title: 'Ringgit to baht', text: 'RM1 = 8 baht: multiply by 8.' },
    { title: 'Baht to ringgit', text: 'RM1 = 8 baht: divide by 8.' },
    { title: 'Bigger number?', text: 'A bigger number does not mean more value. Compare in the same currency.' },
    { title: 'Rates change', text: 'Real rates change every day. Check before you travel.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which currency is used in <b>Japan</b>?', options: ['baht', 'yen', 'rupiah', 'pound'], answer: 1,
      hint: 'Baht is from Thailand. Rupiah is from Indonesia.', solution: ['Thailand uses baht, Indonesia uses rupiah and the United Kingdom uses pounds.', 'Japan uses the <b>yen</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The practice rate is <b>RM1 = 8 baht</b>. How many baht do you get for <b>RM30</b>?', template: '{0} baht', blanks: [{ answer: 240 }],
      hint: 'Each ringgit gives 8 baht.', solution: ['30 × 8 = 240.', 'You get <b>240</b> baht.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The practice rate is <b>S$1 = RM3</b>. A book in Singapore costs <b>S$15</b>. How much is that in ringgit?', template: 'RM{0}', blanks: [{ answer: 45 }],
      hint: 'Every Singapore dollar is worth RM3.', solution: ['15 × 3 = 45.', 'The book costs <b>RM45</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The practice rate is <b>RM1 = 4 000 rupiah</b>. In Medan, a bowl of bakso costs <b>20 000 rupiah</b>. How much is that in ringgit?', template: 'RM{0}', blanks: [{ answer: 5 }],
      hint: 'How many groups of 4 000 are in 20 000?', solution: ['20 000 ÷ 4 000 = 5.', 'The bakso costs <b>RM5</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Dayang\'s aunt lives in Miri and drives to Brunei. The practice rate is <b>B$1 = RM3</b>. How many Brunei dollars does she get for <b>RM60</b>?', template: 'B${0}', blanks: [{ answer: 20 }],
      hint: 'She needs RM3 for each Brunei dollar.', solution: ['60 ÷ 3 = 20.', 'She gets <b>B$20</b>.'] },
    { id: 'f', level: 2, type: 'mcq', think: 'error', prompt: 'Suresh says, "RM50 is worth more than S$20, because 50 is more than 20." The practice rate is <b>S$1 = RM3</b>. Which is true?', options: ['RM50 is worth more.', 'S$20 is worth more.', 'They are worth the same.'], answer: 1,
      hint: 'Change S$20 into ringgit first.', solution: ['20 × 3 = 60, so S$20 is the same as RM60.', 'RM60 is more than RM50, so <b>S$20 is worth more</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The same T-shirt costs <b>160 baht</b> in Hat Yai and <b>RM24</b> in Kangar. The practice rate is <b>RM1 = 8 baht</b>. What is the Hat Yai price in ringgit? How much cheaper is it?', template: 'price: RM{0}<br>cheaper by: RM{1}', blanks: [{ answer: 20 }, { answer: 4 }],
      hint: 'Change baht to ringgit by dividing by 8.', solution: ['160 ÷ 8 = <b>RM20</b>.', '24 − 20 = <b>RM4</b> cheaper.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Last month the rate was <b>RM1 = 8 baht</b>. Today it is <b>RM1 = 9 baht</b>. Puan Kamala changes <b>RM200</b> today. How many <b>more</b> baht does she get than last month?', template: '{0} baht', blanks: [{ answer: 200 }],
      hint: 'How many more baht does she get for each ringgit?', solution: ['She gets 9 − 8 = 1 more baht for each ringgit.', '200 × 1 = <b>200</b> more baht. Check: 1 800 − 1 600 = 200 ✓.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Kiran changes <b>RM100</b> into baht at <b>RM1 = 8 baht</b>. He spends <b>560 baht</b>. At home he changes the rest back at the <b>same rate</b>. How much does he get in ringgit?', template: 'RM{0}', blanks: [{ answer: 30 }],
      hint: 'How many baht did he have at first? How many are left?', solution: ['100 × 8 = 800 baht. 800 − 560 = 240 baht left.', '240 ÷ 8 = <b>RM30</b>. Another way: he spent 560 ÷ 8 = RM70, and 100 − 70 = 30.'] },
  ],
  adult: '<b>Curriculum link:</b> KSSR Mathematics Year 4, Money (standard 3.5: currencies of major countries and the value of RM1 in them). Questions h and i are KBAT. The rates are rounded for easy practice and are <b>not</b> today\'s rates. Money changers also buy and sell at two different rates, so in real life you lose a little each time.<br><b>Common mistakes:</b> multiplying when you should divide; thinking a bigger number means more value.<br><b>Tip:</b> look up today\'s real rate together and find the price of your child\'s favourite snack in another currency.',
};

export default { t29, t30, t31 };
