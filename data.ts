export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: 1,
    slug: 'abnerphone-x',
    name: 'AbnerPhone X',
    category: 'Smartphone',
    price: 'Rp 12.000.000',
    description: 'Smartphone flagship dengan teknologi terbaru, kamera 108MP, dan layar Super AMOLED.',
    specs: [
      'Layar: 6.7" Super AMOLED, 120Hz',
      'Prosesor: AbnerChip A17 Pro',
      'RAM: 12GB',
      'Penyimpanan: 256GB / 512GB',
      'Kamera Utama: 108MP Wide, 12MP Ultrawide, 10MP Telephoto'
    ]
  },
  {
    id: 2,
    slug: 'abnercon-pro',
    name: 'AbnerCon Pro',
    category: 'Game Controller',
    price: 'Rp 950.000',
    description: 'Kontroler game nirkabel dengan latensi rendah dan getaran haptic feedback untuk pengalaman bermain yang imersif.',
     specs: [
      'Konektivitas: Bluetooth 5.2, USB-C',
      'Baterai: Hingga 40 jam',
      'Kompatibilitas: PC, Konsol, Mobile',
      'Fitur: Haptic Feedback, Adaptive Triggers',
    ]
  },
  {
    id: 3,
    slug: 'abnercharge-30w',
    name: 'AbnerCharge 30W',
    category: 'Charger',
    price: 'Rp 350.000',
    description: 'Pengisi daya cepat 30W dengan teknologi GaN yang ringkas dan efisien.',
     specs: [
      'Output: 30W Max',
      'Port: 1x USB-C',
      'Teknologi: Power Delivery 3.0, GaN',
      'Ukuran: 4 x 4 x 5 cm',
    ]
  },
  {
    id: 4,
    slug: 'abnerpower-10000',
    name: 'AbnerPower 10000',
    category: 'Power Bank',
    price: 'Rp 550.000',
    description: 'Power bank berkapasitas 10.000mAh dengan desain tipis dan dukungan pengisian cepat.',
     specs: [
      'Kapasitas: 10,000mAh',
      'Port Input: USB-C, Micro USB',
      'Port Output: 2x USB-A, 1x USB-C',
      'Output Maks: 22.5W',
    ]
  },
];