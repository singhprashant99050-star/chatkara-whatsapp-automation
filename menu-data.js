// CHATKARA Complete Restaurant Menu Data
const MENU_CATEGORIES = [
  { id: "all", name: "All Dishes / सभी व्यंजन", icon: "🍽️" },
  { id: "soups", name: "Soups (Veg & Non-Veg)", icon: "🍲" },
  { id: "snacks", name: "Snacks & Starters", icon: "🥟" },
  { id: "rolls", name: "Rolls & Kathi Wraps", icon: "🌯" },
  { id: "pizza", name: "Pizza Mania", icon: "🍕" },
  { id: "italian", name: "Italian Pasta", icon: "🍝" },
  { id: "fries", name: "Golden Sticks & Fries", icon: "🍟" },
  { id: "sandwiches_burgers", name: "Sandwiches & Burgers", icon: "🥪" },
  { id: "starters_veg", name: "Starters — Veg", icon: "🥦" },
  { id: "starters_nonveg", name: "Starters — Non-Veg", icon: "🍗" },
  { id: "roti_breads", name: "Roti & Indian Breads", icon: "🫓" },
  { id: "salad_raita", name: "Salads & Raitas", icon: "🥗" },
  { id: "tandoor_veg", name: "Veg Tandoor", icon: "🍢" },
  { id: "tandoor_nonveg", name: "Non-Veg Tandoor", icon: "🔥" },
  { id: "main_veg", name: "Main Course — Veg", icon: "🍛" },
  { id: "main_chicken", name: "Main Course — Chicken", icon: "🥘" },
  { id: "mutton_fish", name: "Mutton & Fish", icon: "🥩" },
  { id: "egg_dal", name: "Egg & Dal", icon: "🍳" },
  { id: "pulao_biryani", name: "Khayali Pulao & Biryani", icon: "🍚" },
  { id: "combos_thalis", name: "Combos & Thalis", icon: "🍱" },
  { id: "chef_special", name: "Chef's Special", icon: "⭐" },
  { id: "desserts", name: "Desserts & Sweets", icon: "🍨" },
  { id: "beverages", name: "Chai, Drinks & Shakes", icon: "🍹" }
];

const MENU_ITEMS = [
  // --- SOUP - VEG ---
  {
    id: 1,
    name: "Veg Clear Soup",
    category: "soups",
    type: "veg",
    price: "₹99",
    desc: "Light clear broth with finely diced crisp vegetables, ginger and aromatic herbs.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Sweet Corn Soup",
    category: "soups",
    type: "veg",
    price: "₹99",
    desc: "Comforting thick soup packed with sweet golden corn kernels and light seasoning.",
    image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Tomato Cream Soup",
    category: "soups",
    type: "veg",
    price: "₹109",
    desc: "Velvety roasted red tomato soup served with fresh cream swirl and croutons.",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Veg Manchow Soup",
    category: "soups",
    type: "veg",
    price: "₹119",
    desc: "Spicy dark Indo-Chinese soup loaded with vegetables and topped with crispy fried noodles.",
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Veg Hot Soup",
    category: "soups",
    type: "veg",
    price: "₹109",
    desc: "Piping hot spiced herbal vegetable broth with black pepper and fresh cilantro.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Veg Mushroom Soup",
    category: "soups",
    type: "veg",
    price: "₹109",
    desc: "Tender button mushrooms simmered in seasoned aromatic broth.",
    image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Lemon Coriander Soup",
    category: "soups",
    type: "veg",
    price: "₹109",
    desc: "Zesty vitamin-rich soup flavored with fresh lemon juice and fresh coriander stems.",
    image: "https://images.unsplash.com/photo-1588566565463-180a5b2090f2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Cream of Mushroom Soup",
    category: "soups",
    type: "veg",
    price: "₹119",
    desc: "Rich, creamy puree of fresh button mushrooms finished with butter and herbs.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80"
  },

  // --- SOUP - NON VEG ---
  {
    id: 9,
    name: "Chicken Clear Soup",
    category: "soups",
    type: "nonveg",
    price: "₹99",
    desc: "Wholesome clear chicken broth infused with ginger, herbs and shredded chicken.",
    image: "https://images.unsplash.com/photo-1607528971899-2e89e6c0ec69?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Chicken Lemon Coriander",
    category: "soups",
    type: "nonveg",
    price: "₹109",
    desc: "Tangy lemon chicken broth loaded with finely chopped coriander and shredded chicken.",
    image: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Chicken Sweet Corn Soup",
    category: "soups",
    type: "nonveg",
    price: "₹109",
    desc: "Smooth creamy sweet corn soup with succulent chicken pieces and egg ribbons.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Chicken Mushroom Soup",
    category: "soups",
    type: "nonveg",
    price: "₹109",
    desc: "Juicy chicken bits and fresh sliced button mushrooms in savory chicken broth.",
    image: "https://images.unsplash.com/photo-1616501268209-edfa27447e11?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    name: "Chicken Hot & Sour Soup",
    category: "soups",
    type: "nonveg",
    price: "₹109",
    desc: "Classic tangy and spicy Indo-Chinese dark soup packed with chicken and black fungus.",
    image: "https://images.unsplash.com/photo-1583032015879-bf6b77749448?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    name: "Chicken Manchow Soup",
    category: "soups",
    type: "nonveg",
    price: "₹109",
    desc: "Robust garlic and chili chicken soup crowned with crunchy fried noodles.",
    image: "https://images.unsplash.com/photo-1578873375972-00b8e61038db?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 15,
    name: "Chicken Noodles Soup",
    category: "soups",
    type: "nonveg",
    price: "₹109",
    desc: "Hearty chicken soup simmered with tender noodles and spring vegetables.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    name: "Chicken Thai Soup",
    category: "soups",
    type: "nonveg",
    price: "₹109",
    desc: "Fragrant coconut and lemongrass infused Thai chicken broth with kaffir lime.",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },

  // --- SNACKS - VEG ---
  {
    id: 17,
    name: "Paneer Pakoda",
    category: "snacks",
    type: "veg",
    price: "₹189",
    desc: "Golden-fried soft cottage cheese fritters coated in spiced gram flour batter.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 18,
    name: "Onion Chita Pakoda",
    category: "snacks",
    type: "veg",
    price: "₹99",
    desc: "Super crispy sliced onion fritters tossed with green chili and carom seeds.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 19,
    name: "Cheese Cherry Pineapple",
    category: "snacks",
    type: "veg",
    price: "₹249",
    desc: "Classic party skewers with processed cheese cubes, candied cherries and juicy pineapple.",
    image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 20,
    name: "Veg Nuggets",
    category: "snacks",
    type: "veg",
    price: "₹209",
    desc: "Crispy breadcrumb-coated vegetable patties fried until golden brown and crunchy.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
  },

  // --- SNACKS - NON VEG ---
  {
    id: 21,
    name: "Egg Pakoda (8 pcs)",
    category: "snacks",
    type: "nonveg",
    price: "₹159",
    desc: "Hard boiled egg halves dipped in spicy gram flour batter and fried crisp (8 pieces).",
    image: "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 22,
    name: "Chicken Dry Fry",
    category: "snacks",
    type: "nonveg",
    price: "₹209",
    desc: "Crispy fried chicken strips tossed with curry leaves, crushed garlic and spicy masala.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 23,
    name: "Chicken Pakoda (8 pcs)",
    category: "snacks",
    type: "nonveg",
    price: "₹209",
    desc: "Juicy chicken chunks seasoned with aromatic spices and deep fried till crunchy.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 24,
    name: "Chicken Liver Pot Fry",
    category: "snacks",
    type: "nonveg",
    price: "₹199",
    desc: "Tender chicken liver pot sauteed with aromatic onions, ginger, and robust spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 25,
    name: "Chicken Liver Pot Dry Fry",
    category: "snacks",
    type: "nonveg",
    price: "₹199",
    desc: "Spicy pan-roasted dry chicken liver tossed in cracked black pepper and green chilies.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
  },

  // --- ROLLS - VEG ---
  {
    id: 26,
    name: "Veg Roll",
    category: "rolls",
    type: "veg",
    price: "₹79",
    desc: "Crisp flaky paratha wrapped with seasoned shredded veggies and mint chutney.",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 27,
    name: "Veg Cheese Roll",
    category: "rolls",
    type: "veg",
    price: "₹99",
    desc: "Warm vegetable roll packed with molten cheddar and mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 28,
    name: "Paneer Roll",
    category: "rolls",
    type: "veg",
    price: "₹99",
    desc: "Marinated cottage cheese cubes rolled in buttered paratha with crunchy onion relish.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 29,
    name: "Paneer Cheese Roll",
    category: "rolls",
    type: "veg",
    price: "₹129",
    desc: "Grilled spiced paneer cubes topped with generous layers of melted cheese in a roll.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 30,
    name: "Mushroom Roll",
    category: "rolls",
    type: "veg",
    price: "₹99",
    desc: "Garlic sauteed button mushrooms stuffed inside a golden crisped paratha wrap.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 31,
    name: "Mushroom Cheese Roll",
    category: "rolls",
    type: "veg",
    price: "₹129",
    desc: "Succulent mushrooms combined with molten cheese and wrapped in flaky flatbread.",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 32,
    name: "Mushroom Paneer Cheese Roll",
    category: "rolls",
    type: "veg",
    price: "₹139",
    desc: "Ultimate triple delight roll with fresh mushrooms, paneer, and rich molten cheese.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 33,
    name: "Veg Spring Roll",
    category: "rolls",
    type: "veg",
    price: "₹189",
    desc: "Crispy Chinese pastry sheets stuffed with shredded seasoned cabbage and carrots.",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 34,
    name: "Paneer Spring Roll",
    category: "rolls",
    type: "veg",
    price: "₹219",
    desc: "Golden crisp spring rolls stuffed with spiced cottage cheese and spring onions.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 35,
    name: "Cheese Spring Roll",
    category: "rolls",
    type: "veg",
    price: "₹249",
    desc: "Ultra-crispy spring rolls filled with oozy melting mozzarella and herb filling.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"
  },

  // --- ROLLS - NON VEG ---
  {
    id: 36,
    name: "Chicken Roll",
    category: "rolls",
    type: "nonveg",
    price: "₹99",
    desc: "Chargrilled spiced chicken pieces wrapped in warm paratha with onions and lime.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 37,
    name: "Chicken Cheese Roll",
    category: "rolls",
    type: "nonveg",
    price: "₹119",
    desc: "Tender chicken chunks combined with gooey melted cheese inside a buttery wrap.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 38,
    name: "Chicken Egg Roll",
    category: "rolls",
    type: "nonveg",
    price: "₹119",
    desc: "Kolkata style egg-coated paratha stuffed with juicy spiced chicken and sliced onions.",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 39,
    name: "Chicken Egg Cheese Roll",
    category: "rolls",
    type: "nonveg",
    price: "₹139",
    desc: "Egg paratha packed with chicken filling and topped with rich melting cheese.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 40,
    name: "Chicken Spring Roll",
    category: "rolls",
    type: "nonveg",
    price: "₹169",
    desc: "Crunchy deep-fried rolls filled with seasoned minced chicken and oriental veggies.",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 41,
    name: "Chicken Tikka Roll",
    category: "rolls",
    type: "nonveg",
    price: "₹199",
    desc: "Smoky tandoori chicken tikka rolled with green mint chutney and sliced red onions.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },

  // --- PIZZA MANIA ---
  {
    id: 42,
    name: "Tang Veg",
    category: "pizza",
    type: "veg",
    price: "₹169",
    desc: "Pizza topped with mozzarella cheese, capsicum, tomato, and sliced onions.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 43,
    name: "Veggi Bonazo",
    category: "pizza",
    type: "veg",
    price: "₹169",
    desc: "Loaded with cheese, button mushrooms, tender baby corn, and fresh ripe tomatoes.",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 44,
    name: "Cheese Capsicum Pizza",
    category: "pizza",
    type: "veg",
    price: "₹169",
    desc: "Classic crunchy green bell peppers layered over molten mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 45,
    name: "Veg Overloaded Pizza",
    category: "pizza",
    type: "veg",
    price: "₹189",
    desc: "Loaded feast with baby corn, mushrooms, olives, capsicum, onion, and extra cheese.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 46,
    name: "Cheese Onion Pizza",
    category: "pizza",
    type: "veg",
    price: "₹169",
    desc: "Golden crust topped with savory sliced red onions and melting mozzarella.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 47,
    name: "Mushroom Onion Pizza",
    category: "pizza",
    type: "veg",
    price: "₹169",
    desc: "Earthy sliced mushrooms paired with sweet caramelized onions on herb tomato sauce.",
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 48,
    name: "Mushroom Capsicum Pizza",
    category: "pizza",
    type: "veg",
    price: "₹179",
    desc: "Fresh mushrooms and crisp green capsicum baked to perfection with mozzarella.",
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 49,
    name: "Paneer Tomato Pizza",
    category: "pizza",
    type: "veg",
    price: "₹179",
    desc: "Marinated paneer cubes and sliced juicy tomatoes seasoned with oregano.",
    image: "https://images.unsplash.com/photo-1576458088443-04a19bb13da6?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 50,
    name: "Baby Corn Pizza",
    category: "pizza",
    type: "veg",
    price: "₹179",
    desc: "Crunchy sweet baby corn slices with Italian herbs and golden molten cheese.",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 51,
    name: "Chilli Paneer Pizza",
    category: "pizza",
    type: "veg",
    price: "₹189",
    desc: "Spicy Indo-Chinese fusion pizza with spicy chilli paneer, capsicum and hot sauce.",
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 52,
    name: "Chatkara Spl. Pizza",
    category: "pizza",
    type: "veg",
    price: "₹199",
    desc: "Restaurant signature loaded pizza with house special sauce, exotic vegetables and cheese blend.",
    image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 53,
    name: "Paneer Tikka Pizza",
    category: "pizza",
    type: "veg",
    price: "₹189",
    desc: "Smoky clay-oven paneer tikka chunks with bell peppers, onions and mint mayo drizzle.",
    image: "https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 54,
    name: "Chicken Capsicum Pizza",
    category: "pizza",
    type: "nonveg",
    price: "₹189",
    desc: "Tender seasoned chicken shreds and crisp green capsicum over Italian tomato base.",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 55,
    name: "Chicken Onion Pizza",
    category: "pizza",
    type: "nonveg",
    price: "₹189",
    desc: "Barbecue glazed chicken pieces with crunchy red onion rings and melted cheese.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 56,
    name: "Chicken Tomato Pizza",
    category: "pizza",
    type: "nonveg",
    price: "₹179",
    desc: "Juicy chicken bits and fresh farm tomatoes baked with Italian cheese and herbs.",
    image: "https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 57,
    name: "Chicken Tikka Pizza",
    category: "pizza",
    type: "nonveg",
    price: "₹189",
    desc: "Chargrilled spicy chicken tikka pieces with red onions, green peppers and mozzarella.",
    image: "https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 58,
    name: "Americano Pizza",
    category: "pizza",
    type: "nonveg",
    price: "₹169",
    desc: "Classic American style double cheese pizza with herb marinara sauce.",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&q=80"
  },

  // --- ITALIAN PASTA ---
  {
    id: 59,
    name: "Red Sauce Pasta (Veg)",
    category: "italian",
    type: "veg",
    price: "₹169",
    desc: "Penne pasta tossed in spicy Italian tomato marinara arrabbiata sauce with basil.",
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281744?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 60,
    name: "Chicken Red Sauce Pasta",
    category: "italian",
    type: "nonveg",
    price: "₹189",
    desc: "Al dente penne pasta and tender chicken chunks in spicy garlic tomato sauce.",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 61,
    name: "White Sauce Pasta (Veg)",
    category: "italian",
    type: "veg",
    price: "₹179",
    desc: "Penne tossed in silky smooth garlic Parmesan white Alfredo cream sauce with corn & broccoli.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 62,
    name: "Chicken White Sauce Pasta",
    category: "italian",
    type: "nonveg",
    price: "₹199",
    desc: "Rich creamy Alfredo pasta prepared with succulent chicken breast morsels.",
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 63,
    name: "Pink Sauce Pasta (Veg)",
    category: "italian",
    type: "veg",
    price: "₹189",
    desc: "Best of both worlds: creamy blush rosa sauce blending marinara and cheese cream.",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 64,
    name: "Mix Sauce Pasta (Non-Veg)",
    category: "italian",
    type: "nonveg",
    price: "₹199",
    desc: "Delicious chicken pasta tossed in rich pink mama rosa sauce with Italian herbs.",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=80"
  },

  // --- GOLDEN STICKS ---
  {
    id: 65,
    name: "French Fries",
    category: "fries",
    type: "veg",
    price: "₹69",
    desc: "Crispy golden salted classic potato french fries served hot with dip.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 66,
    name: "Peri Peri French Fries",
    category: "fries",
    type: "veg",
    price: "₹89",
    desc: "Hot potato fries dusted in fiery African bird's eye peri-peri spice mix.",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 67,
    name: "Masala French Fries",
    category: "fries",
    type: "veg",
    price: "₹99",
    desc: "Golden fries coated in desi chatpata Indian chaat spices and lemon tang.",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 68,
    name: "Chatkara Special French Fries",
    category: "fries",
    type: "veg",
    price: "₹109",
    desc: "Chef's loaded fries smothered in house sauces, grated cheese and herbs.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 69,
    name: "Garlic Bread",
    category: "fries",
    type: "veg",
    price: "₹99",
    desc: "Toasted baguette slices infused with aromatic roasted garlic butter and parsley.",
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 70,
    name: "Peri Peri Cheese Cottage",
    category: "fries",
    type: "veg",
    price: "₹219",
    desc: "Crispy breaded cottage cheese batons dusted with tangy peri peri seasoning.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 71,
    name: "Volcano Cheese Fries",
    category: "fries",
    type: "veg",
    price: "₹129",
    desc: "Piping hot fries drenched in a volcanic flood of warm liquid cheddar cheese sauce.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 72,
    name: "Italian Stuffed Mushroom",
    category: "fries",
    type: "veg",
    price: "₹219",
    desc: "Oven baked fresh mushroom caps stuffed with seasoned mozzarella and Italian herbs.",
    image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=600&q=80"
  },

  // --- SANDWICHES & BURGERS ---
  {
    id: 73,
    name: "Veg Sandwich",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹79",
    desc: "Layered fresh sandwich with cucumber, tomato, boiled potato and mint chutney.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 74,
    name: "Veg Grilled Sandwich",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹89",
    desc: "Golden toasted grill sandwich packed with seasoned vegetable filling.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 75,
    name: "Veg Cheese Grilled Sandwich",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹109",
    desc: "Double-grilled sandwich stuffed with spiced vegetables and molten mozzarella.",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 76,
    name: "Stuffed Masala Aloo Sandwich",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹79",
    desc: "Crispy grilled bread filled with spicy north Indian mashed potato stuffing.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 77,
    name: "Paneer Sandwich",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹99",
    desc: "Soft seasoned paneer slices with herbs and lettuce inside toasted sandwich bread.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 78,
    name: "Paneer Cheese Grilled Sandwich",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹129",
    desc: "Gourmet grilled sandwich loaded with spiced paneer cubes and molten cheese.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 79,
    name: "Chicken Sandwich",
    category: "sandwiches_burgers",
    type: "nonveg",
    price: "₹129",
    desc: "Tender shredded chicken mixed with mild mayonnaise and herbs on fresh bread.",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 80,
    name: "Chicken Grilled Sandwich",
    category: "sandwiches_burgers",
    type: "nonveg",
    price: "₹139",
    desc: "Crisp grilled sandwich stuffed with juicy seasoned chicken and crunchy capsicum.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 81,
    name: "Chicken Cheese Grilled Sandwich",
    category: "sandwiches_burgers",
    type: "nonveg",
    price: "₹159",
    desc: "Tender roasted chicken and melted mozzarella cheese grilled to golden perfection.",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 82,
    name: "Veg Burger",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹79",
    desc: "Crispy seasoned vegetable patty with fresh lettuce, onions, tomato and creamy mayo.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 83,
    name: "Veg Cheese Burger",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹99",
    desc: "Crispy vegetable burger topped with a rich slice of melted yellow cheddar cheese.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 84,
    name: "Veg King Burger",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹99",
    desc: "Extra-large jumbo double veg patty burger loaded with special sauces.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 85,
    name: "Veg King Burger Combo (burger + mojito)",
    category: "sandwiches_burgers",
    type: "veg",
    price: "₹199",
    desc: "Jumbo King Veg Burger served with a chilled refreshing mint virgin mojito.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 86,
    name: "Chicken Burger",
    category: "sandwiches_burgers",
    type: "nonveg",
    price: "₹139",
    desc: "Juicy crispy seasoned chicken breast patty in soft toasted sesame bun.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 87,
    name: "Chicken Cheese Burger",
    category: "sandwiches_burgers",
    type: "nonveg",
    price: "₹159",
    desc: "Succulent chicken patty topped with melted cheese, gherkins and barbecue sauce.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 88,
    name: "Chicken Burger Combo",
    category: "sandwiches_burgers",
    type: "nonveg",
    price: "₹219",
    desc: "Crispy chicken burger served with peri peri fries and refreshing cold drink.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80"
  },

  // --- STARTERS — VEG ---
  {
    id: 89,
    name: "Paneer Chilli Dry / Gravy",
    category: "starters_veg",
    type: "veg",
    price: "₹219 / ₹229",
    desc: "Golden fried cottage cheese cubes tossed with bell peppers, onions and green chilies.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 90,
    name: "Hot Garlic Chilli (D/G)",
    category: "starters_veg",
    type: "veg",
    price: "₹209",
    desc: "Fresh crisp garden vegetables wok-tossed in pungent fiery garlic chili sauce.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 91,
    name: "Mushroom Chilli (D/G)",
    category: "starters_veg",
    type: "veg",
    price: "₹249",
    desc: "Crispy battered button mushrooms stir-fried with dark soy, capsicum and green chilies.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 92,
    name: "Cheese Chilly",
    category: "starters_veg",
    type: "veg",
    price: "₹259",
    desc: "Rich chunks of paneer cheese wok-fried with spring onions and spicy chili glaze.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 93,
    name: "Crispy Baby Corn Chilli",
    category: "starters_veg",
    type: "veg",
    price: "₹209",
    desc: "Crunchy fried tender baby corn fingers glazed in sweet and spicy chili sauce.",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 94,
    name: "Veg Manchurian",
    category: "starters_veg",
    type: "veg",
    price: "₹189",
    desc: "Crispy fried vegetable dumplings tossed in tangy coriander garlic soy glaze.",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 95,
    name: "Veg Manchurian Gravy",
    category: "starters_veg",
    type: "veg",
    price: "₹199",
    desc: "Succulent vegetable balls simmered in glossy savory Indo-Chinese ginger-garlic gravy.",
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 96,
    name: "Paneer Manchurian D/G",
    category: "starters_veg",
    type: "veg",
    price: "₹259",
    desc: "Soft cottage cheese cubes cooked in classic Manchurian sauce with spring onion greens.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 97,
    name: "American Corn Salt & Pepper",
    category: "starters_veg",
    type: "veg",
    price: "₹209",
    desc: "Crispy golden fried sweet corn kernels tossed with crushed peppercorns and garlic.",
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 98,
    name: "Honey Potato Chilli",
    category: "starters_veg",
    type: "veg",
    price: "₹219",
    desc: "Crispy french fry batons glazed in sweet natural honey and spicy chili paste with sesame.",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 99,
    name: "Paneer 65",
    category: "starters_veg",
    type: "veg",
    price: "₹219",
    desc: "Fiery South Indian style crispy paneer tempered with fresh curry leaves and mustard seeds.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 100,
    name: "Chilli Potato",
    category: "starters_veg",
    type: "veg",
    price: "₹219",
    desc: "Crisp potato fingers wok-tossed in spicy schezwan sauce and toasted sesame seeds.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 101,
    name: "Veg Noodles",
    category: "starters_veg",
    type: "veg",
    price: "₹189",
    desc: "Stir-fried Hakka noodles with julienned cabbage, carrots and capsicum in light soy.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 102,
    name: "Schezwan Hakka Noodles",
    category: "starters_veg",
    type: "veg",
    price: "₹179",
    desc: "Spicy wok-tossed noodles flavored with fiery red schezwan paste and crunchy veggies.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 103,
    name: "Hong Kong Hakka Noodles",
    category: "starters_veg",
    type: "veg",
    price: "₹209",
    desc: "Hong Kong style thin noodles tossed with colorful peppers, mushrooms and chili bean paste.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 104,
    name: "Mix Veg Spl. Noodles",
    category: "starters_veg",
    type: "veg",
    price: "₹209",
    desc: "Chef special noodles generously loaded with baby corn, mushrooms, paneer and veggies.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 105,
    name: "American Chopsy",
    category: "starters_veg",
    type: "veg",
    price: "₹189",
    desc: "Crispy fried noodle nest topped with sweet & tangy Chinese vegetable gravy.",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 106,
    name: "Veg Fried Rice",
    category: "starters_veg",
    type: "veg",
    price: "₹179",
    desc: "Aromatic basmati rice stir-fried with diced garden vegetables and mild seasoning.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 107,
    name: "Mixed Fried Rice",
    category: "starters_veg",
    type: "veg",
    price: "₹219",
    desc: "Hearty wok-fried rice tossed with mushrooms, sweet corn, paneer and spring onions.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 108,
    name: "Veg Schezwan Fried Rice",
    category: "starters_veg",
    type: "veg",
    price: "₹199",
    desc: "Spicy aromatic fried rice tossed with Sichuan pepper paste and fresh garlic.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 109,
    name: "Hot Garlic Fried Rice",
    category: "starters_veg",
    type: "veg",
    price: "₹199",
    desc: "Fragrant rice stir-fried with pungent garlic paste and roasted red chili flakes.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 110,
    name: "Burnt Garlic Fried Rice",
    category: "starters_veg",
    type: "veg",
    price: "₹199",
    desc: "Smoky basmati rice infused with golden toasted garlic chips and scallions.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 111,
    name: "Veg Chinese Platter",
    category: "starters_veg",
    type: "veg",
    price: "₹289",
    desc: "Grand feast platter containing noodles, fried rice, veg manchurian and crispy spring rolls.",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80"
  },

  // --- STARTERS — NON VEG ---
  {
    id: 112,
    name: "Chicken Chilli Bone",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹219",
    desc: "Classic bone-in chicken pieces tossed in spicy dark soya and green chili sauce.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 113,
    name: "Chicken Chilli Boneless Dry",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Boneless crispy chicken cubes tossed with capsicum, onions and fiery green chilies.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 114,
    name: "Chicken Chilli Boneless Gravy",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹259",
    desc: "Succulent boneless chicken simmered in rich spicy dark Indo-Chinese gravy.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 115,
    name: "Hot Garlic Chicken (D/G)",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹229",
    desc: "Chicken chunks sauteed in pungent red hot garlic chili sauce with spring onions.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 116,
    name: "Chicken Manchurian (D/G)",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹229",
    desc: "Chicken meatballs cooked in aromatic coriander ginger-garlic Manchurian sauce.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 117,
    name: "Chicken Schezwan (D/G)",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹229",
    desc: "Spicy chicken preparation infused with bold Sichuan chili pepper paste.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 118,
    name: "Lemon Chicken Gravy",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹229",
    desc: "Tangy and refreshing chicken gravy infused with fresh lemon juice and herbs.",
    image: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 119,
    name: "Honey Crispy Chicken",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹229",
    desc: "Crispy chicken strips coated in a sweet and spicy honey chili sesame glaze.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 120,
    name: "Chicken Salt & Pepper",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Crisp battered chicken chunks seasoned with freshly ground black pepper and garlic.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 121,
    name: "Chicken 65",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹269",
    desc: "Iconic spicy deep red fried chicken tempered with South Indian curry leaves & mustard.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 122,
    name: "Chicken Shanghai",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Tender chicken stir-fried with bell peppers in sweet & spicy Shanghai sauce.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 123,
    name: "Egg Chilli Dry (12 pcs)",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹189",
    desc: "Crisp fried egg pieces tossed with capsicum, onion and hot chili glaze (12 pcs).",
    image: "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 124,
    name: "Crispy Chicken",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Golden fried crunchy chicken strips seasoned with house secret spices.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 125,
    name: "Ginger Chicken (D/G)",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹229",
    desc: "Aromatic chicken preparation packed with finely minced fresh ginger and scallions.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 126,
    name: "Chicken Lollipop (4/8)",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹239 / ₹359",
    desc: "Frenched chicken wings coated in spicy batter, crisp fried and served with hot dip.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 127,
    name: "Kung Pao Chicken",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Stir-fried chicken tossed with roasted peanuts, dried red chilies and sweet-tangy sauce.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 128,
    name: "Chicken China Town",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Chef special oriental five-spice chicken cooked with colorful peppers and chili oil.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 129,
    name: "Chicken Burnt Garlic Fried Rice",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Savory fried rice tossed with chicken bits and aromatic toasted golden garlic.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 130,
    name: "American Chopsy Chicken",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Crispy fried noodles topped with sweet and sour chicken sauce and a fried egg.",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 131,
    name: "Chicken Hot Garlic Fried Rice",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹249",
    desc: "Spicy red chili garlic fried rice packed with diced chicken pieces.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 132,
    name: "Chicken Egg Fried Rice",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹209",
    desc: "Classic wok-tossed fried rice with scrambled eggs and tender chicken morsels.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 133,
    name: "Non Veg Mixed Fried Rice",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹259",
    desc: "Grand mixed fried rice with scrambled eggs, chicken chunks and exotic veggies.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 134,
    name: "Chicken Noodles",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹199",
    desc: "Stir-fried noodles with seasoned chicken strips, cabbage, carrots and light soy.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 135,
    name: "Non Veg Fried Rice",
    category: "starters_nonveg",
    type: "nonveg",
    price: "₹209",
    desc: "Delicate and fluffy basmati fried rice tossed with seasoned chicken shreds.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },

  // --- ROTI & INDIAN BREADS ---
  {
    id: 136,
    name: "Tandoori Roti",
    category: "roti_breads",
    type: "veg",
    price: "₹20",
    desc: "Traditional whole wheat unleavened bread baked in clay tandoor.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 137,
    name: "Butter Roti",
    category: "roti_breads",
    type: "veg",
    price: "₹29",
    desc: "Crispy tandoor-baked roti brushed with rich melting Amul butter.",
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 138,
    name: "Lachha Paratha",
    category: "roti_breads",
    type: "veg",
    price: "₹49",
    desc: "Flaky, multi-layered whole wheat paratha baked to golden crispness.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 139,
    name: "Naan",
    category: "roti_breads",
    type: "veg",
    price: "₹39",
    desc: "Soft, pillowy leavened tandoori flatbread.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 140,
    name: "Garlic Naan",
    category: "roti_breads",
    type: "veg",
    price: "₹59",
    desc: "Tandoori naan crusted with roasted minced garlic and fresh coriander.",
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 141,
    name: "Butter Naan",
    category: "roti_breads",
    type: "veg",
    price: "₹49",
    desc: "Classic soft naan glazed generously with pure melted butter.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 142,
    name: "Stuffed Naan",
    category: "roti_breads",
    type: "veg",
    price: "₹69",
    desc: "Naan stuffed with spicy potato and paneer filling, baked in tandoor.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 143,
    name: "Shahi Naan",
    category: "roti_breads",
    type: "veg",
    price: "₹79",
    desc: "Royal sweet and savory naan stuffed with mawa, dry fruits and cottage cheese.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 144,
    name: "Kulcha Plain",
    category: "roti_breads",
    type: "veg",
    price: "₹39",
    desc: "Soft and fluffy leavened flatbread baked in the clay oven.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 145,
    name: "Butter Kulcha",
    category: "roti_breads",
    type: "veg",
    price: "₹49",
    desc: "Soft kulcha brushed with warm butter and sprinkled with kalonji seeds.",
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 146,
    name: "Stuffed Kulcha",
    category: "roti_breads",
    type: "veg",
    price: "₹59",
    desc: "Amritsari style kulcha stuffed with spiced mashed potatoes and onions.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 147,
    name: "Paneer Kulcha",
    category: "roti_breads",
    type: "veg",
    price: "₹69",
    desc: "Tandoori kulcha packed with grated cottage cheese and green herbs.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 148,
    name: "Chicken Keema Naan",
    category: "roti_breads",
    type: "nonveg",
    price: "₹109",
    desc: "Fluffy naan stuffed with spiced minced chicken keema and tandoor-baked.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 149,
    name: "Mutton Keema Naan",
    category: "roti_breads",
    type: "nonveg",
    price: "₹119",
    desc: "Decadent naan stuffed with rich spiced mutton keema.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 150,
    name: "Onion Paratha",
    category: "roti_breads",
    type: "veg",
    price: "₹39",
    desc: "Crispy griddled paratha stuffed with spicy chopped red onions.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 151,
    name: "Gobhi Paratha",
    category: "roti_breads",
    type: "veg",
    price: "₹39",
    desc: "Golden pan-fried flatbread stuffed with finely grated spiced cauliflower.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 152,
    name: "Paneer Paratha",
    category: "roti_breads",
    type: "veg",
    price: "₹59",
    desc: "Stuffed paratha filled with grated cottage cheese, green chilies and coriander.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 153,
    name: "Aloo Paratha",
    category: "roti_breads",
    type: "veg",
    price: "₹39",
    desc: "Traditional Punjabi paratha stuffed with mashed spiced potatoes.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },

  // --- HARA BHARA SALAD & RAITA ---
  {
    id: 154,
    name: "Green Salad",
    category: "salad_raita",
    type: "veg",
    price: "₹49",
    desc: "Crisp sliced garden cucumber, carrots, tomatoes and radish with lemon wedge.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 155,
    name: "Garden Fresh Salad",
    category: "salad_raita",
    type: "veg",
    price: "₹69",
    desc: "Assorted fresh farm greens tossed with peppers, herbs and light vinaigrette.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 156,
    name: "Cucumber Salad with Dressing",
    category: "salad_raita",
    type: "veg",
    price: "₹79",
    desc: "Chilled fresh cucumber ribbons tossed in seasoned herb and lime dressing.",
    image: "https://images.unsplash.com/photo-1592417817098-8f3d69102657?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 157,
    name: "Onion Salad",
    category: "salad_raita",
    type: "veg",
    price: "₹49",
    desc: "Sliced red onion rings seasoned with chatpata masala and fresh lemon juice.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 158,
    name: "Roasted Papad",
    category: "salad_raita",
    type: "veg",
    price: "₹20",
    desc: "Fire-roasted crunchy spiced lentil cracker.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 159,
    name: "Fry Papad",
    category: "salad_raita",
    type: "veg",
    price: "₹25",
    desc: "Golden deep-fried crunchy crispy papadum.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 160,
    name: "Fruit Salad",
    category: "salad_raita",
    type: "veg",
    price: "₹99",
    desc: "Fresh seasonal diced fruits tossed in honey and mild chaat masala.",
    image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 161,
    name: "Kachumber Salad",
    category: "salad_raita",
    type: "veg",
    price: "₹139",
    desc: "Finely diced cucumbers, tomatoes, and onions tossed with lime juice and green chilies.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 162,
    name: "Plain Curd (H/F)",
    category: "salad_raita",
    type: "veg",
    price: "₹39 / ₹69",
    desc: "Thick, fresh homemade creamy set yogurt.",
    image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 163,
    name: "Mixed Veg Raita",
    category: "salad_raita",
    type: "veg",
    price: "₹69",
    desc: "Cool whipped yogurt mixed with chopped cucumbers, tomatoes and roasted cumin.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 164,
    name: "Fruit Raita",
    category: "salad_raita",
    type: "veg",
    price: "₹99",
    desc: "Sweet whipped curd blended with diced seasonal fresh fruits.",
    image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 165,
    name: "Boondi Raita",
    category: "salad_raita",
    type: "veg",
    price: "₹59",
    desc: "Crispy chickpea flour pearls soaked in spiced roasted cumin yogurt.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 166,
    name: "Chatkara Spl. Raita",
    category: "salad_raita",
    type: "veg",
    price: "₹99",
    desc: "Signature chef raita garnished with pomegranate pearls, boondi and roasted spices.",
    image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 167,
    name: "Pineapple Raita",
    category: "salad_raita",
    type: "veg",
    price: "₹69",
    desc: "Creamy yogurt filled with sweet juicy pineapple pieces and mild spices.",
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80"
  },

  // --- VEG TANDOOR ---
  {
    id: 168,
    name: "Paneer Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹289",
    desc: "Cottage cheese cubes marinated in yogurt and ajwain, chargrilled in tandoor.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 169,
    name: "Paneer Haryali Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹279",
    desc: "Paneer marinated in fresh mint, coriander, and green chili paste.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 170,
    name: "Achari Paneer Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹279",
    desc: "Paneer cubes infused with punchy pickling spices and mustard oil.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 171,
    name: "Reshmi Paneer Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹289",
    desc: "Silky soft paneer cubes marinated with cashew nut paste and cream.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 172,
    name: "Malai Paneer Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹289",
    desc: "Mild, creamy paneer tikka marinated in rich clotted cream and cardamom.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 173,
    name: "Hara Bhara Kabab",
    category: "tandoor_veg",
    type: "veg",
    price: "₹229",
    desc: "Pan-fried spiced patties crafted from spinach, green peas, and potatoes.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 174,
    name: "Paneer Seekh Kabab",
    category: "tandoor_veg",
    type: "veg",
    price: "₹239",
    desc: "Minced paneer and fresh herbs pressed on skewers and tandoor roasted.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 175,
    name: "Soya Chap Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹219",
    desc: "Protein-packed soya chaap marinated in red tandoori spices and roasted.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 176,
    name: "Malai Soya Chaap Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹219",
    desc: "Juicy soya chaap drenched in rich cream, cashew, and cheese marinade.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 177,
    name: "Afgani Soya Chaap Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹209",
    desc: "White pepper, fresh herbs and cream marinated Afghani soya chaap.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 178,
    name: "Mushroom Tikka",
    category: "tandoor_veg",
    type: "veg",
    price: "₹209",
    desc: "Button mushrooms marinated in spicy tandoori masala and chargrilled.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 179,
    name: "Veg Seekh Kabab",
    category: "tandoor_veg",
    type: "veg",
    price: "₹219",
    desc: "Minced mixed garden vegetables and aromatic herbs roasted on skewers.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },

  // --- NON VEG TANDOOR ---
  {
    id: 180,
    name: "Chicken Tandoor (H/F)",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹329 / ₹489",
    desc: "Iconic red-marinated bone-in whole or half chicken roasted in clay oven.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 181,
    name: "Chicken Tikka",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹289",
    desc: "Boneless chicken chunks marinated in spiced yogurt and grilled to smoky perfection.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 182,
    name: "Chicken Haryali Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹289",
    desc: "Juicy chicken pieces marinated in fresh mint, coriander, and spices.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 183,
    name: "Chicken Malai Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹309",
    desc: "Melt-in-mouth chicken chunks marinated in cream, cheese, and mace.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 184,
    name: "Chicken Seekh Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹319",
    desc: "Spiced minced chicken skewered on rods and chargrilled over live embers.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 185,
    name: "Chicken Tangri",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹319",
    desc: "Juicy chicken drumsticks marinated in rich tandoori herbs and roasted.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 186,
    name: "Chatkara Spl. Leg Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹349",
    desc: "Chef's signature whole chicken legs grilled with secret exotic spices.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 187,
    name: "Chicken Hyderabadi Tikka",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹289",
    desc: "Spicy green herbal chicken tikka inspired by royal Nizami flavors.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 188,
    name: "Kali Mirch Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹289",
    desc: "Chicken morsels crusted with freshly crushed black peppercorns.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 189,
    name: "Chicken Boti Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹289",
    desc: "Succulent bite-sized boneless chicken morsels slow grilled on tandoor.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 190,
    name: "Chicken Reshmi Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹319",
    desc: "Silk-textured Mughlai chicken kebabs with egg glaze and cashew cream.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 191,
    name: "Non Veg Platter",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹409",
    desc: "Grand assorted platter featuring chicken tikka, seekh, and malai kebabs.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 192,
    name: "Chicken Kali Mirch Kabab",
    category: "tandoor_nonveg",
    type: "nonveg",
    price: "₹319",
    desc: "Tender chicken skewers coated in roasted garlic and pungent black pepper.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },

  // --- MAIN COURSE — VEG ---
  {
    id: 193,
    name: "Veg Kofta",
    category: "main_veg",
    type: "veg",
    price: "₹199",
    desc: "Melt-in-mouth vegetable and paneer dumplings simmered in rich spiced gravy.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 194,
    name: "Mix Vegetables",
    category: "main_veg",
    type: "veg",
    price: "₹179",
    desc: "Garden fresh seasonal vegetables cooked in homestyle north Indian curry.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 195,
    name: "Veg Jalfrezi",
    category: "main_veg",
    type: "veg",
    price: "₹189",
    desc: "Crisp vegetables and paneer stir-fried in a tangy, spicy tomato sauce.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 196,
    name: "Veg Kadahi",
    category: "main_veg",
    type: "veg",
    price: "₹189",
    desc: "Assorted vegetables cooked in kadahi with coriander seeds & dry red chilies.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 197,
    name: "Mushroom Masala",
    category: "main_veg",
    type: "veg",
    price: "₹209",
    desc: "Button mushrooms simmered in thick, flavorful onion-tomato masala gravy.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 198,
    name: "Mushroom Do Pyaza",
    category: "main_veg",
    type: "veg",
    price: "₹209",
    desc: "Juicy mushrooms cooked with double the quantity of caramelized and diced onions.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 199,
    name: "Kadahi Mushroom",
    category: "main_veg",
    type: "veg",
    price: "₹219",
    desc: "Button mushrooms cooked with capsicum and freshly roasted kadahi spices.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 200,
    name: "Matar Mushroom",
    category: "main_veg",
    type: "veg",
    price: "₹219",
    desc: "Sweet green peas and sliced mushrooms simmered in rich homestyle gravy.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 201,
    name: "Paneer Lababdar",
    category: "main_veg",
    type: "veg",
    price: "₹229",
    desc: "Cottage cheese in rich creamy tomato gravy enriched with grated paneer.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 202,
    name: "Shahi Paneer",
    category: "main_veg",
    type: "veg",
    price: "₹249",
    desc: "Royal Mughlai paneer preparation in mild sweet cashew and cream sauce.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 203,
    name: "Paneer Do Pyaza",
    category: "main_veg",
    type: "veg",
    price: "₹229",
    desc: "Paneer cubes slow-cooked with crunchy braised onion chunks in spiced curry.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 204,
    name: "Paneer Butter Masala",
    category: "main_veg",
    type: "veg",
    price: "₹209",
    desc: "Soft paneer cubes simmered in velvety smooth butter-tomato makhani gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 205,
    name: "Paneer Tikka Butter Masala",
    category: "main_veg",
    type: "veg",
    price: "₹249",
    desc: "Chargrilled smoky paneer tikka pieces submerged in luxurious butter masala gravy.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 206,
    name: "Kadahi Paneer",
    category: "main_veg",
    type: "veg",
    price: "₹229",
    desc: "Paneer and bell peppers tossed in robust whole kadahi spices.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 207,
    name: "Paneer Tikka Masala",
    category: "main_veg",
    type: "veg",
    price: "₹259",
    desc: "Tandoori paneer tikka served in spicy onion-tomato masala gravy.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 208,
    name: "Matar Paneer",
    category: "main_veg",
    type: "veg",
    price: "₹219",
    desc: "Classic homestyle curry of fresh green peas and soft paneer cubes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 209,
    name: "Paneer Tikka Lababdar",
    category: "main_veg",
    type: "veg",
    price: "₹259",
    desc: "Smoky tandoori paneer cubes folded into sweet-tangy creamy lababdar sauce.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 210,
    name: "Paneer Mushroom Masala",
    category: "main_veg",
    type: "veg",
    price: "₹249",
    desc: "Delicious fusion of tender cottage cheese and fresh mushrooms in spicy gravy.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 211,
    name: "Paneer Pasanda",
    category: "main_veg",
    type: "veg",
    price: "₹259",
    desc: "Stuffed paneer triangles shallow-fried and served in rich cashew-tomato gravy.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 212,
    name: "Paneer Matar Methi Malai",
    category: "main_veg",
    type: "veg",
    price: "₹259",
    desc: "Fresh fenugreek leaves, green peas and paneer simmered in sweet cream sauce.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 213,
    name: "Aloo Jeera",
    category: "main_veg",
    type: "veg",
    price: "₹139",
    desc: "Diced potatoes tempered with roasted cumin seeds, turmeric and fresh cilantro.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 214,
    name: "Baby Corn Masala",
    category: "main_veg",
    type: "veg",
    price: "₹209",
    desc: "Crispy baby corn pieces cooked in fragrant onion-tomato curry.",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 215,
    name: "Kaju Curry",
    category: "main_veg",
    type: "veg",
    price: "₹249",
    desc: "Whole roasted cashew nuts in rich, creamy golden Mughlai gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 216,
    name: "Kaju Masala",
    category: "main_veg",
    type: "veg",
    price: "₹259",
    desc: "Cashews cooked in spicy, robust tomato-onion Indian masala.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 217,
    name: "Kaju Mushroom Masala",
    category: "main_veg",
    type: "veg",
    price: "₹259",
    desc: "Crunchy cashews and button mushrooms cooked in thick spiced masala.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 218,
    name: "Palak Corn",
    category: "main_veg",
    type: "veg",
    price: "₹229",
    desc: "Sweet golden corn kernels in smooth, vibrant spiced spinach puree.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 219,
    name: "Mushroom Palak",
    category: "main_veg",
    type: "veg",
    price: "₹229",
    desc: "Tender mushrooms slow-cooked in nutritious garlic-tempered spinach gravy.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 220,
    name: "Paneer Palak",
    category: "main_veg",
    type: "veg",
    price: "₹259",
    desc: "Fresh cottage cheese cubes immersed in smooth, seasoned spinach curry.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },

  // --- MAIN COURSE — CHICKEN ---
  {
    id: 221,
    name: "Chicken Kolhapuri (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹499",
    desc: "Fiery, spiced chicken curry infused with roasted Maharashtrian spices.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 222,
    name: "Chicken Butter Masala (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹499",
    desc: "Tender chicken simmered in silky smooth butter-tomato makhani gravy.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 223,
    name: "Dehati Chicken (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹329 / ₹509",
    desc: "Rustic village-style chicken cooked slowly in pure mustard oil and whole spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 224,
    name: "Chicken Kassa (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹489",
    desc: "Thick, semi-dry slow-braised Bengali style spiced chicken with rich flavors.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 225,
    name: "Tandoori Chicken Masala",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹499",
    desc: "Chargrilled tandoori chicken submerged in rich spicy Indian gravy.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 226,
    name: "Murg Masallam (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹339 / ₹519",
    desc: "Royal Mughlai chicken preparation cooked with saffron, nuts and egg garnish.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 227,
    name: "Chicken Bharta",
    category: "main_chicken",
    type: "nonveg",
    price: "₹269",
    desc: "Shredded chicken cooked in velvety, egg-infused spiced onion-tomato gravy.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 228,
    name: "Chicken Curry (4/8)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹279 / ₹449",
    desc: "Traditional homestyle Indian chicken curry simmered with fresh herbs.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 229,
    name: "Chicken Do Pyaza (4/8)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹309 / ₹489",
    desc: "Chicken cooked with double the quantity of caramelized sweet onions.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 230,
    name: "Murg Masala",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹509",
    desc: "Flavorful chicken cooked in traditional aromatic north Indian masala.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 231,
    name: "Kadahi Chicken (4/8)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹489",
    desc: "Chicken pieces cooked with bell peppers and freshly ground kadahi spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 232,
    name: "Chicken Korma (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹299 / ₹499",
    desc: "Royal mild chicken stew enriched with yogurt, cashew paste, and saffron.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 233,
    name: "Chicken Lababdar (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹379 / ₹529",
    desc: "Boneless chicken in creamy, sweet-tangy tomato gravy enriched with cheese.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 234,
    name: "Chicken Tikka Masala (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹409",
    desc: "Chargrilled chicken tikka pieces in a spicy, flavorful onion-tomato curry.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 235,
    name: "Chicken Tikka Butter Masala",
    category: "main_chicken",
    type: "nonveg",
    price: "₹259 / ₹519",
    desc: "Chicken tikka cooked in luxurious makhani butter cream sauce.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 236,
    name: "Chicken Handi (4/8)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹289 / ₹489",
    desc: "Slow-cooked chicken in an earthen clay pot with sealed aromatic flavors.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 237,
    name: "Chicken Patiyala (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹319 / ₹499",
    desc: "Rich Punjabi chicken curry served with an egg omelette blanket.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 238,
    name: "Chicken Tikka Lababdar (H/F)",
    category: "main_chicken",
    type: "nonveg",
    price: "₹299 / ₹489",
    desc: "Smoky chicken tikka pieces folded into luscious lababdar sauce.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },

  // --- MUTTON & FISH ---
  {
    id: 239,
    name: "Mutton Rogan Josh",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹349",
    desc: "Authentic Kashmiri lamb curry slow-cooked with ratan jot and aromatic whole spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 240,
    name: "Mutton Kassa",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹349",
    desc: "Thick, dark, spicy slow-roasted mutton cooked till tender and juicy.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 241,
    name: "Mutton Curry",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹319",
    desc: "Homestyle tender goat meat curry with rich spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 242,
    name: "Mutton Masala",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹339",
    desc: "Succulent pieces of mutton slow cooked in roasted coriander and onion masala.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 243,
    name: "Mutton Korma",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹349",
    desc: "Braised mutton in rich yogurt, cashew, and saffron Mughlai gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 244,
    name: "Mutton Do Pyaza",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹349",
    desc: "Tender mutton simmered with lots of sweet braised onions.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 245,
    name: "Mutton Handi",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹349",
    desc: "Slow-cooked mutton in earthen pot with sealed steam.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 246,
    name: "Mutton Shimla",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹359",
    desc: "Tender mutton chunks cooked with crisp green capsicum in spicy sauce.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 247,
    name: "Mutton Kolhapuri",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹359",
    desc: "Extra fiery mutton curry flavored with roasted coconut and dry red chilies.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 248,
    name: "Methi Mutton Malai",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹369",
    desc: "Tender mutton cooked with aromatic fresh fenugreek leaves and cream.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 249,
    name: "Mutton Patiyala",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹359",
    desc: "Rich royal Punjabi mutton curry with Mughlai flavors.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 250,
    name: "Mutton Kadahi",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹349",
    desc: "Tender mutton cooked with crushed coriander seeds and bell peppers in a kadahi.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 251,
    name: "Fish Fry",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹119",
    desc: "Crispy shallow-fried spiced fish fillets with lemon.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 252,
    name: "Fish Masala",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹159",
    desc: "Fresh fish fillets simmered in spicy onion-tomato curry.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 253,
    name: "Fish Sarso Tamatar",
    category: "mutton_fish",
    type: "nonveg",
    price: "₹169",
    desc: "Authentic mustard seed paste and tangy tomato fish curry.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },

  // --- EGG & DAL ---
  {
    id: 254,
    name: "Egg Curry",
    category: "egg_dal",
    type: "nonveg",
    price: "₹99",
    desc: "Hard-boiled eggs simmered in rich spiced golden onion-tomato gravy.",
    image: "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 255,
    name: "Omelette Curry",
    category: "egg_dal",
    type: "nonveg",
    price: "₹129",
    desc: "Fluffy herb omelette squares soaked in spicy Indian curry.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 256,
    name: "Egg Masala",
    category: "egg_dal",
    type: "nonveg",
    price: "₹129",
    desc: "Pan-roasted boiled eggs tossed in thick spicy masala.",
    image: "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 257,
    name: "Egg Bhujiya",
    category: "egg_dal",
    type: "nonveg",
    price: "₹109",
    desc: "Indian style scrambled eggs sauteed with onions, tomatoes, and green chilies.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 258,
    name: "Egg Bhurji Curry",
    category: "egg_dal",
    type: "nonveg",
    price: "₹129",
    desc: "Spiced scrambled eggs folded into savory curry gravy.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 259,
    name: "Dal Makhani",
    category: "egg_dal",
    type: "veg",
    price: "₹129",
    desc: "Slow-cooked black lentils and kidney beans with butter and cream.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 260,
    name: "Dal Fry Yellow",
    category: "egg_dal",
    type: "veg",
    price: "₹99",
    desc: "Yellow toor dal tempered with ghee, garlic, and cumin.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 261,
    name: "Dal Tadka Punjabi",
    category: "egg_dal",
    type: "veg",
    price: "₹129",
    desc: "Yellow lentils with sizzling double tadka of ghee, red chilies, and garlic.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 262,
    name: "Chatkara Spl. Dal",
    category: "egg_dal",
    type: "veg",
    price: "₹159",
    desc: "Chef's signature creamy mixed dal with aromatic roasted spices.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },

  // --- KHAYALI PULAO & BIRYANI ---
  {
    id: 263,
    name: "Steamed Rice",
    category: "pulao_biryani",
    type: "veg",
    price: "₹99",
    desc: "Long-grain fluffy aromatic steamed basmati rice.",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 264,
    name: "Veg Pulao",
    category: "pulao_biryani",
    type: "veg",
    price: "₹149",
    desc: "Basmati rice cooked with whole spices and fresh garden vegetables.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 265,
    name: "Peas Pulao",
    category: "pulao_biryani",
    type: "veg",
    price: "₹169",
    desc: "Sweet green peas tossed with fragrant basmati rice and whole cumin.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 266,
    name: "Jeera Rice",
    category: "pulao_biryani",
    type: "veg",
    price: "₹119",
    desc: "Basmati rice tempered with cracked cumin seeds in pure ghee.",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 267,
    name: "Veg Biryani with Raita",
    category: "pulao_biryani",
    type: "veg",
    price: "₹189",
    desc: "Layered aromatic spiced vegetables and basmati rice served with chilled raita.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 268,
    name: "Hyderabadi Chicken Biryani",
    category: "pulao_biryani",
    type: "nonveg",
    price: "₹239",
    desc: "Authentic Hyderabadi dum biryani with marinated chicken and saffron rice.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 269,
    name: "Mutton Biryani",
    category: "pulao_biryani",
    type: "nonveg",
    price: "₹319",
    desc: "Fragrant layered dum biryani with tender fall-off-the-bone mutton.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 270,
    name: "Hyderabadi Mutton Biryani",
    category: "pulao_biryani",
    type: "nonveg",
    price: "₹329",
    desc: "Traditional Nizam-style slow dum cooked mutton biryani with mint and fried onions.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 271,
    name: "Kashmiri Pulao Veg",
    category: "pulao_biryani",
    type: "veg",
    price: "₹129",
    desc: "Sweet and fragrant saffron basmati rice garnished with dry fruits, nuts, and cherries.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 272,
    name: "Egg Biryani",
    category: "pulao_biryani",
    type: "nonveg",
    price: "₹189",
    desc: "Spiced basmati dum rice layered with golden fried boiled eggs.",
    image: "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 273,
    name: "Chicken Biryani",
    category: "pulao_biryani",
    type: "nonveg",
    price: "₹229",
    desc: "Classic dum biryani with succulent spiced chicken pieces and caramelized onions.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 274,
    name: "Chicken Tikka Biryani",
    category: "pulao_biryani",
    type: "nonveg",
    price: "₹269",
    desc: "Chargrilled smoky chicken tikka layered into saffron basmati rice.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },

  // --- COMBOS & THALIS ---
  {
    id: 275,
    name: "Veg Fried Rice, Veg Noodles, Veg Chilli, Mojito",
    category: "combos_thalis",
    type: "veg",
    price: "₹289",
    desc: "Complete Indo-Chinese meal served with refreshing mint mojito.",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 276,
    name: "Mix Veg Noodles, Paneer Chilli, Masala Cold Drink",
    category: "combos_thalis",
    type: "veg",
    price: "₹249",
    desc: "Spicy paneer chilli with veg noodles and masala spiced cold drink.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 277,
    name: "Veg Overloaded Pizza, Mojito, Peri Peri French Fries",
    category: "combos_thalis",
    type: "veg",
    price: "₹289",
    desc: "Loaded veggie pizza, spicy peri peri fries, and chilled mojito.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 278,
    name: "Non-Veg Fried Rice, Chicken Chilli, Mojito",
    category: "combos_thalis",
    type: "nonveg",
    price: "₹379",
    desc: "Non-veg fried rice, crispy chicken chilli, and mint mojito combo.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 279,
    name: "Dal Makhani, Rice, Lachha Onion Salad, Green Spicy Chutney",
    category: "combos_thalis",
    type: "veg",
    price: "₹159",
    desc: "Comforting dal makhani bowl with basmati rice and fresh sides.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 280,
    name: "Paneer Paratha (2 pcs + curd)",
    category: "combos_thalis",
    type: "veg",
    price: "₹129",
    desc: "Two stuffed paneer parathas served with fresh set curd and pickle.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 281,
    name: "Stuffed Kulcha, Dal Makhani, Lachha Salad",
    category: "combos_thalis",
    type: "veg",
    price: "₹119",
    desc: "Crispy stuffed kulcha with rich dal makhani and fresh lachha salad.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 282,
    name: "Stuffed Kulcha, Paneer Butter Masala, Lachha Onion, Gulab Jamun",
    category: "combos_thalis",
    type: "veg",
    price: "₹179",
    desc: "Stuffed kulcha paired with paneer butter masala, onion salad, and sweet gulab jamun.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 283,
    name: "Executive Thali",
    category: "combos_thalis",
    type: "veg",
    price: "₹219",
    desc: "2 types veg, rice, dal makhani, 1 naan, lachha salad, papad, achar, sweet.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 284,
    name: "Executive Non-Veg Thali",
    category: "combos_thalis",
    type: "nonveg",
    price: "₹289",
    desc: "2 pcs chicken masala, 1 pc egg curry, veg pulao, roti, salad, papad, achar, sweet.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 285,
    name: "Deluxe Thali (Veg)",
    category: "combos_thalis",
    type: "veg",
    price: "₹359",
    desc: "3 types veg, lachha, baby naan, stuffed naan, jeera rice, dal makhani, salad, papad, achar, sweet, masala cold drink.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 286,
    name: "Deluxe Thali Non-Veg",
    category: "combos_thalis",
    type: "nonveg",
    price: "₹399",
    desc: "Chicken kadahi (2 pcs), egg curry (2 pcs), jeera rice, salad, papad, achar, roti, gulab jamun, butter milk, masala cold drink.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
  },

  // --- CHEF'S SPECIAL ---
  {
    id: 287,
    name: "Veg 3D",
    category: "chef_special",
    type: "veg",
    price: "₹199",
    desc: "Chef special vegetable delicacy featuring triple layers of aromatic gravies.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 288,
    name: "Veg Duava",
    category: "chef_special",
    type: "veg",
    price: "₹199",
    desc: "Signature vegetable curry in a duo of contrasting rich gravies.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 289,
    name: "Chatkara Spl. Dholak Paneer Masala",
    category: "chef_special",
    type: "veg",
    price: "₹219",
    desc: "Drum-shaped stuffed paneer rolls simmered in the chef's secret spicy gravy.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 290,
    name: "Stuffed Afgani Aloo",
    category: "chef_special",
    type: "veg",
    price: "₹229",
    desc: "Hollowed potato barrels filled with cottage cheese & dry fruits in creamy white gravy.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 291,
    name: "Angoori Cheese",
    category: "chef_special",
    type: "veg",
    price: "₹249",
    desc: "Grape-sized cottage cheese koftas simmered in velvety saffron cashew sauce.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 292,
    name: "Stuffed Mushroom Masala",
    category: "chef_special",
    type: "veg",
    price: "₹249",
    desc: "Cheese-stuffed button mushrooms baked and served in a rich masala gravy.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 293,
    name: "Degree Dholma",
    category: "chef_special",
    type: "veg",
    price: "₹249",
    desc: "Traditional stuffed gourmet vegetables slow cooked in regal gravy.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 294,
    name: "Afgani Soya Chaap",
    category: "chef_special",
    type: "veg",
    price: "₹249",
    desc: "Tender soya chaap in rich cashew cream sauce flavored with cardamom.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 295,
    name: "Soya Do Tarfa",
    category: "chef_special",
    type: "veg",
    price: "₹259",
    desc: "Two-way prepared soya chaap with dual distinct marinades and gravies.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 296,
    name: "Chicken 3D",
    category: "chef_special",
    type: "nonveg",
    price: "₹299",
    desc: "Signature trio-spice chicken cooked in layered rich Mughlai gravies.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 297,
    name: "Chicken Duava",
    category: "chef_special",
    type: "nonveg",
    price: "₹299",
    desc: "Dual-flavored succulent chicken morsels served in twin sauces.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 298,
    name: "Chicken Breast Bharta Masala",
    category: "chef_special",
    type: "nonveg",
    price: "₹299",
    desc: "Shredded chicken breast slow-cooked in buttery egg-spiced gravy.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 299,
    name: "Cheese Tangri Masala",
    category: "chef_special",
    type: "nonveg",
    price: "₹299",
    desc: "Cheese-stuffed chicken drumsticks simmered in rich golden masala.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 300,
    name: "Chicken Do Tarfa",
    category: "chef_special",
    type: "nonveg",
    price: "₹299",
    desc: "Two-style marinated tender chicken cooked to perfection in royal spices.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 301,
    name: "Laccha Lababdar",
    category: "chef_special",
    type: "nonveg",
    price: "₹299",
    desc: "Shredded chicken in rich lababdar gravy garnished with crisp ginger juliennes.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },

  // --- DESSERTS ---
  {
    id: 302,
    name: "Hot Gulab Jamun",
    category: "desserts",
    type: "veg",
    price: "₹75",
    desc: "Warm golden-brown khoya dumplings soaked in fragrant cardamom rose syrup.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 303,
    name: "Hot Gulab Jamun with Ice Cream",
    category: "desserts",
    type: "veg",
    price: "₹89",
    desc: "Piping hot gulab jamun served alongside a cold scoop of rich vanilla ice cream.",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 304,
    name: "Hot Brownie",
    category: "desserts",
    type: "veg",
    price: "₹99",
    desc: "Warm fudgy Belgian dark chocolate brownie with a gooey center.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 305,
    name: "Brownie with Ice Cream",
    category: "desserts",
    type: "veg",
    price: "₹129",
    desc: "Warm fudge brownie paired with vanilla ice cream and chocolate drizzle.",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 306,
    name: "Sizzling Brownie Sundae with Ice Cream",
    category: "desserts",
    type: "veg",
    price: "₹119",
    desc: "Brownie served on a sizzling hot iron plate with bubbling hot chocolate and ice cream.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 307,
    name: "Vanilla Ice Cream",
    category: "desserts",
    type: "veg",
    price: "₹49",
    desc: "Classic rich and creamy Madagascar vanilla bean ice cream scoop.",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 308,
    name: "Vanilla Ice Cream with Loaded Chocolate Tutti Fruity",
    category: "desserts",
    type: "veg",
    price: "₹69",
    desc: "Vanilla scoop loaded with chocolate chips, colorful tutti-frutti and syrup.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 309,
    name: "Kesar Pista / Butter Scotch",
    category: "desserts",
    type: "veg",
    price: "₹79",
    desc: "Royal saffron-pistachio or crunchy praline butterscotch ice cream.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 310,
    name: "Chocolate Ice Cream",
    category: "desserts",
    type: "veg",
    price: "₹89",
    desc: "Decadent dark chocolate ice cream crafted with real cocoa.",
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80"
  },

  // --- BEVERAGES, DRINKS & SHAKES ---
  {
    id: 311,
    name: "Chai",
    category: "beverages",
    type: "veg",
    price: "₹29",
    desc: "Traditional Indian milk tea brewed with whole tea leaves and milk.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 312,
    name: "Adrak Wali Chai",
    category: "beverages",
    type: "veg",
    price: "₹39",
    desc: "Hot steaming milk tea infused with freshly crushed spicy ginger.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 313,
    name: "Sugar Free Chai",
    category: "beverages",
    type: "veg",
    price: "₹49",
    desc: "Aromatic spiced tea prepared without added sugar.",
    image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 314,
    name: "Elaichi Wali Chai",
    category: "beverages",
    type: "veg",
    price: "₹39",
    desc: "Fragrant milk tea infused with freshly ground green cardamom pods.",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 315,
    name: "Chatkara Special Chai",
    category: "beverages",
    type: "veg",
    price: "₹45",
    desc: "Restaurant signature masala tea brewed with secret whole spices.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 316,
    name: "Hot Coffee",
    category: "beverages",
    type: "veg",
    price: "₹49",
    desc: "Freshly brewed hot frothy coffee with cocoa dusting.",
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 317,
    name: "Sunshine",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Vibrant citrus mocktail with orange juice, passionfruit, and fizz.",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 318,
    name: "Blue Curacao",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Sparkling electric-blue tropical mocktail with citrus and mint.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 319,
    name: "Blue Lagoon",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Refreshing ocean-blue lemonade served with lemon wedges and crushed ice.",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 320,
    name: "Spicy Queen",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Bold zesty mocktail infused with green chili, lime, and guava hints.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 321,
    name: "Cold Coffee",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Creamy blended cold coffee drizzled with dark chocolate sauce.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 322,
    name: "Cold Coffee with Ice Cream",
    category: "beverages",
    type: "veg",
    price: "₹139",
    desc: "Chilled blended coffee crowned with a generous vanilla ice cream scoop.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 323,
    name: "Chatkara Special Mojito",
    category: "beverages",
    type: "veg",
    price: "₹119",
    desc: "Signature mocktail muddled with garden mint, lime, and secret spices.",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 324,
    name: "Virgin Mojito",
    category: "beverages",
    type: "veg",
    price: "₹89",
    desc: "Classic refreshing cooler with fresh mint, lime juice, and sparkling soda.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 325,
    name: "Spicy Guava",
    category: "beverages",
    type: "veg",
    price: "₹119",
    desc: "Ripe pink guava nectar served with a chili-salt and chaat masala rim.",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 326,
    name: "Pina Colada",
    category: "beverages",
    type: "veg",
    price: "₹129",
    desc: "Creamy tropical mocktail made with fresh pineapple juice and coconut cream.",
    image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 327,
    name: "Kala Khata",
    category: "beverages",
    type: "veg",
    price: "₹99",
    desc: "Nostalgic tangy Indian jamun cooler spiked with black salt and cumin.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 328,
    name: "Mango Blast",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Luscious Alphonso mango crush with mint and crushed ice.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 329,
    name: "Orange Blast",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Chilled freshly squeezed sweet orange juice cooler.",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 330,
    name: "Watermelon Blast",
    category: "beverages",
    type: "veg",
    price: "₹109",
    desc: "Refreshing chilled watermelon cooler with lemon and mint.",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 331,
    name: "Vanilla Shake",
    category: "beverages",
    type: "veg",
    price: "₹119",
    desc: "Creamy classic vanilla bean milkshake whipped with whole milk.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 332,
    name: "KitKat Shake",
    category: "beverages",
    type: "veg",
    price: "₹139",
    desc: "Decadent milkshake blended with crispy KitKat chocolate bars.",
    image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 333,
    name: "Oreo Shake",
    category: "beverages",
    type: "veg",
    price: "₹139",
    desc: "Thick cookies-and-cream shake packed with crushed Oreo cookies.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 334,
    name: "Mango Shake",
    category: "beverages",
    type: "veg",
    price: "₹139",
    desc: "Rich thick milkshake crafted with sweet ripe Alphonso mango pulp.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 335,
    name: "Chocolate Shake",
    category: "beverages",
    type: "veg",
    price: "₹139",
    desc: "Indulgent milkshake made with dark cocoa and chocolate fudge syrup.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 336,
    name: "Strawberry Shake",
    category: "beverages",
    type: "veg",
    price: "₹139",
    desc: "Sweet pink milkshake bursting with fresh strawberry flavor.",
    image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 337,
    name: "Masala Cold Drink",
    category: "beverages",
    type: "veg",
    price: "₹59",
    desc: "Chilled soda spiked with roasted cumin, black salt and lemon.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 338,
    name: "Fresh Lime Soda",
    category: "beverages",
    type: "veg",
    price: "₹49",
    desc: "Effervescent soda muddled with freshly squeezed lime juice, sweet & salted.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 339,
    name: "Water Bottle",
    category: "beverages",
    type: "veg",
    price: "₹20",
    desc: "Pure packaged chilled mineral water bottle.",
    image: "https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=600&q=80"
  }
];
