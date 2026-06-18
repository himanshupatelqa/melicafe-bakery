import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Star,
  Coffee,
  Croissant,
  Sandwich,
  EggFried,
  ArrowRight,
  Sparkles,
  Heart,
  ChefHat,
  ShoppingBag,
} from "lucide-react";
import heroImg from "@/assets/hero-coffee.jpg";
import heroCoffeeNewImg from "@/assets/hero-coffee-new.png";
import breadImg from "@/assets/menu-bread.jpg";
import { use3DTilt } from "@/hooks/use3DTilt";
import { Scroll3D } from "@/components/ui/Scroll3D";
import pastriesImg from "@/assets/menu-pastries.jpg";
import brunchImg from "@/assets/menu-brunch.jpg";
import savoryImg from "@/assets/menu-savory.jpg";
import interiorImg from "@/assets/cafe-interior.jpg";

/*
  ADMIN NOTE: Replace placeholder values below with verified Google Business
  Profile data before publishing.
*/
const PHONE_NUMBER = "+358 50 4408228"; // e.g. +358 40 123 4567
const WHATSAPP_NUMBER = "358504408228"; // digits only, e.g. 358401234567
const GOOGLE_RATING = "4.6"; // e.g. 4.7
const REVIEW_COUNT = "716"; // e.g. 240
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/45HW6NKGcfHZbZ1S8";
const INSTAGRAM_URL = "https://www.instagram.com/cafemelihesari/";
const FACEBOOK_URL = "https://www.facebook.com/CafeMeliHesari/";

const telHref = `tel:${PHONE_NUMBER.replace(/[^+\d]/g, "") || ""}`;
const waHref = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "") || ""}`;

const HOURS = [
  { day: "Monday", time: "Closed", closed: true },
  { day: "Tuesday", time: "8:00 – 18:00" },
  { day: "Wednesday", time: "8:00 – 18:00" },
  { day: "Thursday", time: "8:00 – 18:00" },
  { day: "Friday", time: "8:00 – 18:00" },
  { day: "Saturday", time: "9:00 – 18:00" },
  { day: "Sunday", time: "10:00 – 18:00" },
];

function getTodayStatus() {
  const today = new Date().getDay(); // 0 Sun .. 6 Sat
  const map = [6, 0, 1, 2, 3, 4, 5]; // map JS day -> HOURS index (Mon first)
  const entry = HOURS[map[today]];
  return entry;
}

interface TiltElementProps<T extends React.ElementType> {
  as?: T;
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
}

function TiltElement<T extends React.ElementType = "div">({
  as,
  children,
  className = "",
  maxTilt = 8,
  scale = 1.02,
  ...props
}: TiltElementProps<T> & Omit<React.ComponentPropsWithoutRef<T>, keyof TiltElementProps<T>>) {
  const Component = as || "div";
  const ref = use3DTilt(maxTilt, scale);
  return (
    <Component ref={ref as any} className={`card-3d ${className}`} {...props}>
      {children}
    </Component>
  );
}

function CoffeeBeanSVG({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M48.2,12.8 C40.1,6.1 27.6,7.5 20.3,16 C13,24.5 13.7,37 21.8,43.7 C29.9,50.4 42.4,49 49.7,40.5 C57,32 56.3,19.5 48.2,12.8 Z M32,32 C30,30 25,25 24,28 C23,31 28,36 30,38 C32,40 37,45 38,42 C39,39 34,34 32,32 Z"/>
    </svg>
  );
}

function SparkleSVG({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" />
    </svg>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meli Cafe & Bakery — Fresh Bakery, Coffee & Brunch in Helsinki" },
      {
        name: "description",
        content:
          "Meli Cafe & Bakery (CaffeMeli) on Helsinginkatu 11 — fresh bread, pastries, coffee, breakfast and brunch in the heart of Helsinki. Cozy neighborhood cafe in Kallio.",
      },
      { property: "og:title", content: "Meli Cafe & Bakery — Helsinki Bakery, Coffee & Brunch" },
      {
        property: "og:description",
        content:
          "Freshly baked bread, pastries and signature coffee on Helsinginkatu 11. Open daily for breakfast, brunch and coffee breaks.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CafeOrCoffeeShop",
          name: "Meli Cafe & Bakery",
          alternateName: "CaffeMeli",
          image: [heroImg],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Helsinginkatu 11",
            addressLocality: "Helsinki",
            addressCountry: "FI",
          },
          servesCuisine: ["Bakery", "Cafe", "Breakfast", "Brunch", "Balkan", "Bosnian"],
          url: "/",
          telephone: PHONE_NUMBER,
          sameAs: [INSTAGRAM_URL, FACEBOOK_URL, GOOGLE_MAPS_URL],
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "08:00",
              closes: "18:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "09:00",
              closes: "18:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Sunday",
              opens: "10:00",
              closes: "18:00",
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <TrustStrip />
      <About />
      <Menu />
      <WhyVisit />
      <Reviews />
      <LocationHours />
      <FinalCTA />
      <Footer />
      <StickyMobileBar />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gradient-warm flex items-center justify-center shadow-glow">
            <Coffee className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div
              className={`font-display text-lg font-bold ${scrolled ? "text-foreground" : "text-cream"}`}
            >
              Meli
            </div>
            <div
              className={`text-[10px] tracking-[0.2em] uppercase ${scrolled ? "text-muted-foreground" : "text-cream/70"}`}
            >
              Cafe & Bakery
            </div>
          </div>
        </a>
        <nav
          className={`hidden md:flex items-center gap-8 text-sm font-medium ${scrolled ? "text-foreground" : "text-cream"}`}
        >
          <a href="#about" className="hover:text-accent transition">
            Our Story
          </a>
          <a href="#menu" className="hover:text-accent transition">
            Menu
          </a>
          <a href="#reviews" className="hover:text-accent transition">
            Reviews
          </a>
          <a href="#visit" className="hover:text-accent transition">
            Visit
          </a>
        </nav>
        <a
          href="https://wolt.com/fi/fin/helsinki/restaurant/meli-cafe-bakery"
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00c2e8] text-white text-sm font-semibold shadow-cta hover:bg-[#00aed1] hover:scale-105 transition"
        >
          <ShoppingBag className="w-4 h-4" /> Order on Wolt
        </a>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const today = getTodayStatus();
  return (
    <section
      id="top"
      className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-[#211008] bg-no-repeat bg-cover bg-right"
      style={{
        backgroundImage: `linear-gradient(to right, #211008 15%, rgba(33, 16, 8, 0.7) 50%, rgba(33, 16, 8, 0) 85%), url(${heroCoffeeNewImg})`,
      }}
    >

      {/* Ambient bokeh overlay for extra depth and 3D floating elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-caramel/30 blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] rounded-full bg-terracotta/20 blur-3xl" />
        <CoffeeBeanSVG className="animate-float-3d-slow text-caramel w-16 h-16 absolute top-1/4 left-10" />
        <SparkleSVG className="animate-float-3d-medium text-caramel w-8 h-8 absolute top-1/3 right-1/4" />
        <CoffeeBeanSVG className="animate-float-3d-slow text-cinnamon w-12 h-12 absolute bottom-1/4 right-1/3" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center w-full">
        <Scroll3D className="lg:col-span-6 text-cream">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream/10 backdrop-blur-sm border border-cream/20 text-xs uppercase tracking-[0.2em] text-cream/90 mb-6 shadow-soft">
            <MapPin className="w-3.5 h-3.5 text-caramel" />
            HELSINGINKATU 11 · KALLIO, HELSINKI
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] text-balance">
            Fresh bakery,
            <br />
            warm coffee,
            <br />
            <span className="bg-gradient-crema italic">honest food.</span>
          </h1>

          <p className="mt-6 text-lg text-cream/80 max-w-xl text-balance">
            Fresh bread, pastries, coffee and comforting cafe favourites — served in the heart of
            Helsinki at Meli Cafe & Bakery.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <TiltElement
              as="a"
              href={telHref}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-warm text-primary-foreground font-semibold shadow-cta transition btn-shine text-sm"
            >
              <Phone className="w-4.5 h-4.5" /> Call Now
            </TiltElement>
            <TiltElement
              as="a"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-cream/30 text-cream font-semibold hover:bg-cream/10 transition text-sm"
            >
              <MapPin className="w-4.5 h-4.5" /> Get Directions
            </TiltElement>
          </div>

          <div className="mt-6">
            <TiltElement
              as="a"
              href="#menu"
              maxTilt={4}
              scale={1.01}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cream/85 hover:text-caramel transition group cursor-pointer"
            >
              View menu highlights
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </TiltElement>
          </div>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/80 border-t border-cream/10 pt-6">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-caramel text-caramel" />
              <span className="font-semibold text-cream">{GOOGLE_RATING}</span>
              <span className="text-cream/60">on Google</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-caramel" />
              <span>Today: {today.closed ? "Closed" : today.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-caramel" />
              <span>Helsinki · Kallio</span>
            </div>
          </div>
        </Scroll3D>

        {/* Right column empty spacer to let the background coffee pouring visual display freely on desktop */}
        <div className="lg:col-span-6 hidden lg:block" />
      </div>
    </section>
  );
}

/* ---------- TRUST STRIP ---------- */
function TrustStrip() {
  const items = [
    { icon: ChefHat, label: "Freshly baked daily" },
    { icon: Coffee, label: "Signature coffee" },
    { icon: Heart, label: "Helsinki local favourite" },
    { icon: EggFried, label: "Breakfast & brunch" },
  ];
  return (
    <section className="bg-cream border-y border-border relative overflow-hidden">
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <SparkleSVG className="animate-float-3d-slow text-caramel w-6 h-6 absolute top-1/2 left-8" />
        <SparkleSVG className="animate-float-3d-medium text-caramel w-4 h-4 absolute top-1/3 right-8" />
      </div>

      <Scroll3D className="max-w-7xl mx-auto px-5 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label }) => (
          <TiltElement
            key={label}
            maxTilt={5}
            scale={1.01}
            className="flex items-center gap-3 text-espresso p-2 rounded-xl hover:bg-beige/40 transition cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-warm/10 bg-beige flex items-center justify-center text-cinnamon shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">{label}</span>
          </TiltElement>
        ))}
      </Scroll3D>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <CoffeeBeanSVG className="animate-float-3d-slow text-cinnamon w-10 h-10 absolute top-12 left-1/4" />
        <SparkleSVG className="animate-float-3d-medium text-caramel w-6 h-6 absolute bottom-12 right-1/3" />
      </div>

      <Scroll3D className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="rounded-3xl overflow-hidden shadow-3d aspect-[4/5]">
            <img
              src={interiorImg}
              alt="Cozy warm interior of Meli Cafe & Bakery in Kallio Helsinki with fresh bread"
              loading="lazy"
              width={1536}
              height={1024}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-espresso text-cream rounded-2xl p-5 shadow-3d max-w-[200px] hidden md:block">
            <div className="font-display text-3xl font-bold text-caramel">Kallio</div>
            <div className="text-xs text-cream/70 mt-1">
              Your neighbourhood bakery-cafe on Helsinginkatu 11
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="text-xs uppercase tracking-[0.25em] text-cinnamon font-semibold mb-4">
            Our Story
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-balance text-foreground">
            A cozy Helsinki bakery-cafe, baking
            <span className="text-cinnamon italic"> from the heart.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-balance">
            Meli Cafe & Bakery — also known as CaffeMeli — is a warm neighbourhood spot on
            Helsinginkatu. We bake fresh bread and pastries every morning, pull honest coffee, and
            serve the kind of comforting food that turns a quick visit into a long stay.
          </p>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            Our menu draws from classic bakery traditions and stand-out Balkan / Bosnian-inspired
            specialties — perfect for breakfast, brunch, an afternoon coffee, or simply something
            fresh to take home.
          </p>

          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            {[
              { k: "Daily", v: "Fresh bakes" },
              { k: "Open", v: "6 days a week" },
              { k: "Made", v: "With love" },
            ].map((it) => (
              <TiltElement key={it.k} className="rounded-2xl bg-beige p-5 border border-border">
                <div className="font-display text-2xl font-bold text-espresso">{it.k}</div>
                <div className="text-sm text-muted-foreground mt-1">{it.v}</div>
              </TiltElement>
            ))}
          </div>
        </div>
      </Scroll3D>
    </section>
  );
}

/* ---------- MENU ---------- */
const MENU_CATEGORIES = [
  { id: "savoury", name: "Balkan & Savoury" },
  { id: "bakery", name: "Bakery & Doughnuts" },
  { id: "salads", name: "Fresh Salads" },
  { id: "coffee", name: "Specialty Coffee" },
];

const MENU_ITEMS = [
  // Balkan & Savoury
  {
    category: "savoury",
    title: "Cevapcici in Lepina",
    price: "€14.50",
    desc: "Ten authentic Bosnian grilled beef meatballs served inside our signature fluffy, house-baked warm lepina flatbread, accompanied by kajmak cream, ajvar relish, and chopped onions.",
    tag: "Balkan Specialty",
    img: savoryImg,
  },
  {
    category: "savoury",
    title: "Bosnian Burek",
    price: "€6.50",
    desc: "Traditional golden, crispy spiral puff pastry filled with seasoned minced beef or rich cottage cheese. Baked fresh daily.",
    tag: "Traditional",
    img: savoryImg,
  },
  {
    category: "savoury",
    title: "Filled Lepina Sandwich",
    price: "€12.90",
    desc: "Warm Bosnian flatbread baked in-house, stuffed with tender grilled chicken breast, melted cheese, fresh salad greens, and creamy kajmak.",
    tag: "House Favourite",
    img: savoryImg,
  },
  {
    category: "savoury",
    title: "Egg-Bacon Baguette (Kananmuna-Pekoni)",
    price: "€8.90",
    desc: "Freshly baked baguette loaded with sliced boiled eggs, crispy smoked bacon, melted cheese, remoulade, lettuce, cucumber, and tomatoes.",
    tag: "Savory Snack",
    img: savoryImg,
  },
  {
    category: "savoury",
    title: "Eggs with Spicy Sausage",
    price: "€6.50",
    desc: "Three fresh eggs cooked to order, served with grilled spicy Balkan sausage and warm house-baked flatbread.",
    tag: "Breakfast",
    img: brunchImg,
  },

  // Bakery & Doughnuts
  {
    category: "bakery",
    title: "Pistaasi Munkki (Pistachio Doughnut)",
    price: "€3.90",
    desc: "Our signature fluffy cardamom doughnut, generously filled with premium pistachio cream and topped with a Nutella drizzle.",
    tag: "Best Seller",
    img: pastriesImg,
  },
  {
    category: "bakery",
    title: "Buhtla (Sweet Filled Bun)",
    price: "€3.90",
    desc: "Traditional, pillow-soft Balkan pull-apart sweet dough roll filled with a rich Nutella center or sweet cherry jam.",
    tag: "Traditional Sweet",
    img: pastriesImg,
  },
  {
    category: "bakery",
    title: "Almond Croissant (Manteli)",
    price: "€3.60",
    desc: "Buttery, flaky laminated croissant filled with sweet almond frangipane and topped with toasted sliced almonds.",
    tag: "Baked Daily",
    img: pastriesImg,
  },
  {
    category: "bakery",
    title: "Berliininmunkki (Berlin Doughnut)",
    price: "€4.20",
    desc: "Classic soft, sugar-coated doughnut glazed with sweet pink icing and filled with delicious raspberry jam.",
    tag: "Local Favourite",
    img: pastriesImg,
  },
  {
    category: "bakery",
    title: "Traditional Sourdough Bread",
    price: "€4.50",
    desc: "A fresh, rustic loaf of our slow-fermented, thick-crusted sourdough bread. Baked fresh every morning.",
    tag: "Fresh Bread",
    img: pastriesImg,
  },

  // Fresh Salads
  {
    category: "salads",
    title: "Chicken Caesar Salad",
    price: "€13.90",
    desc: "Crisp romaine lettuce, tender grilled chicken breast, shaved parmesan, croutons, and our signature creamy Caesar dressing.",
    tag: "Fresh & Healthy",
    img: brunchImg,
  },
  {
    category: "salads",
    title: "Greek Salad",
    price: "€12.90",
    desc: "Fresh tomatoes, cucumbers, bell peppers, Kalamata olives, red onions, and block feta cheese drizzled with extra virgin olive oil.",
    tag: "Mediterranean",
    img: brunchImg,
  },
  {
    category: "salads",
    title: "Goat Cheese Salad",
    price: "€14.90",
    desc: "Warm toasted goat cheese on a bed of fresh mixed greens, served with sweet strawberries, walnuts, and a balsamic reduction.",
    tag: "Chef's Special",
    img: brunchImg,
  },

  // Specialty Coffee
  {
    category: "coffee",
    title: "Flat White",
    price: "€4.80",
    desc: "A double shot of premium espresso combined with velvety steamed milk. Excellent extraction and silky microfoam.",
    tag: "Barista Special",
    img: heroImg,
  },
  {
    category: "coffee",
    title: "Cappuccino",
    price: "€4.50",
    desc: "Perfectly balanced double shot of espresso, steamed milk, and a thick, rich layer of microfoam.",
    tag: "Classic Coffee",
    img: heroImg,
  },
  {
    category: "coffee",
    title: "Café Latte",
    price: "€4.50",
    desc: "Creamy caffe latte with double shot of espresso, steamed milk, and a delicate layer of foam.",
    tag: "Creamy Delight",
    img: heroImg,
  },
  {
    category: "coffee",
    title: "Fresh Orange Juice",
    price: "€6.90",
    desc: "Oranges squeezed fresh to order for a sweet, refreshing kick of vitamin C.",
    tag: "Cold Press",
    img: brunchImg,
  },
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState("savoury");

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-gradient-cream relative overflow-hidden">
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <SparkleSVG className="animate-float-3d-slow text-caramel w-8 h-8 absolute top-24 right-10" />
        <CoffeeBeanSVG className="animate-float-3d-medium text-cinnamon w-12 h-12 absolute bottom-24 left-10" />
      </div>

      <Scroll3D className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="text-xs uppercase tracking-[0.25em] text-cinnamon font-semibold mb-4">
            Menu Highlights
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Explore our
            <span className="text-cinnamon italic"> authentic menu.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            Indulge in our real Balkan specialties, fresh morning pastries, crispy salads, and expertly extracted specialty coffee.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 max-w-3xl mx-auto bg-beige/30 p-2 rounded-3xl border border-border/60">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-gradient-warm text-primary-foreground shadow-cta scale-105"
                  : "text-espresso/70 hover:bg-beige/60 hover:text-espresso"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu List (Typography-only, Two-column) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl mx-auto">
          {filteredItems.map((item) => (
            <TiltElement
              key={item.title}
              className="p-4 rounded-2xl hover:bg-beige/20 border border-transparent hover:border-border/30 group transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-cinnamon transition-colors duration-300">
                      {item.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-cream text-[9px] uppercase tracking-wider font-semibold text-cinnamon border border-cinnamon/10">
                      {item.tag}
                    </span>
                  </div>
                  {/* Dashed connector line */}
                  <div className="flex-grow border-b border-dashed border-espresso/15 mx-2 self-end mb-1" />
                  <span className="font-display text-base font-bold text-cinnamon shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </TiltElement>
          ))}
        </div>


      </Scroll3D>
    </section>
  );
}

/* ---------- WHY VISIT ---------- */
function WhyVisit() {
  const items = [
    { t: "Fresh bread & pastries daily", d: "Baked early every morning before we open." },
    { t: "Warm drinks & comforting food", d: "From morning cappuccino to a cozy lunch break." },
    { t: "Cozy Helsinki neighbourhood spot", d: "Right on Helsinginkatu — easy walk in Kallio." },
    { t: "Breakfast, brunch & coffee breaks", d: "Whether you have 10 minutes or two hours." },
    {
      t: "Friendly, no-fuss service",
      d: "Locals, families, friends and first-time visitors welcome.",
    },
    {
      t: "Balkan-style bakery specialties",
      d: "A taste you won&rsquo;t find on every Helsinki corner.",
    },
  ];
  return (
    <section className="py-24 bg-espresso text-cream relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] rounded-full bg-cinnamon/20 blur-3xl" />
      
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-15 pointer-events-none overflow-hidden">
        <CoffeeBeanSVG className="animate-float-3d-slow text-caramel w-14 h-14 absolute top-16 left-10" />
        <SparkleSVG className="animate-float-3d-medium text-caramel w-6 h-6 absolute bottom-16 right-10" />
      </div>

      <Scroll3D className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.25em] text-caramel font-semibold mb-4">
            Why Visit
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-balance">
            More than just a cafe —<span className="text-caramel italic"> your daily ritual.</span>
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <TiltElement
              key={it.t}
              className="rounded-2xl p-6 bg-cream/5 backdrop-blur border border-cream/10 hover:border-caramel/40"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-warm flex items-center justify-center font-display font-bold text-primary-foreground mb-4">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-xl font-semibold">{it.t}</h3>
              <p
                className="mt-2 text-sm text-cream/70"
                dangerouslySetInnerHTML={{ __html: it.d }}
              />
            </TiltElement>
          ))}
        </div>
      </Scroll3D>
    </section>
  );
}

/* ---------- REVIEWS ---------- */
function Reviews() {
  const reviews = [
    {
      quote: "As a Croatian, the ćevapi and lepina here were just like at home. This place has its own soul, a strong recommendation for anyone visiting Kallio!",
      name: "Croatian Guest",
      role: "Regular visitor",
    },
    {
      quote: "We ordered the lepina sandwich with egg and bacon, and it was truly delicious! Best breakfast spot in Helsinki.",
      name: "Brunch Fan",
      role: "Weekend guest",
    },
    {
      quote: "Best cup of coffee I have had in Finland! I had a flat white and the extraction was excellent, and the pistachio doughnuts are out of this world.",
      name: "Coffee Enthusiast",
      role: "Kallio resident",
    },
  ];
  return (
    <section id="reviews" className="py-24 bg-background relative overflow-hidden">
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <SparkleSVG className="animate-float-3d-slow text-cinnamon w-8 h-8 absolute top-12 left-12" />
        <CoffeeBeanSVG className="animate-float-3d-medium text-caramel w-10 h-10 absolute bottom-12 right-12" />
      </div>

      <Scroll3D className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="text-xs uppercase tracking-[0.25em] text-cinnamon font-semibold mb-4">
              Loved by locals
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground text-balance">
              {GOOGLE_RATING} stars from
              <span className="text-cinnamon italic"> {REVIEW_COUNT}+ </span>
              happy guests.
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="rounded-3xl bg-gradient-warm p-6 text-primary-foreground shadow-3d w-full max-w-sm">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-cream text-cream" />
                ))}
              </div>
              <div className="font-display text-4xl font-bold">{GOOGLE_RATING}</div>
              <div className="text-sm opacity-90 mt-1">Based on {REVIEW_COUNT} Google reviews</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <TiltElement
              key={i}
              className="bg-card border border-border p-6 shadow-card rounded-3xl"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-caramel text-caramel" />
                ))}
              </div>
              <p className="text-foreground italic leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
              <div className="mt-5 pt-5 border-t border-border">
                <div className="font-semibold text-foreground">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </div>
            </TiltElement>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {[
            "Freshly baked",
            "Helsinki local favourite",
            "Breakfast & brunch",
            "Cozy atmosphere",
          ].map((b) => (
            <span
              key={b}
              className="px-4 py-2 rounded-full bg-beige border border-border text-sm text-espresso font-medium"
            >
              {b}
            </span>
          ))}
        </div>
      </Scroll3D>
    </section>
  );
}

/* ---------- LOCATION / HOURS ---------- */
function LocationHours() {
  const today = getTodayStatus();
  return (
    <section id="visit" className="py-24 bg-gradient-cream relative overflow-hidden">
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <CoffeeBeanSVG className="animate-float-3d-slow text-cinnamon w-10 h-10 absolute top-24 right-1/4" />
        <SparkleSVG className="animate-float-3d-medium text-caramel w-6 h-6 absolute bottom-24 left-1/4" />
      </div>

      <Scroll3D className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10">
        {/* Hours card */}
        <div className="rounded-3xl bg-card border border-border p-8 shadow-card">
          <div className="text-xs uppercase tracking-[0.25em] text-cinnamon font-semibold mb-3">
            Opening Hours
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
            Open today:
            <span className={today.closed ? " text-muted-foreground" : " text-cinnamon"}>
              {" "}
              {today.time}
            </span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Stop by for breakfast, an afternoon coffee, or fresh bread to take home.
          </p>
          <ul className="mt-6 divide-y divide-border">
            {HOURS.map((h) => (
              <li
                key={h.day}
                className={`flex justify-between py-3 text-sm ${
                  h.day === today.day ? "font-semibold text-foreground" : "text-muted-foreground"
                }`}
              >
                <span>{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-2">
            <TiltElement
              as="a"
              href={telHref}
              className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-beige hover:bg-caramel/20 transition text-espresso"
            >
              <Phone className="w-5 h-5" />
              <span className="text-xs font-semibold">Call</span>
            </TiltElement>
            <TiltElement
              as="a"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-beige hover:bg-caramel/20 transition text-espresso"
            >
              <MapPin className="w-5 h-5" />
              <span className="text-xs font-semibold">Directions</span>
            </TiltElement>
          </div>
        </div>

        {/* Map card */}
        <div className="rounded-3xl overflow-hidden shadow-3d relative min-h-[400px] bg-espresso">
          <iframe
            title="Meli Cafe & Bakery location on map"
            src="https://www.google.com/maps?q=Helsinginkatu+11,+Helsinki&output=embed"
            className="absolute inset-0 w-full h-full grayscale-[20%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-cream/95 backdrop-blur p-4 shadow-3d flex items-center justify-between gap-3">
            <div>
              <div className="font-display font-bold text-espresso">Helsinginkatu 11</div>
              <div className="text-xs text-muted-foreground">Helsinki · Kallio neighbourhood</div>
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-warm text-primary-foreground text-sm font-semibold shadow-cta hover:scale-105 transition"
            >
              Open <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </Scroll3D>
    </section>
  );
}



/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-hero text-cream relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-cinnamon/20 blur-3xl" />
      
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-15 pointer-events-none overflow-hidden">
        <CoffeeBeanSVG className="animate-float-3d-slow text-caramel w-14 h-14 absolute top-10 left-1/4" />
        <SparkleSVG className="animate-float-3d-medium text-caramel w-8 h-8 absolute bottom-10 right-1/4" />
      </div>

      <Scroll3D className="relative max-w-4xl mx-auto px-5 lg:px-8 text-center">
        <Sparkles className="w-8 h-8 text-caramel mx-auto mb-4" />
        <h2 className="font-display text-4xl lg:text-6xl font-bold text-balance">
          Stop by for fresh pastries,
          <br />
          <span className="bg-gradient-crema italic">a warm coffee, a moment to slow down.</span>
        </h2>
        <p className="mt-6 text-lg text-cream/80 text-balance max-w-2xl mx-auto">
          Open today on Helsinginkatu 11. Call ahead or just walk in — we&rsquo;ll save you a seat.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <a
            href={telHref}
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-warm text-primary-foreground font-semibold shadow-cta hover:scale-105 transition btn-shine"
          >
            <Phone className="w-5 h-5" /> Call Now
          </a>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-cream/30 text-cream font-semibold hover:bg-cream/10 transition"
          >
            <MapPin className="w-5 h-5" /> Get Directions
          </a>
        </div>
      </Scroll3D>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-darkroast text-cream/80 py-12 relative overflow-hidden">
      {/* 3D floating background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <CoffeeBeanSVG className="animate-float-3d-slow text-cream w-10 h-10 absolute top-1/4 left-[8%]" />
        <CoffeeBeanSVG className="animate-float-3d-medium text-cream w-8 h-8 absolute bottom-1/4 right-[8%]" />
      </div>

      <Scroll3D>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-gradient-warm flex items-center justify-center">
                <Coffee className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-cream">Meli Cafe & Bakery</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-cream/60">CaffeMeli</div>
              </div>
            </div>
            <p className="text-sm text-cream/60 max-w-xs">
              Food, bread and pastries made with love — in the heart of Helsinki.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-caramel font-semibold mb-3">
              Visit
            </div>
            <p className="text-sm">Helsinginkatu 11</p>
            <p className="text-sm">Helsinki, Finland</p>
            <TiltElement
              as="a"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              maxTilt={4}
              scale={1.01}
              className="mt-2 inline-flex items-center gap-1 text-sm text-caramel hover:underline cursor-pointer"
            >
              Open in Google Maps <ArrowRight className="w-3 h-3" />
            </TiltElement>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-caramel font-semibold mb-3">
              Follow
            </div>
            <div className="flex gap-3">
              <TiltElement
                as="a"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                maxTilt={15}
                scale={1.1}
                className="w-11 h-11 rounded-full bg-gradient-warm flex items-center justify-center text-primary-foreground shadow-glow cursor-pointer"
              >
                <Instagram className="w-5 h-5" />
              </TiltElement>
              <TiltElement
                as="a"
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                maxTilt={15}
                scale={1.1}
                className="w-11 h-11 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center hover:bg-cream/20 transition cursor-pointer"
              >
                <Facebook className="w-5 h-5" />
              </TiltElement>
            </div>
            <p className="mt-3 text-xs text-cream/50">
              Follow @cafemelihesari for daily fresh bakes.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 mt-10 pt-6 border-t border-cream/10 text-xs text-cream/50 flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} Meli Cafe & Bakery · CaffeMeli</span>
          <span>Helsinginkatu 11 · Helsinki · Finland</span>
        </div>
      </Scroll3D>
    </footer>
  );
}

/* ---------- STICKY MOBILE BAR ---------- */
function StickyMobileBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-background/95 backdrop-blur-md border-t border-border shadow-3d">
      <div className="grid grid-cols-2 gap-1 p-2">
        <a
          href={telHref}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 rounded-xl bg-gradient-warm text-primary-foreground"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[11px] font-semibold">Call</span>
        </a>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 rounded-xl bg-espresso text-cream"
        >
          <MapPin className="w-5 h-5" />
          <span className="text-[11px] font-semibold">Directions</span>
        </a>
      </div>
    </div>
  );
}
