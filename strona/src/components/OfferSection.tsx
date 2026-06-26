import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  FileText,
  Warehouse,
  Store,
  Truck,
  Fence,
  X,
  ArrowRight,
  Maximize2,
  BedDouble,
  Bath,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface Project {
  id: number;
  name: string;
  area: number;
  rooms: number;
  bathrooms: number;
  floors: number;
  image: string;
  images?: string[];
  tag?: string;
  description: string;
  features: string[];
  priceFrom?: string;
}

interface Category {
  id: string;
  label: string;
  icon: React.ReactNode;
  projects: Project[];
}

const categories: Category[] = [
  {
    id: 'jednorodzinne',
    label: 'Domy jednorodzinne',
    icon: <Home className="w-5 h-5" />,
    projects: [
      {
        id: 1,
        name: 'SIP Komfort 100',
        area: 100,
        rooms: 4,
        bathrooms: 2,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9C5JJWHK4K0TA03ZPJA0EG.jpg?imageMogr2/format/webp',
        images: [
          'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9C5JJWHK4K0TA03ZPJA0EG.jpg?imageMogr2/format/webp',
          'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9C83VBKJB24KAZKGXDD1CJ.jpg?imageMogr2/format/webp',
        ],
        tag: 'Bestseller',
        description: 'Piętrowy dom w technologii SIP idealny dla rodziny 2+2. Duże przeszklenia, otwarty salon z aneksem kuchennym na parterze, sypialnie z garderobami na piętrze.',
        features: ['Energooszczędność klasy A+', 'Ogrzewanie podłogowe', 'Rekuperacja', 'Taras 20m²'],
        priceFrom: 'od 300 000 zł',
      },
      {
        id: 2,
        name: 'SIP Family 140',
        area: 140,
        rooms: 5,
        bathrooms: 2,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9DS9EBRWFHSS4MX66WQ1ZM.jpg?imageMogr2/format/webp',
        tag: 'Nowy',
        description: 'Elegancki parterowy dom w kształcie litery "L" z czterema połaciami dachu. Przestronna strefa dzienna z bezpośrednim wyjściem na duży taras, nowoczesna elewacja z listwami. Idealny dla rodzin ceniących komfort jednego poziomu.',
        features: ['Strefa dzienna z wyjściem na taras', '3 sypialnie z garderobami', 'Dach kopertowy', 'Taras przestronny 40m²'],
        priceFrom: 'od 420 000 zł',
      },
      {
        id: 3,
        name: 'SIP Stodoła 120',
        area: 120,
        rooms: 4,
        bathrooms: 1,
        floors: 2,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9F5A7YHR5V3EB7E6PKVVT6.png?imageMogr2/format/webp',
        description: 'Nowoczesna interpretacja stylu stodołowego. Wysokie dwuspadowe zadaszenie, antracytowa elewacja z drewnianymi akcentami i panoramiczne przeszklenia na całą wysokość. Otwarta przestrzeń dzienna na parterze płynnie łączy się z ogrodem przez duże przesuwne drzwi.',
        features: ['Styl stodołowy premium', 'Panoramiczne przeszklenia', 'Poddasze użytkowe', 'Elewacja antracyt + drewno'],
        priceFrom: 'od 360 000 zł',
      },
    ],
  },
  {
    id: 'zgloszenie',
    label: 'Domy na zgłoszenie',
    icon: <FileText className="w-5 h-5" />,
    projects: [
      {
        id: 4,
        name: 'SIP Flat 70',
        area: 70,
        rooms: 2,
        bathrooms: 1,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/agent/images/1778436782810_edited.png?imageMogr2/format/webp',
        tag: 'Bez pozwolenia',
        description: 'Parterowy dom 70m² z płaskim dachem i drewnianą elewacją. Salon z aneksem kuchennym, dwie sypialnie, łazienka i pomieszczenie gospodarcze. Wyjście na przestronny drewniany taras przez przesuwne drzwi.',
        features: ['Salon z aneksem kuchennym', 'Taras z drewna kompozytowego', 'Pomieszczenie gospodarcze', 'Realizacja 6–10 tygodni'],
        priceFrom: 'od 210 000 zł',
      },
      {
        id: 5,
        name: 'SIP Stodoła 50 z Antresolą',
        area: 50,
        rooms: 1,
        bathrooms: 1,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9J1WASWNFKRD6GTPNWCJ1E.png?imageMogr2/format/webp',
        tag: 'Bez pozwolenia',
        description: 'Kompaktowy dom całoroczny w stylu stodołowym 50m² z antresolą sypialnianą. Salon z aneksem kuchennym na parterze, łazienka i sypialnia na antresoli. Idealne na działkę rekreacyjną lub studio.',
        features: ['Antresola sypialnialna', 'Salon z aneksem kuchennym', 'Elewacja antracyt + biel', 'Pergola drewniana'],
        priceFrom: 'od 150 000 zł',
      },
      {
        id: 16,
        name: 'SIP Family 70',
        area: 70,
        rooms: 3,
        bathrooms: 1,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9JP0N70PSYF972BFY78CPR.png?imageMogr2/format/webp',
        tag: 'Luksusowy',
        description: 'Parterowy dom 70m² z zadaszonym tarasem otwierającym się na ogród. Biała elewacja z drewnianymi akcentami, trzy sypialnie, łazienka i pomieszczenie techniczne. Ciepło, cicho i energooszczędnie przez cały rok.',
        features: ['Zadaszony taras z drewna', '3 sypialnie', 'Pomieszczenie techniczne', 'Elewacja biel + drewno'],
        priceFrom: 'od 210 000 zł',
      },
    ],
  },
  {
    id: 'garaze',
    label: 'Garaże SIP',
    icon: <Warehouse className="w-5 h-5" />,
    projects: [
      {
        id: 6,
        name: 'Garaż Jednotarasowy',
        area: 20,
        rooms: 1,
        bathrooms: 0,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9M53Z89VQRGZJ5QZQWV72W.png?imageMogr2/format/webp',
        description: 'Ciepły garaż jednostanowiskowy z płyt SIP. Doskonała izolacja termiczna, sucha przestrzeń przez cały rok.',
        features: ['Ogrzewany', 'Szybki montaż 3–5 dni', 'Brama segmentowa', 'Dowolny kolor elewacji'],
        priceFrom: 'od 34 000 zł',
      },
      {
        id: 7,
        name: 'Garaż Dwustanowiskowy',
        area: 40,
        rooms: 1,
        bathrooms: 0,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/agent/images/1776618689488.jpg?imageMogr2/format/webp',
        tag: 'Popularny',
        description: 'Przestronny garaż dwustanowiskowy z miejscem na warsztat lub składzik. Możliwość adaptacji poddasza.',
        features: ['2 stanowiska', 'Poddasze do adaptacji', 'Instalacja elektryczna', 'Okna i drzwi boczne'],
        priceFrom: 'od 68 000 zł',
      },
    ],
  },
  {
    id: 'gotowe',
    label: 'Gotowe pod klucz',
    icon: <Truck className="w-5 h-5" />,
    projects: [
      {
        id: 10,
        name: 'SIP Ready 39',
        area: 39,
        rooms: 1,
        bathrooms: 1,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9PJD6V843HPJ8QD9GWN924.jpg?imageMogr2/format/webp',
        images: [
          'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9PJD6V843HPJ8QD9GWN924.jpg?imageMogr2/format/webp',
          'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/04/20/01KPKDZ58ZQXEB3EF6G47M062R.png?imageMogr2/format/webp',
        ],
        tag: 'Pod klucz',
        description: 'Kompaktowy dom 39m² w pełni gotowy do zamieszkania. Produkowany w zakładzie, dostarczany i ustawiany na Twojej działce w ciągu jednego dnia. Zero budowy na miejscu.',
        features: ['Dostawa na terenie Polski', 'Ustawienie w 1 dzień roboczy', 'Pełne wykończenie wnętrza', 'Podłączenie do mediów'],
        priceFrom: '330 000 zł brutto',
      },
      {
        id: 11,
        name: 'SIP Ready 46',
        area: 46,
        rooms: 1,
        bathrooms: 1,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9PR1BTP05H97BJP5GHQHKS.png?imageMogr2/format/webp',
        tag: 'Bestseller',
        description: 'Dom 46m² w pełni gotowy do zamieszkania. Salon z aneksem kuchennym, sypialnia i łazienka. Wszystko wyposażone pod klucz, meble, sprzęt AGD w komplecie. Produkowany w hali, dostarczany na naczepie i ustawiany w jeden dzień.',
        features: ['Wyposażony pod klucz', 'Meble i AGD w cenie', 'Ustawienie w 1 dzień', 'Gotowy do zamieszkania'],
        priceFrom: '390 000 zł brutto',
      },
    ],
  },
  {
    id: 'ogrodzenia',
    label: 'Ogrodzenia i elewacje',
    icon: <Fence className="w-5 h-5" />,
    projects: [
      {
        id: 13,
        name: 'Płot Lux Spiek Dark',
        area: 0,
        rooms: 0,
        bathrooms: 0,
        floors: 0,
        image: 'https://cdn.wegic.ai/assets/onepage/agent/images/1778345823209_edited.png?imageMogr2/format/webp',
        tag: 'Premium',
        description: 'Luksusowe ogrodzenie wentylowane z paneli spiekowych. Ekstremalnie odporne na warunki atmosferyczne, odporne na zarysowania i UV. Elegancka tekstura kamienia naturalnego w ciemnej kolorystyce.',
        features: ['Panele ze spieków 12mm', 'Konstrukcja aluminiowa', 'Wentylacja naturalna', 'Gwarancja 25 lat'],
        priceFrom: 'Do uzgodnienia w zależności od projektu',
      },
      {
        id: 14,
        name: 'Płot Lux HPL Wood',
        area: 0,
        rooms: 0,
        bathrooms: 0,
        floors: 0,
        image: 'https://cdn.wegic.ai/assets/onepage/agent/images/1778343876616_0.jpg?imageMogr2/format/webp',
        tag: 'Bestseller',
        description: 'Nowoczesne ogrodzenie z paneli HPL o wyglądzie drewna. Bez konieczności konserwacji — nie wymaga malowania ani impregnacji. Odporne na wilgoć, pleśń i insekty.',
        features: ['Panele HPL 8mm', 'Efekt naturalnego drewna', 'Zero konserwacji', 'Montaż w 2 dni'],
        priceFrom: 'Do uzgodnienia w zależności od projektu',
      },
      {
        id: 15,
        name: 'Płot Prestige Spiek Light',
        area: 0,
        rooms: 0,
        bathrooms: 0,
        floors: 0,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/10/01KR6TS17K17PED9A0936PH6XT.jpg?imageMogr2/format/webp',
        description: 'Ekskluzywne ogrodzenie z wielkoformatowych płyt spiekowych w jasnej kolorystyce. Idealne dla nowoczesnych rezydencji. Całkowicie nieprzemakalny i mrozoodporny.',
        features: ['Duże formaty 120x60cm', 'Wzór marmuru Calacatta', 'Stelaż ze stali nierdzewnej', 'Montaż precyzyjny'],
        priceFrom: 'Do uzgodnienia w zależności od projektu',
      },
    ],
  },
  {
    id: 'diy',
    label: 'Do samodzielnego montażu',
    icon: <Warehouse className="w-5 h-5" />,
    projects: [
      {
        id: 17,
        name: 'Panele SIP pod budowę',
        area: 0,
        rooms: 0,
        bathrooms: 0,
        floors: 0,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9RP9EEC7W4J6H3F7WRB6RD.jpg?imageMogr2/format/webp',
        tag: 'DIY',
        description: 'Dostarczamy gotowe panele SIP do samodzielnego montażu. Od 1700 zł/m² zrealizujemy projekt Twojego małego domu całorocznego według własnego pomysłu. Wycięcia otworów, cięcie na wymiar i instrukcja montażu w cenie.',
        features: ['Od 1700 zł/m²', 'Projekt na zamówienie', 'Małe domy całoroczne', 'Instrukcja montażu'],
        priceFrom: 'od 1700 zł/m²',
      },
    ],
  },
  {
    id: 'pawilony',
    label: 'Pawilony handlowe',
    icon: <Store className="w-5 h-5" />,
    projects: [
      {
        id: 8,
        name: 'Pawilon Handlowy 50',
        area: 50,
        rooms: 0,
        bathrooms: 0,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9FZ2BPKXEGJ06YMRZF1JE5.jpg?imageMogr2/format/webp',
        tag: 'Komercja',
        description: 'Nowoczesny pawilon handlowy 50m² z pełnoprzeszkloną elewacją na systemie aluminiowym. Biały kubiczny kształt przyciąga uwagę klientów. Gotowy pod dowolną działalność usługową lub handlową.',
        features: ['Pełne przeszklenie frontowe', 'Elewacja HPL', 'Szybka realizacja', 'Certyfikat energetyczny'],
        priceFrom: 'od 85 000 zł',
      },
      {
        id: 9,
        name: 'Pawilon 20',
        area: 20,
        rooms: 0,
        bathrooms: 0,
        floors: 1,
        image: 'https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/05/11/01KR9GP05C5RBRNQ0F8T57770G.png?imageMogr2/format/webp',
        description: 'Kompaktowy kiosk handlowy 20m² w nowoczesnym wykończeniu. Antracytowa elewacja z akcentami drewna, okno serwisowe z ladą. Gotowe rozwiązanie dla punktu sprzedaży, food trucka, kawiarnii na wynos czy kwiaciarni.',
        features: ['Okno serwisowe z ladą', 'Elewacja antracyt + drewno', 'Plug & play', 'Mobilny'],
        priceFrom: 'od 35 000 zł',
      },
    ],
  },
];

export default function OfferSection({ scrollToContact }: { scrollToContact: () => void }) {
  const [activeCategory, setActiveCategory] = useState('jednorodzinne');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const currentProjects = categories.find(c => c.id === activeCategory)?.projects ?? [];

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setActiveImageIndex(0);
  };

  const getImages = (project: Project) => project.images ?? [project.image];

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    const imgs = getImages(selectedProject);
    setActiveImageIndex(i => (i - 1 + imgs.length) % imgs.length);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    const imgs = getImages(selectedProject);
    setActiveImageIndex(i => (i + 1) % imgs.length);
  };

  return (
    <section id="oferta" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Nasza oferta</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Kompleksowa produkcja i budowa domów w technologii SIP dostosowana do Twoich potrzeb. Każdy projekt można modyfikować indywidualnie.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-medium transition-all duration-200 text-sm ${
                activeCategory === cat.id
                  ? 'border-primary bg-primary text-primary-foreground shadow-md scale-105'
                  : 'border-border bg-background text-foreground hover:border-primary hover:text-primary'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Project Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onClick={() => openModal(project)}
                className="group bg-muted rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {project.tag && (
                    <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      {project.tag}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-foreground text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2 shadow">
                      <Maximize2 className="w-4 h-4" /> Zobacz szczegóły
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-heading font-semibold mb-3">{project.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-4 h-4" /> {project.area} m²
                    </span>
                    {project.rooms > 0 && (
                      <span className="flex items-center gap-1">
                        <BedDouble className="w-4 h-4" /> {project.rooms} pok.
                      </span>
                    )}
                    {project.bathrooms > 0 && (
                      <span className="flex items-center gap-1">
                        <Bath className="w-4 h-4" /> {project.bathrooms} łaz.
                      </span>
                    )}
                  </div>
                  {project.priceFrom && (
                    <p className="text-primary font-bold text-base">{project.priceFrom}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
              className="bg-background rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Gallery */}
              <div className="relative h-64 sm:h-80 bg-white">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImageIndex}
                    src={getImages(selectedProject)[activeImageIndex]}
                    alt={selectedProject.name}
                    className={`w-full h-full ${activeImageIndex === 0 ? 'object-cover' : 'object-contain p-3'}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                </AnimatePresence>
                {selectedProject.tag && (
                  <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full z-10">
                    {selectedProject.tag}
                  </span>
                )}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10"
                  aria-label="Zamknij"
                >
                  <X className="w-5 h-5" />
                </button>
                {getImages(selectedProject).length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10"
                      aria-label="Poprzednie zdjęcie"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10"
                      aria-label="Następne zdjęcie"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                      {getImages(selectedProject).map((_, idx) => (
                        <button
                          key={idx}
                          onClick={e => { e.stopPropagation(); setActiveImageIndex(idx); }}
                          className={`w-2 h-2 rounded-full transition-all ${idx === activeImageIndex ? 'bg-white w-4' : 'bg-white/50'}`}
                          aria-label={`Zdjęcie ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-heading font-bold">{selectedProject.name}</h3>
                  {selectedProject.priceFrom && (
                    <span className="text-primary font-bold text-lg whitespace-nowrap">{selectedProject.priceFrom}</span>
                  )}
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-4 mb-5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg">
                    <Maximize2 className="w-4 h-4 text-primary" /> {selectedProject.area} m²
                  </span>
                  {selectedProject.rooms > 1 && (
                    <span className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg">
                      <BedDouble className="w-4 h-4 text-primary" /> {selectedProject.rooms} pokoje
                    </span>
                  )}
                  {selectedProject.bathrooms > 0 && (
                    <span className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg">
                      <Bath className="w-4 h-4 text-primary" /> {selectedProject.bathrooms} łazienki
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">{selectedProject.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {selectedProject.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => { closeModal(); scrollToContact(); }}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold text-base hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  Zapytaj o wycenę <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
