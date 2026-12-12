/*
  Beli scores dishes on a 0-10, and splits that into a 3/3/3 split of reactions:
  I LIKED IT, IT WAS FINE, I DIDN'T LIKE IT
  If multiple dishes have the same reaction, it will prompt the user to compare which is better
  then assign a score based on the choice.
  I will be doing something similar.
  Dishes are placed using binary search. To calculate the specific score
  of the reaction:
    score = max - i * (max - min) / (count - 1)
    max-min = total amount of points that is allocated across the dishes
    count - 1 = how many "gaps" there are between the dishes
    i = index of dish in its reaction (how far it is versus the best dish)
  If two dishes are the same reaction, and dish a is better, then dish a
  swaps positions with dish b.
*/

import { Reaction, REACTION_ORDER } from './enums';

const RANGES = {
  [Reaction.LOVED_IT]: [6.7, 10],
  [Reaction.FINE]: [3.4, 6.6],
  [Reaction.DIDNT_LIKE]: [0, 3.3],
};

export const getSection = (dishes, reaction) =>
  dishes.filter(d => d.reaction === reaction);

export const insertDish = (dishes, newDish, index) => {
  const result = [];
  REACTION_ORDER.forEach(reaction => {
    const section = getSection(dishes, reaction);
    if (reaction === newDish.reaction) section.splice(index, 0, newDish);
    result.push(...section);
  });
  return result;
};


export const withScores = dishes => {
  const result = [];
  REACTION_ORDER.forEach(reaction => {
    const section = getSection(dishes, reaction);
    const [min, max] = RANGES[reaction];
    section.forEach((dish, i) => {
      const score =
        section.length === 1 ? max : max - (i / (section.length - 1)) * (max - min);
      result.push({ ...dish, score: Math.round(score * 10) / 10 });
    });
  });
  return result.map((dish, i) => ({ ...dish, rank: i + 1 }));
};