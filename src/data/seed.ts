import type {
  CargoOffer,
  Category,
  Dish,
  HistoryItem,
  IntercityTrip,
  Notice,
  Partner,
  Place,
  Product,
  Restaurant,
  SavedPlace,
  Tariff,
} from '../domain/types'

export const places: Place[] = [
  { id: 'mall', title: 'Toshkent City Mall', subtitle: 'Furqat koʻchasi, 5', km: '4,2 km' },
  { id: 'park', title: 'Toshkent City Park', subtitle: 'Navoiy shoh koʻchasi', km: '4,6 km' },
  { id: 'blvd', title: 'Toshkent City Boulevard', subtitle: 'Oxirgi safar · 3 kun oldin', km: '4,4 km' },
  { id: 'hilton', title: 'Hilton Tashkent City', subtitle: 'Islom Karimov koʻchasi, 2', km: '4,8 km' },
  { id: 'home', title: 'Mustaqillik koʻchasi, 15', subtitle: 'Uy', km: '0,2 km' },
]

export const tariffs: Tariff[] = [
  { id: 'eco', name: 'Ekonom', price: 14000, eta: '3 daq', seats: 4, hint: 'Arzon va tez', car: 'Cobalt' },
  { id: 'comfort', name: 'Komfort', price: 19000, eta: '2 daq', seats: 4, hint: 'Qulay salon', car: 'Gentra' },
  { id: 'biz', name: 'Biznes', price: 34000, eta: '6 daq', seats: 4, hint: 'Premium safar', car: 'Malibu' },
  { id: 'van', name: 'Minivan', price: 28000, eta: '8 daq', seats: 7, hint: 'Oila va yuk', car: 'Staria' },
]

export const savedPlaces: SavedPlace[] = [
  { id: 'home', label: 'Uy', title: 'Mustaqillik koʻchasi, 15' },
  { id: 'work', label: 'Ish', title: 'Toshkent City Boulevard' },
]

export const historySeed: HistoryItem[] = [
  { id: 'h1', title: 'Uy → Ish', subtitle: 'Taksi · Ekonom · 08:24', amount: 22000, status: 'Yakunlandi', group: 'BUGUN', filter: 'Taksi' },
  { id: 'h2', title: 'Dorixona · 3 ta mahsulot', subtitle: 'Oxy Pharm · 11:05', amount: 68500, status: 'Yetkazildi', group: 'BUGUN', filter: 'Xaridlar' },
  { id: 'h3', title: 'Oziq-ovqat · 12 ta mahsulot', subtitle: 'Korzinka · 18:40', amount: 214000, status: 'Yetkazildi', group: 'BUGUN', filter: 'Xaridlar' },
  { id: 'h4', title: 'Peregon · Yunusobod → Uy', subtitle: 'Haydovchi: Sardor · 23:10', amount: 85000, status: 'Yakunlandi', group: 'KECHA', filter: 'Taksi' },
  { id: 'h5', title: 'Toshkent → Samarqand', subtitle: 'Shaharlararo · 07:00', amount: 150000, status: 'Bekor qilindi', group: 'KECHA', filter: 'Taksi' },
]

export const restaurants: Restaurant[] = [
  { id: 'rayhon', name: 'Rayhon milliy taomlari', meta: '4.9 · Plov, kabob · 0.8 km', eta: '25–35 daq', fee: 'Bepul' },
  { id: 'burger', name: 'Burger Lab', meta: '4.8 · Burger · 1.2 km', eta: '20–30 daq', fee: 'Bepul' },
  { id: 'roma', name: 'Pizza Roma', meta: '4.7 · Pitsa · 2.1 km', eta: '25–35 daq', fee: '5 000 soʻm' },
  { id: 'shashlik', name: 'Shashlik House', meta: '4.8 · Kabob · 1.4 km', eta: '30–40 daq', fee: 'Bepul' },
]

export const dishes: Dish[] = [
  { id: 'plov', name: 'Choyxona palovi', subtitle: 'Devzira guruch, qoʻy goʻshti, mayiz', price: 38000 },
  { id: 'kabob', name: 'Qoʻy kabob (3 six)', subtitle: 'Piyoz va non bilan', price: 42000 },
  { id: 'somsa', name: 'Tandir somsa', subtitle: 'Qoʻy goʻshti, dumba', price: 9000 },
  { id: 'lagmon', name: 'Uygʻur lagʻmoni', subtitle: 'Qoʻlda choʻzilgan xamir', price: 32000 },
]

export const pharmacy: Product[] = [
  { id: 'para', name: 'Paratsetamol 500 mg', subtitle: '10 tabletka · Retseptsiz', price: 8500, store: 'Oxy Pharm', category: 'pharmacy' },
  { id: 'ibu', name: 'Ibuprofen 200 mg', subtitle: '20 tabletka · Retseptsiz', price: 14000, store: 'Oxy Pharm', category: 'pharmacy' },
  { id: 'vitc', name: 'Vitamin C 1000 mg', subtitle: '20 shipuchiy tabletka', price: 22000, store: 'Oxy Pharm', category: 'pharmacy' },
  { id: 'nuro', name: 'Nurofen Forte 400 mg', subtitle: '12 kapsula · Retseptsiz', price: 28000, store: 'Oxy Pharm', category: 'pharmacy' },
  { id: 'amox', name: 'Amoksitsillin 500 mg', subtitle: '16 kapsula · Retsept kerak', price: 32000, store: 'Dorixona №1', category: 'pharmacy', prescription: true },
]

export const grocery: Product[] = [
  { id: 'apple', name: 'Olma Golden', subtitle: '1 kg', price: 18000, oldPrice: 22000, store: 'Korzinka', category: 'grocery' },
  { id: 'cuc', name: 'Bodring (issiqxona)', subtitle: '1 kg', price: 12500, store: 'Korzinka', category: 'grocery' },
  { id: 'juice', name: 'Apelsin sharbati', subtitle: '1 l', price: 16900, store: 'Korzinka', category: 'grocery' },
  { id: 'tom', name: 'Pomidor qizil', subtitle: '1 kg', price: 14000, oldPrice: 17000, store: 'Korzinka', category: 'grocery' },
  { id: 'bread', name: 'Tandir non', subtitle: '1 dona', price: 4000, store: 'Korzinka', category: 'grocery' },
]

export const household: Product[] = [
  { id: 'soap', name: 'Idish yuvish vositasi', subtitle: '500 ml', price: 11900, oldPrice: 15900, store: 'Korzinka', category: 'household' },
  { id: 'kettle', name: 'Elektr choynak', subtitle: '1.7 l · 2200 W', price: 289000, store: 'Korzinka', category: 'tools' },
  { id: 'flowers', name: 'Atirgul buketi', subtitle: '11 dona', price: 145000, store: 'Bloom', category: 'gifts' },
]

export const allProducts: Product[] = [...grocery, ...pharmacy, ...household]

export const notices: Notice[] = [
  { id: 'n1', title: 'Haydovchi yaqinlashmoqda', body: 'Sherzod · Chevrolet Cobalt, 2 daqiqada yetib keladi', time: 'hozir', group: 'BUGUN' },
  { id: 'n2', title: 'Buyurtma tayyorlanmoqda', body: 'Rayhon milliy taomlari · #48213', time: '12 daq', group: 'BUGUN' },
  { id: 'n3', title: 'Yetkazildi', body: 'Dorixona №1 buyurtmangiz topshirildi', time: '1 soat', group: 'BUGUN' },
  { id: 'n4', title: 'Sizga sovgʻa: –20%', body: 'WELCOME20 promokodi 3 kun amal qiladi', time: '19:40', group: 'KECHA' },
]

export const cargoOffers: CargoOffer[] = [
  { id: 'c1', vehicle: 'Isuzu NPR 75', capacity: '4.5 t · 18 m³', carrier: 'Jasur T. · 312 reys', rating: '4.96 · ~35 daq', price: 298000 },
  { id: 'c2', vehicle: 'Hino 300', capacity: '4 t · 16 m³', carrier: 'LogiTrans MChJ', rating: '4.88 · ~1 soat', price: 276000 },
  { id: 'c3', vehicle: 'KamAZ 4308', capacity: '5.5 t · 22 m³', carrier: 'Bekzod Y. · 94 reys', rating: '4.71 · ~25 daq', price: 340000 },
]

export const trips: IntercityTrip[] = [
  { id: 't1', driver: 'Akmal R.', rating: '4.9', car: 'Chevrolet Cobalt · oq', tags: ['Konditsioner', 'Posilka'], depart: '15:00', arrive: '18:30', duration: '3 soat 30 daq', price: 35000 },
  { id: 't2', driver: 'Sardor B.', rating: '4.7', car: 'Chevrolet Gentra · kulrang', tags: ['Katta yukxona'], depart: '15:30', arrive: '19:10', duration: '3 soat 40 daq', price: 40000 },
  { id: 't3', driver: 'Murod O.', rating: '5.0', car: 'Chevrolet Malibu · qora', tags: ['Komfort'], depart: '14:30', arrive: '17:45', duration: '3 soat 15 daq', price: 60000 },
]

export const partners: Partner[] = [
  { id: 'usta', name: 'Usta Motors', meta: 'Avtoservis · ★ 4.8 (320) · 1.2 km', priceFrom: 40000 },
  { id: 'aqua', name: 'Aqua Moyka', meta: 'Moyka · ★ 4.7 (812) · 800 m', priceFrom: 40000 },
  { id: 'evac', name: 'Tez Evakuator', meta: 'Evakuator · ★ 4.9 (154) · 24/7', priceFrom: 80000 },
]

export const categories: Category[] = [
  { id: 'grocery', title: 'Oziq-ovqat', subtitle: 'Meva, sabzavot, non', route: 'groceries' },
  { id: 'pharmacy', title: 'Dorixona', subtitle: 'Dori va vitaminlar', route: 'pharmacy' },
  { id: 'tools', title: 'Kerakli jihozlar', subtitle: 'Elektronika, asboblar', route: 'household' },
  { id: 'restaurant', title: 'Restoran va kafe', subtitle: 'Issiq taomlar', route: 'restaurants' },
  { id: 'household', title: 'Xoʻjalik mollari', subtitle: 'Tozalik va uy uchun', route: 'household' },
  { id: 'gifts', title: 'Gul va sovgʻalar', subtitle: 'Bayramlar uchun', route: 'household' },
]

export const recentSearches = ['Lavash', 'Paracetamol', 'Sut 1 l', 'Gullar', 'Burger Lab']
