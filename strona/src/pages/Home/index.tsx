import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Home,
  Zap,
  Timer,
  Shield,
  Wind,
  TrendingDown,
  Check,
  ArrowRight,
  Building2,
  FileText,
  Wrench,
  Key,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Instagram,
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import OfferSection from '@/components/OfferSection';

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    area: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      const response = await fetch('https://formspree.io/f/xkoppjgl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          area: formData.area,
          message: formData.message,
          _replyto: formData.email,
        }),
      });
      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', phone: '', email: '', area: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const scrollToContact = () => {
    const element = document.getElementById('kontakt');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-muted pt-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-secondary/30" />
          </div>
          
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="mb-6 text-balance">
                  Zbuduj swój dom{' '}
                  <span className="text-primary">szybciej, taniej i cieplej</span>{' '}
                  niż tradycyjnie
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
                  Technologia SIP to nowoczesny sposób budowania domów. Prefabrykowane panele zapewniają
                  oszczędność czasu do 70%, kosztów do 50% i energii nawet o 60% w porównaniu do budownictwa
                  murowanego.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={scrollToContact}
                    className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                  >
                    Darmowa wycena domu
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <a
                    href="tel:533025030"
                    className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    Oddzwonimy w 24h
                  </a>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-6">
                  <div>
                    <p className="text-3xl font-heading font-bold text-primary">30-50%</p>
                    <p className="text-sm text-muted-foreground">taniej</p>
                  </div>
                  <div>
                    <p className="text-3xl font-heading font-bold text-primary">1-3 mies.</p>
                    <p className="text-sm text-muted-foreground">czas budowy</p>
                  </div>
                  <div>
                    <p className="text-3xl font-heading font-bold text-primary">60%</p>
                    <p className="text-sm text-muted-foreground">oszczędność energii</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <img
                  src="https://cdn.wegic.ai/assets/onepage/agent/images/1771874830298.jpg?imageMogr2/format/webp"
                  alt="Nowoczesny dom SipHouse"
                  className="rounded-2xl w-full h-auto"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why SIP Technology */}
        <section id="technologia" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Dlaczego technologia SIP?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Panele strukturalno-izolacyjne (SIP) to przyszłość budownictwa. Sprawdź, dlaczego warto wybrać tę technologię.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: <Zap className="w-12 h-12" />,
                  title: 'Energooszczędność',
                  description: 'Niska wartość współczynnika przenikania ciepła U = 0,15 W/m²K. Znacznie niższe rachunki za ogrzewanie niż w tradycyjnych domach.',
                },
                {
                  icon: <Timer className="w-12 h-12" />,
                  title: 'Szybkość budowy',
                  description: 'Dom gotowy w 1-3 miesięcy zamiast 1-2 lat. Prefabrykacja eliminuje opóźnienia związane z pogodą i ekipami.',
                },
                {
                  icon: <Shield className="w-12 h-12" />,
                  title: 'Trwałość',
                  description: 'Konstrukcja odporna na wilgoć, pleśń i grzyby. Żywotność porównywalna z domami murowanymi - ponad 50 lat.',
                },
                {
                  icon: <Wind className="w-12 h-12" />,
                  title: 'Brak mostków termicznych',
                  description: 'Jednolita warstwa izolacji eliminuje mostki termiczne, co zwiększa komfort cieplny i oszczędności.',
                },
                {
                  icon: <TrendingDown className="w-12 h-12" />,
                  title: 'Niskie koszty',
                  description: 'Nawet o 30-50% taniej niż budownictwo murowane przy zachowaniu najwyższej jakości wykonania.',
                },
                {
                  icon: <Home className="w-12 h-12" />,
                  title: 'Całoroczna budowa',
                  description: 'Technologia SIP pozwala budować przez cały rok, bez przestojów zimowych typowych dla murowanego budownictwa.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-muted p-8 rounded-xl hover:bg-secondary transition-colors"
                >
                  <div className="text-primary mb-4">{item.icon}</div>
                  <h3 className="text-2xl mb-3 font-heading">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Offer Section */}
        <OfferSection scrollToContact={scrollToContact} />

        {/* Technology Visualization */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-muted rounded-2xl overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-12 flex flex-col justify-center">
                  <h3 className="text-3xl mb-6 font-heading">Jak działa panel SIP?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold mb-1">Płyta OSB</p>
                        <p className="text-sm text-muted-foreground">Zewnętrzne warstwy konstrukcyjne zapewniają sztywność i wytrzymałość</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold mb-1">Rdzeń izolacyjny PIR</p>
                        <p className="text-sm text-muted-foreground">Poliuretan o grubości 14-20 cm gwarantuje najlepszą izolację termiczną</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold mb-1">Rdzeń izolacyjny ze styropianu ESP80</p>
                        <p className="text-sm text-muted-foreground">Ekonomiczna i sprawdzona alternatywa – styropian ESP80 zapewnia doskonałą izolację przy niższym koszcie wykonania</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold mb-1">Ekologiczne materiały</p>
                        <p className="text-sm text-muted-foreground">Bezpieczne dla zdrowia i środowiska, certyfikowane materiały</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold mb-1">Szybki montaż</p>
                        <p className="text-sm text-muted-foreground">Szybki system pozwala złożyć dom jak klocki w zaledwie kilka dni</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="h-full min-h-[400px] flex items-center justify-center bg-white rounded-xl">
                  <img
                    src="https://cdn.wegic.ai/assets/onepage/uploads/2026008997348687874/image/2026/03/16/01KKSBV6CTZVJ7XTZ8F0Y4Z5F2.jpg?imageMogr2/format/webp"
                    alt="Przekrój panelu SIP"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Ile możesz zaoszczędzić?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Porównanie domu murowanego i domu w technologii SIP - zobacz realne różnice
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Traditional House */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-background rounded-xl p-8 border-2 border-border"
              >
                <h3 className="text-2xl mb-6 font-heading text-center">Dom murowany</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Czas budowy:</span>
                    <span className="font-bold">12-24 miesiące</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Koszt budowy (120m²):</span>
                    <span className="font-bold">450 000 - 600 000 zł</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Rachunki za ogrzewanie:</span>
                    <span className="font-bold">~600 zł/mies.</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Przerwy zimowe:</span>
                    <span className="font-bold">Tak, 3-5 miesięcy</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">Problemy z ekipami:</span>
                    <span className="font-bold">Często</span>
                  </li>
                </ul>
              </motion.div>

              {/* SIP House */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-primary text-primary-foreground rounded-xl p-8 relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-bold">
                  Polecamy!
                </div>
                <h3 className="text-2xl mb-6 font-heading text-center">Dom SIP</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center pb-3 border-b border-primary-foreground/20">
                    <span className="text-primary-foreground/80">Czas budowy:</span>
                    <span className="font-bold">1-3 miesięcy</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 border-b border-primary-foreground/20">
                    <span className="text-primary-foreground/80">Koszt budowy (120m²):</span>
                    <span className="font-bold">250 000 - 350 000 zł</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 border-b border-primary-foreground/20">
                    <span className="text-primary-foreground/80">Rachunki za ogrzewanie:</span>
                    <span className="font-bold">~200 zł/mies.</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 border-b border-primary-foreground/20">
                    <span className="text-primary-foreground/80">Przerwy zimowe:</span>
                    <span className="font-bold">Nie, budowa cały rok</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-primary-foreground/80">Problemy z ekipami:</span>
                    <span className="font-bold">Brak, prefabrykacja</span>
                  </li>
                </ul>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center mt-12"
            >
              <button
                onClick={scrollToContact}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                Zamów darmową wycenę
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Financing Section */}
        <section id="finansowanie" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="mb-4">Finansowanie i wsparcie</h2>
                <p className="text-xl text-muted-foreground">
                  Współpracujemy z firmami kredytowymi - pomożemy Ci uzyskać kredyt hipoteczny na dom SIP
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-accent text-accent-foreground rounded-2xl p-8 md:p-12"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
                  <div>
                    <h3 className="text-3xl font-heading mb-4">Kredyt hipoteczny na dom SIP?</h3>
                    <p className="text-lg mb-6">
                      Tak! Banki bez problemu udzielają kredytów na domy w technologii SIP. To w pełni legalna i akceptowana metoda budowy.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <Check className="w-6 h-6 flex-shrink-0 mt-1" />
                        <span>Współpraca z doradcami kredytowymi</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-6 h-6 flex-shrink-0 mt-1" />
                        <span>Pomoc w przygotowaniu dokumentacji</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-6 h-6 flex-shrink-0 mt-1" />
                        <span>Wsparcie na każdym etapie procesu</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-6 h-6 flex-shrink-0 mt-1" />
                        <span>Niższe raty dzięki oszczędności energii</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-background/10 rounded-xl p-6">
                    <h4 className="text-xl font-heading mb-4">Oszczędności miesięczne:</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b border-accent-foreground/20">
                        <span>Rata kredytu (niższa wartość):</span>
                        <span className="font-bold">-500 zł</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b border-accent-foreground/20">
                        <span>Oszczędność na ogrzewaniu:</span>
                        <span className="font-bold">-250 zł</span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-lg font-bold">Razem miesięcznie:</span>
                        <span className="text-2xl font-bold">-750 zł</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <button
                    onClick={scrollToContact}
                    className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                  >
                    Zapytaj o finansowanie
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="opinie" className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Co mówią nasi klienci?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Opinie zadowolonych właścicieli domów SipHouse z całej Polski
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: 'Paweł i Marta K.',
                  location: 'Radom',
                  text: 'Na początku nie byliśmy przekonani do domu z paneli SIP, ale po rozmowie i obejrzeniu realizacji zdecydowaliśmy się spróbować. Budowa poszła naprawdę szybko, po około 2 miesiącach stał już gotowy dom. Największy plus to rachunki za ogrzewanie, są dużo niższe niż w naszym poprzednim domu.',
                  rating: 5,
                },
                {
                  name: 'Adam W.',
                  location: 'Poznań',
                  text: 'Bałem się trochę technologii SIP, bo wcześniej o niej nie słyszałem. Teraz po roku mieszkania mogę powiedzieć, że dom jest bardzo ciepły i nic złego się nie dzieje. Ekipa ogarniała wszystko sprawnie i byli w stałym kontakcie.',
                  rating: 5,
                },
                {
                  name: 'Katarzyna i Łukasz',
                  location: 'Łódź',
                  text: 'Budowaliśmy dom 65 m² na zgłoszenie. Cały proces był dużo prostszy niż się spodziewaliśmy. Najpierw projekt, potem montaż, wszystko trwało kilka tygodni. Duży plus za pomoc z formalnościami.',
                  rating: 5,
                },
                {
                  name: 'Marcin D.',
                  location: 'Wrocław',
                  text: 'Zależało nam na szybkim wprowadzeniu się i dlatego wybraliśmy dom z paneli SIP. Stan surowy powstał w bardzo krótkim czasie. Na razie mieszkamy kilka miesięcy, ale jesteśmy zadowoleni, zimą w domu naprawdę ciepło.',
                  rating: 5,
                },
                {
                  name: 'Tomasz K.',
                  location: 'Gdańsk',
                  text: 'Najbardziej podobało mi się to, że wszystko było jasno policzone na początku. Wiedziałem ile zapłacę i nie było niespodzianek w trakcie budowy. Sam montaż domu trwał bardzo krótko.',
                  rating: 5,
                },
                {
                  name: 'Natalia S.',
                  location: 'Kraków',
                  text: 'Dom stoi od ponad roku i jak na razie wszystko jest w porządku. Bardzo dobra izolacja, latem nie nagrzewa się tak jak stary murowany dom moich rodziców.',
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-background rounded-xl p-6"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-primary text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t border-border pt-4">
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-10 max-w-2xl mx-auto">
              * Opinie pochodzą również z okresu, gdy firma działała w formie jednoosobowej działalności gospodarczej. Od marca 2026 działamy już jako spółka.
            </p>
          </div>
        </section>
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Jak wygląda współpraca?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Prostych 5 kroków dzieli Cię od własnego domu
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {[
                  {
                    number: '01',
                    icon: <Phone className="w-8 h-8" />,
                    title: 'Kontakt i wycena',
                    description: 'Skontaktuj się z nami telefonicznie lub przez formularz. Przygotujemy dla Ciebie bezpłatną wycenę dostosowaną do Twoich potrzeb.',
                  },
                  {
                    number: '02',
                    icon: <FileText className="w-8 h-8" />,
                    title: 'Projekt i umowa',
                    description: 'Wybierasz projekt z naszego katalogu lub przygotowujemy indywidualny. Podpisujemy umowę z jasnym harmonogramem i kosztorysem.',
                  },
                  {
                    number: '03',
                    icon: <Wrench className="w-8 h-8" />,
                    title: 'Produkcja paneli',
                    description: 'W naszej fabryce produkujemy prefabrykowane panele SIP według projektu. Kontrola jakości na każdym etapie.',
                  },
                  {
                    number: '04',
                    icon: <Building2 className="w-8 h-8" />,
                    title: 'Montaż domu',
                    description: 'Dostarczamy panele na plac budowy i montujemy dom w 1-2 tygodnie. Szybko, czysto i sprawnie.',
                  },
                  {
                    number: '05',
                    icon: <Key className="w-8 h-8" />,
                    title: 'Odbiór i klucze',
                    description: 'Po zakończeniu prac wykonujemy odbiór techniczny. Otrzymujesz klucze do swojego wymarzonego domu!',
                  },
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex gap-6 items-start"
                  >
                    <div className="flex-shrink-0 w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-2xl">
                      {step.number}
                    </div>
                    <div className="flex-1 bg-muted rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-primary">{step.icon}</div>
                        <h3 className="text-2xl font-heading">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mt-12"
            >
              <button
                onClick={scrollToContact}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                Zacznijmy budowę Twojego domu!
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Najczęściej zadawane pytania</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Odpowiedzi na najważniejsze pytania o domy w technologii SIP
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  question: 'Czy bank udzieli mi kredytu na dom SIP?',
                  answer: 'Tak! Domy w technologii SIP są w pełni akceptowane przez banki. Kredyt hipoteczny możesz uzyskać na takich samych zasadach jak na dom murowany. Współpracujemy z doradcami kredytowymi, którzy pomogą Ci w całym procesie.',
                },
                {
                  question: 'Czy dom SIP jest trwały i bezpieczny?',
                  answer: 'Absolutnie! Domy SIP są tak samo trwałe jak domy murowane - żywotność przekracza 50 lat. Konstrukcja jest odporna na wilgoć, pleśń, ogień (certyfikat EI60) i ekstremalne warunki atmosferyczne. Technologia jest stosowana od lat 50. XX wieku.',
                },
                {
                  question: 'Czy można mieszkać w domu SIP zimą?',
                  answer: 'Tak, domy SIP są całoroczne! Wręcz przeciwnie - technologia SIP zapewnia doskonałą izolację termiczną (U=0,15 W/m²K), co oznacza bardzo ciepły dom zimą i chłodny latem. Rachunki za ogrzewanie są nawet o 60% niższe niż w domach murowanych.',
                },
                {
                  question: 'Ile trwa budowa domu SIP?',
                  answer: 'Standardowy dom jednorodzinny budujemy w 1-3 miesiące od momentu podpisania umowy do odbioru kluczy. To 4-8 miesięcy szybciej niż tradycyjna budowa!',
                },
                {
                  question: 'Czy potrzebuję pozwolenia na budowę?',
                  answer: 'To zależy od wielkości domu. Domy do 70m² możesz budować na zgłoszenie (bez pozwolenia). Większe domy wymagają standardowego pozwolenia na budowę, ale pomożemy Ci w całym procesie formalno-prawnym.',
                },
                {
                  question: 'Ile kosztuje dom SIP?',
                  answer: 'Koszt zależy od wielkości, projektu i wykończenia. Orientacyjnie: dom 100m² to cena od około 300 000 zł (stan deweloperski), co jest o 30-50% taniej niż dom murowany o tej samej powierzchni. Przygotujemy dla Ciebie bezpłatną wycenę!',
                },
                {
                  question: 'Czy dom SIP wymaga specjalnej konserwacji?',
                  answer: 'Nie, domy SIP nie wymagają specjalnej konserwacji. Utrzymanie jest takie samo jak w przypadku tradycyjnego domu. Dzięki braku mostków termicznych i doskonałej izolacji, ryzyko wilgoci i pleśni jest minimalne.',
                },
                {
                  question: 'Czy mogę rozbudować dom SIP w przyszłości?',
                  answer: 'Tak, domy SIP można bez problemu rozbudowywać. Technologia modułowa pozwala na łatwe dodawanie kolejnych pomieszczeń. Wiele naszych klientów najpierw buduje podstawowy dom, a później go rozbudowuje.',
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="bg-background rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary transition-colors"
                  >
                    <h3 className="text-lg font-heading pr-4">{faq.question}</h3>
                    <ChevronDown
                      className={`w-6 h-6 text-primary flex-shrink-0 transition-transform ${
                        openFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="kontakt" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Skontaktuj się z nami</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Wypełnij formularz, a oddzwonimy do Ciebie w ciągu 24 godzin z bezpłatną wyceną
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold mb-2">
                      Imię i nazwisko *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Jan Kowalski"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                      Numer telefonu *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="123 456 789"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                      Adres email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="jan.kowalski@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="area" className="block text-sm font-semibold mb-2">
                      Planowana powierzchnia domu (m²)
                    </label>
                    <input
                      type="text"
                      id="area"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="120"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold mb-2">
                      Dodatkowe informacje
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Opisz swoje potrzeby..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'sending' || formStatus === 'success'}
                    className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'sending' ? 'Wysyłanie...' : formStatus === 'success' ? 'Wysłano!' : 'Wyślij zapytanie'}
                  </button>

                  {formStatus === 'success' && (
                    <p className="text-sm text-center text-green-600 font-semibold">
                      Dziękujemy! Oddzwonimy do Ciebie w ciągu 24 godzin.
                    </p>
                  )}
                  {formStatus === 'error' && (
                    <p className="text-sm text-center text-red-500 font-semibold">
                      Coś poszło nie tak. Napisz do nas bezpośrednio na biurosiphouse@gmail.com
                    </p>
                  )}
                  {formStatus === 'idle' && (
                    <p className="text-sm text-center text-muted-foreground">
                      ✅ Oddzwonimy do Ciebie w ciągu 24 godzin
                    </p>
                  )}
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div className="bg-muted rounded-xl p-8">
                  <h3 className="text-2xl font-heading mb-6">Dane kontaktowe</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Tomasz Olejniczak</p>
                        <a
                          href="tel:533025030"
                          className="text-primary hover:underline text-lg"
                        >
                          533 025 030
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Oleksandr Iepishyn</p>
                        <a
                          href="tel:789191021"
                          className="text-primary hover:underline text-lg"
                        >
                          789 191 021
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Email</p>
                        <a
                          href="mailto:biurosiphouse@gmail.com"
                          className="text-primary hover:underline break-all block"
                        >
                          biurosiphouse@gmail.com
                        </a>
                        <a
                          href="mailto:t.olejniczak@siphouse.pl"
                          className="text-primary hover:underline break-all block mt-1"
                        >
                          t.olejniczak@siphouse.pl
                        </a>
                        <a
                          href="mailto:o.iepishyn@siphouse.pl"
                          className="text-primary hover:underline break-all block mt-1"
                        >
                          o.iepishyn@siphouse.pl
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Adres</p>
                        <p className="text-muted-foreground">Serbinowska 15/43, Kalisz</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Instagram className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Instagram</p>
                        <a
                          href="https://www.instagram.com/siphouse.com.pl"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          @siphouse.com.pl
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-accent text-accent-foreground rounded-xl p-8">
                  <h3 className="text-2xl font-heading mb-4">Działamy w całej Polsce</h3>
                  <p className="mb-4">
                    Realizujemy projekty domów SIP na terenie całego kraju. Skontaktuj się z nami, aby omówić szczegóły Twojej inwestycji.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      <span>Bezpłatna wycena w 24h</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      <span>Doradztwo techniczne</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      <span>Pomoc w finansowaniu</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      <span>Kompleksowa obsługa</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6">Gotowy na swój wymarzony dom?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Dołącz do setek zadowolonych klientów, którzy wybrali technologię SIP. Szybciej, taniej i cieplej!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={scrollToContact}
                  className="px-8 py-4 bg-background text-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                >
                  Zamów darmową wycenę
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="tel:533025030"
                  className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  533 025 030
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
