const unsplash = (id, w = 800, h = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const images = {
  hero: unsplash("photo-1517248135467-4c7edcad34c4", 1920, 1080),
  heroMobile: unsplash("photo-1517248135467-4c7edcad34c4", 800, 1200),

  ambiance: {
    cosy: unsplash("photo-1559329007-40df8a9345d8", 800, 600),
    dining: unsplash("photo-1590846406792-0adc7f938f1d", 800, 600),
    interior: unsplash("photo-1466978913421-dad2ebd01d17", 800, 600),
    evening: unsplash("photo-1414235077428-338989a2e8c0", 800, 600),
  },

  lateNight: unsplash("photo-1555396273-367ea4eb4db5", 800, 900),
  familyDining: unsplash("photo-1552566626-52f8b828add9", 800, 900),

  food: {
    smallPlates: unsplash("photo-1541014741259-de529411b96a", 600, 400),
    mezze: unsplash("photo-1542528180-a1208c5169a5", 600, 400),
    falafel: unsplash("photo-1555244162-803834f70033", 600, 400),
    grilledChicken: unsplash("photo-1532550907401-a500c9a57435", 600, 400),
    tagine: unsplash("photo-1574484284002-952d92456975", 600, 400),
    brochettes: unsplash("photo-1555939594-58d7cb561ad1", 600, 400),
    salad: unsplash("photo-1512621776951-a57141f2eefd", 600, 400),
    shawarma: unsplash("photo-1561651188-d207bbec4ec3", 600, 400),
    couscous: unsplash("photo-1585937421612-70a008356fbe", 600, 400),
    moroccanPlate: unsplash("photo-1504674900247-0877df9cc836", 600, 400),
    pastilla: unsplash("photo-1476224203421-9ac39bcb3327", 600, 400),
    sharingPlate: unsplash("photo-1544025162-d76694265947", 600, 400),
    dessertPlate: unsplash("photo-1488477181946-6428a0291777", 600, 400),
    chocolateCup: unsplash("photo-1563805042-7684c019e1cb", 600, 400),
    creme: unsplash("photo-1551024506-0bccd828d307", 600, 400),
    mintTea: unsplash("photo-1571934811356-5cc061b6821f", 600, 400),
    juice: unsplash("photo-1622597467836-f3285f2131b8", 600, 400),
    coffee: unsplash("photo-1509042239860-f550ce710b93", 600, 400),
    lateNightPlate: unsplash("photo-1504674900247-0877df9cc836", 600, 400),
    dessertDuo: unsplash("photo-1587314168485-3236d6710814", 600, 400),
    midnightShawarma: unsplash("photo-1529006557810-274b9b2fc783", 600, 400),
  },

  location: unsplash("photo-1569336415962-a4bd9f69cd83", 800, 600),

  finalCta: unsplash("photo-1424847651672-bf20a4b0982b", 1920, 800),
};

export const menuImageMap = {
  1: images.food.smallPlates,
  2: images.food.mezze,
  3: images.food.falafel,
  4: images.food.grilledChicken,
  5: images.food.tagine,
  6: images.food.brochettes,
  7: images.food.salad,
  8: images.food.shawarma,
  9: images.food.couscous,
  10: images.food.moroccanPlate,
  11: images.food.pastilla,
  12: images.food.sharingPlate,
  13: images.food.dessertPlate,
  14: images.food.chocolateCup,
  15: images.food.creme,
  16: images.food.mintTea,
  17: images.food.juice,
  18: images.food.coffee,
  19: images.food.lateNightPlate,
  20: images.food.dessertDuo,
  21: images.food.midnightShawarma,
};
