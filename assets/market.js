export const collectionName = 'Go to the F***ing Market';
export const archiveNote = "Based on Ginbo's June 2025 menu. Academic recreation; current availability may differ.";

export const marketDrinks = [
  {
    id: 'tom-collins', name: 'Tom Collins + Cucumber', pairing: 'Cucumber & peppermint',
    glass: 'high', colour: '#91ad77', motif: 'leaf', price: 12, profile: [1,3,1,2], tags: ['Herbal'],
    ingredients: ['Gin Mare', 'Peppermint redistillate', 'Fino sherry', 'Cucumber soda'],
    description: 'Light and green, with cucumber freshness and a cool mint accent.',
    twist: 'Cucumber soda gives the Collins its green character, with peppermint and fino sherry adding another layer.'
  },
  {
    id: 'negroni', name: 'Negroni + Mandarin', pairing: 'Mandarin & chocolate',
    glass: 'rocks', colour: '#c76d42', motif: 'citrus', price: 12, profile: [2,2,5,5], tags: ['Bitter','Citrus'],
    ingredients: ['Chocolate-infused Campari', 'Cinzano 1757 Rosso vermouth', 'Bulldog gin', 'Mandarin redistillate'],
    description: 'Bold and bittersweet, with bright mandarin against a darker chocolate note.',
    twist: 'Chocolate-infused Campari deepens the bitter side of the Negroni while mandarin takes the citrus in a new direction.'
  },
  {
    id: 'daiquiri', name: 'Daiquiri + Green Apple', pairing: 'Green apple & sage',
    glass: 'coupe', colour: '#a3b86e', motif: 'fruit', price: 12, profile: [2,5,2,3], tags: ['Fruity','Herbal'],
    ingredients: ['Havana 3 rum', 'Green apple', 'Sage'],
    description: 'Crisp green apple and a savoury herbal accent from sage.',
    twist: 'Green apple and sage give the familiar rum cocktail a crisp orchard-fruit and herb pairing.'
  },
  {
    id: 'pisco-sour', name: 'Pisco Sour + White Grape', pairing: 'White grape & toasted rice',
    glass: 'coupe', colour: '#c7bf87', motif: 'fruit', price: 12, profile: [2,3,2,4], tags: ['Fruity','Floral'],
    ingredients: ['Pisco 1615 infused with toasted rice', 'Sake', 'White grape'],
    description: 'Delicate grape, with a fragrant grain note from toasted rice and sake.',
    twist: 'White grape echoes the character of pisco, while toasted rice and sake introduce a grain-led contrast.'
  },
  {
    id: 'amaretto-sour', name: 'Amaretto Sour + Mango', pairing: 'Mango & cinnamon',
    glass: 'rocks', colour: '#dfa65e', motif: 'fruit', price: 12, profile: [5,3,4,3], tags: ['Fruity','Spiced'],
    ingredients: ['Disaronno Amaretto', 'Glenmorangie X whisky', 'Mango', 'Cinnamon redistillate'],
    description: 'Rounded mango sweetness with whisky depth and a warm cinnamon accent.',
    twist: 'Mango introduces tropical fruit to the Amaretto Sour, while whisky and cinnamon extend its warmer notes.'
  },
  {
    id: 'moscow-mule', name: 'Moscow Mule + Preserved Lemon', pairing: 'Preserved lemon & ginger',
    glass: 'high', colour: '#d2bd67', motif: 'citrus', price: 12, profile: [2,4,3,4], tags: ['Citrus','Spiced'],
    ingredients: ['Beefeater Black gin', 'Spice redistillate', 'Preserved lemons', 'Ginger beer'],
    description: 'Lively ginger and preserved lemon, with an aromatic spice edge.',
    twist: 'Ginbo’s version pairs a gin base with ginger beer, preserved lemon and spice.',
    alcoholFreeMark: true, option: 'The June 2025 menu listed a Tres Tribus mezcal variation for an additional €7.'
  },
  {
    id: 'espresso-martini', name: 'Espresso Martini + Carob', pairing: 'Carob & espresso',
    glass: 'coupe', colour: '#a27051', motif: 'seed', price: 12, profile: [3,1,5,4], tags: ['Bitter'],
    ingredients: ['Absolut vodka', 'Giffard coconut liqueur', 'Carob', 'Espresso coffee'],
    description: 'Espresso and carob bring roasted depth, with a soft coconut accent.',
    twist: 'Carob adds another roasted note alongside espresso, while coconut liqueur brings a tropical accent.'
  },
  {
    id: 'cosmopolitan', name: 'Cosmopolitan + Cherry', pairing: 'Cherry & lemon verbena',
    glass: 'coupe', colour: '#c46478', motif: 'fruit', price: 12, profile: [3,4,2,2], tags: ['Fruity','Herbal','Floral'],
    ingredients: ['Belvedere vodka', 'Raspberry eau de vie', 'Cherries', 'Lemon verbena'],
    description: 'Bright red fruit with a fragrant lemon-verbena lift.',
    twist: 'Cherry and raspberry give the Cosmopolitan a red-fruit pairing, with lemon verbena adding a herbal lift.'
  },
  {
    id: 'margarita', name: 'Margarita + Preserved Strawberry', pairing: 'Preserved strawberry & tequila',
    glass: 'coupe', colour: '#c96369', motif: 'fruit', price: 12, profile: [4,5,3,3], tags: ['Fruity'],
    ingredients: ['Mijenta tequila', 'Strawberry eau de vie', 'Preserved strawberries'],
    description: 'An expressive sweet-tart profile with layered strawberry character.',
    twist: 'Preserved strawberry and strawberry eau de vie give this tequila classic two expressions of the same fruit.'
  },
  {
    id: 'old-fashioned', name: 'Old Fashioned + Banana', pairing: 'Banana & almond',
    glass: 'rocks', colour: '#ca995f', motif: 'seed', price: 12, profile: [3,1,5,3], tags: ['Fruity','Bitter'],
    ingredients: ['Gentleman Jack whiskey', 'Almond', 'Banana', 'Bitters'],
    description: 'Spirit-forward and warm, with soft banana and a nutty almond note.',
    twist: 'Banana and almond give whiskey and bitters a fruit-and-nut pairing in this Old Fashioned.'
  },
  {
    id: 'pornstar-martini', name: 'Pornstar Martini + Apricot', pairing: 'Apricot & ensaimada',
    glass: 'coupe', colour: '#e5a377', motif: 'fruit', price: 12, profile: [5,2,2,4], tags: ['Fruity','Floral'],
    ingredients: ['Absolut vodka', 'Apricot eau de vie', 'Ensaimada foam'],
    description: 'Sweet stone-fruit character with a pastry-inspired accent.',
    twist: 'Apricot leads this reinterpretation, and the foam refers to ensaimada, a traditional Mallorcan pastry.'
  },
  {
    id: 'whisky-sour', name: 'Whisky Sour + Mahón Cheese and Quince', pairing: 'Mahón cheese & quince',
    glass: 'rocks', colour: '#d9b469', motif: 'fruit', price: 12, profile: [3,3,5,5], tags: ['Fruity'],
    ingredients: ["Ballantine's 10 whisky", 'Milk punch incorporating Mahón cheese', 'Quince'],
    description: 'Rich in character, with savoury cheese notes and the fruitiness of quince.',
    twist: 'The pairing of Mahón cheese and quince brings a sweet-savoury contrast to the Whisky Sour.',
    allergenNote: 'Confirm allergen information directly with Ginbo.'
  },
  {
    id: 'paloma', name: 'Paloma + Blood Orange', pairing: 'Blood orange & spicy tonic',
    glass: 'high', colour: '#d47653', motif: 'citrus', price: 12, profile: [2,5,4,4], tags: ['Citrus','Bitter','Spiced'],
    ingredients: ['Olmeca Altos tequila', 'Empirical Ayuuk', 'Blood orange', 'Match Spicy tonic'],
    description: 'Bright blood orange with a lively bitter-spiced edge.',
    twist: 'Blood orange leads this tequila-based Paloma, paired with Empirical Ayuuk and spicy tonic for an aromatic contrast.'
  },
  {
    id: 'pina-colada', name: 'Piña Colada + Roasted Pineapple', pairing: 'Roasted pineapple & coconut',
    glass: 'high', colour: '#dab676', motif: 'fruit', price: 12, profile: [5,2,3,3], tags: ['Fruity'],
    ingredients: ['Diplomático rum', 'PX', 'Roasted pineapple and coconut', 'Coconut foam'],
    description: 'Tropical and rounded, with roasted fruit and a creamy coconut character.',
    twist: 'Roasted pineapple gives the familiar pineapple-and-coconut pairing a deeper fruit note.'
  },
  {
    id: 'mojito', name: 'Mojito + Papaya', pairing: 'Papaya & fig leaf',
    glass: 'high', colour: '#c4a873', motif: 'leaf', price: 12, profile: [3,3,1,2], tags: ['Herbal','Fruity'],
    ingredients: ['Havana 3 rum', 'Peppermint redistillate', 'Papaya', 'Fig-leaf soda'],
    description: 'Fresh tropical fruit with cool peppermint and a green fig-leaf note.',
    twist: 'Papaya brings tropical fruit to the mint-led classic, while fig-leaf soda adds another green note.',
    alcoholFreeMark: true
  },
  {
    id: 'gin-tonic', name: 'Gin Tonic + Kumquat', pairing: 'Kumquat & eucalyptus',
    glass: 'high', colour: '#cca56c', motif: 'citrus', price: 15, profile: [1,3,4,4], tags: ['Citrus','Herbal','Bitter'],
    ingredients: ['Monkey 47 gin', 'Cocchi Americano', 'Eucalyptus redistillate', 'Kumquat', 'Tonic'],
    description: 'Botanical and citrus-led, with an aromatic eucalyptus accent.',
    twist: 'Kumquat and eucalyptus give the Gin Tonic two distinctive botanical notes, alongside Cocchi Americano.'
  }
];