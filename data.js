/* Aroma Spices catalogue. stock:true shows on the "In stock" shelf. Edit stock/price here. */
var CATS=["Braai and grill","Chicken and fish","Chips and snacks","Pure spices and herbs","Teas and seeds"];
var PRODUCTS=[
{id:"choma",name:"Aroma Choma King",size:"50g",cat:0,stock:true,imgs:["img/choma.jpg"],desc:"Bold, smoky nyama choma seasoning for beef, chicken, lamb, pork and veggies. No MSG, no preservatives.",uses:"Braai, marinades, stews, skewers, roasts"},
{id:"seven",name:"Seven Colours",size:"50g",cat:0,stock:true,imgs:["img/seven.jpg"],desc:"A blend of 7 natural spices for steak, chops, lamb, pork, braai and oven bakes. No artificial colours.",uses:"Steak, lamb chops, pork chops, braai, oven bakes"},
{id:"sixgun",name:"Six Gun BBQ",size:"50g",cat:0,stock:true,imgs:["img/sixgun.jpg"],desc:"A BBQ blend of spices, mixed herbs, salt and paprika for the braai and the grill.",uses:"Braai, grill, stews"},
{id:"chicken",name:"Chicken Spice",size:"50g",cat:1,stock:true,imgs:["img/chicken.jpg"],desc:"A blend made for every chicken dish, from the grill to the pot.",uses:"Grilling, pan-frying, oven baking, stews and curries, kebabs, soups, sandwiches and wraps"},
{id:"sil",name:"Sister in Law Seasoned Chicken Spice",size:"25g",cat:1,stock:true,imgs:["img/sil.jpg","img/sil2.jpg"],desc:"Warm, rich seasoning that adds colour and taste to chicken and more.",uses:"Chicken, grill, stew, fry"},
{id:"mil",name:"Mother In-Law Spice Blend",size:"25g",cat:1,stock:true,imgs:["img/mil.jpg"],desc:"Rich, bold blend with premium ingredients, perfect for every meal.",uses:"Curries, rice dishes, marinades, stews"},
{id:"braai",name:"Braai",size:"50g",cat:0,imgs:["img/braai.jpg"],desc:"Authentic South African braai flavour. A bold blend of herbs and spices for meat, veggies and more.",uses:"Braai meat, sausages, veggies"},
{id:"cnm",name:"Chisa Nyama Mild",size:"50g",cat:0,imgs:["img/cnm.jpg"],desc:"A mild, flavourful blend for juicy, tender grilled meat. Balanced for all taste buds.",uses:"Grilled meat, braai, dry rubs"},
{id:"cnh",name:"Chisa Nyama Hot",size:"50g",cat:0,imgs:["img/cnh.jpg"],desc:"A hot, rich and aromatic blend of spices that enhances every dish.",uses:"Grilled meat, braai"},
{id:"bbq",name:"BBQ Spice Blend",size:"50g",cat:0,imgs:["img/bbq.jpg"],desc:"Premium ingredients and rich BBQ flavour for every meal.",uses:"Grilling, roasting, marinades, BBQ"},
{id:"lgb",name:"Lemon Garlic BBQ",size:"50g",cat:0,imgs:["img/lgb.jpg"],desc:"Zesty lemon and garlic with a smoky BBQ twist. No added colours or fillers.",uses:"Grilling, BBQ, roasting, marinating, everyday cooking"},
{id:"peri",name:"Peri Peri Extra Hot",size:"25g",cat:1,imgs:["img/peri.jpg"],desc:"Bold, fiery and made from fine chillies. For people who love it hot.",uses:"Chicken, grill, stew, marinades"},
{id:"port",name:"Portuguese Chicken",size:"50g",cat:1,imgs:["img/port.jpg"],desc:"A bold, spicy and tangy blend inspired by Portuguese cooking.",uses:"Chicken, braai and grill, roasted veg, rice and sides, wraps"},
{id:"fish",name:"Fish Spice",size:"50g",cat:1,imgs:["img/fish.jpg"],desc:"Rich, ready-to-use seasoning that brings your fish to life.",uses:"Grilled fish, fried fish, baked seafood, fish stew, marinades"},
{id:"lemh",name:"Lemon and Herb",size:"30g",cat:1,imgs:["img/lemh.jpg"],desc:"A zesty blend of lemon and herbs. No artificial colours or flavours.",uses:"Chicken, fish and seafood, vegetables, salads, potatoes"},
{id:"potato",name:"Potato Mate",size:"50g",cat:2,imgs:["img/potato.jpg"],desc:"Made for potato lovers. 100% natural, no additives, no preservatives.",uses:"Roast potatoes, wedges, mash"},
{id:"chips",name:"Chips Spice",size:"50g",cat:2,imgs:["img/chips.jpg"],desc:"Just sprinkle for crispy, flavourful chips every time.",uses:"Homemade chips"},
{id:"bbqchip",name:"BBQ Chip Seasoning",size:"50g",cat:2,imgs:["img/bbqchip.jpg"],desc:"Bold, smoky seasoning that takes snacks to the next level.",uses:"Chips, crisps, popcorn, snacks"},
{id:"saltv",name:"Salt and Vinegar",size:"50g",cat:2,imgs:["img/saltv.jpg"],desc:"One tangy blend with endless uses, from chips to dressings.",uses:"Chips, popcorn, nuts, dressings, dips, pickling, meat and seafood, eggs"},
{id:"cinn",name:"Cinnamon Ground",size:"25g",cat:3,imgs:["img/cinn.jpg"],desc:"A timeless spice that adds warmth and sweetness to sweet and savoury dishes.",uses:"Baking, drinks, breakfast, desserts, curries, fruit, smoothies, snacks"},
{id:"ginger",name:"Ginger Ground",size:"25g",cat:3,imgs:["img/ginger.jpg"],desc:"Pure ginger with rich aroma and bold flavour.",uses:"Tea, curries, baking, stir-fries, smoothies"},
{id:"garlic",name:"Garlic Ground",size:"25g",cat:3,imgs:["img/garlic.jpg"],desc:"100% pure garlic. Nothing else added.",uses:"Cooking, seasoning, marinades"},
{id:"wpep",name:"White Pepper",size:"25g",cat:3,imgs:["img/wpep.jpg"],desc:"100% pure white pepper, finely ground for mild heat and delicate aroma.",uses:"Everyday cooking, soups, sauces"},
{id:"herbs",name:"Mixed Herbs",size:"15g",cat:3,imgs:["img/herbs.jpg"],desc:"A blend of handpicked herbs for taste, aroma and goodness.",uses:"Every dish"},
{id:"chia",name:"Chia Seeds",size:"25g",cat:4,imgs:["img/chia.jpg"],desc:"Whole chia seeds in a resealable pouch.",uses:"Puddings, smoothies, drinks"},
{id:"hibiscus",name:"Hibiscus Cuts",size:"20g",cat:4,imgs:["img/hibiscus.jpg"],desc:"Dried hibiscus cuts for a deep red, tangy drink.",uses:"Hibiscus tea, cold drinks"}
];
/* Recipes: [title, time, ingredients, method steps separated by | ] */
var RECIPES={
choma:[
["Nyama Choma Beef Skewers","1 hr 30 min (incl. marinating)","1 kg beef (rump or sirloin), cubed; 3 tbsp Aroma Choma King; 2 tbsp cooking oil; juice of 1 lemon; salt to taste","Mix the beef with oil, lemon juice and spice until coated.|Marinate for at least 1 hour, or overnight in the fridge.|Thread on skewers and grill over medium coals for 12 to 15 minutes, turning often, until browned and cooked through."],
["Smoky Braai Chicken Wings","50 min","1 kg chicken wings; 2 tbsp Aroma Choma King; 2 tbsp oil; 1 tbsp honey","Toss wings with oil, spice and honey. Rest 30 minutes.|Grill over medium coals for 20 to 25 minutes, turning often, until crisp and cooked through."],
["Grilled Veggie Skewers","25 min","2 peppers; 1 large onion; 2 baby marrows; 1 tbsp Aroma Choma King; 2 tbsp oil","Cut the vegetables into chunks and toss with oil and spice.|Thread on skewers and grill for 8 to 10 minutes, turning, until tender with charred edges."]],
seven:[
["Pan-Seared Steak","25 min","2 steaks (about 250 g each); 1 tbsp Seven Colours; 1 tbsp oil; 1 tbsp butter","Rub steaks with the spice and rest 15 minutes.|Heat oil in a hot pan. Sear 3 to 4 minutes per side.|Add butter, baste for 1 minute, then rest 5 minutes before slicing."],
["Spiced Lamb Chops","1 hr 20 min","6 lamb chops; 2 tbsp Seven Colours; 2 tbsp oil; 2 garlic cloves, crushed","Mix chops with oil, garlic and spice. Marinate for 1 hour.|Grill over medium-hot coals, 4 to 5 minutes per side.|Rest for 5 minutes and serve with pap or salad."],
["Oven-Baked Pork Chops","45 min","4 pork chops; 2 tbsp Seven Colours; 2 tbsp oil","Heat the oven to 200 C. Rub chops with oil and spice.|Bake for 25 to 30 minutes, turning once, until golden and cooked through."]],
sixgun:[
["Sticky BBQ Pork Ribs","2 hr 30 min","1.5 kg pork ribs; 3 tbsp Six Gun BBQ; 2 tbsp oil; 3 tbsp tomato sauce; 1 tbsp brown sugar","Rub ribs with oil and spice. Wrap tightly in foil.|Bake at 160 C for 2 hours until tender.|Unwrap, brush with tomato sauce and sugar, and grill for 10 minutes until sticky."],
["Six Gun Beef and Potato Stew","2 hr","500 g beef cubes; 2 tbsp Six Gun BBQ; 1 onion; 3 potatoes; 2 carrots; 1 cup peas; 3 cups water; oil","Brown the beef in oil. Add chopped onion and the spice, and stir for 2 minutes.|Add the water and simmer for 1 hour 30 minutes.|Add potatoes, carrots and peas and cook for 25 minutes more."]],
chicken:[
["Grilled Chicken Pieces","1 hr","1 kg chicken pieces; 2 tbsp Chicken Spice; 2 tbsp oil; juice of half a lemon","Mix chicken with oil, lemon and spice. Marinate 30 minutes.|Grill over medium coals for 30 to 35 minutes, turning, until cooked through."],
["Quick Chicken Curry","45 min","500 g chicken pieces; 2 tbsp Chicken Spice; 1 onion; 2 tomatoes; 1 tbsp curry powder; 1 cup water; oil","Fry the chopped onion until soft. Add chicken and brown.|Stir in the chicken spice, curry powder and chopped tomatoes.|Add the water and simmer for 25 minutes until the sauce thickens. Serve with rice."],
["Chicken Stir-Fry","20 min","300 g chicken strips; 1 tbsp Chicken Spice; mixed vegetables; 1 tbsp oil","Toss the chicken strips in the spice.|Stir-fry in hot oil for 5 minutes, add vegetables and cook 5 minutes more."]],
sil:[
["Sister in Law Roast Chicken","1 hr 30 min","1 whole chicken (1.5 kg); 2 tbsp Sister in Law; 2 tbsp oil; 1 lemon","Rub the chicken all over with oil and spice. Put half the lemon inside.|Roast at 190 C for about 1 hour 15 minutes until the juices run clear."],
["Crispy Fried Chicken Drumsticks","40 min","8 drumsticks; 2 tbsp Sister in Law; 3 tbsp flour; oil for frying","Coat drumsticks in spice and flour.|Shallow-fry on medium heat for 20 to 25 minutes, turning, until golden and cooked through."],
["Chicken and Tomato Stew","50 min","6 chicken pieces; 1 tbsp Sister in Law; 1 onion; 3 tomatoes; oil; 1 cup water","Brown the chicken in oil, then set aside. Fry onion and tomatoes with the spice.|Return the chicken, add water, and simmer for 30 minutes."]],
mil:[
["Mother In-Law Chicken Curry","50 min","500 g chicken; 1 tbsp Mother In-Law; 1 onion; 2 tomatoes; 1 cup water; oil","Fry onion until soft, add the spice and cook for 1 minute.|Add chicken and tomatoes, then the water.|Simmer for 30 minutes and serve with rice or roti."],
["Spiced Rice","35 min","2 cups rice; 1 tbsp Mother In-Law; 1 onion; 4 cups water; 2 tbsp oil","Fry chopped onion in oil. Stir in the spice and the rinsed rice.|Add water, cover, and simmer on low heat for 20 minutes until fluffy."],
["Slow Lamb Stew","2 hr","500 g lamb pieces; 1 tbsp Mother In-Law; 1 onion; 2 potatoes; 3 cups water","Brown the lamb with onion and the spice.|Add water and simmer 1 hour 15 minutes, then add potatoes and cook 30 minutes more."]],
braai:[
["Braai Sausage and Chops","40 min","6 chops; 500 g boerewors; 2 tbsp Braai spice; 2 tbsp oil","Rub chops with oil and spice and rest 20 minutes.|Grill chops 5 to 6 minutes per side, sausage 15 to 20 minutes, turning often."],
["Braai Corn on the Cob","25 min","4 corn cobs; 3 tbsp butter; 1 tsp Braai spice","Mix butter with the spice.|Grill the cobs for 12 to 15 minutes, turning, and brush with the spiced butter."]],
cnm:[
["Mild Chisa Nyama Pork Chops","45 min","4 pork chops; 2 tbsp Chisa Nyama Mild; 2 tbsp oil","Rub the chops with oil and spice and rest for 20 minutes.|Grill over medium coals, 6 to 7 minutes per side, until juicy and cooked through."],
["Family Drumsticks on the Braai","1 hr","10 drumsticks; 2 tbsp Chisa Nyama Mild; 2 tbsp oil","Coat drumsticks in oil and spice.|Grill for 30 to 35 minutes, turning often, until cooked through."]],
cnh:[
["Hot Chisa Nyama Beef Ribs","1 hr 45 min","1 kg beef ribs; 2 tbsp Chisa Nyama Hot; 2 tbsp oil","Rub ribs with oil and spice. Marinate for 1 hour.|Grill slowly over low to medium coals for 40 to 45 minutes, turning, until tender."],
["Fiery Chicken Wings","50 min","1 kg wings; 1 tbsp Chisa Nyama Hot; 2 tbsp oil","Toss wings in oil and spice, rest 20 minutes.|Grill or bake at 200 C for 25 minutes, turning once, until crisp."]],
bbq:[
["BBQ Beef Burger Patties","30 min","500 g beef mince; 2 tbsp BBQ Spice Blend; 1 egg; 3 tbsp breadcrumbs","Mix all ingredients and shape into 4 patties.|Grill or pan-fry for 5 minutes per side. Serve in buns."],
["BBQ Roast Potatoes","50 min","6 potatoes, in wedges; 1 tbsp BBQ Spice Blend; 3 tbsp oil","Toss wedges with oil and spice.|Roast at 200 C for 35 to 40 minutes, turning once, until crisp."]],
lgb:[
["Lemon Garlic Grilled Chicken","1 hr","1 kg chicken pieces; 2 tbsp Lemon Garlic BBQ; 2 tbsp oil","Coat chicken in oil and spice and marinate for 30 minutes.|Grill for 30 to 35 minutes, turning, until golden and cooked through."],
["Lemon Garlic Prawns","15 min","500 g prawns; 1 tbsp Lemon Garlic BBQ; 2 tbsp butter","Toss prawns in the spice.|Cook in hot butter for 2 to 3 minutes per side until pink."]],
peri:[
["Peri Peri Chicken Wings","1 hr","1 kg wings; 1 tbsp Peri Peri Extra Hot; 3 tbsp oil; juice of 1 lemon","Mix oil, lemon and spice and coat the wings.|Marinate 30 minutes, then grill or bake at 200 C for 25 minutes. Start with less spice if you like it mild."],
["Peri Peri Potato Wedges","45 min","4 potatoes; 1 tsp Peri Peri Extra Hot; 3 tbsp oil; salt","Cut potatoes into wedges and toss with oil, spice and salt.|Bake at 200 C for 35 minutes, turning once."]],
port:[
["Portuguese Chicken","1 hr 20 min","1 whole chicken, cut flat or in pieces; 2 tbsp Portuguese Chicken; 3 tbsp oil; juice of 1 lemon","Rub the chicken with oil, lemon and spice. Marinate for at least 1 hour.|Grill or roast at 200 C for 45 to 55 minutes until golden and cooked through."],
["Portuguese Chicken Wrap","25 min","300 g chicken strips; 1 tbsp Portuguese Chicken; 4 wraps; lettuce; tomato; mayo","Fry the seasoned chicken strips for 6 to 8 minutes.|Fill the wraps with chicken, lettuce, tomato and mayo."]],
fish:[
["Pan-Fried Fish Fillets","20 min","4 fish fillets; 1 tbsp Fish Spice; 2 tbsp flour; oil for frying","Pat the fish dry and coat in the spice and flour.|Fry in hot oil for 3 to 4 minutes per side until golden."],
["Baked Whole Fish","45 min","1 whole fish, cleaned; 2 tbsp Fish Spice; 2 tbsp oil; 1 lemon","Score the fish, rub inside and out with oil and spice.|Bake at 190 C for 25 to 30 minutes. Serve with lemon wedges."]],
lemh:[
["Lemon Herb Baked Chicken","55 min","6 chicken pieces; 2 tbsp Lemon and Herb; 2 tbsp oil","Coat chicken in oil and spice.|Bake at 190 C for 40 to 45 minutes until golden."],
["Lemon Herb Roasted Vegetables","40 min","Broccoli, carrots and baby marrow; 1 tbsp Lemon and Herb; 2 tbsp oil","Toss vegetables with oil and spice.|Roast at 200 C for 25 minutes."]],
potato:[
["Crispy Roast Potatoes","1 hr","1 kg potatoes; 2 tbsp Potato Mate; 4 tbsp oil","Boil potato chunks for 8 minutes and drain. Shake to roughen the edges.|Toss with oil and spice and roast at 220 C for 35 to 40 minutes."],
["Spiced Potato Wedges","45 min","4 large potatoes; 1 tbsp Potato Mate; 3 tbsp oil","Cut into wedges and toss with oil and spice.|Bake at 200 C for 30 to 35 minutes, turning once."]],
chips:[
["Homemade Spiced Chips","35 min","1 kg potatoes; oil for frying; 1 to 2 tbsp Chips Spice","Cut potatoes into sticks, rinse and dry well.|Fry in hot oil until golden and crisp.|Drain and sprinkle with the spice while hot."],
["Spiced Sweet Potato Fries","40 min","3 sweet potatoes; 3 tbsp oil; 1 tbsp Chips Spice","Cut into sticks and toss with oil and spice.|Bake at 210 C for 25 to 30 minutes, turning once."]],
bbqchip:[
["Homemade BBQ Crisps","30 min","4 potatoes, sliced thin; oil for frying; 1 tbsp BBQ Chip Seasoning","Rinse and dry the potato slices.|Fry in batches until golden, drain, and toss with the seasoning."],
["BBQ Popcorn","10 min","1/2 cup popcorn kernels; 2 tbsp oil; 2 tsp BBQ Chip Seasoning; salt","Pop the corn in oil in a covered pot.|Toss with the seasoning while warm."]],
saltv:[
["Salt and Vinegar Roasted Chickpeas","35 min","1 tin chickpeas, drained and dried; 1 tbsp oil; 1 tsp Salt and Vinegar","Toss chickpeas with oil and spice.|Roast at 200 C for 25 to 30 minutes until crunchy."],
["Quick Pickled Onions","20 min","2 red onions, sliced; 1/2 cup vinegar; 1 tsp Salt and Vinegar; 1 tsp sugar","Mix vinegar, spice and sugar until dissolved.|Pour over the onions and leave for 15 minutes. Good on burgers and salads."]],
cinn:[
["Cinnamon Porridge","15 min","1 cup oats or maize meal; 2 cups water or milk; 1/2 tsp Cinnamon Ground; sugar or honey","Cook the oats in the liquid until thick.|Stir in the cinnamon and sweeten to taste."],
["Cinnamon Tea","10 min","2 cups water; 2 tea bags; 1/4 tsp Cinnamon Ground; milk; sugar","Simmer water with the cinnamon for 3 minutes.|Add tea bags and milk, steep for 3 minutes, strain and sweeten."]],
ginger:[
["Ginger Tea","10 min","2 cups water; 1/2 tsp Ginger Ground; 1 tbsp honey; lemon juice","Simmer water with the ginger for 5 minutes.|Strain, then add honey and lemon."],
["Quick Ginger Drink","15 min plus chilling","4 cups water; 2 tsp Ginger Ground; 4 tbsp sugar; juice of 2 lemons","Heat 1 cup of water with ginger and sugar until dissolved.|Add the rest of the water and lemon juice and chill. Serve over ice."]],
garlic:[
["Garlic Butter Bread","15 min","1 loaf bread, sliced; 100 g soft butter; 1 tsp Garlic Ground; parsley","Mix butter, garlic and parsley.|Spread on slices, wrap in foil and heat at 180 C for 10 minutes."],
["Garlic Mushrooms","15 min","250 g mushrooms; 1 tbsp butter; 1/2 tsp Garlic Ground; salt","Fry mushrooms in butter until golden.|Add the garlic and salt and cook for 1 minute."]],
wpep:[
["Creamy Chicken Soup","45 min","2 chicken breasts; 1 onion; 2 potatoes; 4 cups water; 1/2 tsp White Pepper; 1/2 cup milk","Simmer chicken, onion and potatoes in water for 25 minutes.|Shred the chicken, mash some potato into the broth, and add milk and white pepper."],
["Silky Mashed Potatoes","30 min","1 kg potatoes; 50 g butter; 1/2 cup milk; 1/2 tsp White Pepper; salt","Boil the potatoes until soft and drain.|Mash with butter, warm milk, salt and white pepper."]],
herbs:[
["Herb Butter Roast Chicken","1 hr 30 min","1 chicken; 80 g butter; 1 tbsp Mixed Herbs; salt","Mix the butter and herbs and rub under and over the skin.|Roast at 190 C for about 1 hour 15 minutes."],
["Herby Tomato Pasta","25 min","250 g pasta; 4 tomatoes; 1 onion; 1 tsp Mixed Herbs; oil","Cook the pasta. Fry onion and tomatoes with the herbs for 10 minutes.|Toss through the pasta."]],
chia:[
["Chia Pudding","10 min plus overnight","3 tbsp Chia Seeds; 1 cup milk; 1 tbsp honey; fruit","Stir chia, milk and honey together. Stir again after 10 minutes.|Chill overnight and top with fruit."],
["Chia Lemonade","10 min","1 tbsp Chia Seeds; 2 cups water; juice of 2 lemons; sugar","Stir chia into the water and let it sit for 10 minutes.|Add lemon juice and sugar and serve cold."]],
hibiscus:[
["Hibiscus Drink","20 min plus chilling","1/2 cup Hibiscus Cuts; 4 cups water; 4 tbsp sugar; slices of lemon","Simmer hibiscus in water for 10 minutes. Strain.|Stir in sugar, chill, and serve over ice with lemon."],
["Hibiscus Iced Tea with Mint","25 min plus chilling","2 tbsp Hibiscus Cuts; 3 cups hot water; honey; mint leaves; lemon","Steep hibiscus in hot water for 10 minutes and strain.|Sweeten with honey, chill, and serve with mint and lemon."]]
};
