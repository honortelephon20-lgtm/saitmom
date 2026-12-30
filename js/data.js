// Файл создан автоматически vk_market_parser.py.
const CATALOG_DATA = [
  {
    "id": 1,
    "title": "Блонд стандарт 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Стандарт 11 тон\n65 см, 109 грамм\n14170₽",
    "price": "14 170 ₽",
    "images": [
      "assets/catalog/tovar_1_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 2,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 10 тон. Стекловидно прямой, рассыпчатый. Тонкий\n50 см, 100 грамм",
    "price": "15 500 ₽",
    "images": [
      "assets/catalog/tovar_2_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 3,
    "title": "Волосы для наращивания 53 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n53 см 99 грамм",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_3_photo_2.jpg",
      "assets/catalog/tovar_3_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 4,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n60 см 107 грамм\nТонкие, легкие, мягкие",
    "price": "20 330 ₽",
    "images": [
      "assets/catalog/tovar_4_photo_2.jpg",
      "assets/catalog/tovar_4_photo_3.jpg",
      "assets/catalog/tovar_4_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 5,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n52 см 102 грамма",
    "price": "15 810 ₽",
    "images": [
      "assets/catalog/tovar_5_photo_2.jpg",
      "assets/catalog/tovar_5_photo_3.jpg",
      "assets/catalog/tovar_5_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 6,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум тонкие 8 тон холодный\n55 см 117 грамм",
    "price": "18 720 ₽",
    "images": [
      "assets/catalog/tovar_6_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 7,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 5 тон\n60 см\n107 грамм\n71 грамм",
    "price": "20 330 ₽",
    "images": [
      "assets/catalog/tovar_7_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 8,
    "title": "Волосы русские 45 см",
    "category": "Волосы и товары для наращивания",
    "description": "Русский не крашеный. 45 см, 96 грамм. вычесан от коротких",
    "price": "19 710 ₽",
    "images": [
      "assets/catalog/tovar_8_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 9,
    "title": "Волосы для наращивания 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон\n65 см, 115 грамм",
    "price": "20 700 ₽",
    "images": [
      "assets/catalog/tovar_9_photo_2.jpg",
      "assets/catalog/tovar_9_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 10,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум, стекловидно прямой, тонкий. \n70 см 104 грамм\n8 тон натуральный",
    "price": "19 760 ₽",
    "images": [
      "assets/catalog/tovar_10_photo_2.jpg",
      "assets/catalog/tovar_10_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 11,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 5 тон\n60 см, 110 грамм",
    "price": "19 800 ₽",
    "images": [
      "assets/catalog/tovar_11_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 12,
    "title": "Волосы для наращивания 75 см",
    "category": "Волосы и товары для наращивания",
    "description": "75 см 7 тон, тонкий, слегка пористый. Эластичный, не обламывается во время носки.",
    "price": "20 140 ₽",
    "images": [
      "assets/catalog/tovar_12_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 13,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон \n50 см 102 грамма",
    "price": "15 810 ₽",
    "images": [
      "assets/catalog/tovar_13_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 14,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон\n55 см 101 грамм",
    "price": "16 665 ₽",
    "images": [
      "assets/catalog/tovar_14_photo_2.jpg",
      "assets/catalog/tovar_14_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 15,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум, 8 тон\n60 см 100 грамм\n18000₽",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_15_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 16,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум. 7 тон холодный, 60 см:\n99 грамм",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_16_photo_2.jpg",
      "assets/catalog/tovar_16_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 17,
    "title": "Волос для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон натуральный, 70 см:\n82 грамма",
    "price": "15 580 ₽",
    "images": [
      "assets/catalog/tovar_17_photo_2.jpg",
      "assets/catalog/tovar_17_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 18,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 8 тон холодный\n50 см, 102 грамм",
    "price": "15 810 ₽",
    "images": [
      "assets/catalog/tovar_18_photo_2.jpg",
      "assets/catalog/tovar_18_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 19,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 8 тон холодный, тонкие, мягкие\n55 см 99 грамм",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_19_photo_2.jpg",
      "assets/catalog/tovar_19_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 20,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон теплый \n55 см, 98 грамм",
    "price": "16 170 ₽",
    "images": [
      "assets/catalog/tovar_20_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 21,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум \n60 см, 102 грамма",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_21_photo_2.jpg",
      "assets/catalog/tovar_21_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 22,
    "title": "Кудри 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "55 см, 118 грамм\n15340₽",
    "price": "15 340 ₽",
    "images": [
      "assets/catalog/tovar_22_photo_2.jpg",
      "assets/catalog/tovar_22_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 23,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум \n60 см, 102 грамма",
    "price": "15 300 ₽",
    "images": [
      "assets/catalog/tovar_23_photo_2.jpg",
      "assets/catalog/tovar_23_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 24,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 3 тон\n60 см, 95 грамм",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_24_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 25,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум, 8 тон, 60 см:\n100 грамм",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_25_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 26,
    "title": "Волосы для наращивания 63 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 8-9 тон натурально холодный\n63 см 103 грамма",
    "price": "17 100 ₽",
    "images": [
      "assets/catalog/tovar_26_photo_2.jpg",
      "assets/catalog/tovar_26_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 27,
    "title": "Волосы для наращивания 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон\n65 см, 101 грамм",
    "price": "18 180 ₽",
    "images": [
      "assets/catalog/tovar_27_photo_2.jpg",
      "assets/catalog/tovar_27_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 28,
    "title": "Волосы для наращивания 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум, тонкие воздушные, 7 тон\n65 см 111 грамм",
    "price": "17 760 ₽",
    "images": [
      "assets/catalog/tovar_28_photo_2.jpg",
      "assets/catalog/tovar_28_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 29,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум тонкий 7 тон\n55 см 111 грамм",
    "price": "17 760 ₽",
    "images": [
      "assets/catalog/tovar_29_photo_2.jpg",
      "assets/catalog/tovar_29_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 30,
    "title": "Волосы для наращивания 51 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n51 см, 104 грамма",
    "price": "16 120 ₽",
    "images": [
      "assets/catalog/tovar_30_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 31,
    "title": "Волосы фабричные 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Стандарт 7-8 тон мокко\n65 см\n101 грамм 14140₽\n111 грамм 15540₽",
    "price": "14 140 ₽",
    "images": [
      "assets/catalog/tovar_31_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 32,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум \n55 см 90 грамм",
    "price": "14 500 ₽",
    "images": [
      "assets/catalog/tovar_32_photo_2.jpg",
      "assets/catalog/tovar_32_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 33,
    "title": "Детские волосы для наращивания 59 см",
    "category": "Волосы и товары для наращивания",
    "description": "Выборка \n59 см 102 грамм",
    "price": "24 480 ₽",
    "images": [
      "assets/catalog/tovar_33_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 34,
    "title": "Волосы для наращивания 57 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7-8 тон\n57 см 105 грамм\n55 см 100 грамм",
    "price": "165 ₽",
    "images": [
      "assets/catalog/tovar_34_photo_2.jpg",
      "assets/catalog/tovar_34_photo_3.jpg",
      "assets/catalog/tovar_34_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 35,
    "title": "Волосы блонд 48 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n48 см 99 грамм",
    "price": "15 400 ₽",
    "images": [
      "assets/catalog/tovar_35_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 36,
    "title": "Волосы для наращивания 63 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n63 см 111 грамм\n23865₽",
    "price": "215 ₽",
    "images": [
      "assets/catalog/tovar_36_photo_2.jpg",
      "assets/catalog/tovar_36_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 37,
    "title": "Волосы блонд русские",
    "category": "Волосы и товары для наращивания",
    "description": "11 тон, выкрашен из русых волос, тонкие, лощенные\n80 см: \n104 грамма",
    "price": "35 360 ₽",
    "images": [
      "assets/catalog/tovar_37_photo_2.jpg",
      "assets/catalog/tovar_37_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 38,
    "title": "Волосы для наращивания 53 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n53 см 102 грамма\n50 см 49 грамм\n51 см 103 грамма",
    "price": "155 ₽",
    "images": [
      "assets/catalog/tovar_38_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 39,
    "title": "Волосы для наращивания 60 см русские",
    "category": "Волосы и товары для наращивания",
    "description": "Выборка. Стекловидные, ближе к тонким, тяжелые. Высушены естественным путем. Имеют пористость. 11 тон, 60 см.\n104 грамма",
    "price": "33 280 ₽",
    "images": [
      "assets/catalog/tovar_39_photo_2.jpg",
      "assets/catalog/tovar_39_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 40,
    "title": "Волосы 6 тон 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n65 см 113 грамм",
    "price": "23 730 ₽",
    "images": [
      "assets/catalog/tovar_40_photo_2.jpg",
      "assets/catalog/tovar_40_photo_3.jpg",
      "assets/catalog/tovar_40_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 41,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\nМягкие, при сушке феном прямые, не пористые, средняя плотность\n50 см:\n102 грамма\n107 грамм",
    "price": "155 ₽",
    "images": [
      "assets/catalog/tovar_41_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 42,
    "title": "Волосы для наращивания 60 см.",
    "category": "Волосы и товары для наращивания",
    "description": "Категория премиум, прямые, тонкие. Волосы натуральные 60 см, 92 грамма, без коротышей.",
    "price": "11 960 ₽",
    "images": [
      "assets/catalog/tovar_42_photo_2.jpg",
      "assets/catalog/tovar_42_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 43,
    "title": "Волосы темно русые 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум \n70 см 106 грамм\nТонкие, лоснятся",
    "price": "23 320 ₽",
    "images": [
      "assets/catalog/tovar_43_photo_2.jpg",
      "assets/catalog/tovar_43_photo_3.jpg",
      "assets/catalog/tovar_43_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 44,
    "title": "Волосы детские 59 см",
    "category": "Волосы и товары для наращивания",
    "description": "Отборные\n59 см 103 грамма\nШелковые, тонкие. Детская структура",
    "price": "25 750 ₽",
    "images": [
      "assets/catalog/tovar_44_photo_2.jpg",
      "assets/catalog/tovar_44_photo_3.jpg",
      "assets/catalog/tovar_44_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 45,
    "title": "Волосы детские блонд 61 см",
    "category": "Волосы и товары для наращивания",
    "description": "Детская структура, масло\n61 см 105 грамм",
    "price": "26 250 ₽",
    "images": [
      "assets/catalog/tovar_45_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 46,
    "title": "Волосы для наращивания 70 см русские",
    "category": "Волосы и товары для наращивания",
    "description": "Русский. Тонкий, прямой, гладкий.\n70 см 123 грамма",
    "price": "41 820 ₽",
    "images": [
      "assets/catalog/tovar_46_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 47,
    "title": "Волосы для наращивания 80 см",
    "category": "Волосы и товары для наращивания",
    "description": "Русский. Тонкий, прямой, гладкий\n80 см 117 грамм",
    "price": "40 950 ₽",
    "images": [
      "assets/catalog/tovar_47_photo_2.jpg",
      "assets/catalog/tovar_47_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 48,
    "title": "Волосы отборные 72 см русые",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n72 см, 104 грамма\nТонкий шелковистый, рассыпчатый",
    "price": "22 280 ₽",
    "images": [
      "assets/catalog/tovar_48_photo_2.jpg",
      "assets/catalog/tovar_48_photo_3.jpg",
      "assets/catalog/tovar_48_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 49,
    "title": "Волосы выборка 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n70 см 105 грамм\nТонкий, легкий",
    "price": "23 100 ₽",
    "images": [
      "assets/catalog/tovar_49_photo_2.jpg",
      "assets/catalog/tovar_49_photo_3.jpg",
      "assets/catalog/tovar_49_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 50,
    "title": "Волосы выборка русые 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n70 см, 101 грамм\nТонкий рассыпчатый",
    "price": "22 200 ₽",
    "images": [
      "assets/catalog/tovar_50_photo_2.jpg",
      "assets/catalog/tovar_50_photo_3.jpg",
      "assets/catalog/tovar_50_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 51,
    "title": "Волосы русые 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n70 см 106 грамм\nТонкие, легкие",
    "price": "23 320 ₽",
    "images": [
      "assets/catalog/tovar_51_photo_2.jpg",
      "assets/catalog/tovar_51_photo_3.jpg",
      "assets/catalog/tovar_51_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 52,
    "title": "Волосы блонд 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 9 тон\n70 см 132 грамма",
    "price": "22 440 ₽",
    "images": [
      "assets/catalog/tovar_52_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 53,
    "title": "Волосы детские блонд 57 см",
    "category": "Волосы и товары для наращивания",
    "description": "Отборные\n57 см, 104 грамма\nДетская структура, тонкие рассыпчатые",
    "price": "24 960 ₽",
    "images": [
      "assets/catalog/tovar_53_photo_2.jpg",
      "assets/catalog/tovar_53_photo_3.jpg",
      "assets/catalog/tovar_53_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 54,
    "title": "Волосы выборка русые 71 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n71 см, 110 грамм\nТонкий, рассыпчатый, гладкий без пушистости",
    "price": "24 200 ₽",
    "images": [
      "assets/catalog/tovar_54_photo_2.jpg",
      "assets/catalog/tovar_54_photo_3.jpg",
      "assets/catalog/tovar_54_photo_4.jpg",
      "assets/catalog/tovar_54_photo_5.jpg"
    ],
    "videos": []
  },
  {
    "id": 55,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон теплый\n51 см, 97 грамм",
    "price": "1 550 ₽",
    "images": [
      "assets/catalog/tovar_55_photo_2.jpg",
      "assets/catalog/tovar_55_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 56,
    "title": "Волосы премиум 60 см русые",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n64 см 103 грамма",
    "price": "16 995 ₽",
    "images": [
      "assets/catalog/tovar_56_photo_2.jpg",
      "assets/catalog/tovar_56_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 57,
    "title": "Волосы для наращивания 60 см русские",
    "category": "Волосы и товары для наращивания",
    "description": "11 тон, выкрашены из русских волос. Тонкие, лощеные",
    "price": "32 000 ₽",
    "images": [
      "assets/catalog/tovar_57_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 58,
    "title": "Волосы для наращивания 59 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n59 см 103 грамма",
    "price": "19 570 ₽",
    "images": [
      "assets/catalog/tovar_58_photo_2.jpg",
      "assets/catalog/tovar_58_photo_3.jpg",
      "assets/catalog/tovar_58_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 59,
    "title": "Волосы русые 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум 65 см,99 грамм",
    "price": "21 000 ₽",
    "images": [
      "assets/catalog/tovar_59_photo_2.jpg",
      "assets/catalog/tovar_59_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 60,
    "title": "Волосы 66 см, 6 тон",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n66 см 100 грамм",
    "price": "21 000 ₽",
    "images": [
      "assets/catalog/tovar_60_photo_2.jpg",
      "assets/catalog/tovar_60_photo_3.jpg",
      "assets/catalog/tovar_60_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 61,
    "title": "Волосы для наращивания 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n65 см, 101 грамм\nТонкие, лёгкие",
    "price": "20 200 ₽",
    "images": [
      "assets/catalog/tovar_61_photo_2.jpg",
      "assets/catalog/tovar_61_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 62,
    "title": "Волосы русые 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n70 см 100 грамм\nТонкий, легкий",
    "price": "22 000 ₽",
    "images": [
      "assets/catalog/tovar_62_photo_2.jpg",
      "assets/catalog/tovar_62_photo_3.jpg",
      "assets/catalog/tovar_62_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 63,
    "title": "Волосы блонд 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 10 тон\nТонкие воздушные \n60 см 99 грамм\n62 см 100 грамм",
    "price": "16 500 ₽",
    "images": [
      "assets/catalog/tovar_63_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 64,
    "title": "Волосы блонд 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 11 тон\nТонкие, воздушные \n61 см",
    "price": "16 500 ₽",
    "images": [
      "assets/catalog/tovar_64_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 65,
    "title": "Волосы детские 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n60 см, 101 грамм\nТонкие, рассыпчатые, масло",
    "price": "20 200 ₽",
    "images": [
      "assets/catalog/tovar_65_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 66,
    "title": "Волосы для наращивания 56 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум, тяжелый стекловидный, рассыпчатый. 8 тон натуральный\n56 см 107 грамм",
    "price": "18 190 ₽",
    "images": [
      "assets/catalog/tovar_66_photo_2.jpg",
      "assets/catalog/tovar_66_photo_3.jpg",
      "assets/catalog/tovar_66_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 67,
    "title": "Волосы блонд 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 9 тон\n70 см 100 грамм",
    "price": "17 000 ₽",
    "images": [
      "assets/catalog/tovar_67_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 68,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n55 см 102 грамма",
    "price": "16 830 ₽",
    "images": [
      "assets/catalog/tovar_68_photo_2.jpg",
      "assets/catalog/tovar_68_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 69,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 50 см, 103 грамма",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_69_photo_2.jpg",
      "assets/catalog/tovar_69_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 70,
    "title": "Волосы детская структура 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Выборка. Тонкий , мягкий, детская структура. Выкрашен под натуральный 9 тон\n70 см, 106 грамм\n25500₽",
    "price": "25 500 ₽",
    "images": [
      "assets/catalog/tovar_70_photo_2.jpg",
      "assets/catalog/tovar_70_photo_3.jpg",
      "assets/catalog/tovar_70_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 71,
    "title": "Волосы для наращивания 60 мм",
    "category": "Волосы и товары для наращивания",
    "description": "60 см 100 грамм\nПремиум, очень тонкий, нежный 8 тон мокко",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_71_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 72,
    "title": "Волосы блонд 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n55 см, 102 грамма",
    "price": "16 830 ₽",
    "images": [
      "assets/catalog/tovar_72_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 73,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n55 см 103 грамма",
    "price": "17 000 ₽",
    "images": [
      "assets/catalog/tovar_73_photo_2.jpg",
      "assets/catalog/tovar_73_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 74,
    "title": "Волосы для наращивания кудрявые 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 6 тон\n65 см, 128 грамм",
    "price": "24 320 ₽",
    "images": [
      "assets/catalog/tovar_74_photo_2.jpg",
      "assets/catalog/tovar_74_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 75,
    "title": "Волосы для наращивания 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон\n65 см 117 грамм",
    "price": "22 230 ₽",
    "images": [
      "assets/catalog/tovar_75_photo_2.jpg",
      "assets/catalog/tovar_75_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 76,
    "title": "Волосы для наращивания 75 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум. Гладкие, не пушатся. Цена за грамм\n75 см:\n106 грамм \n101 грамм \n102 грамма\n38 грамм \n42 грамма",
    "price": "200 ₽",
    "images": [
      "assets/catalog/tovar_76_photo_2.jpg",
      "assets/catalog/tovar_76_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 77,
    "title": "Волосы для наращивания 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Цена за грамм\nВыборка\n3 тон, тонкая рассыпчатая структура\n65 см, 131 грамм",
    "price": "200 ₽",
    "images": [
      "assets/catalog/tovar_77_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 78,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "7 тон, 70 см, 106 грамм\nМягкий, воздушный, ближе к тонкому",
    "price": "20 140 ₽",
    "images": [
      "assets/catalog/tovar_78_photo_2.jpg",
      "assets/catalog/tovar_78_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 79,
    "title": "Волосы детские 47 см",
    "category": "Волосы и товары для наращивания",
    "description": "Выборка, детская структура. Тонкий, лощенный\n47 см 104 грамма",
    "price": "17 680 ₽",
    "images": [
      "assets/catalog/tovar_79_photo_2.jpg",
      "assets/catalog/tovar_79_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 80,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон теплый\n50 см:\n107 грамм\n98 грамм",
    "price": "155 ₽",
    "images": [
      "assets/catalog/tovar_80_photo_2.jpg",
      "assets/catalog/tovar_80_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 81,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 5 тон\n55 см\n113 грамм\n51 грамм",
    "price": "160 ₽",
    "images": [
      "assets/catalog/tovar_81_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 82,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум, 8 тон, 60 см\n105 грамм \n102 грамма",
    "price": "160 ₽",
    "images": [
      "assets/catalog/tovar_82_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 83,
    "title": "Волосы для наращивания",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум, 6 тон. Цена за грамм\n60 см:\n111 грамм\n59 см:\n53 грамма",
    "price": "180 ₽",
    "images": [
      "assets/catalog/tovar_83_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 84,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 6 тон, 60 см:\n109 грамм\n58 см\nЦена за 1 грамм",
    "price": "170 ₽",
    "images": [
      "assets/catalog/tovar_84_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 85,
    "title": "Волосы для наращивания 55 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра Премиум 11 тон, очень тонкие, воздушные \n55 см:\n102 грамма\n103 грамма\n98 грамм",
    "price": "160 ₽",
    "images": [
      "assets/catalog/tovar_85_photo_2.jpg",
      "assets/catalog/tovar_85_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 86,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 5 тон. Цена за грамм\n70 см:\n103 грамма\n49 грамм",
    "price": "190 ₽",
    "images": [
      "assets/catalog/tovar_86_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 87,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон, 60 см:\nЦена за 1 грамм\n\n102 грамма\n139 грамм",
    "price": "165 ₽",
    "images": [
      "assets/catalog/tovar_87_photo_2.jpg",
      "assets/catalog/tovar_87_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 88,
    "title": "Волосы для наращивания 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон натуральный с теплинкой\n65 см, 124 грамма",
    "price": "165 ₽",
    "images": [
      "assets/catalog/tovar_88_photo_2.jpg",
      "assets/catalog/tovar_88_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 89,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 8 тон натурально тёплый\n60 см: \n106 грамм\n54 грамма\n100 грамм",
    "price": "165 ₽",
    "images": [
      "assets/catalog/tovar_89_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 90,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон холодный\n70 см:\n103 грамма\n109 грамм",
    "price": "190 ₽",
    "images": [
      "assets/catalog/tovar_90_photo_2.jpg",
      "assets/catalog/tovar_90_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 91,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум. Прямые, гладкие не пушатся. Цена за грамм\n70 см:\n102 грамма\n104 грамма \n41 грамм \n44 грамма",
    "price": "190 ₽",
    "images": [
      "assets/catalog/tovar_91_photo_2.jpg",
      "assets/catalog/tovar_91_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 92,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "5 тон\n70 см 153 грамма\n21420₽",
    "price": "140 ₽",
    "images": [
      "assets/catalog/tovar_92_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 93,
    "title": "Детские волосы блонд 61 см",
    "category": "Волосы и товары для наращивания",
    "description": "Выборка 61 см 108 грамм\nДетская лощенная структура, тонкие",
    "price": "27 000 ₽",
    "images": [
      "assets/catalog/tovar_93_photo_2.jpg",
      "assets/catalog/tovar_93_photo_3.jpg",
      "assets/catalog/tovar_93_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 94,
    "title": "Кератин для наращивания итальянский тугоплавкий",
    "category": "Волосы и товары для наращивания",
    "description": "50 грамм. Итальянский тугоплавкий кератин для наращивания. Температура плавления от 180 градусов.\n\nФасовка:\nПрозрачный : 1 кг 13000₽\nПигментированный: 14000₽ за кг\nПрозрачный:\n500 грамм 7500₽\nПигментированный: 8500₽\nПрозрачный:\n100 грамм 1550₽\nПигментированный: 1650₽\nПрозрачный:\n50 грамм: 850₽\nПигментированный: 950₽\nПрозрачный:\n20 грамм 400₽\nПигментированный: 550₽",
    "price": "850 ₽",
    "images": [
      "assets/catalog/tovar_94_photo_2.jpg",
      "assets/catalog/tovar_94_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 95,
    "title": "Волосы натуральный блонд 66 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n66 см 142 грамма\n29820₽",
    "price": "210 ₽",
    "images": [
      "assets/catalog/tovar_95_photo_2.jpg",
      "assets/catalog/tovar_95_photo_3.jpg",
      "assets/catalog/tovar_95_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 96,
    "title": "Волосы для наращивания 6 тон 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n65 см 143 грамма\nТонкий, рассыпчатый, не имеет пористости\n30030₽",
    "price": "210 ₽",
    "images": [
      "assets/catalog/tovar_96_photo_2.jpg",
      "assets/catalog/tovar_96_photo_3.jpg",
      "assets/catalog/tovar_96_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 97,
    "title": "Волосы для наращивания 61 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум\n61 см 127 грамм\nТонкие, рассыпчатые, не имеют пористость\n25400₽",
    "price": "200 ₽",
    "images": [
      "assets/catalog/tovar_97_photo_2.jpg",
      "assets/catalog/tovar_97_photo_3.jpg",
      "assets/catalog/tovar_97_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 98,
    "title": "Волосы 5 тон 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум. Тонкие, мягкие, на кончиках легкая волна\n5 тон:\n70 см, 144 грамма",
    "price": "220 ₽",
    "images": [
      "assets/catalog/tovar_98_photo_2.jpg",
      "assets/catalog/tovar_98_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 99,
    "title": "Кератин тугоплавкий для наращивания",
    "category": "Волосы и товары для наращивания",
    "description": "Русый серый, тугоплавкий кератин. 50 грамм\n\nФасовка:\nПрозрачный : 1 кг 13000₽\nПигментированный: 14000₽ за кг\nПрозрачный:\n500 грамм 7500₽\nПигментированный: 8500₽\nПрозрачный:\n100 грамм 1550₽\nПигментированный: 1650₽\nПрозрачный:\n50 грамм: 850₽\nПигментированный: 950₽\nПрозрачный:\n20 грамм 400₽\nПигментированный: 550₽",
    "price": "950 ₽",
    "images": [
      "assets/catalog/tovar_99_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 100,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 60 см:\n106 грамм 16960₽\n102 грамма 16320₽\n103 грамма 16480₽",
    "price": "160 ₽",
    "images": [
      "assets/catalog/tovar_100_photo_2.jpg",
      "assets/catalog/tovar_100_photo_3.jpg",
      "assets/catalog/tovar_100_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 101,
    "title": "Волосы для наращивания 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум\n65 см 100 грамм 17000₽\n70 см 104 грамма 18720₽",
    "price": "180 ₽",
    "images": [
      "assets/catalog/tovar_101_photo_2.jpg",
      "assets/catalog/tovar_101_photo_3.jpg",
      "assets/catalog/tovar_101_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 102,
    "title": "Волосы для наращивания 66 см",
    "category": "Волосы и товары для наращивания",
    "description": "Выборка 8-9 тон\n66 см\n125 грамм 30000\n124 грамма 29760₽",
    "price": "240 ₽",
    "images": [
      "assets/catalog/tovar_102_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 103,
    "title": "Волосы для наращивания 50 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 7 тон\n50 см 114 грамм",
    "price": "155 ₽",
    "images": [
      "assets/catalog/tovar_103_photo_2.jpg",
      "assets/catalog/tovar_103_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 104,
    "title": "Русская срезка 45 см",
    "category": "Волосы и товары для наращивания",
    "description": "Русская срезка с молодой девушки. Не окрашен, прямые тонкие. Супер плотные концы, хвост вычесан на 20 см без пуха. Тон 5.0, 45 см.",
    "price": "19 700 ₽",
    "images": [
      "assets/catalog/tovar_104_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 105,
    "title": "Волосы для наращивания 57 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 4 тон\nМягкие, тонкие, \n57 см 105 грамм 17325\n48 см 82 грамма 12300",
    "price": "165 ₽",
    "images": [
      "assets/catalog/tovar_105_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 106,
    "title": "Волосы блонд 65 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 10 тон\n65 см:\n99 грамм\n107 грамм\n99 грамм",
    "price": "170 ₽",
    "images": [
      "assets/catalog/tovar_106_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 107,
    "title": "Волосы детские 53 см",
    "category": "Волосы и товары для наращивания",
    "description": "Ультра премиум. Детская структура, тонкие, мягкие. \n53 см:\n103 грамм\n99 грамм",
    "price": "165 ₽",
    "images": [
      "assets/catalog/tovar_107_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 108,
    "title": "Кератин для наращивания итальянский тугоплавкий 50 гр.",
    "category": "Волосы и товары для наращивания",
    "description": "Черный итальянский тугоплавкий кератин. Пигментированный (гелевый). Температура плавления от 180 градусов. 50 грамм.",
    "price": "950 ₽",
    "images": [
      "assets/catalog/tovar_108_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 109,
    "title": "Кератин для наращивания",
    "category": "Волосы и товары для наращивания",
    "description": "Тугоплавкий гелевый кератин(пигментированный) температура плавления от 180-220 градусов. Не растекается на щипцах. Цвет 10.6 блонд фиолетовый",
    "price": "950 ₽",
    "images": [
      "assets/catalog/tovar_109_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 110,
    "title": "Кератин тугоплавкий для наращивания",
    "category": "Волосы и товары для наращивания",
    "description": "Пигментированный тугоплавкий кератин бежевый. 50 грамм",
    "price": "950 ₽",
    "images": [
      "assets/catalog/tovar_110_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 111,
    "title": "Кератин тугоплавкий для наращивания",
    "category": "Волосы и товары для наращивания",
    "description": "Русый нейтральный пигментированный кератин, 50 грамм\n\nФасовка:\nПрозрачный : 1 кг 13000₽\nПигментированный: 14000₽ за кг\nПрозрачный:\n500 грамм 7500₽\nПигментированный: 8500₽\nПрозрачный:\n100 грамм 1550₽\nПигментированный: 1650₽\nПрозрачный:\n50 грамм: 850₽\nПигментированный: 950₽\nПрозрачный:\n20 грамм 400₽\nПигментированный: 550₽",
    "price": "950 ₽",
    "images": [
      "assets/catalog/tovar_111_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 112,
    "title": "Кератин тугоплавкий для наращивания",
    "category": "Волосы и товары для наращивания",
    "description": "Темный коричневый тугоплавкий пигментированный, 50 грамм\n\nФасовка:\nПрозрачный : 1 кг 13000₽\nПигментированный: 14000₽ за кг\nПрозрачный:\n500 грамм 7500₽\nПигментированный: 8500₽\nПрозрачный:\n100 грамм 1550₽\nПигментированный: 1650₽\nПрозрачный:\n50 грамм: 850₽\nПигментированный: 950₽\nПрозрачный:\n20 грамм 400₽\nПигментированный: 550₽",
    "price": "950 ₽",
    "images": [
      "assets/catalog/tovar_112_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 113,
    "title": "Кератин тугоплавкий для наращивания",
    "category": "Волосы и товары для наращивания",
    "description": "Холодный блонд, 50 грамм. Пигментированный тугоплавкий кератин\n\nФасовка:\nПрозрачный : 1 кг 13000₽\nПигментированный: 14000₽ за кг\nПрозрачный:\n500 грамм 7500₽\nПигментированный: 8500₽\nПрозрачный:\n100 грамм 1550₽\nПигментированный: 1650₽\nПрозрачный:\n50 грамм: 850₽\nПигментированный: 950₽\nПрозрачный:\n20 грамм 400₽\nПигментированный: 550₽",
    "price": "950 ₽",
    "images": [
      "assets/catalog/tovar_113_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 114,
    "title": "Волосы детские 70 см",
    "category": "Волосы и товары для наращивания",
    "description": "Выборка, выкрашены под натуральный 8-9 тон. Детская структура, тонкая волосинка.\n70 см, 110 грамм",
    "price": "26 400 ₽",
    "images": [
      "assets/catalog/tovar_114_photo_2.jpg",
      "assets/catalog/tovar_114_photo_3.jpg",
      "assets/catalog/tovar_114_photo_4.jpg"
    ],
    "videos": []
  },
  {
    "id": 115,
    "title": "Волосы блонд русский 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "11 тон, волосинка тонкая, лоснится. Выкрашен из русских волос",
    "price": "32 000 ₽",
    "images": [
      "assets/catalog/tovar_115_photo_2.jpg",
      "assets/catalog/tovar_115_photo_3.jpg"
    ],
    "videos": []
  },
  {
    "id": 116,
    "title": "Волосы блонд 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "Премиум 10 тон, волосинка средней плотности\n60 см 100 грамм",
    "price": "16 500 ₽",
    "images": [
      "assets/catalog/tovar_116_photo_2.jpg"
    ],
    "videos": []
  },
  {
    "id": 117,
    "title": "Волосы для наращивания 60 см",
    "category": "Волосы и товары для наращивания",
    "description": "100 грамм 60 см\nПремиум. Средняя волосинка, имеет пористость",
    "price": "16 000 ₽",
    "images": [
      "assets/catalog/tovar_117_photo_2.jpg"
    ],
    "videos": []
  }
];

const GALLERY_VIDEOS = [];
