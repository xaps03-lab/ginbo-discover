export const axes = ['Sweetness', 'Acidity', 'Intensity', 'Adventurousness'];
export const flavours = ['Citrus', 'Herbal', 'Fruity', 'Bitter', 'Floral', 'Spiced'];
const iba = (slug) => 'https://iba-world.com/iba-cocktail/' + slug + '/';
export const drinks = [
  { id: 'daiquiri', name: 'Daiquiri', style: 'Lime-led & crisp', glass: 'coupe', colour: '#cec57e', profile: [2,5,3,2], tags: ['Citrus'], ingredients: ['White Cuban rum','Fresh lime juice','Superfine sugar'], description: 'Fresh lime leads, with just enough sweetness to balance its sharp edge.', method: 'Dissolve the sugar with the other ingredients, shake with ice and strain into a chilled glass.', source: iba('daiquiri') },
  { id: 'negroni', name: 'Negroni', style: 'Bitter & botanical', glass: 'rocks', colour: '#c86242', profile: [2,1,5,4], tags: ['Bitter','Herbal','Citrus'], ingredients: ['Gin','Campari','Sweet red vermouth','Orange'], description: 'Bitters and botanicals make for a bold, lingering sip, with orange on the nose.', method: 'Stir equal parts gin, Campari and sweet red vermouth over ice. Finish with orange.', source: iba('negroni') },
  { id: 'mojito', name: 'Mojito', style: 'Minty & bright', glass: 'high', colour: '#92a77a', profile: [3,4,2,1], tags: ['Herbal','Citrus'], ingredients: ['White Cuban rum','Fresh lime juice','Mint','White cane sugar','Soda water'], description: 'Fresh mint, lime and bubbles give this long drink a light, bright finish.', method: 'Combine mint, sugar and lime. Add ice, rum and soda water and stir lightly.', source: iba('mojito') },
  { id: 'pear', name: 'Pear & Jasmine Fizz', style: 'Soft, floral & sparkling', glass: 'high', colour: '#c9ae63', profile: [5,1,1,2], tags: ['Fruity','Floral'], ingredients: ['Pear nectar','Jasmine tea','Soda water'], description: 'Ripe pear softens the jasmine. Soda lifts the aroma and keeps the finish light.', method: 'Combine chilled tea and pear nectar over ice, then top with soda.', alcoholFree: true },
  { id: 'hibiscus', name: 'Hibiscus & Ginger', style: 'Tart, spiced & vivid', glass: 'rocks', colour: '#bf5470', profile: [1,5,5,5], tags: ['Floral','Spiced','Citrus'], ingredients: ['Hibiscus infusion','Ginger','Lime','Soda water'], description: 'Tart hibiscus and fresh lime meet the heat of ginger.', method: 'Mix chilled hibiscus infusion with ginger and lime. Top with soda.', alcoholFree: true },
  { id: 'peach', name: 'Peach & Basil Cooler', style: 'Ripe fruit & fresh herbs', glass: 'coupe', colour: '#de9a69', profile: [5,3,2,4], tags: ['Fruity','Herbal'], ingredients: ['Peach purée','Basil','Lemon juice','Soda water'], description: 'Sweet peach meets fragrant basil, with a bright edge of lemon.', method: 'Shake peach, basil and lemon with ice. Strain and finish with soda.', alcoholFree: true }
];

export function recommend(values, selected) {
  const weights = [3,3,2,2];
  return drinks.map((drink) => {
    const gaps = drink.profile.map((value, i) => Math.abs(value - values[i]));
    const shared = selected.filter((tag) => drink.tags.includes(tag));
    const distance = gaps.reduce((total, gap, i) => total + gap * weights[i], 0);
    const penalty = selected.length ? 10 * (1 - shared.length / selected.length) : 0;
    const closest = gaps.map((gap, i) => i).sort((a, b) => gaps[a] - gaps[b] || weights[b] - weights[a]).slice(0, 2);
    return { drink, distance: distance + penalty, shared, closest };
  }).sort((a, b) => a.distance - b.distance || a.drink.name.localeCompare(b.drink.name)).slice(0, 3);
}

const responsible = 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/truth-about-holiday-spirits';
export const questions = [
  { topic: 'Ingredients', question: 'What gives a classic Daiquiri its acidity?', answers: ['Orange peel','Fresh lime juice','Dry vermouth'], correct: 1, note: 'Fresh lime supplies the acidity that balances the sugar and rum.', source: iba('daiquiri') },
  { topic: 'Technique', question: 'How is the IBA Negroni mixed?', answers: ['Blended with crushed ice','Shaken and strained','Stirred over ice'], correct: 2, note: 'The IBA method mixes the drink with a gentle stir in an ice-filled glass.', source: iba('negroni') },
  { topic: 'Aromatics', question: 'Which fresh herb is used in the classic Mojito?', answers: ['Mint','Rosemary','Basil'], correct: 0, note: 'Mint flavours the drink and also serves as a garnish.', source: iba('mojito') },
  { topic: 'Proportions', question: 'How much Campari goes into an IBA Negroni compared with the gin?', answers: ['Half as much','The same amount','Twice as much'], correct: 1, note: 'The recipe calls for equal measures of gin, Campari and sweet red vermouth.', source: iba('negroni') },
  { topic: 'Responsible service', question: 'What is a good way to make a gathering inclusive for guests who skip alcohol?', answers: ['Offer a range of alcohol-free drinks','Offer coffee as a way to sober up','Include a drinking challenge'], correct: 0, note: 'Offer a choice of alcohol-free drinks, for example sparkling soda, juice and water.', source: responsible }
];

export const scoreAnswers = (answers) => questions.reduce((score, item, i) => score + (answers[i] === item.correct ? 10 : 0), 0);
export const storageKey = 'ginbo-discover-quiz-v1';
export function periods(now = new Date()) {
  const day = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const month = day.toISOString().slice(0, 7);
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return { month, week: day.toISOString().slice(0, 10) };
}
export function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved.filter((entry) => entry && typeof entry.week === 'string' && typeof entry.month === 'string' && Number.isFinite(entry.points)) : [];
  } catch { return []; }
}
export function saveAttempt(points, date = new Date()) {
  const progress = readProgress();
  const current = periods(date);
  if (progress.some((entry) => entry.week === current.week)) return { progress, saved: false, available: true };
  const updated = [...progress, { ...current, points }];
  try {
    localStorage.setItem(storageKey, JSON.stringify(updated));
    return { progress: updated, saved: true, available: true };
  } catch { return { progress, saved: false, available: false }; }
}