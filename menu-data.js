// CHATKARA Complete Restaurant Menu Data (Official 12-Page Ratu Road Menu)
const MENU_CATEGORIES = [
  {
    "id": "all",
    "name": "All Dishes",
    "icon": "🍽️"
  },
  {
    "id": "beverages",
    "name": "Hot Beverages, Drinks & Shakes",
    "icon": "🍹"
  },
  {
    "id": "soups",
    "name": "Soups (Veg & Non-Veg)",
    "icon": "🍲"
  },
  {
    "id": "rolls",
    "name": "Rolls & Spring Rolls",
    "icon": "🌯"
  },
  {
    "id": "sandwiches_burgers",
    "name": "Sandwiches & Burgers",
    "icon": "🥪"
  },
  {
    "id": "italian",
    "name": "Pasta",
    "icon": "🍝"
  },
  {
    "id": "pizza",
    "name": "Veg & Chicken Pizza",
    "icon": "🍕"
  },
  {
    "id": "tandoor_veg",
    "name": "Veg Tandoor",
    "icon": "🍢"
  },
  {
    "id": "tandoor_nonveg",
    "name": "Non-Veg Tandoor",
    "icon": "🔥"
  },
  {
    "id": "roti_breads",
    "name": "Indian Breads & Parathas",
    "icon": "🫓"
  },
  {
    "id": "salad_raita",
    "name": "Salad, Papad & Raita",
    "icon": "🥗"
  },
  {
    "id": "snacks",
    "name": "Veg & Non-Veg Snacks",
    "icon": "🥟"
  },
  {
    "id": "starters_veg",
    "name": "Veg Starters",
    "icon": "🥦"
  },
  {
    "id": "starters_nonveg",
    "name": "Non-Veg Starters",
    "icon": "🍗"
  },
  {
    "id": "noodles_rice",
    "name": "Noodles & Fried Rice",
    "icon": "🍜"
  },
  {
    "id": "main_veg",
    "name": "Main Course — Vegetarian",
    "icon": "🍛"
  },
  {
    "id": "main_chicken",
    "name": "Main Course — Non-Veg Chicken",
    "icon": "🥘"
  },
  {
    "id": "mutton_fish",
    "name": "Mutton & Fish",
    "icon": "🥩"
  },
  {
    "id": "egg_dal",
    "name": "Dal & Egg",
    "icon": "🍳"
  },
  {
    "id": "pulao_biryani",
    "name": "Rice, Pulao & Biryani",
    "icon": "🍚"
  },
  {
    "id": "combos_thalis",
    "name": "Combos & Thali Specials",
    "icon": "🍱"
  },
  {
    "id": "desserts",
    "name": "Desserts",
    "icon": "🍨"
  }
];

const MENU_ITEMS = [
  {
    "id": 1,
    "name": "Chai",
    "category": "beverages",
    "type": "veg",
    "price": "₹49",
    "desc": "Freshly brewed Indian spiced tea.",
    "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 2,
    "name": "Adrak Wali Chai",
    "category": "beverages",
    "type": "veg",
    "price": "₹49",
    "desc": "Hot ginger-infused Indian tea.",
    "image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 3,
    "name": "Elaichi Wali Chai",
    "category": "beverages",
    "type": "veg",
    "price": "₹49",
    "desc": "Aromatic green cardamom tea.",
    "image": "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 4,
    "name": "Sugar Special Chai",
    "category": "beverages",
    "type": "veg",
    "price": "₹69",
    "desc": "Signature house special sweet tea.",
    "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 5,
    "name": "Hot Coffee",
    "category": "beverages",
    "type": "veg",
    "price": "₹69",
    "desc": "Classic steamed hot coffee.",
    "image": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 6,
    "name": "Sunshine",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Signature refreshing citrus cooler.",
    "image": "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 7,
    "name": "Blue Curaco",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Vibrant blue curacao signature mocktail.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 8,
    "name": "Blue Lagoon",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Cool lemony Blue Lagoon mocktail.",
    "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 9,
    "name": "Spicy Queen",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Tangy & mildly spiced signature cooler.",
    "image": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 10,
    "name": "Cold Coffee",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Chilled creamy blended cold coffee.",
    "image": "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 11,
    "name": "Cold Coffee with Ice Cream",
    "category": "beverages",
    "type": "veg",
    "price": "₹149",
    "desc": "Chilled cold coffee topped with ice cream scoop.",
    "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 12,
    "name": "Water Bottle",
    "category": "beverages",
    "type": "veg",
    "price": "₹20",
    "desc": "Packaged mineral water bottle.",
    "image": "https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 13,
    "name": "Freshlime Soda",
    "category": "beverages",
    "type": "veg",
    "price": "₹69",
    "desc": "Freshly squeezed lime sparkling soda.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 14,
    "name": "Masala Cold Drink",
    "category": "beverages",
    "type": "veg",
    "price": "₹69",
    "desc": "Chilled soft drink spiced with chatkara masala.",
    "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 15,
    "name": "Mahalakshmi Buttermilk",
    "category": "beverages",
    "type": "veg",
    "price": "₹69",
    "desc": "Spiced salted buttermilk cooler.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 16,
    "name": "Virgin Mojito",
    "category": "beverages",
    "type": "veg",
    "price": "₹99",
    "desc": "Refreshing mint and lime sparkling mojito.",
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 17,
    "name": "Lassi",
    "category": "beverages",
    "type": "veg",
    "price": "₹99",
    "desc": "Thick traditional sweet yogurt lassi.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 18,
    "name": "Kala Khatta",
    "category": "beverages",
    "type": "veg",
    "price": "₹109",
    "desc": "Tangy nostalgic kala khatta cooler.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 19,
    "name": "Mango Blast",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Chilled mango burst cooler.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 20,
    "name": "Orange Blast",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Zesty chilled orange blast cooler.",
    "image": "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 21,
    "name": "Watermelon Blast",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Refreshing chilled watermelon cooler.",
    "image": "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 22,
    "name": "Spicy Guava",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Sweet guava cooler with spicy masala rim.",
    "image": "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 23,
    "name": "Vanilla Shake",
    "category": "beverages",
    "type": "veg",
    "price": "₹139",
    "desc": "Thick creamy vanilla milkshake.",
    "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 24,
    "name": "Chocolate Shake",
    "category": "beverages",
    "type": "veg",
    "price": "₹149",
    "desc": "Rich creamy chocolate milkshake.",
    "image": "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 25,
    "name": "Pina Colada",
    "category": "beverages",
    "type": "veg",
    "price": "₹159",
    "desc": "Tropical creamy pineapple & coconut mocktail.",
    "image": "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 26,
    "name": "Kit Kat Shake",
    "category": "beverages",
    "type": "veg",
    "price": "₹159",
    "desc": "Thick chocolate shake blended with crunchy Kit Kat.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 27,
    "name": "Oreo Shake",
    "category": "beverages",
    "type": "veg",
    "price": "₹159",
    "desc": "Creamy shake blended with Oreo cookies.",
    "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 28,
    "name": "Mango Shake",
    "category": "beverages",
    "type": "veg",
    "price": "₹159",
    "desc": "Thick and creamy mango milkshake.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 29,
    "name": "Strawberry Shake",
    "category": "beverages",
    "type": "veg",
    "price": "₹159",
    "desc": "Chilled creamy strawberry milkshake.",
    "image": "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 30,
    "name": "Veg Clear Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹109",
    "desc": "Light clear broth with crisp diced vegetables and herbs.",
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 31,
    "name": "Sweetcorn Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹119",
    "desc": "Comforting thick sweet corn vegetable soup.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 32,
    "name": "Tomato Cream Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹129",
    "desc": "Velvety roasted tomato soup with cream swirl.",
    "image": "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 33,
    "name": "Veg Manchow Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹129",
    "desc": "Spicy Indo-Chinese veg soup topped with crispy noodles.",
    "image": "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 34,
    "name": "Veg Hot Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹129",
    "desc": "Piping hot spiced vegetable herbal broth.",
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 35,
    "name": "Veg Mushroom Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹129",
    "desc": "Warm savory vegetable and mushroom soup.",
    "image": "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 36,
    "name": "Lemon Coriander Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹129",
    "desc": "Zesty fresh lemon and coriander clear soup.",
    "image": "https://images.unsplash.com/photo-1588566565463-180a5b2090f2?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 37,
    "name": "Cream of Mushroom Soup",
    "category": "soups",
    "type": "veg",
    "price": "₹139",
    "desc": "Rich and velvety creamy mushroom soup.",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 38,
    "name": "Chicken Clear Soup",
    "category": "soups",
    "type": "nonveg",
    "price": "₹139",
    "desc": "Light savory clear chicken broth with tender chicken bits.",
    "image": "https://images.unsplash.com/photo-1607528971899-2e89e6c0ec69?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 39,
    "name": "Chicken Lemon Coriander",
    "category": "soups",
    "type": "nonveg",
    "price": "₹149",
    "desc": "Zesty lemon and coriander soup with shredded chicken.",
    "image": "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 40,
    "name": "Chicken Sweet Corn Soup",
    "category": "soups",
    "type": "nonveg",
    "price": "₹149",
    "desc": "Thick golden sweet corn soup with tender chicken.",
    "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 41,
    "name": "Chicken Mushroom Soup",
    "category": "soups",
    "type": "nonveg",
    "price": "₹149",
    "desc": "Hearty chicken soup cooked with sliced mushrooms.",
    "image": "https://images.unsplash.com/photo-1616501268209-edfa27447e11?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 42,
    "name": "Chicken Hot & Sour Soup",
    "category": "soups",
    "type": "nonveg",
    "price": "₹149",
    "desc": "Classic fiery and tangy chicken soup.",
    "image": "https://images.unsplash.com/photo-1583032015879-bf6b77749448?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 43,
    "name": "Chicken Manchow Soup",
    "category": "soups",
    "type": "nonveg",
    "price": "₹149",
    "desc": "Spicy chicken Manchow soup topped with crispy noodles.",
    "image": "https://images.unsplash.com/photo-1578873375972-00b8e61038db?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 44,
    "name": "Chicken Lemon Garlic",
    "category": "soups",
    "type": "nonveg",
    "price": "₹159",
    "desc": "Aromatic roasted garlic and lemon chicken soup.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 45,
    "name": "Chicken Kali Mirch Soup",
    "category": "soups",
    "type": "nonveg",
    "price": "₹159",
    "desc": "Peppery black-pepper chicken soup.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 46,
    "name": "Veg Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹129",
    "desc": "Flaky wrap stuffed with spiced tossed veggies & sauces.",
    "image": "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 47,
    "name": "Veg Cheese Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹139",
    "desc": "Spiced vegetable roll loaded with melted cheese.",
    "image": "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 48,
    "name": "Paneer Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹139",
    "desc": "Soft flatbread roll packed with spiced masala paneer.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 49,
    "name": "Mushroom Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹139",
    "desc": "Savory sautéed spiced mushroom wrap.",
    "image": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 50,
    "name": "Paneer Cheese Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹149",
    "desc": "Juicy masala paneer wrapped with extra cheese.",
    "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 51,
    "name": "Mushroom Cheese Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹149",
    "desc": "Spiced mushrooms and melted cheese wrapped fresh.",
    "image": "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 52,
    "name": "Mushroom Paneer Cheese Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹159",
    "desc": "Loaded mushroom, paneer, and cheese kathi roll.",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 53,
    "name": "Veg Spring Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹229",
    "desc": "Crispy golden fried Chinese-style vegetable spring rolls.",
    "image": "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 54,
    "name": "Paneer Spring Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹239",
    "desc": "Crispy golden spring rolls filled with spiced paneer.",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 55,
    "name": "Cheese Spring Roll",
    "category": "rolls",
    "type": "veg",
    "price": "₹259",
    "desc": "Crispy golden rolls stuffed with gooey melted cheese.",
    "image": "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 56,
    "name": "Chicken Roll",
    "category": "rolls",
    "type": "nonveg",
    "price": "₹149",
    "desc": "Juicy spiced chicken wrapped with onions and chutneys.",
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 57,
    "name": "Chicken Cheese Roll",
    "category": "rolls",
    "type": "nonveg",
    "price": "₹159",
    "desc": "Tender spiced chicken roll with melted cheese.",
    "image": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 58,
    "name": "Chicken Egg Roll",
    "category": "rolls",
    "type": "nonveg",
    "price": "₹169",
    "desc": "Flaky paratha lined with egg and stuffed with spiced chicken.",
    "image": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 59,
    "name": "Chicken Egg Cheese Roll",
    "category": "rolls",
    "type": "nonveg",
    "price": "₹179",
    "desc": "Classic chicken egg roll loaded with cheese.",
    "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 60,
    "name": "Chicken Tikka Roll",
    "category": "rolls",
    "type": "nonveg",
    "price": "₹199",
    "desc": "Smoky tandoori chicken tikka wrapped in soft paratha.",
    "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 61,
    "name": "Chicken Spring Roll",
    "category": "rolls",
    "type": "nonveg",
    "price": "₹259",
    "desc": "Crispy fried spring rolls stuffed with seasoned chicken.",
    "image": "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 62,
    "name": "Veg Sandwich (Plain / Grilled)",
    "category": "sandwiches_burgers",
    "type": "veg",
    "price": "₹89 / ₹99",
    "desc": "Fresh vegetable sandwich available Plain (₹89) or Grilled (₹99).",
    "image": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 63,
    "name": "Masala Aloo Sandwich (Plain / Grilled)",
    "category": "sandwiches_burgers",
    "type": "veg",
    "price": "₹109 / ₹119",
    "desc": "Spiced potato stuffing sandwich — Plain (₹109) or Grilled (₹119).",
    "image": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 64,
    "name": "Paneer Sandwich (Plain / Grilled)",
    "category": "sandwiches_burgers",
    "type": "veg",
    "price": "₹119 / ₹129",
    "desc": "Cottage cheese sandwich — Plain (₹119) or Grilled (₹129).",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 65,
    "name": "Chicken Sandwich (Plain / Grilled)",
    "category": "sandwiches_burgers",
    "type": "nonveg",
    "price": "₹129 / ₹139",
    "desc": "Shredded spiced chicken sandwich — Plain (₹129) or Grilled (₹139).",
    "image": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 66,
    "name": "Veg Burger",
    "category": "sandwiches_burgers",
    "type": "veg",
    "price": "₹109",
    "desc": "Crispy herb veg patty burger with fresh veggies & sauces (Extra Cheese ₹20).",
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 67,
    "name": "Veg Cheese Burger",
    "category": "sandwiches_burgers",
    "type": "veg",
    "price": "₹129",
    "desc": "Crispy veg patty burger topped with melted cheese slice.",
    "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 68,
    "name": "Chicken Burger",
    "category": "sandwiches_burgers",
    "type": "nonveg",
    "price": "₹139",
    "desc": "Juicy grilled chicken patty burger (Extra Cheese ₹20).",
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 69,
    "name": "Chicken Cheese Burger",
    "category": "sandwiches_burgers",
    "type": "nonveg",
    "price": "₹149",
    "desc": "Juicy chicken patty burger layered with melted cheese.",
    "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 70,
    "name": "Red Sauce Pasta (Veg)",
    "category": "italian",
    "type": "veg",
    "price": "₹189",
    "desc": "Penne pasta tossed in rich tangy tomato arrabbiata sauce.",
    "image": "https://images.unsplash.com/photo-1621996346565-e3d5d6281744?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 71,
    "name": "White Sauce Pasta (Veg)",
    "category": "italian",
    "type": "veg",
    "price": "₹199",
    "desc": "Creamy cheesy white alfredo sauce pasta with vegetables.",
    "image": "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 72,
    "name": "Mix Sauce Pasta (Veg)",
    "category": "italian",
    "type": "veg",
    "price": "₹209",
    "desc": "Pink-sauce pasta blending rich tomato & creamy white sauce.",
    "image": "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 73,
    "name": "Red Sauce Pasta (Non-Veg)",
    "category": "italian",
    "type": "nonveg",
    "price": "₹199",
    "desc": "Penne pasta in tangy tomato sauce topped with chicken.",
    "image": "https://images.unsplash.com/photo-1621996346565-e3d5d6281744?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 74,
    "name": "White Sauce Pasta (Non-Veg)",
    "category": "italian",
    "type": "nonveg",
    "price": "₹219",
    "desc": "Creamy alfredo pasta loaded with tender chicken.",
    "image": "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 75,
    "name": "Mix Sauce Pasta (Non-Veg)",
    "category": "italian",
    "type": "nonveg",
    "price": "₹239",
    "desc": "Signature pink-sauce pasta tossed with succulent chicken.",
    "image": "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 76,
    "name": "Tang Veg Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹129",
    "desc": "Topped with mozzarella cheese, capsicum, tomato, and onion.",
    "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 77,
    "name": "Veggi Bonazo Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹199",
    "desc": "Topped with cheese, mushroom, baby corn, and tomato.",
    "image": "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 78,
    "name": "Cheese Capsicum Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹199",
    "desc": "Classic golden cheese pizza with crisp green capsicum.",
    "image": "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 79,
    "name": "Paneer Tomato Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹199",
    "desc": "Spiced paneer cubes with juicy tomatoes and cheese.",
    "image": "https://images.unsplash.com/photo-1576458088443-04a19bb13da6?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 80,
    "name": "Baby Corn Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹199",
    "desc": "Golden baby corn and mozzarella cheese pizza.",
    "image": "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 81,
    "name": "Veg Overloaded Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹219",
    "desc": "Loaded with mixed garden veggies and double cheese.",
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 82,
    "name": "Cheese Onion Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹219",
    "desc": "Melted mozzarella cheese with sweet crunchy onions.",
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 83,
    "name": "Mushroom Onion Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹219",
    "desc": "Savory mushrooms paired with onions and cheese.",
    "image": "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 84,
    "name": "Mushroom Capsicum Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹229",
    "desc": "Fresh mushrooms, crisp capsicum, and melted cheese.",
    "image": "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 85,
    "name": "Chilli Paneer Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹239",
    "desc": "Desi-fusion pizza topped with spicy chilli paneer.",
    "image": "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 86,
    "name": "Paneer Tikka Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹239",
    "desc": "Smoky tandoori paneer tikka chunks over mozzarella crust.",
    "image": "https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 87,
    "name": "Chatkara Spl Pizza",
    "category": "pizza",
    "type": "veg",
    "price": "₹249",
    "desc": "House signature veg overloaded special pizza.",
    "image": "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 88,
    "name": "Chicken Tomato Pizza",
    "category": "pizza",
    "type": "nonveg",
    "price": "₹209",
    "desc": "Seasoned chicken bites with fresh tomatoes and cheese.",
    "image": "https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 89,
    "name": "Chicken Capsicum Pizza",
    "category": "pizza",
    "type": "nonveg",
    "price": "₹219",
    "desc": "Juicy chicken paired with crunchy capsicum & cheese.",
    "image": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 90,
    "name": "Chicken Onion Pizza",
    "category": "pizza",
    "type": "nonveg",
    "price": "₹219",
    "desc": "Tender chicken pieces with caramelized onions & cheese.",
    "image": "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 91,
    "name": "Chicken Tikka Pizza",
    "category": "pizza",
    "type": "nonveg",
    "price": "₹249",
    "desc": "Char-grilled chicken tikka chunks over cheesy crust.",
    "image": "https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 92,
    "name": "Soya Chaap Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Spiced soya chaap marinated & char-grilled in tandoor.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 93,
    "name": "Afghani Soya Chaap Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹249",
    "desc": "Creamy Afghani cashew-marinated grilled soya chaap.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 94,
    "name": "Paneer Seekh Kabab",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹259",
    "desc": "Minced paneer skewers spiced with herbs & grilled.",
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 95,
    "name": "Malai Soya Chaap Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹259",
    "desc": "Rich malai-cream marinated tender soya chaap.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 96,
    "name": "Hara Bhara Kabab",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹269",
    "desc": "Crispy spinach, green pea, and potato patties.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 97,
    "name": "Veg Seekh Kabab",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹269",
    "desc": "Spiced mixed-vegetable skewers roasted on tandoor.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 98,
    "name": "Paneer Haryali Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹289",
    "desc": "Fresh mint-coriander marinated cottage cheese tikka.",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 99,
    "name": "Achari Paneer Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹289",
    "desc": "Tangy Indian pickle-spiced tandoori paneer.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 100,
    "name": "Reshmi Paneer Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹289",
    "desc": "Silky mild-spiced grilled paneer cubes.",
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 101,
    "name": "Veg Paneer Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹299",
    "desc": "Classic smoky yogurt-spiced tandoori paneer tikka.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 102,
    "name": "Malai Paneer Tikka",
    "category": "tandoor_veg",
    "type": "veg",
    "price": "₹309",
    "desc": "Melt-in-mouth rich malai cream paneer tikka.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 103,
    "name": "Chicken Tandoor (Half / Full)",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹289 / ₹499",
    "desc": "Classic smoky clay-oven roasted tandoori chicken — Half (₹289) / Full (₹499).",
    "image": "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 104,
    "name": "Chicken Tikka",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹299",
    "desc": "Boneless chicken chunks marinated in yogurt & spices, charcoal roasted.",
    "image": "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 105,
    "name": "Chicken Hyderabadi Tikka",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹309",
    "desc": "Fiery Hyderabadi herb-marinated grilled chicken tikka.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 106,
    "name": "Chicken Haryali Kabab",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹319",
    "desc": "Succulent chicken marinated in fresh mint & coriander paste.",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 107,
    "name": "Chicken Boti Kabab",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹319",
    "desc": "Tender juicy boneless chicken boti skewers.",
    "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 108,
    "name": "Chicken Malai Kabab",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹339",
    "desc": "Creamy cashew and mild-spiced malai chicken kababs.",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 109,
    "name": "Chicken Seekh Kabab",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹339",
    "desc": "Minced chicken skewers seasoned with ginger & spices.",
    "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 110,
    "name": "Chicken Reshmi Kabab",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹339",
    "desc": "Silky delicate cream-marinated chicken kabab.",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 111,
    "name": "Chicken Tangri",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹349",
    "desc": "Spiced marinated tandoori chicken drumsticks.",
    "image": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 112,
    "name": "Chicken Kali Mirch Kabab",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹359",
    "desc": "Creamy chicken kabab infused with freshly cracked black pepper.",
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 113,
    "name": "Chatkara Special Leg Kabab",
    "category": "tandoor_nonveg",
    "type": "nonveg",
    "price": "₹369",
    "desc": "Chef-special signature stuffed & grilled chicken leg kabab.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 114,
    "name": "Tandoori / Tava Roti",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹19",
    "desc": "Freshly baked whole-wheat tandoori or tava roti.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 115,
    "name": "Butter Roti",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹29",
    "desc": "Warm whole-wheat roti brushed generously with butter.",
    "image": "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 116,
    "name": "Naan",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹39",
    "desc": "Soft pillowy refined-flour clay-oven tandoori naan.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 117,
    "name": "Kulcha Plane",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹39",
    "desc": "Soft baked plain Indian kulcha flatbread.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 118,
    "name": "Butter Naan",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹49",
    "desc": "Classic soft tandoori naan topped with melted butter.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 119,
    "name": "Cheese Naan",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹59",
    "desc": "Warm tandoori naan stuffed with melted cheese.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 120,
    "name": "Butter Kulcha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹49",
    "desc": "Fluffy kulcha glazed with rich butter.",
    "image": "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 121,
    "name": "Stuffed Kulcha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹59",
    "desc": "Tandoori kulcha stuffed with spiced potato & herbs.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 122,
    "name": "Garlic Naan",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹79",
    "desc": "Tandoori naan topped with roasted garlic & coriander.",
    "image": "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 123,
    "name": "Stuffed Naan",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹79",
    "desc": "Fluffy naan stuffed with spiced savory filling.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 124,
    "name": "Paneer Kulcha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹79",
    "desc": "Soft kulcha stuffed with seasoned grated paneer.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 125,
    "name": "Shahi Naan",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹89",
    "desc": "Royal dry-fruit and mild-sweet rich tandoori naan.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 126,
    "name": "Chicken Keema Naan",
    "category": "roti_breads",
    "type": "nonveg",
    "price": "₹119",
    "desc": "Stuffed tandoori naan filled with spiced minced chicken.",
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 127,
    "name": "Mutton Keema Naan",
    "category": "roti_breads",
    "type": "nonveg",
    "price": "₹129",
    "desc": "Stuffed tandoori naan filled with spiced minced mutton.",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 128,
    "name": "Roasted Papad",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹29",
    "desc": "Crisp dry-roasted lentil papad.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 129,
    "name": "Fry Papad",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹39",
    "desc": "Golden crispy deep-fried lentil papad.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 130,
    "name": "Onion Salad (Half / Full)",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹49 / ₹99",
    "desc": "Fresh sliced onions with lemon and green chilli — Half (₹49) / Full (₹99).",
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 131,
    "name": "Green Salad",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹59",
    "desc": "Crisp cucumber, tomato, onion, carrot & lemon slices.",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 132,
    "name": "Masala Papad",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹59",
    "desc": "Crispy papad topped with spiced onion, tomato & coriander.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 133,
    "name": "Plain Curd (Half / Full)",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹59 / ₹99",
    "desc": "Chilled thick fresh curd — Half (₹59) / Full (₹99).",
    "image": "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 134,
    "name": "Garden Fresh Salad",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹89",
    "desc": "Freshly tossed seasonal garden salad.",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 135,
    "name": "Cucumber Salad with Dressing",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹89",
    "desc": "Crisp cucumbers tossed in house herb dressing.",
    "image": "https://images.unsplash.com/photo-1592417817098-8f3d69102657?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 136,
    "name": "Mix Veg Raita",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹99",
    "desc": "Cooling yogurt mixed with finely chopped veggies & cumin.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 137,
    "name": "Bundi Raita",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹99",
    "desc": "Refreshing yogurt raita with crispy boondi & roasted cumin.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 138,
    "name": "Fruit Raita",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹129",
    "desc": "Sweet cooling yogurt blended with fresh diced fruits.",
    "image": "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 139,
    "name": "Kachumber Salad",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹139",
    "desc": "Tangy finely diced onion, tomato & cucumber kachumber.",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 140,
    "name": "Fruit Salad",
    "category": "salad_raita",
    "type": "veg",
    "price": "₹159",
    "desc": "Chilled bowl of fresh seasonal cut fruits.",
    "image": "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 141,
    "name": "Aloo Paratha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹59",
    "desc": "Whole-wheat paratha stuffed with spiced mashed potato.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 142,
    "name": "Gobhi Paratha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹59",
    "desc": "Crisp paratha stuffed with spiced grated cauliflower.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 143,
    "name": "Onion Paratha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹59",
    "desc": "Flaky whole-wheat paratha stuffed with spiced onions.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 144,
    "name": "Lachha Paratha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹59",
    "desc": "Multi-layered crisp flaky butter paratha.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 145,
    "name": "Paneer Paratha",
    "category": "roti_breads",
    "type": "veg",
    "price": "₹69",
    "desc": "Hearty paratha stuffed with spiced cottage cheese.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 146,
    "name": "French Fry",
    "category": "snacks",
    "type": "veg",
    "price": "₹79",
    "desc": "Classic golden crispy salted potato fries.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 147,
    "name": "Peri Peri French Fry",
    "category": "snacks",
    "type": "veg",
    "price": "₹99",
    "desc": "Crispy fries dusted with zesty peri-peri spice.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 148,
    "name": "Masala French Fry",
    "category": "snacks",
    "type": "veg",
    "price": "₹99",
    "desc": "Golden potato fries tossed in tangy Indian chaat masala.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 149,
    "name": "Onion Chita Pakoda",
    "category": "snacks",
    "type": "veg",
    "price": "₹129",
    "desc": "Crispy gram-flour onion fritters served with chutney.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 150,
    "name": "Veg Pakoda",
    "category": "snacks",
    "type": "veg",
    "price": "₹199",
    "desc": "Assorted crispy mixed vegetable batter fritters.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 151,
    "name": "Paneer Pakoda",
    "category": "snacks",
    "type": "veg",
    "price": "₹209",
    "desc": "Golden fried spiced cottage cheese fritters.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 152,
    "name": "Veg Nuggets",
    "category": "snacks",
    "type": "veg",
    "price": "₹229",
    "desc": "Crunchy golden-fried savory vegetable nuggets.",
    "image": "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 153,
    "name": "Egg Pakoda (8 pcs)",
    "category": "snacks",
    "type": "nonveg",
    "price": "₹189",
    "desc": "Crispy batter-fried egg pakodas (8 pcs) with mint dip.",
    "image": "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 154,
    "name": "Chicken Pakoda (8 pcs)",
    "category": "snacks",
    "type": "nonveg",
    "price": "₹219",
    "desc": "Crispy spiced chicken fritters (8 pcs).",
    "image": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 155,
    "name": "Chicken Dry Fry",
    "category": "snacks",
    "type": "nonveg",
    "price": "₹229",
    "desc": "Pan-tossed spiced crispy dry-fry chicken bites.",
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 156,
    "name": "Chicken Liver Pot Fry",
    "category": "snacks",
    "type": "nonveg",
    "price": "₹229",
    "desc": "Spiced masala pan-fried chicken liver pot fry.",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 157,
    "name": "Chicken Liver Pot Dry Fry",
    "category": "snacks",
    "type": "nonveg",
    "price": "₹239",
    "desc": "Crisp dry-roasted spiced chicken liver pot fry.",
    "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 158,
    "name": "Veg Manchurian (Dry / Gravy)",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹229 / ₹239",
    "desc": "Crispy veg balls tossed in classic tangy garlic-soy sauce — Dry (₹229) / Gravy (₹239).",
    "image": "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 159,
    "name": "Crispy Baby Corn Chilli",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Crunchy baby corn tossed with chillies and bell peppers.",
    "image": "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 160,
    "name": "American Corn Salt & Pepper",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Crispy fried golden corn kernels tossed with pepper & spring onions.",
    "image": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 161,
    "name": "Chilli Potato",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Crispy potato fingers glazed in spicy chilli garlic sauce.",
    "image": "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 162,
    "name": "Paneer Chilli (Dry / Gravy)",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹239 / ₹249",
    "desc": "Wok-tossed cottage cheese with capsicum & chillies — Dry (₹239) / Gravy (₹249).",
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 163,
    "name": "Hot Garlic Chilli (Dry / Gravy)",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹239 / ₹249",
    "desc": "Fiery roasted garlic & chilli wok starter — Dry (₹239) / Gravy (₹249).",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 164,
    "name": "Paneer Manchurian (Dry / Gravy)",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹239 / ₹259",
    "desc": "Cottage cheese cubes tossed in tangy Manchurian sauce — Dry (₹239) / Gravy (₹259).",
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 165,
    "name": "Mushroom Chilli (Dry / Gravy)",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹239 / ₹259",
    "desc": "Button mushrooms wok-tossed in spicy chilli sauce — Dry (₹239) / Gravy (₹259).",
    "image": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 166,
    "name": "Honey Potato Chilli",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹249",
    "desc": "Crispy sesame-kissed potatoes glazed in sweet & spicy honey chilli sauce.",
    "image": "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 167,
    "name": "Cheese Chilly (Dry / Gravy)",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹249 / ₹279",
    "desc": "Paneer cheese cubes tossed with chillies & peppers — Dry (₹249) / Gravy (₹279).",
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 168,
    "name": "Paneer 65",
    "category": "starters_veg",
    "type": "veg",
    "price": "₹279",
    "desc": "South-style crispy curry-leaf spiced paneer bites.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 169,
    "name": "Chicken Manchurian (Dry / Gravy)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹239 / ₹249",
    "desc": "Juicy chicken tossed in rich Manchurian sauce — Dry (₹239) / Gravy (₹249).",
    "image": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 170,
    "name": "Egg Chilli Dry (12 pcs)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹239",
    "desc": "Batter-fried boiled egg tossed in spicy chilli sauce (12 pcs).",
    "image": "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 171,
    "name": "Chicken Chilli Bone (Dry / Gravy)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹239 / ₹249",
    "desc": "Bone-in chicken wok-tossed with chillies & peppers — Dry (₹239) / Gravy (₹249).",
    "image": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 172,
    "name": "Chicken Lollipop (4 / 8 pcs)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹249 / ₹369",
    "desc": "Crispy frenched chicken wings drumettes — 4 pcs (₹249) / 8 pcs (₹369).",
    "image": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 173,
    "name": "Chicken Shanghai",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹259",
    "desc": "Aromatic Shanghai-style wok-tossed chicken starter.",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 174,
    "name": "Chicken Schezwan (Dry / Gravy)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹259 / ₹279",
    "desc": "Fiery Schezwan-tossed chicken starter — Dry (₹259) / Gravy (₹279).",
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 175,
    "name": "Honey Crispy Chicken",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹269",
    "desc": "Crunchy chicken strips glazed with honey and roasted sesame.",
    "image": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 176,
    "name": "Ginger Chicken (Dry / Gravy)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹269 / ₹279",
    "desc": "Savory chicken tossed in julienned ginger sauce — Dry (₹269) / Gravy (₹279).",
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 177,
    "name": "Chicken Chilli Boneless (Dry / Gravy)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹269 / ₹279",
    "desc": "Boneless chicken cubes wok-tossed in chilli sauce — Dry (₹269) / Gravy (₹279).",
    "image": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 178,
    "name": "Chicken Salt & Pepper",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹279",
    "desc": "Crispy chicken chunks tossed with cracked black pepper & aromatics.",
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 179,
    "name": "Chicken 65",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹279",
    "desc": "Fiery curry-leaf and red-chilli spiced crispy chicken.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 180,
    "name": "Hot Garlic Chicken (Dry / Gravy)",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹279 / ₹289",
    "desc": "Chicken tossed in bold hot garlic sauce — Dry (₹279) / Gravy (₹289).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 181,
    "name": "Lemon Chicken Gravy",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹289",
    "desc": "Tangy & zesty golden lemon-sauced boneless chicken gravy.",
    "image": "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 182,
    "name": "Crispy Chicken",
    "category": "starters_nonveg",
    "type": "nonveg",
    "price": "₹289",
    "desc": "Extra-crunchy spiced golden fried chicken strips.",
    "image": "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 183,
    "name": "Veg Fried Rice",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹209",
    "desc": "Aromatic wok-tossed basmati rice with crunchy vegetables.",
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 184,
    "name": "Veg Chowmin",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹219",
    "desc": "Classic street-style stir-fried vegetable noodles.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 185,
    "name": "Veg Schezwan Fried Rice",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹229",
    "desc": "Spicy Schezwan-tossed vegetable fried rice.",
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 186,
    "name": "Hot Garlic Fried Rice",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹229",
    "desc": "Savory fried rice infused with spicy roasted garlic.",
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 187,
    "name": "Schezwan Hakka Noodles",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹239",
    "desc": "Wok-tossed Hakka noodles in fiery Schezwan sauce.",
    "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 188,
    "name": "Hong Kong Hakka Noodles",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹239",
    "desc": "Savory Hong Kong style stir-fried veg noodles.",
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 189,
    "name": "Mixed Fried Rice (Veg)",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹239",
    "desc": "Veg fried rice loaded with paneer, veggies, and corn.",
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 190,
    "name": "Burnt Garlic Fried Rice",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹259",
    "desc": "Fragrant fried rice topped with crispy golden burnt garlic.",
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 191,
    "name": "Mix Veg Spl Chowmin",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹279",
    "desc": "Loaded house-special veg mixed chowmein.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 192,
    "name": "American Chopsy (Veg)",
    "category": "noodles_rice",
    "type": "veg",
    "price": "₹279",
    "desc": "Crispy fried noodles topped with sweet & tangy vegetable sauce.",
    "image": "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 193,
    "name": "Egg Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹209",
    "desc": "Wok-tossed fried rice with scrambled eggs & spring onion.",
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 194,
    "name": "Egg Chowmin",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹209",
    "desc": "Stir-fried noodles tossed with scrambled eggs & veggies.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 195,
    "name": "Chicken Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹219",
    "desc": "Aromatic wok-tossed rice with juicy chicken & egg.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 196,
    "name": "Chicken Chowmin",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹229",
    "desc": "Classic stir-fried noodles tossed with shredded chicken.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 197,
    "name": "Chicken Schezwan Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹229",
    "desc": "Spicy Schezwan fried rice loaded with tender chicken.",
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 198,
    "name": "Chicken Egg Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹239",
    "desc": "Savory fried rice combining chicken, scrambled egg & aromatics.",
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 199,
    "name": "Tripple Schezwan Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹259",
    "desc": "Hearty rice & noodles combo served with spicy Schezwan gravy.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 200,
    "name": "Chicken Burnt Garlic Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹269",
    "desc": "Chicken fried rice flavored with crispy burnt garlic.",
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 201,
    "name": "Chicken Hot Garlic Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹269",
    "desc": "Chicken fried rice tossed in bold hot garlic sauce.",
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 202,
    "name": "Special Non-Veg Mix Chowmin",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹269",
    "desc": "Loaded house-special chicken & egg mixed chowmein.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 203,
    "name": "Non-Veg Mixed Fried Rice",
    "category": "noodles_rice",
    "type": "nonveg",
    "price": "₹279",
    "desc": "Rich fried rice loaded with chicken and egg.",
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 204,
    "name": "Aloo Jeera",
    "category": "main_veg",
    "type": "veg",
    "price": "₹169",
    "desc": "Diced potatoes pan-roasted with aromatic cumin & mild spices.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 205,
    "name": "Aloo Gobi Matar",
    "category": "main_veg",
    "type": "veg",
    "price": "₹179",
    "desc": "Homestyle potato, cauliflower & green pea masala.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 206,
    "name": "Aloo Dam Matar",
    "category": "main_veg",
    "type": "veg",
    "price": "₹179",
    "desc": "Slow-simmered spiced baby potato & green pea curry.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 207,
    "name": "Mix Vegetable",
    "category": "main_veg",
    "type": "veg",
    "price": "₹199",
    "desc": "Seasonal vegetables cooked in rich onion-tomato gravy.",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 208,
    "name": "Veg Jhalfrazi",
    "category": "main_veg",
    "type": "veg",
    "price": "₹209",
    "desc": "Tangy stir-fried mixed veggies with julienned bell peppers.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 209,
    "name": "Peas Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹209",
    "desc": "Sweet green peas simmered in creamy spiced masala.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 210,
    "name": "Veg Kadhi",
    "category": "main_veg",
    "type": "veg",
    "price": "₹219",
    "desc": "Traditional tangy yogurt-besan kadhi with veg pakoras.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 211,
    "name": "Veg Lababdar",
    "category": "main_veg",
    "type": "veg",
    "price": "₹219",
    "desc": "Assorted vegetables simmered in creamy tomato-cashew gravy.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 212,
    "name": "Veg Hyderabadi",
    "category": "main_veg",
    "type": "veg",
    "price": "₹219",
    "desc": "Aromatic Hyderabadi-spiced green herb vegetable curry.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 213,
    "name": "Palak Paneer",
    "category": "main_veg",
    "type": "veg",
    "price": "₹219",
    "desc": "Soft cottage cheese cubes in velvety tempered spinach puree.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 214,
    "name": "Palak Corn",
    "category": "main_veg",
    "type": "veg",
    "price": "₹219",
    "desc": "Sweet golden corn kernels cooked in spiced spinach gravy.",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 215,
    "name": "Veg Punjabi",
    "category": "main_veg",
    "type": "veg",
    "price": "₹229",
    "desc": "Hearty Punjabi dhaba-style spiced vegetable curry.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 216,
    "name": "Veg Do Pyaza",
    "category": "main_veg",
    "type": "veg",
    "price": "₹229",
    "desc": "Mixed vegetables cooked with crunchy double onions.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 217,
    "name": "Paneer Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹229",
    "desc": "Soft paneer simmered in classic spiced Indian masala gravy.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 218,
    "name": "Matar Paneer",
    "category": "main_veg",
    "type": "veg",
    "price": "₹229",
    "desc": "Homestyle cottage cheese and green peas in tomato-onion gravy.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 219,
    "name": "Navratan Korma",
    "category": "main_veg",
    "type": "veg",
    "price": "₹229",
    "desc": "Mildly sweet creamy royal vegetable & dry-fruit korma.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 220,
    "name": "Veg Korma",
    "category": "main_veg",
    "type": "veg",
    "price": "₹229",
    "desc": "Mildly spiced creamy vegetable coconut-cashew korma.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 221,
    "name": "Veg Kofta",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Tender vegetable dumplings served in rich spiced gravy.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 222,
    "name": "Veg Chat Patta",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Zesty & tangy spiced vegetable curry full of chatkara flavor.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 223,
    "name": "Veg Kolha Puri",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Fiery Kolhapuri red-chilli roasted spice vegetable curry.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 224,
    "name": "Paneer Butter Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Rich silky makhani butter-tomato gravy with soft paneer.",
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 225,
    "name": "Paneer Mushroom Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Paneer cubes and button mushrooms in rich masala gravy.",
    "image": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 226,
    "name": "Paneer Do Pyaza",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Cottage cheese tossed with generous sautéed onion petals.",
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 227,
    "name": "Paneer Kadhi",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Soft paneer simmered in spiced kadhai-style gravy.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 228,
    "name": "Paneer Lababdar",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Rich creamy tomato-cashew gravy studded with grated & cubed paneer.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 229,
    "name": "American Corn Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Juicy American sweet corn cooked in spiced onion-tomato masala.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 230,
    "name": "Palak Mushroom",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Button mushrooms simmered in rich garlicky spinach gravy.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 231,
    "name": "Mushroom Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹239",
    "desc": "Fresh mushrooms cooked in thick aromatic Indian masala.",
    "image": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 232,
    "name": "Paneer Pasanda",
    "category": "main_veg",
    "type": "veg",
    "price": "₹249",
    "desc": "Stuffed golden paneer triangles in rich royal Mughlai gravy.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 233,
    "name": "Mushroom Do Pyaza",
    "category": "main_veg",
    "type": "veg",
    "price": "₹249",
    "desc": "Savory mushrooms cooked with double onions & spices.",
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 234,
    "name": "Mushroom Butter Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹249",
    "desc": "Button mushrooms in creamy buttery tomato makhani sauce.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 235,
    "name": "Paneer Sahi Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹259",
    "desc": "Royal cashew-cream shahi gravy with melt-in-mouth paneer.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 236,
    "name": "Paneer Tikka Butter Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹299",
    "desc": "Char-grilled paneer tikka finished in creamy butter masala.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 237,
    "name": "Mushroom Kaju Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹299",
    "desc": "Rich cashew & mushroom curry cooked in creamy gravy.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 238,
    "name": "Kaju Curry",
    "category": "main_veg",
    "type": "veg",
    "price": "₹299",
    "desc": "Roasted whole cashews simmered in creamy mildly spiced curry.",
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 239,
    "name": "Kaju Masala",
    "category": "main_veg",
    "type": "veg",
    "price": "₹299",
    "desc": "Golden cashews cooked in rich tangy spiced masala gravy.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 240,
    "name": "Chicken Do Pyaza (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹239 / ₹349 / ₹549",
    "desc": "Chicken cooked with double onions & whole spices — 2 pcs (₹239), 4 pcs (₹349), 8 pcs (₹549).",
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 241,
    "name": "Murg Masala (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹239 / ₹349 / ₹549",
    "desc": "Classic spiced homestyle murg masala — 2 pcs (₹239), 4 pcs (₹349), 8 pcs (₹549).",
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 242,
    "name": "Kadhai Chicken (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹239 / ₹349 / ₹549",
    "desc": "Chicken wok-cooked with bell peppers & kadhai spices — 2 pcs (₹239), 4 pcs (₹349), 8 pcs (₹549).",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 243,
    "name": "Chicken Kolhapuri (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹249 / ₹369 / ₹559",
    "desc": "Fiery Kolhapuri spiced chicken curry — 2 pcs (₹249), 4 pcs (₹369), 8 pcs (₹559).",
    "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 244,
    "name": "Chicken Butter Masala (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹249 / ₹369 / ₹559",
    "desc": "Rich creamy tomato-butter chicken masala — 2 pcs (₹249), 4 pcs (₹369), 8 pcs (₹559).",
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 245,
    "name": "Chicken Kassa (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹249 / ₹369 / ₹559",
    "desc": "Slow-braised thick spiced Bengal-style chicken kassa — 2 pcs (₹249), 4 pcs (₹369), 8 pcs (₹559).",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 246,
    "name": "Tandoori Chicken Masala (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹249 / ₹369 / ₹559",
    "desc": "Roasted tandoori chicken simmered in rich masala gravy — 2 pcs (₹249), 4 pcs (₹369), 8 pcs (₹559).",
    "image": "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 247,
    "name": "Chicken Curry (2 / 4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹249 / ₹369 / ₹559",
    "desc": "Traditional aromatic homestyle chicken curry — 2 pcs (₹249), 4 pcs (₹369), 8 pcs (₹559).",
    "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 248,
    "name": "Chicken Korma (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹299 / ₹499",
    "desc": "Royal rich cashew-yogurt Mughlai chicken korma — Half (₹299) / Full (₹499).",
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 249,
    "name": "Chicken Tikka Masala (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹329 / ₹529",
    "desc": "Char-grilled chicken tikka in spiced onion-tomato gravy — Half (₹329) / Full (₹529).",
    "image": "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 250,
    "name": "Chicken Tikka Lababdar (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹329 / ₹529",
    "desc": "Smoky chicken tikka in rich creamy lababdar gravy — Half (₹329) / Full (₹529).",
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 251,
    "name": "Chicken Patiyala (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹339 / ₹559",
    "desc": "Punjabi Patiala-style rich chicken delicacy — Half (₹339) / Full (₹559).",
    "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 252,
    "name": "Murg Masallam Masala (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹349 / ₹569",
    "desc": "Royal Mughlai spiced murg masallam — Half (₹349) / Full (₹569).",
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 253,
    "name": "Chicken Rara (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹349 / ₹559",
    "desc": "Chicken pieces cooked with spiced minced chicken keema — Half (₹349) / Full (₹559).",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 254,
    "name": "Chicken Tikka Butter Masala (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹369 / ₹559",
    "desc": "Roasted chicken tikka finished in velvety butter masala — Half (₹369) / Full (₹559).",
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 255,
    "name": "Chicken Lababdar (Half / Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹389 / ₹539",
    "desc": "Succulent chicken simmered in thick creamy lababdar sauce — Half (₹389) / Full (₹539).",
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 256,
    "name": "Chicken Handi (4 / 8 pcs)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹329 / ₹559",
    "desc": "Clay-pot slow-cooked rich handi chicken — 4 pcs (₹329) / 8 pcs (₹559).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 257,
    "name": "Dehati Chicken (Full)",
    "category": "main_chicken",
    "type": "nonveg",
    "price": "₹559",
    "desc": "Authentic rustic village-style spicy whole-spice Dehati chicken (Full).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 258,
    "name": "Dal Fry Yellow",
    "category": "egg_dal",
    "type": "veg",
    "price": "₹179",
    "desc": "Classic yellow lentils tempered with cumin, garlic & ghee.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 259,
    "name": "Dal Makhani",
    "category": "egg_dal",
    "type": "veg",
    "price": "₹199",
    "desc": "Overnight slow-simmered creamy black urad dal with butter.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 260,
    "name": "Dal Tadka Punjabi",
    "category": "egg_dal",
    "type": "veg",
    "price": "₹199",
    "desc": "Yellow lentils finished with sizzling red-chilli garlic tadka.",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 261,
    "name": "Chatkara Special Dal",
    "category": "egg_dal",
    "type": "veg",
    "price": "₹199",
    "desc": "Signature double-tempered house special lentil delicacy.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 262,
    "name": "Steamed Rice",
    "category": "pulao_biryani",
    "type": "veg",
    "price": "₹109",
    "desc": "Fluffy steamed long-grain basmati rice.",
    "image": "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 263,
    "name": "Jeera Rice",
    "category": "pulao_biryani",
    "type": "veg",
    "price": "₹129",
    "desc": "Fragrant basmati rice tempered with roasted cumin.",
    "image": "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 264,
    "name": "Veg Pulao",
    "category": "pulao_biryani",
    "type": "veg",
    "price": "₹189",
    "desc": "Aromatic spiced basmati pulao cooked with mixed vegetables.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 265,
    "name": "Kashmiri Pulao Veg",
    "category": "pulao_biryani",
    "type": "veg",
    "price": "₹199",
    "desc": "Fragrant saffron pulao garnished with dry fruits & fresh fruits.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 266,
    "name": "Peas Pulao",
    "category": "pulao_biryani",
    "type": "veg",
    "price": "₹199",
    "desc": "Lightly spiced basmati pulao studded with sweet green peas.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 267,
    "name": "Veg Biryani with Raita",
    "category": "pulao_biryani",
    "type": "veg",
    "price": "₹219",
    "desc": "Fragrant dum-cooked vegetable biryani served with cool raita.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 268,
    "name": "Mutton Rogan Josh (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Rich Kashmiri aromatic mutton curry — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 269,
    "name": "Mutton Kasa (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Slow-roasted thick spiced mutton kasa — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 270,
    "name": "Mutton Curry (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Classic homestyle tender bone-in mutton curry — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 271,
    "name": "Mutton Masala (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Rich spiced onion-tomato mutton masala — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 272,
    "name": "Mutton Korma (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Royal creamy spiced Mughlai mutton korma — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 273,
    "name": "Mutton Do Pyaza (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Tender mutton braised with double onions — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 274,
    "name": "Mutton Handi (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Earthenware slow-cooked aromatic mutton handi — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 275,
    "name": "Mutton Shimla (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Mutton simmered with crisp capsicum & aromatic spices — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 276,
    "name": "Mutton Kolhapur (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Fiery Kolhapuri spiced mutton curry — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 277,
    "name": "Methi Mutton Malai (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Rich creamy mutton cooked with fragrant fenugreek leaves — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 278,
    "name": "Mutton Patiala (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Punjabi Patiala-style rich mutton curry — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 279,
    "name": "Mutton Kadhai (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹289 / ₹399",
    "desc": "Mutton slow-cooked in spiced kadhai masala — 2 pc (₹289) / 4 pc (₹399).",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 280,
    "name": "Fish Fry (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹219 / ₹349",
    "desc": "Crisp golden spiced pan/deep-fried fish fillets — 2 pc (₹219) / 4 pc (₹349).",
    "image": "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 281,
    "name": "Fish Masala (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹219 / ₹349",
    "desc": "Tender fish cooked in thick spiced masala gravy — 2 pc (₹219) / 4 pc (₹349).",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 282,
    "name": "Fish Sarso Tamatar (2 / 4 pc)",
    "category": "mutton_fish",
    "type": "nonveg",
    "price": "₹219 / ₹349",
    "desc": "Authentic mustard & tangy tomato fish curry — 2 pc (₹219) / 4 pc (₹349).",
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 283,
    "name": "Ek Bhujia",
    "category": "egg_dal",
    "type": "nonveg",
    "price": "₹99",
    "desc": "Desi spiced scrambled egg bhurji.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 284,
    "name": "Egg Curry",
    "category": "egg_dal",
    "type": "nonveg",
    "price": "₹179",
    "desc": "Boiled eggs simmered in classic spiced Indian curry.",
    "image": "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 285,
    "name": "Ek Bhurji Curry",
    "category": "egg_dal",
    "type": "nonveg",
    "price": "₹179",
    "desc": "Scrambled spiced eggs simmered in rich masala curry.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 286,
    "name": "Omelet Curry",
    "category": "egg_dal",
    "type": "nonveg",
    "price": "₹189",
    "desc": "Fluffy masala omelet pieces simmered in spiced curry.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 287,
    "name": "Egg Masala",
    "category": "egg_dal",
    "type": "nonveg",
    "price": "₹189",
    "desc": "Rich thick onion-tomato masala with boiled eggs.",
    "image": "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 288,
    "name": "Egg Biryani",
    "category": "pulao_biryani",
    "type": "nonveg",
    "price": "₹189",
    "desc": "Aromatic spiced basmati biryani layered with boiled eggs.",
    "image": "https://images.unsplash.com/photo-1584947900762-b918a91cbb8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 289,
    "name": "Chicken Biryani",
    "category": "pulao_biryani",
    "type": "nonveg",
    "price": "₹239",
    "desc": "Classic fragrant chicken dum biryani cooked with saffron & spices.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 290,
    "name": "Hyderabadi Chicken Biryani",
    "category": "pulao_biryani",
    "type": "nonveg",
    "price": "₹249",
    "desc": "Spicy authentic Hyderabadi chicken dum biryani.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 291,
    "name": "Chicken Tikka Biryani (4 PC)",
    "category": "pulao_biryani",
    "type": "nonveg",
    "price": "₹289",
    "desc": "Smoky 4-pc chicken tikka layered into fragrant biryani.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 292,
    "name": "Mutton Biryani",
    "category": "pulao_biryani",
    "type": "nonveg",
    "price": "₹319",
    "desc": "Royal aromatic dum biryani cooked with tender mutton pieces.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 293,
    "name": "Veg Combo: Stuffed Kulcha · Dal Makhani · Lachha Salad",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹119",
    "desc": "Value combo of Stuffed Kulcha, Dal Makhani, and Lachha Salad.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 294,
    "name": "Veg Combo: Paneer Paratha (2 PC) + Curd",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹129",
    "desc": "2 hot Paneer Parathas served with fresh chilled curd.",
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 295,
    "name": "Veg Combo: Dal Makhani · Rice · Lachha Onion Salad · Green Spicy Chutney",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹139",
    "desc": "Comfort bowl combo of Dal Makhani, Rice, Lachha Onion Salad & Green Chutney.",
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 296,
    "name": "Veg Combo: Stuffed Kulcha · Paneer Butter Masala · Lachha Onion · Gulab Jamun",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹179",
    "desc": "Complete veg platter with Stuffed Kulcha, Paneer Butter Masala, Onion & Gulab Jamun.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 297,
    "name": "Veg Combo: Mix Veg Noodles · Paneer Chilli · Masala Cold Drink",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹269",
    "desc": "Indo-Chinese combo: Mix Veg Noodles, Paneer Chilli & Masala Cold Drink.",
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 298,
    "name": "Veg Combo: Veg Fried Rice · Veg Noodles · Veg Chilli · Mojito",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹289",
    "desc": "Mega veg Chinese combo with Fried Rice, Noodles, Veg Chilli & Mojito.",
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 299,
    "name": "Veg Combo: Veg Overloaded Pizza · Mojito · Peri Peri French Fries",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹299",
    "desc": "Cafe combo of Veg Overloaded Pizza, Virgin Mojito & Peri Peri Fries.",
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 300,
    "name": "Non-Veg Combo: Non-Veg Fried Rice · Chicken Chilli · Mojito",
    "category": "combos_thalis",
    "type": "nonveg",
    "price": "₹379",
    "desc": "Hearty Non-Veg combo of Non-Veg Fried Rice, Chicken Chilli & Mojito.",
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 301,
    "name": "Executive Thali (Veg)",
    "category": "combos_thalis",
    "type": "veg",
    "price": "₹239",
    "desc": "2 types veg, rice, dal makhani, naan, lachha paratha, salad, papad, achar & sweet.",
    "image": "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 302,
    "name": "Non-Veg Thali",
    "category": "combos_thalis",
    "type": "nonveg",
    "price": "₹299",
    "desc": "2 pc chicken masala, 1 pc egg curry, rice, 2 pc roti, salad, papad, achar & sweet.",
    "image": "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 303,
    "name": "Vanilla Ice Cream",
    "category": "desserts",
    "type": "veg",
    "price": "₹49",
    "desc": "Classic creamy vanilla ice cream scoop.",
    "image": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 304,
    "name": "Hot Gulab Jamun",
    "category": "desserts",
    "type": "veg",
    "price": "₹75",
    "desc": "Warm syrup-soaked soft khoya gulab jamun.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 305,
    "name": "Vanilla Ice Cream with Loaded Chocolate",
    "category": "desserts",
    "type": "veg",
    "price": "₹79",
    "desc": "Vanilla ice cream drenched in rich chocolate sauce.",
    "image": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 306,
    "name": "Tuti Fruity",
    "category": "desserts",
    "type": "veg",
    "price": "₹79",
    "desc": "Colorful tutti frutti flavored creamy ice cream.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 307,
    "name": "Kesar Pista / Butterscotch",
    "category": "desserts",
    "type": "veg",
    "price": "₹89",
    "desc": "Choice of rich Kesar Pista or crunchy Butterscotch ice cream.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 308,
    "name": "Hot Gulab Jamun with Ice Cream",
    "category": "desserts",
    "type": "veg",
    "price": "₹99",
    "desc": "Hot gulab jamun paired with chilled vanilla ice cream.",
    "image": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 309,
    "name": "Chocolate Ice Cream",
    "category": "desserts",
    "type": "veg",
    "price": "₹99",
    "desc": "Rich velvety dark chocolate ice cream.",
    "image": "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 310,
    "name": "Hot Brownie",
    "category": "desserts",
    "type": "veg",
    "price": "₹129",
    "desc": "Warm fudgy baked chocolate brownie.",
    "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "id": 311,
    "name": "Brownie with Ice Cream",
    "category": "desserts",
    "type": "veg",
    "price": "₹149",
    "desc": "Warm chocolate brownie topped with vanilla ice cream.",
    "image": "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80"
  }
];
