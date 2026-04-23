/* ═══════════════════════════════════════════════════
   tours-data.js  —  Global Travel Hub
   Includes: heroSlides, allTours, countryLaws
   ═══════════════════════════════════════════════════ */

window.heroSlides = [
  { image:'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=80', location:'Paris, France',        description:'The City of Light'             },
  { image:'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=80', location:'Tokyo, Japan',         description:'Where tradition meets future'  },
  { image:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80', location:'Dubai, UAE',           description:'Luxury beyond imagination'     },
  { image:'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1600&q=80', location:'Santorini, Greece',    description:'Paradise in the Aegean'        },
  { image:'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1600&q=80', location:'Sydney, Australia',    description:'Harbor city wonders'           },
  { image:'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1600&q=80', location:'Venice, Italy',        description:'Floating city romance'         },
  { image:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80', location:'Bali, Indonesia',      description:'Tropical island bliss'         },
  { image:'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1600&q=80', location:'New York, USA',        description:"The city that never sleeps"    }
];

/* ── Country Laws & Safety Rules ─────────────────── */
window.countryLaws = {
  'France': {
    flag: '🇫🇷',
    laws: [
      { icon:'🚬', text:'Smoking is prohibited in all public enclosed spaces and within 5m of school entrances.' },
      { icon:'📸', text:'Photographing police operations or military installations is forbidden.' },
      { icon:'🍷', text:'Alcohol purchase is restricted to persons 18 and over. Public intoxication may result in a fine.' },
      { icon:'🐕', text:'Dogs must be kept on a leash in public parks and on public transport.' },
      { icon:'🗑️', text:'Littering carries a fine of up to €68. Carry a reusable bag — plastic bags are banned.' },
      { icon:'🛵', text:'Wearing a helmet is mandatory for motorbikes and scooters. Seat-belts are compulsory in all vehicles.' }
    ]
  },
  'Japan': {
    flag: '🇯🇵',
    laws: [
      { icon:'🚯', text:'Littering is strictly forbidden. Most streets have no public bins — carry your own trash bag.' },
      { icon:'🚬', text:'Smoking is only permitted in designated smoking areas. Vaping in public may carry a fine.' },
      { icon:'🍺', text:'Minimum drinking age is 20. Open containers of alcohol are banned in some cities such as Tokyo.' },
      { icon:'📸', text:'Always ask permission before photographing people. Privacy laws are strictly enforced.' },
      { icon:'🎭', text:'Loud behaviour and phone calls on trains and buses are considered disrespectful and are discouraged by law.' },
      { icon:'🔫', text:'Carrying knives with blades longer than 6 cm is illegal and results in immediate arrest.' }
    ]
  },
  'UAE': {
    flag: '🇦🇪',
    laws: [
      { icon:'👗', text:'Dress modestly in public places. Swimwear is restricted to beaches and pools only.' },
      { icon:'🍺', text:'Alcohol consumption is only permitted in licensed venues. Public intoxication is a criminal offence.' },
      { icon:'🤝', text:'Public displays of affection such as kissing or hugging in public may result in arrest.' },
      { icon:'📸', text:'Never photograph government buildings, airports, or military sites. Always ask before photographing people.' },
      { icon:'💊', text:'Many common medications are classified as controlled substances. Carry a doctor\'s note for all prescription drugs.' },
      { icon:'🗣️', text:'Criticising the government, UAE leadership, or Islam online or in person is a criminal offence.' }
    ]
  },
  'Greece': {
    flag: '🇬🇷',
    laws: [
      { icon:'🏛️', text:'Removing or damaging any ancient artifact or archaeological site is a serious criminal offence.' },
      { icon:'🚬', text:'Smoking is prohibited in all indoor public spaces, restaurants, and cafes.' },
      { icon:'🍺', text:'The minimum drinking age is 18. Drink-driving is heavily penalised (limit: 0.05%).' },
      { icon:'🏖️', text:'Topless sunbathing is only allowed on designated nudist beaches.' },
      { icon:'🐟', text:'Fishing without a permit in protected marine areas carries heavy fines.' },
      { icon:'🚗', text:'An International Driving Permit is required for non-EU visitors renting a car.' }
    ]
  },
  'USA': {
    flag: '🇺🇸',
    laws: [
      { icon:'🔫', text:'Gun laws vary dramatically by state. Avoid transporting any weapon without researching local legislation.' },
      { icon:'🍺', text:'Minimum drinking age is 21. Open containers of alcohol in public or vehicles are illegal in most states.' },
      { icon:'🚬', text:'Smoking is prohibited in most indoor spaces. Marijuana is legal in some states but illegal federally.' },
      { icon:'📷', text:'Photographing private property without consent and certain government facilities is prohibited.' },
      { icon:'🚗', text:'Speed limits and traffic rules vary by state. Always carry your licence and vehicle registration.' },
      { icon:'💰', text:'Failure to declare items over $800 at customs may result in seizure and fines.' }
    ]
  },
  'Indonesia': {
    flag: '🇮🇩',
    laws: [
      { icon:'🛕', text:'Dress modestly when visiting temples and holy sites. Sarongs are required at Balinese temples.' },
      { icon:'💊', text:'Drug laws are among the strictest in the world. Possession can result in the death penalty.' },
      { icon:'📸', text:'Always ask permission before photographing locals, especially at religious ceremonies.' },
      { icon:'🍺', text:'Alcohol is prohibited or restricted in some regions. Aceh province is fully dry under Sharia law.' },
      { icon:'🗑️', text:'Littering and damaging coral reefs are criminal offences. Fines are heavily enforced in Bali.' },
      { icon:'👗', text:'Nudity in public — including on beaches — is illegal and may result in deportation.' }
    ]
  },
  'Spain': {
    flag: '🇪🇸',
    laws: [
      { icon:'🏖️', text:'Walking in the city in swimwear outside of beach areas is illegal in Barcelona and Palma, with fines up to €300.' },
      { icon:'🚬', text:'Smoking is banned in all indoor public spaces, restaurants, and near children\'s playgrounds.' },
      { icon:'📸', text:'Photographing security forces while on duty without permission is prohibited.' },
      { icon:'🏡', text:'Short-term tourist rental properties must be officially registered. Unregistered lets are illegal.' },
      { icon:'🍺', text:'Minimum drinking age is 18. Drinking in many public spaces (botellón) has been banned by local ordinances.' },
      { icon:'🚗', text:'Using a mobile phone while driving carries an automatic fine and loss of driving points.' }
    ]
  },
  'Switzerland': {
    flag: '🇨🇭',
    laws: [
      { icon:'🤫', text:'Making excessive noise between 10pm and 7am — including flushing the toilet repeatedly — is illegal in many cantons.' },
      { icon:'🚗', text:'Speed limits are strictly enforced: 50 km/h in towns, 80 on rural roads, 120 on motorways. Fines are very high.' },
      { icon:'🐕', text:'Dog owners must carry a lead and are responsible for all dog waste. Fines for non-compliance are substantial.' },
      { icon:'♻️', text:'Recycling is mandatory. Waste must be sorted and put in official cantonal bags — fly-tipping is a criminal offence.' },
      { icon:'🚶', text:'Hiking trails are protected by law. You are legally allowed to walk on any marked trail regardless of private land.' },
      { icon:'🍀', text:'Picking wildflowers and plants in national parks is forbidden.' }
    ]
  },
  'Thailand': {
    flag: '🇹🇭',
    laws: [
      { icon:'👑', text:'Criticising the monarchy (lèse-majesté) carries a prison sentence of up to 15 years.' },
      { icon:'💊', text:'Drug trafficking carries the death penalty. Even small amounts of recreational drugs may result in imprisonment.' },
      { icon:'🛕', text:'Always remove shoes before entering temples. Dress modestly — bare shoulders and knees are disrespectful.' },
      { icon:'📸', text:'Photographing Buddha images disrespectfully or in a mocking pose is illegal.' },
      { icon:'🚬', text:'Vaping and e-cigarettes are completely banned in Thailand. Possession may lead to arrest and heavy fines.' },
      { icon:'🍺', text:'Alcohol sales are restricted to certain hours (11am–2pm and 5pm–midnight). Minimum age is 20.' }
    ]
  },
  'Morocco': {
    flag: '🇲🇦',
    laws: [
      { icon:'🕌', text:'Non-Muslims are prohibited from entering certain mosques. Dress conservatively when visiting religious sites.' },
      { icon:'💊', text:'Cannabis (kif) is widely available but illegal. Penalties for possession are severe.' },
      { icon:'🤝', text:'Same-sex relations are illegal and may carry a prison sentence of up to 3 years.' },
      { icon:'📸', text:'Photographing military installations, government buildings, or the royal palace is strictly forbidden.' },
      { icon:'🍺', text:'Alcohol is available in licensed venues but consumption in public is disrespectful and may result in a fine.' },
      { icon:'🐫', text:'Haggling is part of culture but do not agree to a price and then refuse to pay — this can lead to confrontation.' }
    ]
  },
  'Iceland': {
    flag: '🇮🇸',
    laws: [
      { icon:'🌱', text:'Driving off designated roads and tracks is illegal and carries heavy fines. The highland environment is protected.' },
      { icon:'🌊', text:'Approaching ocean cliffs or sneaker waves without extreme caution is extremely dangerous. Many areas are fenced off by law.' },
      { icon:'🏕️', text:'Wild camping is restricted. You must use designated campsites outside of uninhabited highlands.' },
      { icon:'🍺', text:'Alcohol can only be purchased in government Vínbúðin stores. Minimum age is 20.' },
      { icon:'🐦', text:'Disturbing nesting birds, especially Arctic terns, is prohibited and may result in a fine.' },
      { icon:'🌋', text:'Entering active volcanic exclusion zones without authorisation is illegal and life-threatening.' }
    ]
  },
  'Maldives': {
    flag: '🇲🇻',
    laws: [
      { icon:'🍺', text:'Alcohol is strictly prohibited for locals and only available to tourists at licensed resort islands. None may be brought ashore to inhabited islands.' },
      { icon:'🐠', text:'Touching, standing on, or removing coral is a criminal offence with heavy fines.' },
      { icon:'🤝', text:'Public displays of affection are illegal outside of private resort areas.' },
      { icon:'📸', text:'Photographing locals without consent, especially women, is considered extremely disrespectful and may be illegal.' },
      { icon:'🐢', text:'Disturbing or collecting sea turtle eggs or harming marine life is a serious criminal offence.' },
      { icon:'🕌', text:'Non-Muslim religious practice in public is prohibited. Dress modestly when visiting local islands.' }
    ]
  },
  'England': {
    flag: '🇬🇧',
    laws: [
      { icon:'📵', text:'Using a mobile phone while driving is illegal and carries an automatic fine of £200 and 6 penalty points.' },
      { icon:'🔪', text:'Carrying a knife in public without a lawful reason is illegal and results in up to 4 years in prison.' },
      { icon:'🚬', text:'Smoking is banned in all indoor public places, in vehicles carrying children, and near hospital entrances.' },
      { icon:'🐕', text:'Dog fouling in public is an offence carrying a fine of up to £1,000.' },
      { icon:'🎆', text:'Setting off fireworks between 11pm and 7am (midnight on New Year\'s Eve) is illegal.' },
      { icon:'🍺', text:'Minimum drinking age is 18. Supplying alcohol to anyone under 18 is a criminal offence.' }
    ]
  },
  'Italy': {
    flag: '🇮🇹',
    laws: [
      { icon:'🍕', text:'Eating and drinking while sitting on fountains or historical monuments in many cities carries fines up to €500.' },
      { icon:'🐦', text:'Feeding pigeons in many Italian city centres is banned and can result in a fine.' },
      { icon:'🚬', text:'Smoking is prohibited in all indoor public places and on public transport.' },
      { icon:'🏛️', text:'Damage to historical or archaeological sites is a criminal offence with imprisonment of up to 5 years.' },
      { icon:'🛍️', text:'Buying counterfeit goods (fake designer items) from street sellers is illegal — the buyer can be fined.' },
      { icon:'🚶', text:'Wearing a bikini or going topless outside of beaches and pools in city centres is banned and carries a fine.' }
    ]
  },
  'Australia': {
    flag: '🇦🇺',
    laws: [
      { icon:'🌿', text:'Importing any plant material, food, or animal products without declaration is a serious biosecurity offence.' },
      { icon:'🐊', text:'Feeding or approaching wildlife (crocodiles, sharks, kangaroos) is extremely dangerous and may be illegal in protected areas.' },
      { icon:'🏊', text:'Swimming outside of patrolled "swim between the flags" zones is dangerous and discouraged by local authorities.' },
      { icon:'🚗', text:'Random breathalyser and drug tests are common. The BAC limit is 0.05% for regular drivers.' },
      { icon:'🌳', text:'Lighting fires during Total Fire Ban days is illegal and carries fines of up to $44,000 or imprisonment.' },
      { icon:'🦜', text:'Collecting feathers, shells, or pieces of protected wildlife — even dead ones — is illegal in national parks.' }
    ]
  },
  'Netherlands': {
    flag: '🇳🇱',
    laws: [
      { icon:'🚲', text:'Cycling drunk is illegal and carries the same penalties as drink-driving. Cyclists must use designated bike lanes.' },
      { icon:'🌿', text:'Cannabis is tolerated (gedoogbeleid) in licensed coffee shops only. Possession of up to 5g is tolerated, but not legal.' },
      { icon:'📸', text:'Street photography is generally permitted, but commercial use of individuals\' images requires consent.' },
      { icon:'🚬', text:'Smoking tobacco is banned in all indoor public places, public transport, and even most outdoor festival areas.' },
      { icon:'💳', text:'Many establishments are cash-free or prefer card. Always check before assuming cash is accepted.' },
      { icon:'🏡', text:'Short-term tourist rentals in Amsterdam are heavily regulated with strict night limits. Violations carry large fines.' }
    ]
  },
  'Czech Republic': {
    flag: '🇨🇿',
    laws: [
      { icon:'🍺', text:'Minimum drinking age is 18. Drinking in public spaces is generally tolerated but restricted in certain areas of Prague.' },
      { icon:'🚗', text:'Zero tolerance for drink-driving — any blood alcohol level above 0.00% is illegal.' },
      { icon:'🚬', text:'Smoking is prohibited in all restaurants, cafes, bars, and enclosed public spaces.' },
      { icon:'🧲', text:'Using metal detectors without a permit and keeping found objects is illegal under the heritage protection act.' },
      { icon:'📸', text:'Photographing people without consent for commercial use is prohibited under GDPR.' },
      { icon:'🌿', text:'Cannabis is decriminalised for personal use (up to 10g) but remains technically illegal.' }
    ]
  },
  'Brazil': {
    flag: '🇧🇷',
    laws: [
      { icon:'💊', text:'Drug trafficking carries sentences of 5–15 years. Even small amounts for personal use can lead to prosecution.' },
      { icon:'📸', text:'Photographing military installations, federal courts, and government buildings is prohibited.' },
      { icon:'🌿', text:'Deforestation and harm to protected flora and fauna carries criminal penalties under the Environmental Crimes Act.' },
      { icon:'🍺', text:'Minimum drinking age is 18. Drink-driving (above 0.05g/L) leads to licence suspension and imprisonment.' },
      { icon:'🔫', text:'Gun ownership is restricted. Carrying an unregistered weapon is a criminal offence.' },
      { icon:'💳', text:'Currency exchange must be done at official exchange houses. Black-market currency exchange is illegal.' }
    ]
  },
  'Croatia': {
    flag: '🇭🇷',
    laws: [
      { icon:'🏖️', text:'Nudism is only permitted at officially designated FKK beaches. Elsewhere it carries a fine.' },
      { icon:'🚗', text:'A zero-tolerance drink-driving policy applies for drivers under 25. For others, the limit is 0.05%.' },
      { icon:'🚢', text:'Private boats in Croatian waters require proper registration. Anchoring in protected sea areas is forbidden.' },
      { icon:'🐟', text:'Fishing requires a permit. Overfishing or fishing in protected marine reserves is a criminal offence.' },
      { icon:'🧱', text:'Damaging old-town walls, especially in Dubrovnik, is a serious criminal offence.' },
      { icon:'🔊', text:'Noise restrictions apply between 2pm and 5pm (siesta) and after 11pm in most coastal towns.' }
    ]
  },
  'Peru': {
    flag: '🇵🇪',
    laws: [
      { icon:'🏛️', text:'Removing or purchasing pre-Columbian artifacts or fossils is a criminal offence and may also result in confiscation at customs.' },
      { icon:'🌿', text:'Coca leaf products are legal in Peru but illegal to export. Do not attempt to take them across borders.' },
      { icon:'📸', text:'Photographing military sites, police operations, and certain government buildings is prohibited.' },
      { icon:'🚶', text:'Off-trail hiking at Machu Picchu is strictly forbidden. Stay on designated paths or risk ejection and a fine.' },
      { icon:'💊', text:'Drug trafficking sentences are severe: 8–25 years. Avoid buying drugs from any source.' },
      { icon:'🍺', text:'Minimum drinking age is 18. Public intoxication may result in temporary detention.' }
    ]
  },
  'Norway': {
    flag: '🇳🇴',
    laws: [
      { icon:'🏕️', text:'Allemansretten (right to roam) allows camping on uncultivated land for up to 2 nights, but rules must be followed strictly.' },
      { icon:'🍺', text:'Alcohol is very expensive and heavily taxed. Off-licence purchases only from Vinmonopolet state stores. Minimum age is 18.' },
      { icon:'🐟', text:'Fishing in fresh water requires a permit. Marine fishing regulations and seasonal restrictions must be respected.' },
      { icon:'🌿', text:'Picking berries and mushrooms for personal use is allowed, but commercial harvesting requires permission.' },
      { icon:'🚗', text:'Speed limits are strictly enforced and fines are proportional to income. Zero tolerance for drink-driving.' },
      { icon:'🔥', text:'Lighting fires in forests or uncultivated land is forbidden between 15 April and 15 September without special permit.' }
    ]
  },
  'Vietnam': {
    flag: '🇻🇳',
    laws: [
      { icon:'🗣️', text:'Criticising the government, the Communist Party, or the leadership — online or in person — is a criminal offence.' },
      { icon:'📸', text:'Photographing military installations, border areas, and certain government buildings is strictly forbidden.' },
      { icon:'💊', text:'Drug offences carry the death penalty for trafficking. Even small personal-use quantities lead to imprisonment.' },
      { icon:'🛕', text:'Dress respectfully when visiting pagodas and temples — covered shoulders and knees are required.' },
      { icon:'💰', text:'Currency regulations are strict. Large amounts of cash must be declared at customs on arrival.' },
      { icon:'🚗', text:'Traffic in Vietnam is chaotic. Jaywalking is technically illegal but enforcement varies. Cross roads slowly and steadily.' }
    ]
  },
  'Portugal': {
    flag: '🇵🇹',
    laws: [
      { icon:'🌿', text:'Personal drug use has been decriminalised since 2001, but trafficking remains a criminal offence.' },
      { icon:'🚗', text:'Drink-driving limit is 0.05% BAC. New drivers (within 3 years) face a stricter limit of 0.02%.' },
      { icon:'🚬', text:'Smoking is prohibited in all indoor public places. Outdoor smoking bans have been extended at some beaches.' },
      { icon:'🏡', text:'Short-term tourist rentals (Alojamento Local) must be registered. Unregistered accommodation is illegal.' },
      { icon:'📸', text:'Photographing individuals without consent for commercial purposes is illegal under GDPR.' },
      { icon:'🐟', text:'Recreational fishing requires a free government licence. Fishing without one carries a fine.' }
    ]
  },
  'Jordan': {
    flag: '🇯🇴',
    laws: [
      { icon:'🕌', text:'Dress modestly at all times, especially outside of hotels and resorts. Women should cover shoulders and knees.' },
      { icon:'🍺', text:'Alcohol is available in licensed restaurants, hotels, and liquor stores. Public drinking is illegal.' },
      { icon:'📸', text:'Photographing military checkpoints, government buildings, and certain bridges is prohibited.' },
      { icon:'🏛️', text:'Removing rocks, soil, or any material from Petra or other historical sites is a serious criminal offence.' },
      { icon:'🤝', text:'Public displays of affection are frowned upon and may attract legal attention, particularly for LGBT+ travellers.' },
      { icon:'💊', text:'Always carry a prescription for any medication. Many over-the-counter drugs in other countries are controlled substances here.' }
    ]
  },
  'Egypt': {
    flag: '🇪🇬',
    laws: [
      { icon:'🏛️', text:'Touching, climbing, or removing any part of ancient monuments is a criminal offence with imprisonment of up to 25 years.' },
      { icon:'📸', text:'Photography is prohibited inside most museums and at military/government sites. Always check before raising your camera.' },
      { icon:'🤝', text:'Public displays of affection are illegal and may result in deportation or a fine.' },
      { icon:'💊', text:'Carry prescriptions for all medications. Many common painkillers and sedatives are classified as narcotics.' },
      { icon:'🗣️', text:'Criticising the president, government, or military on social media is a criminal offence.' },
      { icon:'👗', text:'Dress modestly outside of resorts. Women should cover arms and legs in bazaars and mosques.' }
    ]
  },
  'New Zealand': {
    flag: '🇳🇿',
    laws: [
      { icon:'🌿', text:'Biosecurity laws are among the toughest in the world. Declaring all food, plant, and animal material is mandatory.' },
      { icon:'🏕️', text:'Camping is permitted in designated freedom camping areas. Camping outside these zones carries a $200 fine.' },
      { icon:'🚗', text:'Drive on the left. Speed cameras are everywhere. BAC limit is 0.05% for adults, 0.00% for under-20s.' },
      { icon:'🐦', text:'Feeding or disturbing native birds — especially kiwi — is illegal in national parks.' },
      { icon:'🌊', text:'Swim only at patrolled beaches during lifeguard hours. Many coastal currents are deadly.' },
      { icon:'🔥', text:'Open fires are banned in many DOC areas during summer. Always check the fire danger status before lighting any fire.' }
    ]
  },
  'Cuba': {
    flag: '🇨🇺',
    laws: [
      { icon:'📸', text:'Photographing military facilities, police operations, and government buildings is strictly prohibited.' },
      { icon:'💰', text:'Two currencies exist for tourists. Using the black market for currency exchange is technically illegal and risky.' },
      { icon:'🚗', text:'Hitchhiking and accepting rides from unlicensed taxis are technically illegal. Use official tourist transport.' },
      { icon:'🌐', text:'Internet access is restricted and monitored. VPN use is technically illegal, though tolerated for tourists.' },
      { icon:'🗣️', text:'Public criticism of the government, the revolution, or the leadership is a criminal offence.' },
      { icon:'🐬', text:'Swimming with dolphins or interacting with captive marine wildlife in an unregulated way is prohibited.' }
    ]
  },
  'Nepal': {
    flag: '🇳🇵',
    laws: [
      { icon:'🏔️', text:'Trekking in certain areas requires a TIMS card and relevant national park permits. Trekking without one is illegal.' },
      { icon:'🐄', text:'Killing a cow — Nepal\'s national animal — is illegal and carries a prison sentence of up to 12 years.' },
      { icon:'📸', text:'Photography inside temples and monasteries is often prohibited. Always ask permission first.' },
      { icon:'💊', text:'Drug possession carries severe penalties. Cannabis is technically illegal despite being culturally present in certain areas.' },
      { icon:'🗑️', text:'Littering on trekking trails is illegal. All waste must be packed out. Many checkpoints inspect bags.' },
      { icon:'💰', text:'Currency cannot be taken out of Nepal in large amounts. Foreign currency exchange receipts should be retained.' }
    ]
  },
  'Hawaii': {
    flag: '🌺',
    laws: [
      { icon:'🐢', text:'Approaching Hawaiian green sea turtles within 10 feet is illegal under the Endangered Species Act. Fine: up to $50,000.' },
      { icon:'🌊', text:'Certain ocean activities near spinner dolphins and humpback whales are federally restricted during breeding season.' },
      { icon:'🌿', text:'Taking lava rocks, sand, or plants from national parks is forbidden. Many locals believe it brings bad luck too.' },
      { icon:'🔫', text:'Hawaii has some of the strictest gun laws in the US. Firearms must be registered with the county police chief.' },
      { icon:'🏖️', text:'Smoking is prohibited on most public beaches and parks statewide. Fines up to $100 apply.' },
      { icon:'🌺', text:'Picking certain protected native plants — including the state flower Pua Aloalo — is illegal.' }
    ]
  }
};

/* ── All Tours ────────────────────────────────────── */
(function(){
  var G = {
    guides: [
      { name:'Pierre Dubois',    bio:'Expert guide with 10+ years in European tours',              rating:4.9, tours:150 },
      { name:'Yuki Tanaka',      bio:'Certified cultural guide specialising in East Asia',          rating:5.0, tours:200 },
      { name:'Ahmed Al-Rashid',  bio:'Luxury travel specialist in Middle Eastern tourism',          rating:4.8, tours:130 },
      { name:'Maria Santos',     bio:'Adventure guide covering South America and beyond',           rating:4.9, tours:175 },
      { name:'James McCarthy',   bio:'Nature and wildlife expert with global experience',           rating:4.7, tours:120 },
      { name:'Sofia Rossi',      bio:'Art and history specialist for Mediterranean tours',          rating:5.0, tours:160 },
      { name:'Chen Wei',         bio:'Multi-lingual guide for Asia-Pacific adventures',             rating:4.8, tours:140 },
      { name:'Amara Osei',       bio:'Safari and cultural expert for African expeditions',          rating:4.9, tours:110 },
      { name:'Liam O\'Brien',    bio:'Island hopping and beach resort specialist',                  rating:4.7, tours:95  },
      { name:'Elena Petrova',    bio:'Eastern Europe and Caucasus travel professional',             rating:4.8, tours:105 }
    ],
    inc:    ['Hotel accommodation','Daily breakfast','Professional guide','Airport transfers','Entry fees'],
    notInc: ['International flights','Personal expenses','Travel insurance','Tips & gratuities'],
  };

  function itin(titles){
    return titles.map(function(t){ return { title:t[0], description:t[1] }; });
  }

  window.allTours = [
    { id:'1',  name:'Paris Romance',           country:'France',        category:'Cultural',
      image:'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      price:899,  originalPrice:1199, discount:true,  duration:5,  rating:4.9, reviews:342,
      description:'Experience the magic of Paris with luxury hotels and exclusive tours.',
      fullDescription:'Immerse yourself in the enchanting city of Paris. From the iconic Eiffel Tower to the artistic streets of Montmartre, every moment is a memory. Enjoy world-class cuisine, explore legendary museums, and stroll along the romantic Seine River.',
      groupSize:'Max 12', nextDeparture:'Mar 15, 2026', languages:['English','French'],
      highlights:['Eiffel Tower sunset visit','Louvre Museum private tour','Seine River dinner cruise','Montmartre art walk','Versailles day trip'],
      included:['5-star hotel','Daily breakfast & 2 dinners','Private guide','Museum passes','Airport transfers'],
      notIncluded:G.notInc, guide:G.guides[0],
      itinerary:itin([['Arrival & Welcome','Airport pickup, hotel check-in at 5-star hotel, welcome dinner at a classic Parisian bistro.'],['Eiffel Tower & Seine','Morning visit to Eiffel Tower with skip-the-line access. Afternoon Seine River cruise with champagne.'],['Louvre & Montmartre','Private guided tour of the Louvre. Afternoon exploring Montmartre and Sacré-Cœur.'],['Versailles Excursion','Full day at the Palace of Versailles and its magnificent gardens.'],['Departure','Free morning for shopping on Champs-Élysées. Airport transfer.']])
    },
    { id:'2',  name:'Tokyo Discovery',         country:'Japan',         category:'Cultural',
      image:'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
      price:1299, originalPrice:1599, discount:true,  duration:7,  rating:4.8, reviews:256,
      description:'Discover ancient traditions and modern marvels in Tokyo.',
      fullDescription:'From ancient temples to neon-lit streets, Tokyo is a city of stunning contrasts. Experience traditional tea ceremonies, visit world-famous shrines, and explore cutting-edge technology districts.',
      groupSize:'Max 10', nextDeparture:'Apr 1, 2026', languages:['English','Japanese'],
      highlights:['Senso-ji Temple','Shibuya Crossing experience','Traditional tea ceremony','Tsukiji fish market','Mount Fuji day trip','Akihabara tech district'],
      included:['4-star hotel','Daily breakfast','JR Pass 7-day','Guide service','Cultural activities'],
      notIncluded:G.notInc, guide:G.guides[1],
      itinerary:itin([['Arrival in Tokyo','Airport pickup, hotel check-in, evening walk in Shinjuku.'],['Temples & Traditions','Visit Senso-ji, Meiji Shrine, traditional tea ceremony.'],['Modern Tokyo','Shibuya Crossing, Harajuku, Akihabara electronics district.'],['Tsukiji & Ginza','Morning at Tsukiji fish market, afternoon shopping in Ginza.'],['Mount Fuji','Full day excursion to Mount Fuji and Hakone.'],['Kyoto Day Trip','Bullet train to Kyoto, visit golden pavilion and bamboo grove.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'3',  name:'Dubai Luxury Escape',     country:'UAE',           category:'Luxury',
      image:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      price:1599, originalPrice:2199, discount:true,  duration:6,  rating:4.9, reviews:421,
      description:'Indulge in luxury shopping, dining and entertainment in Dubai.',
      fullDescription:'Experience the pinnacle of luxury in Dubai. Stay in world-class hotels, dine at Michelin-starred restaurants, and enjoy exclusive desert safaris under the stars.',
      groupSize:'Max 8', nextDeparture:'Mar 20, 2026', languages:['English','Arabic'],
      highlights:['Burj Khalifa VIP access','Desert safari with dinner','Dubai Marina yacht cruise','Gold Souk tour','Palm Jumeirah visit'],
      included:['5-star resort','All meals','Private chauffeur','VIP access passes','Desert safari'],
      notIncluded:['Flights','Personal shopping','Spa treatments','Tips'], guide:G.guides[2],
      itinerary:itin([['Arrival & Luxury','VIP airport pickup, 5-star resort check-in, welcome dinner at Burj Al Arab.'],['Dubai Landmarks','Burj Khalifa visit, Dubai Mall, Dubai Fountain show.'],['Desert Adventure','Morning at leisure, afternoon desert safari with BBQ dinner under stars.'],['Marina & Palm','Dubai Marina yacht cruise, Palm Jumeirah exploration.'],['Old Dubai','Gold Souk, Spice Souk, Dubai Creek boat ride, museum visit.'],['Departure','Free morning for shopping, airport transfer.']])
    },
    { id:'4',  name:'Santorini Dreams',        country:'Greece',        category:'Beach',
      image:'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
      price:799,  originalPrice:999,  discount:true,  duration:5,  rating:5.0, reviews:567,
      description:'White-washed buildings and stunning Aegean sunsets await.',
      fullDescription:'Explore the iconic beauty of Santorini with its white-washed buildings, crystal-clear waters, and legendary sunsets. Enjoy wine tastings, volcanic hot springs, and authentic Greek cuisine.',
      groupSize:'Max 10', nextDeparture:'May 1, 2026', languages:['English','Greek'],
      highlights:['Oia sunset viewpoint','Caldera boat tour','Wine tasting experience','Black sand beach','Ancient Akrotiri ruins'],
      included:['Boutique hotel','Breakfast & 2 dinners','Boat tours','Wine tasting','Guide'],
      notIncluded:G.notInc, guide:G.guides[5],
      itinerary:itin([['Arrival in Paradise','Ferry arrival, hotel check-in in Fira, sunset welcome dinner.'],['Oia & Caldera','Explore Oia village, caldera boat tour, hot springs swimming.'],['Wine & Culture','Visit ancient Akrotiri, afternoon wine tasting at local vineyards.'],['Beach Day','Morning at Red Beach, afternoon at Perissa Black Sand Beach.'],['Departure','Free morning for shopping, ferry/airport transfer.']])
    },
    { id:'5',  name:'New York Explorer',       country:'USA',           category:'Cultural',
      image:'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
      price:999,  originalPrice:1299, discount:true,  duration:5,  rating:4.7, reviews:289,
      description:'The city that never sleeps — Broadway, landmarks, and more.',
      fullDescription:'Explore the greatest city in the world. From the bright lights of Times Square to the serenity of Central Park, New York offers endless adventures.',
      groupSize:'Max 15', nextDeparture:'Apr 10, 2026', languages:['English'],
      highlights:['Statue of Liberty cruise','Broadway show','Central Park tour','Empire State Building','Brooklyn Bridge walk'],
      included:['4-star Manhattan hotel','Breakfast','Metro pass','Broadway tickets','Guide service'],
      notIncluded:G.notInc, guide:G.guides[4],
      itinerary:itin([['Arrival in NYC','Airport pickup, Times Square evening walk, welcome dinner.'],['Iconic Manhattan','Statue of Liberty, Ellis Island, Wall Street, Brooklyn Bridge.'],['Culture & Parks','Central Park tour, Metropolitan Museum, 5th Avenue shopping.'],['Entertainment','Broadway show, Empire State Building night visit, SoHo exploration.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'6',  name:'Bali Paradise',           country:'Indonesia',     category:'Nature',
      image:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      price:699,  originalPrice:899,  discount:true,  duration:7,  rating:4.8, reviews:445,
      description:'Tropical beaches, ancient temples, and lush rice terraces.',
      fullDescription:'Discover the magical island of Bali. From sacred temples to pristine beaches and verdant rice terraces, this Indonesian paradise offers a perfect blend of relaxation and adventure.',
      groupSize:'Max 12', nextDeparture:'Mar 25, 2026', languages:['English','Indonesian'],
      highlights:['Tegallalang Rice Terraces','Uluwatu Temple sunset','Ubud Monkey Forest','Beach club day','Traditional Balinese cooking class'],
      included:['Villa accommodation','Daily breakfast','Temple tours','Cooking class','Transfers'],
      notIncluded:G.notInc, guide:G.guides[6],
      itinerary:itin([['Arrival in Bali','Airport pickup, villa check-in in Seminyak, welcome dinner.'],['Ubud Culture','Tegallalang Rice Terraces, Ubud Monkey Forest, art galleries.'],['Temples','Tanah Lot Temple sunrise, Tirta Empul water temple ceremony.'],['Beach & Ocean','Nusa Penida snorkeling trip, Kelingking Beach viewpoint.'],['Uluwatu Sunset','Spa morning, Uluwatu Temple Kecak fire dance at sunset.'],['Cooking & Crafts','Balinese cooking class, silver jewelry workshop, local market.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'7',  name:'Barcelona Architecture',  country:'Spain',         category:'Cultural',
      image:'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80',
      price:1099, duration:5, rating:4.9, reviews:198,
      description:"Explore Gaudí masterpieces and vibrant Catalan culture.",
      fullDescription:"Barcelona blends stunning architecture with Mediterranean charm. Discover Gaudí's masterworks, savor world-class tapas, and enjoy the vibrant nightlife of Las Ramblas.",
      groupSize:'Max 12', nextDeparture:'Apr 5, 2026', languages:['English','Spanish'],
      highlights:['Sagrada Familia','Park Güell','Gothic Quarter walk','La Boqueria market','Camp Nou stadium'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[5],
      itinerary:itin([['Arrival','Hotel check-in, evening walk on Las Ramblas.'],['Gaudí Tour','Sagrada Familia, Casa Batlló, Park Güell.'],['Gothic Quarter','Cathedral, Picasso Museum, El Born neighborhood.'],['Beach & Market','Barceloneta Beach, La Boqueria food tour, Montjuïc.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'8',  name:'Swiss Alps Adventure',    country:'Switzerland',   category:'Adventure',
      image:'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
      price:1899, duration:7, rating:5.0, reviews:167,
      description:'Mountain hiking and breathtaking alpine views.',
      fullDescription:'Conquer the majestic Swiss Alps with guided hikes, scenic train rides through pristine valleys, and nights in charming mountain chalets. An unforgettable adventure.',
      groupSize:'Max 10', nextDeparture:'Jun 1, 2026', languages:['English','German','French'],
      highlights:['Jungfrau peak','Glacier Express train','Interlaken paragliding','Lake Geneva cruise','Chocolate factory visit'],
      included:['Mountain chalets','All meals','Glacier Express tickets','Hiking gear','Guide'],
      notIncluded:G.notInc, guide:G.guides[4],
      itinerary:itin([['Arrival in Zurich','Airport pickup, transfer to Interlaken, welcome dinner.'],['Jungfrau Summit',"Train to Jungfrau summit, Europe's highest railway station."],['Hiking Day','Guided alpine hike through wildflower meadows and glacial valleys.'],['Glacier Express','Scenic train ride on the famous Glacier Express.'],['Lake Activities','Lake Geneva boat cruise, Lavaux vineyard walk.'],['Lucerne','City tour, Chapel Bridge, Lion Monument, chocolate factory.'],['Departure','Free morning, airport transfer from Zurich.']])
    },
    { id:'9',  name:'Thailand Explorer',       country:'Thailand',      category:'Beach',
      image:'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80',
      price:899, duration:8, rating:4.7, reviews:312,
      description:'Beaches, temples, and authentic Thai cuisine.',
      fullDescription:'From bustling Bangkok to serene island beaches, Thailand offers an incredible mix of culture, cuisine, and tropical paradise.',
      groupSize:'Max 14', nextDeparture:'Mar 18, 2026', languages:['English','Thai'],
      highlights:['Grand Palace Bangkok','Phi Phi Islands','Thai cooking class','Chiang Mai temples','Floating market'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[6],
      itinerary:itin([['Bangkok Arrival','Airport pickup, evening tuk-tuk tour, Khao San Road.'],['Bangkok Temples','Grand Palace, Wat Pho, Wat Arun, floating market.'],['Fly to Chiang Mai','Doi Suthep Temple, night bazaar, Thai cooking class.'],['Elephant Sanctuary','Ethical elephant experience, bamboo rafting.'],['Fly to Phuket','Beach resort check-in, Patong evening.'],['Island Hopping','Phi Phi Islands boat tour, snorkeling, Maya Bay.'],['Beach Day','Free beach day, Thai massage, sunset dinner.'],['Departure','Airport transfer.']])
    },
    { id:'10', name:'Morocco Magic',            country:'Morocco',       category:'Cultural',
      image:'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80',
      price:1199, duration:6, rating:4.8, reviews:203,
      description:'Sahara desert, ancient medinas, and exotic spices.',
      fullDescription:'Journey through the vibrant souks of Marrakech, camp under stars in the Sahara Desert, and explore ancient kasbahs along the Route of a Thousand Kasbahs.',
      groupSize:'Max 12', nextDeparture:'Apr 15, 2026', languages:['English','French','Arabic'],
      highlights:['Sahara desert camp','Marrakech medina','Atlas Mountains trek','Fez tanneries','Camel trek at sunset'],
      included:['Riads & desert camp','All meals','4x4 desert transport','Camel trek','Guide'],
      notIncluded:G.notInc, guide:G.guides[2],
      itinerary:itin([['Arrive Marrakech','Riad check-in, Jemaa el-Fnaa square evening.'],['Marrakech Explore','Bahia Palace, Saadian Tombs, souks shopping.'],['Atlas Mountains','Drive through High Atlas, Aït Benhaddou kasbah.'],['Sahara Desert','Merzouga dunes, camel trek, desert camp under stars.'],['Fez','Drive to Fez, tanneries, ancient medina tour.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'11', name:'Iceland Northern Lights',  country:'Iceland',       category:'Nature',
      image:'https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80',
      price:2199, duration:5, rating:5.0, reviews:178,
      description:'Witness aurora borealis and geothermal wonders.',
      fullDescription:"Chase the Northern Lights across Iceland's dramatic landscape. Explore glaciers, erupting geysers, and thundering waterfalls.",
      groupSize:'Max 10', nextDeparture:'Oct 15, 2026', languages:['English'],
      highlights:['Northern Lights hunt','Blue Lagoon','Golden Circle tour','Glacier hiking','Whale watching'],
      included:['Hotel','All meals','Northern Lights tour','Blue Lagoon entry','Guide'],
      notIncluded:G.notInc, guide:G.guides[4],
      itinerary:itin([['Reykjavík Arrival','Hotel check-in, Blue Lagoon geothermal spa.'],['Golden Circle','Þingvellir, Geysir, Gullfoss waterfall.'],['South Coast','Seljalandsfoss, Skógafoss waterfalls, black sand beach.'],['Glacier & Ice','Glacier hiking, ice cave exploration, Northern Lights hunt.'],['Departure','Whale watching optional, airport transfer.']])
    },
    { id:'12', name:'Maldives Luxury Resort',   country:'Maldives',      category:'Luxury',
      image:'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
      price:3499, duration:7, rating:5.0, reviews:389,
      description:'Overwater villas and pristine turquoise waters.',
      fullDescription:'Indulge in the ultimate luxury escape. Stay in overwater villas, snorkel with manta rays, enjoy private beach dinners, and let time stand still in paradise.',
      groupSize:'Private', nextDeparture:'Any date', languages:['English'],
      highlights:['Overwater villa stay','Private beach dinner','Snorkeling with mantas','Sunset dolphin cruise','Couples spa treatment'],
      included:['Overwater villa','All-inclusive meals','Snorkeling gear','Spa credit','Speedboat transfers'],
      notIncluded:['Flights','Premium alcohol','Scuba diving courses','Tips'], guide:G.guides[8],
      itinerary:itin([['Paradise Arrival','Speedboat to resort, villa check-in, champagne welcome.'],['Ocean Adventures','Snorkeling safari, coral reef exploration, beach BBQ lunch.'],['Relaxation Day','Couples spa, infinity pool, sunset yoga session.'],['Island Hopping','Visit local island, dolphin watching cruise, private beach dinner.'],['Water Sports','Kayaking, paddleboarding, underwater restaurant dinner.'],['Sunset Cruise','Catamaran sunset cruise, stargazing, cinema under the stars.'],['Departure','Leisurely breakfast, speedboat transfer.']])
    },
    { id:'13', name:'London Royal Tour',        country:'England',       category:'Cultural',
      image:'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
      price:1099, duration:5, rating:4.7, reviews:234,
      description:'Explore the royal heritage of the British capital.',
      fullDescription:"Walk through centuries of history in London. From Buckingham Palace to the Tower of London, experience the grandeur of the British Empire.",
      groupSize:'Max 14', nextDeparture:'Apr 8, 2026', languages:['English'],
      highlights:['Buckingham Palace','Tower of London','British Museum','West End show','Thames River cruise'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[0],
      itinerary:itin([['Arrival','Hotel check-in, evening Thames River walk.'],['Royal London','Buckingham Palace, Westminster Abbey, Big Ben, Houses of Parliament.'],['Museums','British Museum, National Gallery, Covent Garden.'],['Tower & Shows','Tower of London, Borough Market, West End show.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'14', name:'Rome Imperial Heritage',   country:'Italy',         category:'Cultural',
      image:'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
      price:1199, duration:6, rating:4.9, reviews:312,
      description:'Walk through the eternal city and its ancient wonders.',
      fullDescription:'Rome is an open-air museum. Explore the Colosseum, toss a coin in Trevi Fountain, and savour authentic Italian cuisine in the heart of the Eternal City.',
      groupSize:'Max 12', nextDeparture:'Apr 12, 2026', languages:['English','Italian'],
      highlights:['Colosseum VIP tour','Vatican Museums','Trevi Fountain','Roman Forum','Trastevere food tour'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[5],
      itinerary:itin([['Arrival in Rome','Hotel check-in near Piazza Navona, evening passeggiata.'],['Ancient Rome','Colosseum, Roman Forum, Palatine Hill.'],['Vatican City','Vatican Museums, Sistine Chapel, St. Peter\'s Basilica.'],['Baroque Rome','Trevi Fountain, Spanish Steps, Pantheon, Piazza Navona.'],["Trastevere & Cuisine","Food tour in Trastevere, cooking class, wine tasting."],['Departure','Free morning, airport transfer.']])
    },
    { id:'15', name:'Sydney & Great Barrier Reef', country:'Australia',  category:'Adventure',
      image:'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80',
      price:2499, duration:8, rating:4.8, reviews:156,
      description:"From the Opera House to the world's largest coral reef.",
      fullDescription:"Explore the best of Australia from Sydney's iconic harbor to the stunning Great Barrier Reef.",
      groupSize:'Max 10', nextDeparture:'May 5, 2026', languages:['English'],
      highlights:['Sydney Opera House','Great Barrier Reef dive','Bondi Beach surf','Blue Mountains hike','Harbor Bridge climb'],
      included:['Hotels & reef lodge','Domestic flights','Reef trip','Guide','Breakfast'],
      notIncluded:G.notInc, guide:G.guides[4],
      itinerary:itin([['Sydney Arrival','Hotel check-in, Circular Quay evening walk, harbor views.'],['Sydney Explore','Opera House tour, Harbour Bridge climb, The Rocks.'],['Bondi & Coast','Bondi to Coogee coastal walk, surf lesson, beach BBQ.'],['Blue Mountains','Day trip: Three Sisters, scenic railway, bushwalks.'],['Fly to Cairns','Flight to Cairns, Daintree Rainforest walk.'],['Great Barrier Reef','Full day reef snorkeling and diving trip.'],['Reef & Rainforest','Glass-bottom boat tour, Aboriginal cultural experience.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'16', name:'Venice Gondola Romance',   country:'Italy',         category:'Luxury',
      image:'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80',
      price:1399, duration:4, rating:4.9, reviews:278,
      description:'Glide through the canals of the floating city.',
      fullDescription:'Venice is romance itself. Float through ancient canals on a private gondola, explore St. Mark\'s Square, and discover hidden artisan workshops.',
      groupSize:'Max 8', nextDeparture:'Apr 20, 2026', languages:['English','Italian'],
      highlights:['Private gondola ride',"St. Mark's Basilica",'Murano glass workshop','Rialto Bridge','Venetian mask making'],
      included:['Boutique hotel','Breakfast','Gondola ride','Island tour','Guide'],
      notIncluded:G.notInc, guide:G.guides[5],
      itinerary:itin([['Arrival in Venice',"Water taxi to hotel, evening St. Mark's Square walk."],['Venice Highlights',"St. Mark's Basilica, Doge's Palace, Rialto Bridge, private gondola ride."],['Islands Tour','Murano glass-blowing demo, Burano colorful streets, Torcello ruins.'],['Departure','Morning Venetian mask workshop, water taxi to airport.']])
    },
    { id:'17', name:'Amsterdam Canal Experience', country:'Netherlands', category:'Cultural',
      image:'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80',
      price:899, duration:4, rating:4.6, reviews:189,
      description:'Cycle through canals, museums, and tulip gardens.',
      fullDescription:"Amsterdam is a city of art, canals, and charm. Visit the Van Gogh Museum, cycle along scenic waterways, and discover the stories behind Anne Frank's House.",
      groupSize:'Max 12', nextDeparture:'Apr 25, 2026', languages:['English','Dutch'],
      highlights:['Van Gogh Museum','Anne Frank House','Canal boat cruise','Keukenhof Gardens','Bicycle city tour'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[0],
      itinerary:itin([['Arrival','Hotel check-in, canal walk, welcome dinner.'],['Museums & History','Van Gogh Museum, Anne Frank House, Rijksmuseum.'],['Canals & Gardens','Canal cruise, Keukenhof tulip gardens day trip.'],['Departure','Bicycle city tour, airport transfer.']])
    },
    { id:'18', name:'Prague Bohemian Nights',   country:'Czech Republic',category:'Cultural',
      image:'https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=800&q=80',
      price:749, duration:4, rating:4.7, reviews:167,
      description:'Fairy-tale architecture and legendary beer culture.',
      fullDescription:'Prague is a storybook city. Walk across the Charles Bridge at dawn, explore Prague Castle, and enjoy legendary Czech beer in centuries-old pubs.',
      groupSize:'Max 14', nextDeparture:'May 1, 2026', languages:['English','Czech'],
      highlights:['Prague Castle','Charles Bridge','Old Town Square','Beer tasting tour','Astronomical Clock'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[9],
      itinerary:itin([['Arrival','Hotel check-in, Old Town Square evening walk.'],['Castle & Bridge','Prague Castle, St. Vitus Cathedral, Charles Bridge walk.'],['Culture & Beer','Jewish Quarter, beer tasting tour, dinner cruise on Vltava.'],['Departure','Free morning, Astronomical Clock, airport transfer.']])
    },
    { id:'19', name:'Rio Carnival Experience',  country:'Brazil',        category:'Adventure',
      image:'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80',
      price:1599, duration:6, rating:4.8, reviews:145,
      description:"Dance in the world's biggest street party.",
      fullDescription:'Feel the rhythm of Rio! Visit Christ the Redeemer, relax on Copacabana Beach, hike through Tijuca Forest.',
      groupSize:'Max 12', nextDeparture:'Feb 15, 2027', languages:['English','Portuguese'],
      highlights:['Christ the Redeemer','Copacabana Beach','Sugarloaf Mountain','Samba dance lesson','Tijuca Forest hike'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[3],
      itinerary:itin([['Arrival in Rio','Hotel in Copacabana, beach sunset, welcome dinner.'],['Iconic Views','Christ the Redeemer, Sugarloaf Mountain cable car.'],['Beach & Culture','Copacabana & Ipanema, samba lesson, caipirinha workshop.'],['Nature','Tijuca Forest hike, botanical gardens.'],['Local Life','Santa Teresa neighborhood, street art tour, local market.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'20', name:'Hawaiian Tropical Getaway',country:'Hawaii',        category:'Beach',
      image:'https://images.unsplash.com/photo-1542259009477-d625272157b7?w=800&q=80',
      price:1799, duration:7, rating:4.9, reviews:267,
      description:'Surf, hike volcanoes, and relax on paradise beaches.',
      fullDescription:'Hawaii offers the perfect blend of adventure and relaxation. Surf legendary waves, hike active volcanoes, attend a traditional luau, and unwind on pristine beaches.',
      groupSize:'Max 10', nextDeparture:'May 10, 2026', languages:['English'],
      highlights:['Waikiki Beach surfing','Diamond Head hike','Volcanoes National Park','Traditional luau',"Nā Pali Coast boat tour"],
      included:['Beach resort','Breakfast','Island tours','Luau dinner','Snorkeling gear'],
      notIncluded:G.notInc, guide:G.guides[4],
      itinerary:itin([['Oahu Arrival','Resort check-in, Waikiki Beach sunset.'],['Oahu Explore','Diamond Head hike, Pearl Harbor, North Shore surf.'],['Maui Transfer','Flight to Maui, Road to Hana scenic drive.'],['Maui Adventure','Haleakalā sunrise, snorkeling at Molokini Crater.'],['Big Island','Flight to Big Island, Volcanoes National Park.'],['Beach & Luau','Beach day, traditional Hawaiian luau dinner.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'21', name:'Egyptian Pharaohs',        country:'Egypt',         category:'Cultural',
      image:'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&q=80',
      price:1299, duration:7, rating:4.8, reviews:234,
      description:'Pyramids, pharaohs, and the mighty Nile River.',
      fullDescription:"Step back 5000 years into the land of pharaohs. Explore the Great Pyramids of Giza, cruise the Nile, and marvel at the treasures of Tutankhamun.",
      groupSize:'Max 12', nextDeparture:'Mar 22, 2026', languages:['English','Arabic'],
      highlights:['Pyramids of Giza','Nile River cruise','Valley of the Kings','Luxor Temple','Egyptian Museum'],
      included:["Hotels & Nile cruise",'All meals on cruise','Guide','Entry fees','Domestic flights'],
      notIncluded:G.notInc, guide:G.guides[2],
      itinerary:itin([['Cairo Arrival','Hotel check-in, Khan el-Khalili bazaar evening.'],['Pyramids','Great Pyramids, Sphinx, Egyptian Museum.'],['Fly to Luxor','Karnak Temple, Luxor Temple, board Nile cruise.'],['Nile Cruise','Valley of the Kings, Hatshepsut Temple, Colossi of Memnon.'],['Cruise Continues','Edfu Temple, Kom Ombo Temple, felucca sailing.'],['Aswan','Aswan High Dam, Philae Temple, Nubian village.'],['Departure','Fly to Cairo, airport transfer.']])
    },
    { id:'22', name:'Kyoto Zen Experience',     country:'Japan',         category:'Cultural',
      image:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
      price:1399, duration:5, rating:5.0, reviews:189,
      description:'Ancient temples, zen gardens, and cherry blossoms.',
      fullDescription:'Kyoto is the cultural heart of Japan. Wander through thousands of vermilion torii gates, find peace in zen gardens, and experience traditional geisha culture.',
      groupSize:'Max 8', nextDeparture:'Apr 1, 2026', languages:['English','Japanese'],
      highlights:['Fushimi Inari Shrine','Arashiyama Bamboo Grove','Kinkaku-ji Golden Pavilion','Tea ceremony','Geisha district walk'],
      included:['Traditional ryokan','Breakfast & dinner','Temple passes','Tea ceremony','Guide'],
      notIncluded:G.notInc, guide:G.guides[1],
      itinerary:itin([['Kyoto Arrival','Ryokan check-in, Gion evening walk, geisha spotting.'],['Temples','Fushimi Inari Shrine, Kinkaku-ji, Ryōan-ji Zen garden.'],['Nature & Culture','Arashiyama Bamboo Grove, Monkey Park, tea ceremony.'],['Nara Day Trip','Tōdai-ji Temple, friendly deer park, ancient streets.'],['Departure','Morning meditation session, airport transfer.']])
    },
    { id:'23', name:'Nepal Himalaya Trek',      country:'Nepal',         category:'Adventure',
      image:'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      price:1599, duration:10, rating:4.9, reviews:123,
      description:"Trek through the world's highest mountain range.",
      fullDescription:"Challenge yourself on Himalayan trails with stunning views of Everest and Annapurna. Experience Sherpa culture, ancient monasteries, and sunrises over the world's tallest peaks.",
      groupSize:'Max 8', nextDeparture:'Oct 1, 2026', languages:['English','Nepali'],
      highlights:['Everest Base Camp viewpoint','Sherpa village homestay','Buddhist monastery visit','Mountain sunrise','Kathmandu temples'],
      included:['Tea houses & lodges','All meals on trek','Porter service','Permits','Guide'],
      notIncluded:['Flights','Trekking gear','Hot showers on trek','Tips'], guide:G.guides[3],
      itinerary:itin([['Kathmandu','Arrival, temple visits, trek briefing.'],['Flight to Lukla','Scenic flight, begin trek to Phakding.'],['Trek to Namche','Ascend to Namche Bazaar, acclimatise.'],['Acclimatisation','Day hike to Everest View Hotel, Sherpa museum.'],['Trek Higher','Continue through Tengboche monastery, mountain views.'],['High Altitude','Trek through Dingboche, yak pastures.'],['Viewpoint','Reach Kala Patthar, Everest Base Camp views.'],['Descend','Begin descent, celebrate with Sherpa dinner.'],['Return to Lukla','Trek back to Lukla, farewell dinner.'],['Kathmandu','Fly back, Thamel shopping, departure.']])
    },
    { id:'24', name:'New Zealand Epic',         country:'New Zealand',   category:'Adventure',
      image:'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&q=80',
      price:2299, duration:10, rating:4.9, reviews:134,
      description:'Explore Middle-earth landscapes and extreme sports.',
      fullDescription:"New Zealand is an adventurer's paradise. Bungee jump in Queenstown, hike glaciers, explore glowworm caves.",
      groupSize:'Max 10', nextDeparture:'Nov 1, 2026', languages:['English'],
      highlights:['Milford Sound cruise','Queenstown bungee','Hobbiton visit','Franz Josef Glacier','Tongariro Alpine Crossing'],
      included:['Lodges & hotels','Activities','Breakfast','Guide'],
      notIncluded:G.notInc, guide:G.guides[4],
      itinerary:itin([['Auckland','Arrival, Sky Tower, harbor cruise.'],['Hobbiton','Drive to Matamata, Hobbiton movie set tour.'],['Rotorua','Geothermal wonders, Māori cultural show, mud pools.'],['Tongariro','Tongariro Alpine Crossing full-day hike.'],['Wellington','Capital city, Te Papa Museum, craft beer trail.'],['South Island','Ferry to Picton, drive to Kaikōura, whale watching.'],['West Coast','Franz Josef Glacier hike, rainforest walk.'],['Queenstown','Bungee jumping, jet boat, Fergburger.'],['Milford Sound','Full-day Milford Sound cruise through fiords.'],['Departure','Free morning, Queenstown airport.']])
    },
    { id:'25', name:'Cuba Time Machine',        country:'Cuba',          category:'Cultural',
      image:'https://images.unsplash.com/photo-1510524120992-0eb0e3758068?w=800&q=80',
      price:999, duration:6, rating:4.6, reviews:156,
      description:'Classic cars, salsa rhythms, and colonial charm.',
      fullDescription:'Cuba is a living museum of vintage cars, colourful colonial architecture, and incredible music.',
      groupSize:'Max 12', nextDeparture:'Apr 20, 2026', languages:['English','Spanish'],
      highlights:['Havana classic car tour','Salsa dance class','Viñales Valley','Cigar factory','Trinidad colonial town'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[3],
      itinerary:itin([['Havana Arrival','Casa particular check-in, Malecón sunset walk.'],['Old Havana','Classic car tour, Plaza Vieja, Hemingway haunts, salsa lesson.'],['Viñales Valley','Tobacco farm, cigar rolling, cave visit, horseback ride.'],['Trinidad','Drive to Trinidad, colonial town walking tour, live music.'],['Beach Day','Playa Ancón beach, snorkeling, sunset rum cocktails.'],['Departure','Havana return, last shopping, airport transfer.']])
    },
    { id:'26', name:'Croatian Coast Cruise',    country:'Croatia',       category:'Beach',
      image:'https://images.unsplash.com/photo-1555990793-da11153b2473?w=800&q=80',
      price:1399, duration:7, rating:4.8, reviews:198,
      description:'Island hopping along the stunning Adriatic coast.',
      fullDescription:'Sail the crystal-clear Adriatic Sea, explore medieval Dubrovnik, swim in hidden coves, and discover charming Croatian islands.',
      groupSize:'Max 12', nextDeparture:'Jun 15, 2026', languages:['English','Croatian'],
      highlights:['Dubrovnik Old Town','Hvar island nightlife','Plitvice Lakes','Blue Cave visit','Croatian wine tasting'],
      included:['Yacht cabin','Breakfast & lunch','Island tours','Wine tasting','Captain & crew'],
      notIncluded:G.notInc, guide:G.guides[5],
      itinerary:itin([['Dubrovnik','Board yacht, Old Town walking tour, city walls walk.'],['Korčula','Sail to Korčula, medieval town, Marco Polo house.'],['Hvar','Hvar island, lavender fields, evening in Hvar Town.'],['Vis & Blue Cave','Blue Cave visit, Stiniva Beach, Vis town dinner.'],['Brač','Zlatni Rat Beach, Brač stone quarries, olive oil tasting.'],['Split',"Diocletian's Palace, Split waterfront, farewell dinner."],['Departure','Disembark in Split, optional Plitvice Lakes trip.']])
    },
    { id:'27', name:'Peruvian Wonders',         country:'Peru',          category:'Adventure',
      image:'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80',
      price:1699, duration:8, rating:4.9, reviews:187,
      description:'Machu Picchu, Sacred Valley, and Andean culture.',
      fullDescription:'Journey to the heart of the Inca Empire. Trek to Machu Picchu, explore the Sacred Valley, and experience the vibrant culture of Cusco and Lima.',
      groupSize:'Max 10', nextDeparture:'May 15, 2026', languages:['English','Spanish'],
      highlights:['Machu Picchu sunrise','Sacred Valley trek','Rainbow Mountain','Lima food tour','Lake Titicaca'],
      included:['Hotels & lodges','Train to Machu Picchu','All meals on trek','Guide','Permits'],
      notIncluded:G.notInc, guide:G.guides[3],
      itinerary:itin([['Lima','Arrival, Miraflores district, ceviche food tour.'],['Fly to Cusco','Cusco old town, San Pedro Market, acclimatisation.'],['Sacred Valley','Ollantaytambo ruins, Pisac Market, weaving demonstration.'],['Machu Picchu','Train to Aguas Calientes, Machu Picchu guided tour at sunrise.'],['Rainbow Mountain','Day hike to Vinicunca Rainbow Mountain.'],['Lake Titicaca','Bus to Puno, Uros floating islands, homestay.'],['Cusco Return','Return to Cusco, chocolate workshop, farewell dinner.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'28', name:'Norwegian Fjords',         country:'Norway',        category:'Nature',
      image:'https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=800&q=80',
      price:1999, duration:7, rating:4.8, reviews:145,
      description:'Dramatic fjords, midnight sun, and Viking history.',
      fullDescription:"Cruise through Norway's majestic fjords, hike to Trolltunga, and experience the midnight sun.",
      groupSize:'Max 10', nextDeparture:'Jun 20, 2026', languages:['English','Norwegian'],
      highlights:['Geirangerfjord cruise','Trolltunga hike','Bergen fish market','Flåm Railway','Northern villages'],
      included:['Hotels & fjord lodges','All meals','Fjord cruise','Train tickets','Guide'],
      notIncluded:G.notInc, guide:G.guides[0],
      itinerary:itin([['Oslo','Arrival, Viking Ship Museum, Karl Johan street.'],['Bergen','Train to Bergen, Bryggen wharf, fish market.'],['Fjord Cruise','Sognefjord cruise, Flåm Railway experience.'],['Geiranger','Drive to Geiranger, fjord cruise, Eagles Road.'],['Trolltunga','Full day Trolltunga hike, mountain lodge.'],['Lofoten','Fly to Lofoten, fishing villages, midnight sun.'],['Departure','Return to Oslo, airport transfer.']])
    },
    { id:'29', name:'Vietnam Heritage Trail',   country:'Vietnam',       category:'Cultural',
      image:'https://images.unsplash.com/photo-1557750255-c76072a7aec1?w=800&q=80',
      price:899, duration:10, rating:4.7, reviews:234,
      description:'Ancient towns, stunning bays, and incredible street food.',
      fullDescription:'From the bustling streets of Hanoi to the tranquil waters of Ha Long Bay, Vietnam offers an unforgettable journey.',
      groupSize:'Max 12', nextDeparture:'Mar 28, 2026', languages:['English','Vietnamese'],
      highlights:['Ha Long Bay cruise','Hội An lantern town','Củ Chi Tunnels','Mekong Delta','Street food tour'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[6],
      itinerary:itin([['Hanoi','Arrival, Old Quarter walk, street food tour.'],['Ha Long Bay','Cruise through Ha Long Bay, kayaking, cave visit.'],['Ha Long Bay','Sunrise tai chi, cooking class, continue cruising.'],['Hue','Fly to Hue, Imperial Citadel, royal tombs.'],['Hội An','Drive to Hội An, lantern-lit streets, tailoring.'],['Hội An','Cooking class, basket boat ride, beach time.'],['Ho Chi Minh City','Fly south, War Remnants Museum, Notre-Dame.'],['Củ Chi & Mekong','Củ Chi Tunnels morning, Mekong Delta afternoon.'],['Mekong Delta','Floating markets, fruit orchards, local homestay.'],['Departure','Free morning, airport transfer.']])
    },
    { id:'30', name:'Portuguese Discovery',     country:'Portugal',      category:'Cultural',
      image:'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80',
      price:949, duration:6, rating:4.7, reviews:178,
      description:'Coastal cliffs, port wine, and soulful fado music.',
      fullDescription:'Portugal charms with its golden beaches, historic castles, port wine cellars, and the haunting melodies of fado.',
      groupSize:'Max 12', nextDeparture:'Apr 15, 2026', languages:['English','Portuguese'],
      highlights:['Lisbon tram ride','Porto wine cellars','Sintra castles','Algarve beaches','Fado night'],
      included:G.inc, notIncluded:G.notInc, guide:G.guides[0],
      itinerary:itin([['Lisbon','Arrival, Alfama district, Tram 28 ride, fado dinner.'],['Lisbon','Belém Tower, Jerónimos Monastery, pastel de nata workshop.'],['Sintra','Pena Palace, Moorish Castle, Cabo da Roca cliffs.'],['Porto','Train to Porto, Ribeira riverside, port wine cellars tour.'],['Algarve','Drive to Algarve, Benagil Cave boat tour, beach time.'],['Departure','Free morning, Faro airport transfer.']])
    },
    { id:'31', name:'Jordan Ancient Wonders',   country:'Jordan',        category:'Cultural',
      image:'https://images.unsplash.com/photo-1580834341580-8c17a3a630c8?w=800&q=80',
      price:1299, duration:6, rating:4.9, reviews:156,
      description:'Petra, Dead Sea, and Wadi Rum desert landscapes.',
      fullDescription:'Walk through the rose-red city of Petra, float in the Dead Sea, and camp under stars in the Martian landscape of Wadi Rum.',
      groupSize:'Max 10', nextDeparture:'Apr 10, 2026', languages:['English','Arabic'],
      highlights:['Petra Treasury','Dead Sea floating','Wadi Rum jeep tour','Jerash ruins','Bedouin camp'],
      included:['Hotels & desert camp','All meals','Jeep tour','Entry fees','Guide'],
      notIncluded:G.notInc, guide:G.guides[2],
      itinerary:itin([['Amman Arrival','Hotel check-in, Citadel and Roman Theatre evening.'],['Jerash','Roman ruins of Jerash, ajloun castle.'],['Petra','Drive to Petra, Treasury, Monastery hike.'],['Petra & Wadi Rum','Little Petra, drive to Wadi Rum desert camp.'],['Dead Sea','Wadi Rum jeep safari, drive to Dead Sea.'],['Departure','Float in the Dead Sea, airport transfer.']])
    }
  ];
})();
