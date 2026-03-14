"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Moon,
  Search,
  Sun,
  Wine,
  Martini,
  GlassWater,
  X,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Ingredient = {
  name: string;
  amount: string;
};

type Cocktail = {
  id: number;
  name: string;
  image: string;
  type: string[];
  glass: string;
  ingredients: Ingredient[];
  method: string;
};

const imagePool = [
  "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1582450871972-ab5ca7fbf113?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551751299-1b51cab2694c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517620430776-0ec904756579?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1461823385004-d7660947a7c0?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1541546339599-ecdbfcf77378?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1514315384763-ba401779410f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1512103865222-dcf9531c9961?auto=format&fit=crop&w=1200&q=80",
];

const baseCocktails: Omit<Cocktail, "id" | "image">[] = [
  {
    name: "Mojito",
    type: ["освежающий", "легкий", "слегка сладкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Белый ром", amount: "50 мл" },
      { name: "Сок лайма", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Листья мяты", amount: "10 г" },
      { name: "Содовая", amount: "100 мл" },
      { name: "Лед дробленый", amount: "180 г" },
    ],
    method:
      "В хайбол положите мяту и слегка прижмите ее мадлером. Добавьте сок лайма и сироп. Наполните бокал дробленым льдом, влейте ром, перемешайте, долейте содовую и украсьте мятой.",
  },
  {
    name: "Whiskey Sour",
    type: ["кислый", "балансный", "крепкий"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Бурбон", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Яичный белок", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Сделайте сухое встряхивание без льда, затем добавьте лед и встряхните еще раз. Процедите в олд-фэшн со льдом.",
  },
  {
    name: "Piña Colada",
    type: ["сладкий", "тропический", "мягкий"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Белый ром", amount: "50 мл" },
      { name: "Кокосовые сливки", amount: "30 мл" },
      { name: "Ананасовый сок", amount: "90 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Пробейте все ингредиенты в блендере до кремовой текстуры. Перелейте в охлажденный бокал и украсьте ананасом.",
  },
  {
    name: "Negroni",
    type: ["горький", "крепкий", "аперитивный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Джин", amount: "30 мл" },
      { name: "Кампари", amount: "30 мл" },
      { name: "Красный вермут", amount: "30 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Смешайте ингредиенты в смесительном стакане со льдом. Перелейте в олд-фэшн на крупный куб и украсьте цедрой апельсина.",
  },
  {
    name: "Aperol Spritz",
    type: ["легкий", "игристый", "горьковато-сладкий"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Aperol", amount: "60 мл" },
      { name: "Просекко", amount: "90 мл" },
      { name: "Содовая", amount: "30 мл" },
      { name: "Лед", amount: "120 г" },
      { name: "Апельсин", amount: "15 г" },
    ],
    method:
      "Наполните винный бокал льдом, влейте Aperol, просекко и содовую. Аккуратно перемешайте и украсьте апельсином.",
  },
  {
    name: "Margarita",
    type: ["кислый", "цитрусовый", "яркий"],
    glass: "Маргарита",
    ingredients: [
      { name: "Текила blanco", amount: "50 мл" },
      { name: "Трипл-сек", amount: "20 мл" },
      { name: "Сок лайма", amount: "25 мл" },
      { name: "Соль для края", amount: "3 г" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Подготовьте соленый край. Встряхните текилу, трипл-сек и сок лайма со льдом и процедите в охлажденный бокал.",
  },
  {
    name: "Cosmopolitan",
    type: ["кисло-сладкий", "ягодный", "элегантный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Водка цитрон", amount: "40 мл" },
      { name: "Трипл-сек", amount: "15 мл" },
      { name: "Клюквенный сок", amount: "30 мл" },
      { name: "Сок лайма", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Встряхните ингредиенты со льдом и процедите в охлажденный коктейльный бокал.",
  },
  {
    name: "Daiquiri",
    type: ["кислый", "сухой", "классический"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "60 мл" },
      { name: "Сок лайма", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Соедините ингредиенты в шейкере со льдом, энергично встряхните и процедите в охлажденный бокал.",
  },
  {
    name: "Old Fashioned",
    type: ["крепкий", "сухой", "пряный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Бурбон", amount: "50 мл" },
      { name: "Сахарный сироп", amount: "10 мл" },
      { name: "Ангостура биттер", amount: "2 деша" },
      { name: "Апельсиновая цедра", amount: "1 шт" },
      { name: "Лед крупный", amount: "1 куб" },
    ],
    method:
      "Перемешайте бурбон, сироп и биттер со льдом. Перелейте в олд-фэшн на крупный куб и выразите масла цедры.",
  },
  {
    name: "Mai Tai",
    type: ["тропический", "яркий", "кисло-сладкий"],
    glass: "Рокс",
    ingredients: [
      { name: "Светлый ром", amount: "30 мл" },
      { name: "Темный ром", amount: "30 мл" },
      { name: "Апельсиновый ликер", amount: "15 мл" },
      { name: "Оргеат", amount: "15 мл" },
      { name: "Сок лайма", amount: "25 мл" },
      { name: "Лед дробленый", amount: "160 г" },
    ],
    method:
      "Встряхните все ингредиенты кроме темного рома со льдом. Перелейте в рокс и аккуратно добавьте темный ром сверху.",
  },
  {
    name: "Gin Tonic",
    type: ["легкий", "сухой", "освежающий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Тоник", amount: "150 мл" },
      { name: "Лайм", amount: "20 г" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Наполните хайбол льдом, добавьте джин и охлажденный тоник. Осторожно перемешайте и украсьте лаймом.",
  },
  {
    name: "Blue Lagoon",
    type: ["сладкий", "цитрусовый", "яркий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "50 мл" },
      { name: "Blue Curacao", amount: "20 мл" },
      { name: "Лимонад", amount: "120 мл" },
      { name: "Лимонный сок", amount: "10 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Влейте ингредиенты в хайбол со льдом, слегка перемешайте и украсьте лимоном.",
  },
  {
    name: "Bloody Mary",
    type: ["пряный", "солоноватый", "пикантный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "50 мл" },
      { name: "Томатный сок", amount: "120 мл" },
      { name: "Лимонный сок", amount: "15 мл" },
      { name: "Вустерширский соус", amount: "2 деша" },
      { name: "Табаско", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Смешайте ингредиенты аккуратно, без сильного встряхивания. Перелейте в бокал со льдом и украсьте сельдереем.",
  },
  {
    name: "Sex on the Beach",
    type: ["сладкий", "фруктовый", "яркий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Персиковый ликер", amount: "20 мл" },
      { name: "Апельсиновый сок", amount: "50 мл" },
      { name: "Клюквенный сок", amount: "50 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Наполните хайбол льдом, добавьте ингредиенты и аккуратно перемешайте.",
  },
  {
    name: "Tequila Sunrise",
    type: ["сладкий", "цитрусовый", "эффектный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Текила blanco", amount: "50 мл" },
      { name: "Апельсиновый сок", amount: "100 мл" },
      { name: "Гренадин", amount: "15 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Влейте текилу и сок в бокал со льдом, затем медленно добавьте гренадин для градиента.",
  },
  {
    name: "Manhattan",
    type: ["крепкий", "пряный", "классический"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Ржаной виски", amount: "50 мл" },
      { name: "Красный вермут", amount: "20 мл" },
      { name: "Ангостура биттер", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Перемешайте со льдом в смесительном стакане и процедите в охлажденный коктейльный бокал.",
  },
  {
    name: "Moscow Mule",
    type: ["освежающий", "пряный", "цитрусовый"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "50 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Имбирное пиво", amount: "120 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Наполните бокал льдом, влейте водку и сок лайма, долейте имбирное пиво и перемешайте.",
  },
  {
    name: "Cuba Libre",
    type: ["легкий", "сладковатый", "освежающий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Белый ром", amount: "50 мл" },
      { name: "Кола", amount: "120 мл" },
      { name: "Сок лайма", amount: "10 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Соедините ром, лайм и колу в хайболе со льдом, перемешайте и подавайте с долькой лайма.",
  },
  {
    name: "Caipirinha",
    type: ["кислый", "свежий", "тростниковый"],
    glass: "Рокс",
    ingredients: [
      { name: "Кашаса", amount: "50 мл" },
      { name: "Лайм", amount: "30 г" },
      { name: "Тростниковый сахар", amount: "2 ч. л." },
      { name: "Лед дробленый", amount: "160 г" },
    ],
    method:
      "Подавите лайм с сахаром, добавьте дробленый лед и кашасу, затем перемешайте.",
  },
  {
    name: "Long Island Iced Tea",
    type: ["крепкий", "цитрусовый", "яркий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "15 мл" },
      { name: "Джин", amount: "15 мл" },
      { name: "Белый ром", amount: "15 мл" },
      { name: "Текила blanco", amount: "15 мл" },
      { name: "Трипл-сек", amount: "15 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Кола", amount: "40 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Встряхните все кроме колы, перелейте в бокал со льдом и долейте колу.",
  },
  {
    name: "Tom Collins",
    type: ["освежающий", "цитрусовый", "игристый"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Содовая", amount: "80 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Соедините джин, сок и сироп со льдом, долейте содовую и аккуратно перемешайте.",
  },
  {
    name: "Espresso Martini",
    type: ["крепкий", "кофейный", "сладковатый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Кофейный ликер", amount: "20 мл" },
      { name: "Эспрессо", amount: "30 мл" },
      { name: "Сахарный сироп", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Встряхните все ингредиенты до плотной пены и процедите в охлажденный коктейльный бокал.",
  },
  {
    name: "White Russian",
    type: ["сливочный", "сладкий", "мягкий"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Кофейный ликер", amount: "20 мл" },
      { name: "Сливки", amount: "30 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Влейте ингредиенты в олд-фэшн со льдом и слегка перемешайте.",
  },
  {
    name: "French 75",
    type: ["игристый", "сухой", "элегантный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "30 мл" },
      { name: "Лимонный сок", amount: "15 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Игристое вино", amount: "60 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method:
      "Встряхните джин, лимонный сок и сироп, затем долейте игристое вино в бокал.",
  },
  {
    name: "Paloma",
    type: ["цитрусовый", "освежающий", "легкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Текила blanco", amount: "50 мл" },
      { name: "Грейпфрутовый сок", amount: "60 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Содовая", amount: "60 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method:
      "Наполните хайбол льдом, соедините ингредиенты и аккуратно перемешайте.",
  },
  {
    name: "Black Russian",
    type: ["крепкий", "кофейный", "сухой"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Водка", amount: "50 мл" },
      { name: "Кофейный ликер", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Смешайте в олд-фэшн со льдом и коротко перемешайте.",
  },
  {
    name: "Sea Breeze",
    type: ["ягодный", "кисло-свежий", "легкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Клюквенный сок", amount: "90 мл" },
      { name: "Грейпфрутовый сок", amount: "45 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Bellini",
    type: ["игристый", "фруктовый", "легкий"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Просекко", amount: "100 мл" },
      { name: "Персиковое пюре", amount: "50 мл" },
    ],
    method: "Налейте пюре в бокал и аккуратно долейте просекко.",
  },
  {
    name: "Kir Royale",
    type: ["игристый", "ягодный", "элегантный"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Игристое вино", amount: "90 мл" },
      { name: "Черносмородиновый ликер", amount: "10 мл" },
    ],
    method: "Налейте ликер в бокал и долейте игристое вино.",
  },
  {
    name: "Mint Julep",
    type: ["освежающий", "мятный", "крепкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Бурбон", amount: "60 мл" },
      { name: "Сахарный сироп", amount: "10 мл" },
      { name: "Листья мяты", amount: "10 г" },
      { name: "Лед дробленый", amount: "180 г" },
    ],
    method: "Слегка прижмите мяту, добавьте бурбон и сироп, наполните бокал дробленым льдом.",
  },
  {
    name: "Dark 'n' Stormy",
    type: ["пряный", "темный", "освежающий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Темный ром", amount: "50 мл" },
      { name: "Имбирное пиво", amount: "120 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Соберите в бокале со льдом, ром можно влить сверху для красивого слоя.",
  },
  {
    name: "Boulevardier",
    type: ["горький", "виски", "крепкий"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Бурбон", amount: "30 мл" },
      { name: "Кампари", amount: "30 мл" },
      { name: "Красный вермут", amount: "30 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и подавайте на крупном кубе.",
  },
  {
    name: "Sidecar",
    type: ["кислый", "коньячный", "сухой"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Коньяк", amount: "50 мл" },
      { name: "Трипл-сек", amount: "20 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите в охлажденный бокал.",
  },
  {
    name: "Vesper",
    type: ["сухой", "крепкий", "цитрусовый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Водка", amount: "15 мл" },
      { name: "Lillet Blanc", amount: "7.5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Хорошо встряхните со льдом и процедите. Украсьте длинной цедрой лимона.",
  },
  {
    name: "French Martini",
    type: ["ягодный", "фруктовый", "мягкий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Водка", amount: "45 мл" },
      { name: "Малиновый ликер", amount: "15 мл" },
      { name: "Ананасовый сок", amount: "45 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом до пены и процедите.",
  },
  {
    name: "Paper Plane",
    type: ["горьковато-кислый", "яркий", "современный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Бурбон", amount: "22.5 мл" },
      { name: "Aperol", amount: "22.5 мл" },
      { name: "Amaro Nonino", amount: "22.5 мл" },
      { name: "Лимонный сок", amount: "22.5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните все ингредиенты со льдом и процедите.",
  },
  {
    name: "Penicillin",
    type: ["дымный", "имбирный", "кислый"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Шотландский виски", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Медовый сироп", amount: "20 мл" },
      { name: "Имбирный сироп", amount: "10 мл" },
      { name: "Торфяной виски", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните все кроме торфяного виски, процедите на лед и добавьте дымный виски сверху.",
  },
  {
    name: "Aviation",
    type: ["цветочный", "сухой", "элегантный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Мараскино", amount: "15 мл" },
      { name: "Лимонный сок", amount: "15 мл" },
      { name: "Фиалковый ликер", amount: "5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите в охлажденный бокал.",
  },
  {
    name: "Clover Club",
    type: ["ягодный", "пенный", "кислый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Малиновый сироп", amount: "15 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Яичный белок", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Сделайте сухое встряхивание, затем со льдом, после чего процедите.",
  },
  {
    name: "Bee's Knees",
    type: ["медовый", "цитрусовый", "легкий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Медовый сироп", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните все ингредиенты со льдом и процедите.",
  },
  {
    name: "Corpse Reviver No. 2",
    type: ["цитрусовый", "сухой", "сложный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "22.5 мл" },
      { name: "Cointreau", amount: "22.5 мл" },
      { name: "Lillet Blanc", amount: "22.5 мл" },
      { name: "Лимонный сок", amount: "22.5 мл" },
      { name: "Абсент", amount: "1 спрей" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Ополосните бокал абсентом, встряхните основные ингредиенты со льдом и процедите.",
  },
  {
    name: "Sazerac",
    type: ["анисовый", "крепкий", "пряный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Ржаной виски", amount: "50 мл" },
      { name: "Сахар", amount: "1 кубик" },
      { name: "Peychaud's Bitters", amount: "3 деша" },
      { name: "Абсент", amount: "1 спрей" },
    ],
    method: "Ополосните охлажденный бокал абсентом, смешайте виски, сахар и биттер и перелейте в бокал.",
  },
  {
    name: "Ramos Gin Fizz",
    type: ["сливочный", "цитрусовый", "воздушный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Лимонный сок", amount: "15 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Сливки", amount: "30 мл" },
      { name: "Яичный белок", amount: "20 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Апельсиновая вода", amount: "2 деша" },
      { name: "Содовая", amount: "30 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Очень долго встряхивайте все кроме содовой, затем процедите и аккуратно долейте содовую.",
  },
  {
    name: "Southside",
    type: ["мятный", "кислый", "освежающий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Мята", amount: "8 г" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Легко хлопните мяту, встряхните с остальными ингредиентами и процедите.",
  },
  {
    name: "Last Word",
    type: ["травяной", "кислый", "балансный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "22.5 мл" },
      { name: "Зеленый шартрез", amount: "22.5 мл" },
      { name: "Мараскино", amount: "22.5 мл" },
      { name: "Сок лайма", amount: "22.5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "Martinez",
    type: ["ботанический", "мягкий", "предшественник мартини"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Красный вермут", amount: "45 мл" },
      { name: "Мараскино", amount: "5 мл" },
      { name: "Ангостура биттер", amount: "1 деш" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и процедите.",
  },
  {
    name: "Dirty Martini",
    type: ["солоноватый", "сухой", "крепкий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "60 мл" },
      { name: "Сухой вермут", amount: "10 мл" },
      { name: "Оливковый рассол", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Хорошо перемешайте или встряхните со льдом и процедите. Украсьте оливками.",
  },
  {
    name: "Dry Martini",
    type: ["сухой", "крепкий", "классический"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "60 мл" },
      { name: "Сухой вермут", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте в смесительном стакане и процедите в очень холодный бокал.",
  },
  {
    name: "Pornstar Martini",
    type: ["ванильный", "фруктовый", "яркий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Ванильная водка", amount: "40 мл" },
      { name: "Маракуйя пюре", amount: "40 мл" },
      { name: "Ликер маракуйя", amount: "20 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Ванильный сироп", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните ингредиенты со льдом и процедите. Подавайте с маленьким шотом игристого по желанию.",
  },
  {
    name: "Bramble",
    type: ["ягодный", "кислый", "джиновый"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "12.5 мл" },
      { name: "Ежевичный ликер", amount: "15 мл" },
      { name: "Лед дробленый", amount: "160 г" },
    ],
    method: "Соберите базу на дробленом льду, сверху влейте ликер и украсьте ягодами.",
  },
  {
    name: "Rusty Nail",
    type: ["медовый", "виски", "мягкий"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Шотландский виски", amount: "45 мл" },
      { name: "Drambuie", amount: "25 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Rob Roy",
    type: ["виски", "вермутовый", "классический"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Шотландский виски", amount: "50 мл" },
      { name: "Красный вермут", amount: "20 мл" },
      { name: "Ангостура биттер", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте в смесительном стакане и процедите.",
  },
  {
    name: "Godfather",
    type: ["миндальный", "виски", "мягкий"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Шотландский виски", amount: "45 мл" },
      { name: "Амаретто", amount: "25 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Соберите в бокале со льдом и аккуратно перемешайте.",
  },
  {
    name: "Godmother",
    type: ["миндальный", "водочный", "мягкий"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Водка", amount: "45 мл" },
      { name: "Амаретто", amount: "25 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Amaretto Sour",
    type: ["миндальный", "кислый", "пенный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Амаретто", amount: "45 мл" },
      { name: "Бурбон", amount: "15 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "10 мл" },
      { name: "Яичный белок", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Сухое встряхивание, затем со льдом. Процедите на лед.",
  },
  {
    name: "Pisco Sour",
    type: ["виноградный", "кислый", "пенный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Писко", amount: "60 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Яичный белок", amount: "20 мл" },
      { name: "Ангостура биттер", amount: "2 капли" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Сделайте сухое встряхивание, затем со льдом, процедите и капните биттер сверху.",
  },
  {
    name: "El Presidente",
    type: ["ромовый", "сухой", "элегантный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "45 мл" },
      { name: "Сухой вермут", amount: "25 мл" },
      { name: "Апельсиновый ликер", amount: "10 мл" },
      { name: "Гренадин", amount: "5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и процедите.",
  },
  {
    name: "Hemingway Daiquiri",
    type: ["сухой", "грейпфрутовый", "ромовый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "60 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Грейпфрутовый сок", amount: "15 мл" },
      { name: "Мараскино", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите в охлажденный бокал.",
  },
  {
    name: "Jungle Bird",
    type: ["горьковато-тропический", "ромовый", "яркий"],
    glass: "Рокс",
    ingredients: [
      { name: "Темный ром", amount: "45 мл" },
      { name: "Кампари", amount: "22.5 мл" },
      { name: "Ананасовый сок", amount: "45 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Встряхните со льдом и перелейте на свежий лед.",
  },
  {
    name: "Zombie",
    type: ["сильный", "тропический", "сложный"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Светлый ром", amount: "30 мл" },
      { name: "Темный ром", amount: "30 мл" },
      { name: "Сверхкрепкий ром", amount: "15 мл" },
      { name: "Ананасовый сок", amount: "45 мл" },
      { name: "Апельсиновый сок", amount: "20 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Гренадин", amount: "10 мл" },
      { name: "Лед дробленый", amount: "180 г" },
    ],
    method: "Встряхните и перелейте на дробленый лед. Украсьте мятой и фруктами.",
  },
  {
    name: "Singapore Sling",
    type: ["фруктовый", "травяной", "длинный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "30 мл" },
      { name: "Cherry Heering", amount: "15 мл" },
      { name: "Бенедиктин", amount: "7.5 мл" },
      { name: "Трипл-сек", amount: "7.5 мл" },
      { name: "Ананасовый сок", amount: "120 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Гренадин", amount: "10 мл" },
      { name: "Ангостура биттер", amount: "1 деш" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Встряхните и подавайте на льду в высоком бокале.",
  },
  {
    name: "Planter's Punch",
    type: ["ромовый", "фруктовый", "яркий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Темный ром", amount: "50 мл" },
      { name: "Апельсиновый сок", amount: "35 мл" },
      { name: "Ананасовый сок", amount: "35 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Гренадин", amount: "10 мл" },
      { name: "Ангостура биттер", amount: "2 деша" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Встряхните и подавайте в высоком бокале со льдом.",
  },
  {
    name: "Rum Punch",
    type: ["тропический", "ромовый", "сладкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Темный ром", amount: "45 мл" },
      { name: "Апельсиновый сок", amount: "45 мл" },
      { name: "Ананасовый сок", amount: "45 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Гренадин", amount: "10 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Соберите или встряхните со льдом и подавайте в высоком бокале.",
  },
  {
    name: "Painkiller",
    type: ["сливочный", "тропический", "ромовый"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Темный ром", amount: "50 мл" },
      { name: "Ананасовый сок", amount: "90 мл" },
      { name: "Апельсиновый сок", amount: "30 мл" },
      { name: "Кокосовые сливки", amount: "30 мл" },
      { name: "Лед", amount: "160 г" },
    ],
    method: "Встряхните и подавайте на дробленом льду, посыпав мускатным орехом.",
  },
  {
    name: "Hurricane",
    type: ["тропический", "ромовый", "кисло-сладкий"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Светлый ром", amount: "40 мл" },
      { name: "Темный ром", amount: "40 мл" },
      { name: "Маракуйя пюре", amount: "40 мл" },
      { name: "Апельсиновый сок", amount: "40 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Гренадин", amount: "10 мл" },
      { name: "Лед", amount: "160 г" },
    ],
    method: "Встряхните и подавайте в большом бокале со льдом.",
  },
  {
    name: "Scorpion",
    type: ["тропический", "цитрусовый", "пунш"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Ром", amount: "30 мл" },
      { name: "Коньяк", amount: "30 мл" },
      { name: "Оргеат", amount: "15 мл" },
      { name: "Апельсиновый сок", amount: "60 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Лед", amount: "160 г" },
    ],
    method: "Встряхните с большим количеством льда и подавайте как тропический сауэр.",
  },
  {
    name: "Hotel Nacional",
    type: ["ромовый", "абрикосовый", "цитрусовый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "45 мл" },
      { name: "Абрикосовый ликер", amount: "15 мл" },
      { name: "Ананасовый сок", amount: "30 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Сахарный сироп", amount: "5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните и процедите в коктейльный бокал.",
  },
  {
    name: "Between the Sheets",
    type: ["цитрусовый", "крепкий", "коньячно-ромовый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "30 мл" },
      { name: "Коньяк", amount: "30 мл" },
      { name: "Трипл-сек", amount: "30 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "French Connection",
    type: ["коньячный", "миндальный", "мягкий"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Коньяк", amount: "35 мл" },
      { name: "Амаретто", amount: "35 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Stinger",
    type: ["мятный", "коньячный", "десертный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Коньяк", amount: "50 мл" },
      { name: "Белый мятный ликер", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и подавайте в низком бокале.",
  },
  {
    name: "Bamboo",
    type: ["легкий", "сухой", "аперитивный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Сухой вермут", amount: "45 мл" },
      { name: "Херес фино", amount: "45 мл" },
      { name: "Апельсиновый биттер", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и процедите.",
  },
  {
    name: "Sherry Cobbler",
    type: ["винный", "цитрусовый", "свежий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Херес", amount: "90 мл" },
      { name: "Сахарный сироп", amount: "10 мл" },
      { name: "Апельсин", amount: "20 г" },
      { name: "Лед дробленый", amount: "180 г" },
    ],
    method: "Соберите на дробленом льду и украсьте сезонными фруктами.",
  },
  {
    name: "Adonis",
    type: ["вермутовый", "винный", "легкий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Херес", amount: "45 мл" },
      { name: "Красный вермут", amount: "45 мл" },
      { name: "Апельсиновый биттер", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и процедите.",
  },
  {
    name: "Americano",
    type: ["горьковатый", "легкий", "аперитивный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Кампари", amount: "30 мл" },
      { name: "Красный вермут", amount: "30 мл" },
      { name: "Содовая", amount: "60 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и аккуратно долейте содовую.",
  },
  {
    name: "Garibaldi",
    type: ["горько-апельсиновый", "пенный", "легкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Кампари", amount: "45 мл" },
      { name: "Апельсиновый сок", amount: "90 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом, лучше использовать хорошо аэроированный сок.",
  },
  {
    name: "Spritz Veneziano",
    type: ["игристый", "аперитивный", "легкий"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Aperol", amount: "60 мл" },
      { name: "Просекко", amount: "90 мл" },
      { name: "Содовая", amount: "30 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в большом винном бокале со льдом.",
  },
  {
    name: "Campari Tonic",
    type: ["горький", "освежающий", "аперитивный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Кампари", amount: "50 мл" },
      { name: "Тоник", amount: "120 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Соберите в высоком бокале со льдом.",
  },
  {
    name: "Fitzgerald",
    type: ["кислый", "джиновый", "биттерный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Ангостура биттер", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите на свежий лед.",
  },
  {
    name: "Gin Fizz",
    type: ["цитрусовый", "игристый", "легкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Содовая", amount: "60 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Встряхните базу, процедите в бокал и долейте содовую.",
  },
  {
    name: "Vodka Collins",
    type: ["цитрусовый", "легкий", "освежающий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Содовая", amount: "80 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Соберите по принципу Collins и аккуратно перемешайте.",
  },
  {
    name: "John Collins",
    type: ["джиновый", "цитрусовый", "длинный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Содовая", amount: "80 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Соберите в высоком бокале со льдом и долейте содовую.",
  },
  {
    name: "Caipiroska",
    type: ["кислый", "лаймовый", "водочный"],
    glass: "Рокс",
    ingredients: [
      { name: "Водка", amount: "50 мл" },
      { name: "Лайм", amount: "30 г" },
      { name: "Тростниковый сахар", amount: "2 ч. л." },
      { name: "Лед дробленый", amount: "160 г" },
    ],
    method: "Повторяет каипиринью, но вместо кашасы используется водка.",
  },
  {
    name: "Batida",
    type: ["кремовый", "тропический", "кашаса"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Кашаса", amount: "50 мл" },
      { name: "Кокосовое молоко", amount: "50 мл" },
      { name: "Ананасовый сок", amount: "50 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Пробейте в блендере до мягкой однородной текстуры.",
  },
  {
    name: "Irish Coffee",
    type: ["кофейный", "горячий", "виски"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Ирландский виски", amount: "40 мл" },
      { name: "Горячий кофе", amount: "90 мл" },
      { name: "Сахар", amount: "10 г" },
      { name: "Сливки", amount: "30 мл" },
    ],
    method: "Растворите сахар в горячем кофе, добавьте виски и аккуратно положите сливки сверху.",
  },
  {
    name: "Hot Toddy",
    type: ["горячий", "пряный", "медовый"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Виски", amount: "45 мл" },
      { name: "Горячая вода", amount: "90 мл" },
      { name: "Мед", amount: "15 мл" },
      { name: "Лимон", amount: "1 долька" },
    ],
    method: "Смешайте мед с горячей водой, добавьте виски и лимон.",
  },
  {
    name: "Hot Buttered Rum",
    type: ["горячий", "ромовый", "сливочный"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Темный ром", amount: "45 мл" },
      { name: "Горячая вода", amount: "90 мл" },
      { name: "Сливочное масло", amount: "10 г" },
      { name: "Коричневый сахар", amount: "10 г" },
      { name: "Корица", amount: "1 щепотка" },
    ],
    method: "Смешайте сахар и масло, добавьте ром и горячую воду, размешайте до растворения.",
  },
  {
    name: "Mimosa",
    type: ["игристый", "цитрусовый", "легкий"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Игристое вино", amount: "75 мл" },
      { name: "Апельсиновый сок", amount: "75 мл" },
    ],
    method: "Соедините охлажденные ингредиенты непосредственно в бокале.",
  },
  {
    name: "Rossini",
    type: ["игристый", "ягодный", "легкий"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Игристое вино", amount: "90 мл" },
      { name: "Клубничное пюре", amount: "45 мл" },
    ],
    method: "Добавьте пюре, затем аккуратно долейте игристое.",
  },
  {
    name: "Tinto de Verano",
    type: ["винный", "легкий", "летний"],
    glass: "Хайбол",
    ingredients: [
      { name: "Красное вино", amount: "90 мл" },
      { name: "Лимонад", amount: "90 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и легко перемешайте.",
  },
  {
    name: "Kalimotxo",
    type: ["винный", "сладковатый", "простой"],
    glass: "Хайбол",
    ingredients: [
      { name: "Красное вино", amount: "90 мл" },
      { name: "Кола", amount: "90 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Screwdriver",
    type: ["цитрусовый", "простой", "сочный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "50 мл" },
      { name: "Апельсиновый сок", amount: "120 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Harvey Wallbanger",
    type: ["цитрусовый", "ванильный", "сладковатый"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "45 мл" },
      { name: "Апельсиновый сок", amount: "100 мл" },
      { name: "Galliano", amount: "15 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите базу в бокале, затем аккуратно добавьте Galliano сверху.",
  },
  {
    name: "Salty Dog",
    type: ["грейпфрутовый", "солоноватый", "свежий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Грейпфрутовый сок", amount: "100 мл" },
      { name: "Соль для края", amount: "3 г" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Подготовьте соленый край, затем соберите напиток в бокале со льдом.",
  },
  {
    name: "Greyhound",
    type: ["грейпфрутовый", "сухой", "освежающий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Грейпфрутовый сок", amount: "100 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Cape Codder",
    type: ["ягодный", "легкий", "освежающий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "45 мл" },
      { name: "Клюквенный сок", amount: "120 мл" },
      { name: "Лайм", amount: "1 долька" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и слегка перемешайте.",
  },
  {
    name: "Bay Breeze",
    type: ["тропический", "ягодный", "легкий"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Клюквенный сок", amount: "60 мл" },
      { name: "Ананасовый сок", amount: "60 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом.",
  },
  {
    name: "Madras",
    type: ["ягодный", "цитрусовый", "сочный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Клюквенный сок", amount: "60 мл" },
      { name: "Апельсиновый сок", amount: "60 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соберите в бокале со льдом и перемешайте.",
  },
  {
    name: "Lemon Drop",
    type: ["кисло-сладкий", "цитрусовый", "водочный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Водка", amount: "45 мл" },
      { name: "Трипл-сек", amount: "15 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Сахарный сироп", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите в бокал, можно с сахарным краем.",
  },
  {
    name: "Appletini",
    type: ["яблочный", "сладковатый", "яркий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Яблочный ликер", amount: "20 мл" },
      { name: "Лимонный сок", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "Chocolate Martini",
    type: ["десертный", "шоколадный", "сладкий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Водка", amount: "40 мл" },
      { name: "Шоколадный ликер", amount: "25 мл" },
      { name: "Сливки", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом до охлаждения и процедите.",
  },
  {
    name: "Grasshopper",
    type: ["мятный", "сливочный", "десертный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Зеленый мятный ликер", amount: "25 мл" },
      { name: "Какао ликер", amount: "25 мл" },
      { name: "Сливки", amount: "25 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "Alexander",
    type: ["сливочный", "коньячный", "десертный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Коньяк", amount: "30 мл" },
      { name: "Какао ликер", amount: "30 мл" },
      { name: "Сливки", amount: "30 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и украсьте мускатным орехом.",
  },
  {
    name: "Brandy Crusta",
    type: ["коньячный", "цитрусовый", "классический"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Коньяк", amount: "50 мл" },
      { name: "Мараскино", amount: "10 мл" },
      { name: "Трипл-сек", amount: "10 мл" },
      { name: "Лимонный сок", amount: "15 мл" },
      { name: "Ангостура биттер", amount: "1 деш" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните и подавайте в бокале с сахарным краем и длинной цедрой.",
  },
  {
    name: "Champagne Cocktail",
    type: ["игристый", "биттерный", "элегантный"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Игристое вино", amount: "90 мл" },
      { name: "Сахарный кубик", amount: "1 шт" },
      { name: "Ангостура биттер", amount: "3 деша" },
    ],
    method: "Положите сахарный кубик с биттером в бокал и долейте игристое.",
  },
  {
    name: "Blood and Sand",
    type: ["виски", "апельсиновый", "сложный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Шотландский виски", amount: "22.5 мл" },
      { name: "Красный вермут", amount: "22.5 мл" },
      { name: "Cherry Heering", amount: "22.5 мл" },
      { name: "Апельсиновый сок", amount: "22.5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "Monkey Gland",
    type: ["цитрусовый", "джиновый", "ретро"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "50 мл" },
      { name: "Апельсиновый сок", amount: "25 мл" },
      { name: "Гренадин", amount: "5 мл" },
      { name: "Абсент", amount: "1 спрей" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Ополосните бокал абсентом, встряхните базу и процедите.",
  },
  {
    name: "Casino",
    type: ["сухой", "цитрусовый", "джиновый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "40 мл" },
      { name: "Мараскино", amount: "10 мл" },
      { name: "Лимонный сок", amount: "10 мл" },
      { name: "Апельсиновый биттер", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "Tuxedo",
    type: ["сухой", "ароматный", "крепкий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Сухой вермут", amount: "30 мл" },
      { name: "Мараскино", amount: "5 мл" },
      { name: "Абсент", amount: "1 спрей" },
      { name: "Апельсиновый биттер", amount: "2 деша" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и процедите.",
  },
  {
    name: "Bijou",
    type: ["травяной", "сложный", "крепкий"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "30 мл" },
      { name: "Красный вермут", amount: "30 мл" },
      { name: "Зеленый шартрез", amount: "30 мл" },
      { name: "Апельсиновый биттер", amount: "1 деш" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и процедите.",
  },
  {
    name: "Martini 50/50",
    type: ["мягкий", "вермутовый", "сухой"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "35 мл" },
      { name: "Сухой вермут", amount: "35 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте в очень холодном смесительном стакане и процедите.",
  },
  {
    name: "Orange Blossom",
    type: ["апельсиновый", "джиновый", "сочный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Апельсиновый сок", amount: "45 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "Ward Eight",
    type: ["виски", "цитрусовый", "гранатовый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Ржаной виски", amount: "50 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Апельсиновый сок", amount: "20 мл" },
      { name: "Гренадин", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните и процедите в охлажденный бокал.",
  },
  {
    name: "New York Sour",
    type: ["кислый", "винный", "виски"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Бурбон", amount: "50 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "20 мл" },
      { name: "Красное вино", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните базу и процедите на лед, затем аккуратно добавьте вино сверху.",
  },
  {
    name: "Gold Rush",
    type: ["медовый", "бурбон", "кислый"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Бурбон", amount: "60 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Медовый сироп", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите на свежий лед.",
  },
  {
    name: "Kentucky Mule",
    type: ["имбирный", "бурбон", "длинный"],
    glass: "Хайбол",
    ingredients: [
      { name: "Бурбон", amount: "50 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Имбирное пиво", amount: "120 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Соберите в бокале со льдом и аккуратно перемешайте.",
  },
  {
    name: "Boulevadier White",
    type: ["мягкий", "биттерный", "современный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Бурбон", amount: "30 мл" },
      { name: "Suze", amount: "30 мл" },
      { name: "Blanc vermouth", amount: "30 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте со льдом и подавайте на крупном кубе.",
  },
  {
    name: "Tommy's Margarita",
    type: ["агавовый", "лаймовый", "чистый"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Текила blanco", amount: "60 мл" },
      { name: "Сок лайма", amount: "30 мл" },
      { name: "Сироп агавы", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите на свежий лед.",
  },
  {
    name: "Mezcal Margarita",
    type: ["дымный", "кислый", "агавовый"],
    glass: "Маргарита",
    ingredients: [
      { name: "Мескаль", amount: "50 мл" },
      { name: "Трипл-сек", amount: "20 мл" },
      { name: "Сок лайма", amount: "25 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите в охлажденный бокал.",
  },
  {
    name: "Naked and Famous",
    type: ["дымный", "горьковатый", "балансный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Мескаль", amount: "22.5 мл" },
      { name: "Yellow Chartreuse", amount: "22.5 мл" },
      { name: "Aperol", amount: "22.5 мл" },
      { name: "Сок лайма", amount: "22.5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните все ингредиенты со льдом и процедите.",
  },
  {
    name: "Division Bell",
    type: ["дымный", "грейпфрутовый", "современный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Мескаль", amount: "30 мл" },
      { name: "Aperol", amount: "22.5 мл" },
      { name: "Мараскино", amount: "7.5 мл" },
      { name: "Сок лайма", amount: "22.5 мл" },
      { name: "Грейпфрутовый сок", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните и процедите.",
  },
  {
    name: "Mai Tai Royal",
    type: ["тропический", "богатый", "ореховый"],
    glass: "Рокс",
    ingredients: [
      { name: "Старый ром", amount: "45 мл" },
      { name: "Curaçao", amount: "15 мл" },
      { name: "Оргеат", amount: "15 мл" },
      { name: "Сок лайма", amount: "25 мл" },
      { name: "Лед дробленый", amount: "160 г" },
    ],
    method: "Встряхните и вылейте вместе со льдом в рокс.",
  },
  {
    name: "Three Dots and a Dash",
    type: ["ромовый", "тропический", "сложный"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Выдержанный ром", amount: "45 мл" },
      { name: "Светлый ром", amount: "15 мл" },
      { name: "Falernum", amount: "15 мл" },
      { name: "Апельсиновый ликер", amount: "15 мл" },
      { name: "Медовый сироп", amount: "7.5 мл" },
      { name: "Сок лайма", amount: "22.5 мл" },
      { name: "Апельсиновый сок", amount: "15 мл" },
      { name: "Лед дробленый", amount: "170 г" },
    ],
    method: "Встряхните и подавайте на дробленом льду.",
  },
  {
    name: "Saturn",
    type: ["ореховый", "цитрусовый", "джиновый тики"],
    glass: "Харрикейн",
    ingredients: [
      { name: "Джин", amount: "45 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Сироп маракуйя", amount: "15 мл" },
      { name: "Оргеат", amount: "10 мл" },
      { name: "Falernum", amount: "10 мл" },
      { name: "Лед", amount: "150 г" },
    ],
    method: "Встряхните и подавайте как тропический сауэр.",
  },
  {
    name: "Army & Navy",
    type: ["ореховый", "джиновый", "кислый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "60 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Оргеат", amount: "15 мл" },
      { name: "Ангостура биттер", amount: "1 деш" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "White Lady",
    type: ["цитрусовый", "сухой", "джиновый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Джин", amount: "40 мл" },
      { name: "Трипл-сек", amount: "20 мл" },
      { name: "Лимонный сок", amount: "20 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
  {
    name: "Mary Pickford",
    type: ["ромовый", "ананасовый", "ягодный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "45 мл" },
      { name: "Ананасовый сок", amount: "45 мл" },
      { name: "Мараскино", amount: "10 мл" },
      { name: "Гренадин", amount: "5 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните и процедите в охлажденный бокал.",
  },
  {
    name: "Barracuda",
    type: ["игристый", "тропический", "ромовый"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Золотой ром", amount: "45 мл" },
      { name: "Galliano", amount: "15 мл" },
      { name: "Ананасовый сок", amount: "60 мл" },
      { name: "Просекко", amount: "60 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните базу, процедите и долейте игристое.",
  },
  {
    name: "Russian Spring Punch",
    type: ["ягодный", "игристый", "водочный"],
    glass: "Винный бокал",
    ingredients: [
      { name: "Водка", amount: "25 мл" },
      { name: "Crème de cassis", amount: "15 мл" },
      { name: "Лимонный сок", amount: "25 мл" },
      { name: "Сахарный сироп", amount: "10 мл" },
      { name: "Игристое вино", amount: "60 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните базу, процедите и долейте игристое.",
  },
  {
    name: "B52",
    type: ["слоистый", "кофейный", "десертный"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Кофейный ликер", amount: "20 мл" },
      { name: "Baileys", amount: "20 мл" },
      { name: "Трипл-сек", amount: "20 мл" },
    ],
    method: "Аккуратно уложите слои ложкой один на другой.",
  },
  {
    name: "Boulvardier Coffee",
    type: ["кофейный", "горький", "современный"],
    glass: "Олд-фэшн",
    ingredients: [
      { name: "Бурбон", amount: "30 мл" },
      { name: "Кампари", amount: "25 мл" },
      { name: "Кофейный ликер", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Перемешайте в бокале для смешивания и подавайте на льду.",
  },
  {
    name: "Canchanchara",
    type: ["ромовый", "медовый", "лаймовый"],
    glass: "Рокс",
    ingredients: [
      { name: "Белый ром", amount: "50 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Мед", amount: "15 мл" },
      { name: "Содовая", amount: "20 мл" },
      { name: "Лед", amount: "140 г" },
    ],
    method: "Соедините мед и лайм, добавьте ром, лед и немного содовой.",
  },
  {
    name: "Bacardi Cocktail",
    type: ["ромовый", "кисло-сладкий", "классический"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "45 мл" },
      { name: "Сок лайма", amount: "20 мл" },
      { name: "Гренадин", amount: "10 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните и процедите в охлажденный бокал.",
  },
  {
    name: "Yellow Bird",
    type: ["травяной", "цитрусовый", "ромовый"],
    glass: "Коктейльный бокал",
    ingredients: [
      { name: "Белый ром", amount: "30 мл" },
      { name: "Galliano", amount: "15 мл" },
      { name: "Трипл-сек", amount: "15 мл" },
      { name: "Сок лайма", amount: "15 мл" },
      { name: "Лед", amount: "120 г" },
    ],
    method: "Встряхните со льдом и процедите.",
  },
];

const cocktailsData: Cocktail[] = baseCocktails.map((cocktail, index) => ({
  ...cocktail,
  id: index + 1,
  image: imagePool[index % imagePool.length],
}));

const glassIcons = {
  Хайбол: GlassWater,
  "Олд-фэшн": Wine,
  Харрикейн: Martini,
  "Винный бокал": Wine,
  Маргарита: Martini,
  "Коктейльный бокал": Martini,
  Рокс: Wine,
};

const allIngredients = Array.from(
  new Set(cocktailsData.flatMap((cocktail) => cocktail.ingredients.map((item) => item.name)))
).sort((a, b) => a.localeCompare(b, "ru"));

function DetailModal({
  cocktail,
  onClose,
  isDark,
  isFavorite,
  onToggleFavorite,
}: {
  cocktail: Cocktail | null;
  onClose: () => void;
  isDark: boolean;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}) {
  if (!cocktail) return null;
  const GlassIcon = glassIcons[cocktail.glass as keyof typeof glassIcons] || Martini;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className={`relative z-10 max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[32px] border ${
            isDark
              ? "border-white/10 bg-[#0b1020] text-white"
              : "border-fuchsia-200 bg-white text-slate-900"
          } shadow-2xl`}
        >
          <button
            onClick={onClose}
            aria-label="Закрыть окно"
            className={`absolute right-4 top-4 z-20 rounded-full p-2 ${
              isDark ? "bg-black/40 text-white" : "bg-white/80 text-slate-900"
            }`}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid max-h-[90vh] lg:grid-cols-2 overflow-y-auto">
            <div className="relative min-h-[320px] lg:min-h-full">
              <img src={cocktail.image} alt={cocktail.name} className="h-full w-full object-cover" />
              <button
                onClick={() => onToggleFavorite(cocktail.id)}
                aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
                className={`absolute left-4 top-4 rounded-full p-3 backdrop-blur-md transition ${
                  isFavorite ? "bg-pink-500 text-white" : "bg-black/30 text-white hover:bg-black/45"
                }`}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="space-y-6 p-6 lg:p-8">
              <div>
                <h2 className="text-3xl font-black md:text-4xl">{cocktail.name}</h2>
                <div className={`mt-3 flex items-center gap-2 text-sm ${isDark ? "text-white/80" : "text-slate-700"}`}>
                  <GlassIcon className="h-4 w-4" />
                  <span>{cocktail.glass}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {cocktail.type.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className={`${isDark ? "border-pink-400/30 text-pink-200" : "border-fuchsia-300 text-fuchsia-700"}`}
                  >
                    {item}
                  </Badge>
                ))}
              </div>

              <div>
                <h3 className="mb-3 text-lg font-bold">Состав и точные граммовки</h3>
                <div className="grid gap-2">
                  {cocktail.ingredients.map((ingredient) => (
                    <div
                      key={`${cocktail.id}-detail-${ingredient.name}`}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 ${
                        isDark ? "bg-white/5 text-white" : "bg-slate-50 text-slate-900"
                      }`}
                    >
                      <span>{ingredient.name}</span>
                      <span className={`font-semibold ${isDark ? "text-cyan-200" : "text-cyan-700"}`}>
                        {ingredient.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-bold">Подробный способ приготовления</h3>
                <p className={`leading-7 ${isDark ? "text-white/85" : "text-slate-800"}`}>{cocktail.method}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function CocktailRecipesNeonBar() {
  const [theme, setTheme] = useState("dark");
  const [searchName, setSearchName] = useState("");
  const [searchIngredient, setSearchIngredient] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [tab, setTab] = useState("all");
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [ingredientMenuOpen, setIngredientMenuOpen] = useState(false);
  const ingredientMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("bar-theme");
    const savedFavorites = localStorage.getItem("bar-favorites");

    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);

    if (savedFavorites) {
      try {
        const parsed = JSON.parse(savedFavorites);
        if (Array.isArray(parsed)) setFavorites(parsed);
      } catch {
        setFavorites([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bar-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("bar-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!selectedCocktail) {
      document.body.style.overflow = "auto";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCocktail(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCocktail]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ingredientMenuRef.current && !ingredientMenuRef.current.contains(e.target as Node)) {
        setIngredientMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]));
  };

  const filteredCocktails = useMemo(() => {
    const normalizedName = searchName.trim().toLowerCase();
    const normalizedIngredient = searchIngredient.trim().toLowerCase();

    return cocktailsData.filter((cocktail) => {
      const matchesName = normalizedName ? cocktail.name.toLowerCase().includes(normalizedName) : true;
      const matchesIngredient = normalizedIngredient
        ? cocktail.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(normalizedIngredient))
        : true;
      const matchesTab = tab === "favorites" ? favorites.includes(cocktail.id) : true;

      return matchesName && matchesIngredient && matchesTab;
    });
  }, [searchName, searchIngredient, favorites, tab]);

  const isDark = theme === "dark";

  return (
    <div className={`${isDark ? "bg-[#050816] text-white" : "bg-[#f7f7fb] text-slate-900"} min-h-screen transition-colors duration-300`}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute right-10 top-56 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h1
              className="text-3xl font-black uppercase tracking-[0.12em] text-pink-300 md:text-5xl"
              style={{
                textShadow:
                  "0 0 6px rgba(244,114,182,.9), 0 0 16px rgba(244,114,182,.8), 0 0 34px rgba(34,211,238,.45)",
              }}
            >
              neon cocktail atlas
            </h1>
            <p className={`mt-2 text-sm ${isDark ? "text-white/70" : "text-slate-600"}`}>
              Более 120 коктейлей, поиск по названию, ингредиентам и избранному
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={`self-end rounded-2xl border md:self-auto ${
              isDark
                ? "border-pink-400/40 bg-white/5 text-white hover:bg-white/10"
                : "border-pink-400/40 bg-white/80 text-slate-900 hover:bg-white"
            }`}
          >
            {isDark ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
            {isDark ? "Светлая тема" : "Темная тема"}
          </Button>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 grid items-end gap-4 lg:grid-cols-[1.2fr_1fr_auto]">
          <div className="space-y-2">
            <label className={`text-sm ${isDark ? "text-white/80" : "text-slate-700"}`}>Поиск по названию</label>
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${isDark ? "text-white/60" : "text-slate-500"}`} />
              <Input
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="Например, Negroni, Margarita, Mojito"
                className={`h-12 rounded-2xl pl-10 ${
                  isDark
                    ? "border-white/10 bg-white/5 text-white placeholder:text-white/50"
                    : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-500"
                }`}
              />
            </div>
          </div>

          <div className="relative space-y-2" ref={ingredientMenuRef}>
            <label className={`text-sm ${isDark ? "text-white/80" : "text-slate-700"}`}>Фильтр по ингредиенту</label>
            <button
              onClick={() => setIngredientMenuOpen((prev) => !prev)}
              className={`flex h-12 w-full items-center justify-between rounded-2xl border px-4 text-left ${
                isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <span className={searchIngredient ? "" : isDark ? "text-white/50" : "text-slate-500"}>
                {searchIngredient || "Выберите ингредиент из списка"}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform ${ingredientMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {ingredientMenuOpen && (
              <div
                className={`absolute z-30 mt-2 max-h-72 w-full overflow-y-auto rounded-2xl border p-2 shadow-2xl ${
                  isDark ? "border-white/10 bg-[#0d1324]" : "border-slate-200 bg-white"
                }`}
              >
                <button
                  onClick={() => {
                    setSearchIngredient("");
                    setIngredientMenuOpen(false);
                  }}
                  className={`mb-1 w-full rounded-xl px-3 py-2 text-left text-sm ${
                    isDark ? "text-white hover:bg-white/5" : "text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Все ингредиенты
                </button>
                {allIngredients.map((ingredient) => (
                  <button
                    key={ingredient}
                    onClick={() => {
                      setSearchIngredient(ingredient);
                      setIngredientMenuOpen(false);
                    }}
                    className={`w-full rounded-xl px-3 py-2 text-left text-sm ${
                      searchIngredient === ingredient
                        ? isDark
                          ? "bg-pink-500/20 text-pink-200"
                          : "bg-fuchsia-50 text-fuchsia-700"
                        : isDark
                          ? "text-white hover:bg-white/5"
                          : "text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    {ingredient}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className={`grid grid-cols-2 rounded-2xl ${isDark ? "bg-white/5" : "border border-slate-200 bg-white"}`}>
              <TabsTrigger value="all">Все</TabsTrigger>
              <TabsTrigger value="favorites">Избранное</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge className="rounded-full bg-pink-500 px-4 py-1.5 text-white hover:bg-pink-500">
            Коктейлей: {filteredCocktails.length}
          </Badge>
          <Badge
            variant="outline"
            className={`rounded-full px-4 py-1.5 ${
              isDark ? "border-cyan-400/40 text-cyan-200" : "border-cyan-500/30 text-cyan-700"
            }`}
          >
            В избранном: {favorites.length}
          </Badge>
          <Badge
            variant="outline"
            className={`${isDark ? "border-pink-400/30 text-pink-200" : "border-fuchsia-300 text-fuchsia-700"}`}
          >
            <Sparkles className="mr-1 h-3.5 w-3.5" /> Нажми на карточку для деталей
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCocktails.map((cocktail) => {
            const GlassIcon = glassIcons[cocktail.glass as keyof typeof glassIcons] || Martini;
            const isFavorite = favorites.includes(cocktail.id);

            return (
              <motion.div
                key={cocktail.id}
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
              >
                <Card
                  onClick={() => setSelectedCocktail(cocktail)}
                  className={`h-full cursor-pointer overflow-hidden rounded-[28px] border ${
                    isDark
                      ? "border-white/10 bg-white/5 text-white shadow-[0_0_0_1px_rgba(255,255,255,.02),0_10px_40px_rgba(0,0,0,.35)]"
                      : "border-slate-200 bg-white text-slate-900 shadow-xl shadow-slate-200/50"
                  }`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={cocktail.image}
                      alt={cocktail.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(cocktail.id);
                      }}
                      aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
                      className={`absolute right-4 top-4 rounded-full p-2 backdrop-blur-md transition ${
                        isFavorite ? "bg-pink-500 text-white" : "bg-black/30 text-white hover:bg-black/45"
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className={`text-2xl ${isDark ? "text-white" : "text-slate-900"}`}>
                          {cocktail.name}
                        </CardTitle>
                        <div className={`mt-2 flex items-center gap-2 text-sm ${isDark ? "text-white/80" : "text-slate-700"}`}>
                          <GlassIcon className="h-4 w-4" />
                          <span>{cocktail.glass}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-5">
                    <div className="flex flex-wrap gap-2">
                      {cocktail.type.map((item) => (
                        <Badge
                          key={item}
                          variant="outline"
                          className={`rounded-full ${
                            isDark ? "border-pink-400/30 text-pink-200" : "border-fuchsia-300 text-fuchsia-700"
                          }`}
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>

                    <div>
                      <h3 className={`mb-2 font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                        Состав и точные граммовки
                      </h3>
                      <div className="grid gap-2">
                        {cocktail.ingredients.slice(0, 4).map((ingredient) => (
                          <div
                            key={`${cocktail.id}-${ingredient.name}`}
                            className={`flex items-center justify-between rounded-2xl px-3 py-2 ${
                              isDark ? "bg-white/5 text-white" : "bg-slate-50 text-slate-900"
                            }`}
                          >
                            <span>{ingredient.name}</span>
                            <span className={`font-medium ${isDark ? "text-cyan-200" : "text-cyan-700"}`}>
                              {ingredient.amount}
                            </span>
                          </div>
                        ))}
                        {cocktail.ingredients.length > 4 && (
                          <div className={`text-sm ${isDark ? "text-white/70" : "text-slate-600"}`}>
                            + еще {cocktail.ingredients.length - 4} ингредиента
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className={`mb-2 font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                        Подробный способ приготовления
                      </h3>
                      <p className={`text-sm leading-7 ${isDark ? "text-white/85" : "text-slate-800"}`}>
                        {cocktail.method.length > 140 ? `${cocktail.method.slice(0, 140)}...` : cocktail.method}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {filteredCocktails.length === 0 && (
          <div
            className={`mt-12 rounded-[28px] border p-10 text-center ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h3 className="text-2xl font-bold">Ничего не найдено</h3>
            <p className={`mt-2 ${isDark ? "text-white/80" : "text-slate-700"}`}>
              Попробуйте изменить запрос по названию, ингредиенту или открыть вкладку «Все».
            </p>
          </div>
        )}
      </main>

      <DetailModal
        cocktail={selectedCocktail}
        onClose={() => setSelectedCocktail(null)}
        isDark={isDark}
        isFavorite={selectedCocktail ? favorites.includes(selectedCocktail.id) : false}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}
