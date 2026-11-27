import caseImg from '../assets/images/case-silicone.png';
import glassImg from '../assets/images/glass-protector.png';
import chargerImg from '../assets/images/charger-gan.png';
import earbudsImg from '../assets/images/earbuds-pro.png';
import powerbankImg from '../assets/images/powerbank-10k.png';

export const CATEGORIES = [
  { id: 'all', name: 'Barchasi' },
  { id: 'cases', name: "G'iloflar" },
  { id: 'glass', name: 'Steklolar' },
  { id: 'chargers', name: 'Zaryadniklar' },
  { id: 'earphones', name: 'Naushniklar' },
  { id: 'powerbanks', name: 'Power Banklar' },
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'MagSafe Silicone Case Original',
    category: 'cases',
    price: 85000,
    image: caseImg,
    colors: [
      { name: 'Qora', hex: '#0F172A' },
      { name: "Ko'k", hex: '#2563EB' },
      { name: 'Kulrang', hex: '#64748B' },
    ],
    compatibleModels: [
      { model: 'iPhone 13', stock: 12 },
      { model: 'iPhone 13 Pro', stock: 8 },
      { model: 'iPhone 14 Pro', stock: 5 },
      { model: 'iPhone 15 Pro', stock: 15 },
      { model: 'iPhone 15 Pro Max', stock: 0 },
      { model: 'iPhone 16 Pro Max', stock: 9 },
    ],
    specs: [
      'MagSafe kuchli magnit halqasi',
      'Ichki qismi yumshoq mikrofibra qoplamali',
      'Kamera va ekran chetlarini himoyalovchi bortik',
      'Sifatli suyuq silikon material',
    ],
    description: "Telefonni zarba va tirnalishlardan ishonchli himoya qiluvchi, qo'lda sirpanmaydigan premium MagSafe g'ilof.",
  },
  {
    id: 'prod-2',
    name: '9H Anti-Static Full Glue Steklo',
    category: 'glass',
    price: 45000,
    image: glassImg,
    colors: [
      { name: 'Shaffof (Clear)', hex: '#E2E8F0' },
      { name: 'Antishpion (Privacy)', hex: '#1E293B' },
    ],
    compatibleModels: [
      { model: 'iPhone 13 / 13 Pro', stock: 24 },
      { model: 'iPhone 14 Pro Max', stock: 11 },
      { model: 'iPhone 15 Pro', stock: 18 },
      { model: 'Samsung S23 Ultra', stock: 7 },
      { model: 'Samsung S24 Ultra', stock: 14 },
      { model: 'Redmi Note 13 Pro', stock: 20 },
    ],
    specs: [
      '9H qattiqlikdagi toblangan shisha',
      'Chang yig‘maydigan Anti-Static qatlam',
      'Oleofob (barmoq izi qolmaydigan) qoplama',
      "To'liq yopishuvchi (Full Glue) texnologiya",
    ],
    description: "Ekran tiniqligini 100% saqlab qoluvchi, chetlari silliqlangan va o'rnatish oson bo'lgan himoya oynasi.",
  },
  {
    id: 'prod-3',
    name: '65W GaN Fast Charger Dual USB-C',
    category: 'chargers',
    price: 220000,
    image: chargerImg,
    colors: [
      { name: 'Oq', hex: '#FFFFFF' },
      { name: 'Qora', hex: '#0F172A' },
    ],
    compatibleModels: [
      { model: 'Universal (iPhone / Samsung / Xiaomi)', stock: 19 },
    ],
    specs: [
      'Quvvati: 65W Power Delivery 3.0 + PPS',
      'Portlar: 2x Type-C + 1x USB-A',
      'GaN III texnologiyasi (qizib ketmaydi)',
      'Qisqa tutashuv va kuchlanishdan himoya chipi',
    ],
    description: "Telefon, planshet va noutbuklarni bir vaqtning o'zida xavfsiz va o'ta tezkor quvvatlantiruvchi ixcham adapter.",
  },
  {
    id: 'prod-4',
    name: 'Pro 2 ANC Wireless Earbuds',
    category: 'earphones',
    price: 290000,
    image: earbudsImg,
    colors: [
      { name: 'Oq', hex: '#FFFFFF' },
    ],
    compatibleModels: [
      { model: 'iOS va Android (Bluetooth 5.3)', stock: 14 },
    ],
    specs: [
      'Active Noise Cancellation (Shovqinni bosish)',
      'Bir quvvatlashda 6 soatgacha ishlash',
      'Sensorli ovoz boshqaruvi va GPS lokatsiya',
      'MagSafe va simsiz quvvatlash qutisi',
    ],
    description: "Toza bass va tiniq mikrofon sifatiga ega zamonaviy simsiz quloqchinlar.",
  },
  {
    id: 'prod-5',
    name: 'MagSafe 10000mAh Slim Power Bank',
    category: 'powerbanks',
    price: 340000,
    image: powerbankImg,
    colors: [
      { name: 'Titanium Gray', hex: '#475569' },
      { name: 'Deep Blue', hex: '#1E3A8A' },
    ],
    compatibleModels: [
      { model: 'iPhone 12 - 16 seriyasi (MagSafe)', stock: 6 },
      { model: 'Barcha telefonlar (20W Type-C kabel orqali)', stock: 10 },
    ],
    specs: [
      "Sig'imi: 10,000 mAh (Real sig'im)",
      'Simsiz quvvatlash: 15W MagSafe',
      'Simli tezkor quvvatlash: 20W PD Type-C',
      'LED foiz ko‘rsatkich ekrani',
    ],
    description: "Telefon orqasiga magnit bilan mahkam yopishib turuvchi yupqa va yengil portativ quvvatlagich.",
  },
];
