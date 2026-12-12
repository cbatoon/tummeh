export const Reaction = Object.freeze({
  LOVED_IT: 'PEAK',
  FINE: 'MID',
  DIDNT_LIKE: "GEEG",
});

export const REACTION_ORDER = [
  Reaction.LOVED_IT,
  Reaction.FINE,
  Reaction.DIDNT_LIKE,
];

export const DishCategory = Object.freeze({
  PIZZA: 'Pizza',
  BURGER: 'Burger',
  TACOS: 'Tacos',
  NOODLES: 'Noodles',
  DUMPLINGS: 'Dumplings',
  SUSHI: 'Sushi',
  SANDWICH: 'Sandwich',
  DESSERT: 'Dessert',
  DRINK: 'Drink',
  OTHER: 'Other',
});

// tags (cuisines in OSM)
export const Cuisine = Object.freeze({
  PIZZA: 'pizza',
  ITALIAN: 'italian',
  CHINESE: 'chinese',
  JAPANESE: 'japanese',
  SUSHI: 'sushi',
  KOREAN: 'korean',
  MEXICAN: 'mexican',
  INDIAN: 'indian',
  THAI: 'thai',
  AMERICAN: 'american',
  BURGER: 'burger',
  COFFEE: 'coffee_shop',
  ASIAN: 'asian',
  CAFE: 'cafe',
  CHICKEN: 'chicken',
  SEAFOOD: 'seafood',
  OTHER: 'other',


});

export const toCuisine = osmCuisine => {
  const first = (osmCuisine ? osmCuisine : '').split(';')[0].trim().toLowerCase();
  return Object.values(Cuisine).includes(first) ? first : Cuisine.OTHER;
};

export const cuisineLabel = cuisine =>
  (cuisine.charAt(0).toUpperCase() + cuisine.slice(1)).replace(/_/g, ' ');

export const ListTab = Object.freeze({
  BEEN: 'Been',
  FAVORITES: 'Favorites',
});