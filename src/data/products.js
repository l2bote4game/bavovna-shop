import tshirtImg from '../assets/cotton_tshirt.jpg';
import hoodieImg from '../assets/cotton_hoodie.jpg';
import socksImg from '../assets/cotton_socks.jpg';
import towelImg from '../assets/cotton_towel.jpg';

export const products = [
  {
    id: 'cotton-tshirt',
    name: 'Футболка из органического хлопка',
    englishName: 'Organic Cotton T-Shirt',
    price: 950,
    category: 'clothing',
    image: tshirtImg,
    rating: 4.9,
    reviewsCount: 48,
    description: 'Минималистичная футболка прямого кроя, выполненная из сверхмягкого органического хлопка высокой плотности. Идеально ложится по фигуре и сохраняет форму после многочисленных стирок.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Молочный белый', hex: '#FAF9F6' },
      { name: 'Песочный беж', hex: '#E1D9C9' },
      { name: 'Графит', hex: '#3A3B3C' }
    ],
    details: [
      '100% сертифицированный органический хлопок',
      'Плотность ткани: 220 г/м²',
      'Гипоаллергенный дышащий материал',
      'Экологичное производство с заботой о природе'
    ]
  },
  {
    id: 'cotton-hoodie',
    name: 'Худи оверсайз «Bavovna Premium»',
    englishName: 'Premium Oversized Hoodie',
    price: 2450,
    category: 'clothing',
    image: hoodieImg,
    rating: 5.0,
    reviewsCount: 32,
    description: 'Уютный оверсайз худи с глубоким капюшоном и накладным карманом-кенгуру. Мягкий начес с внутренней стороны дарит невероятное ощущение тепла и домашнего комфорта.',
    sizes: ['S-M', 'L-XL'],
    colors: [
      { name: 'Песочный беж', hex: '#E1D9C9' },
      { name: 'Теплый серый', hex: '#B2AC9F' },
      { name: 'Глубокий черный', hex: '#1C1C1C' }
    ],
    details: [
      'Состав: 85% органический хлопок, 15% переработанный полиэстер',
      'Плотность ткани: 380 г/м² (Premium Heavyweight)',
      'Мягкий внутренний начес (fleece wrap)',
      'Двойной плотный капюшон'
    ]
  },
  {
    id: 'cotton-socks',
    name: 'Набор фактурных носков (3 пары)',
    englishName: 'Textured Cotton Socks Set',
    price: 450,
    category: 'accessories',
    image: socksImg,
    rating: 4.8,
    reviewsCount: 19,
    description: 'Набор из трех пар мягких фактурных носков из длинноволокнистого хлопка в пастельных природных оттенках. Имеют мягкую анатомическую резинку, которая не сдавливает ногу.',
    sizes: ['36-39', '40-45'],
    colors: [
      { name: 'Природный микс', hex: '#E5E4E2' }
    ],
    details: [
      'Состав: 90% мерсеризованный хлопок, 8% нейлон, 2% эластан',
      'Высокая износостойкость благодаря усиленной пятке и мыску',
      'Анатомическая бесшовная вязка',
      'Идеально для прохладных вечеров'
    ]
  },
  {
    id: 'cotton-towel',
    name: 'Комплект махровых полотенец Spa Comfort',
    englishName: 'Spa Comfort Towel Set',
    price: 1850,
    category: 'home',
    image: towelImg,
    rating: 4.9,
    reviewsCount: 27,
    description: 'Набор банных полотенец экстра-класса с высокой плотностью ворса. Превосходно впитывают влагу, остаются мягкими и пушистыми даже без использования кондиционера.',
    sizes: ['Комплект S + M + L'],
    colors: [
      { name: 'Шалфей и Белый', hex: '#879F84' }
    ],
    details: [
      '100% египетский длинноволокнистый хлопок (Giza)',
      'Экстра-высокая плотность: 600 г/м²',
      'В наборе 3 полотенца: 30х50 см, 50х100 см, 70х140 см',
      'Быстросохнущая и супервпитывающая текстура'
    ]
  }
];
