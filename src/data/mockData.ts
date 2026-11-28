/**
 * Mock content for the homepage replica.
 * Images: Unsplash (each ID verified to resolve). Names, codes, prices and
 * phone numbers are fictional placeholders — replace with CRM data.
 */

const img = (id: string, w = 900, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=80`;

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */
export const siteConfig = {
  brand: "CENTURY 21",
  brandSub: "Albania",
  phone: "+355 42 212 100",
  crm: "BSP Real Estate CRM",
  festiveBadge: { enabled: false, title: "Gëzuar 28 Nëntorin!", hint: "Kliko për fishekzjarre" },
};

export type SocialKey = "facebook" | "instagram" | "linkedin";
export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
];

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Pronat", href: "/properties" },
  { label: "Zyrat", href: "/offices" },
  { label: "Team 21", href: "/team-21" },
  { label: "Agjentet", href: "/agents" },
  { label: "Rreth Nesh", href: "/about-us" },
  { label: "Karriera", href: "/career" },
];

export const footerColumns: { label: string; href: string }[][] = [
  [
    { label: "Kreu", href: "/" },
    { label: "Pronat", href: "/properties" },
    { label: "Zyrat", href: "/offices" },
    { label: "Agjentet", href: "/agents" },
  ],
  [
    { label: "Apartmente", href: "/properties?type=apartment" },
    { label: "Vila", href: "/properties?type=villa" },
    { label: "Zyra", href: "/properties?type=office" },
    { label: "Toka", href: "/properties?type=land" },
    { label: "Shtepi me qira", href: "/properties?business_type=rent" },
    { label: "Shtepi ne shitje", href: "/properties?business_type=sale" },
    { label: "Shtepi me qira ne Tirane", href: "/properties?business_type=rent&city=tirana" },
    { label: "Shtepi me qira ne Durres", href: "/properties?business_type=rent&city=durres" },
    { label: "Shtepi me qira ne Vlore", href: "/properties?business_type=rent&city=vlore" },
    { label: "Shtepi me qira ne Sarande", href: "/properties?business_type=rent&city=sarande" },
    { label: "Shtepi ne shitje Shkoder", href: "/properties?business_type=sale&city=shkoder" },
  ],
  [
    { label: "Blog", href: "/blog" },
    { label: "Karriera", href: "/career" },
  ],
  [
    { label: "Na Kontaktoni", href: "/contact" },
    { label: "Politika e privatesise", href: "/privacy-policy" },
  ],
];

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export const heroSlides = [
  { src: img("1600573472550-8090b5e0745e", 1920), alt: "Sallon me dritare të mëdha industriale" },
  { src: img("1618221195710-dd6b41faaea6", 1920), alt: "Kuzhinë dhe sallon i hapur" },
];

export type CategoryIcon =
  | "villa" | "apartment" | "land" | "shop" | "office" | "house" | "warehouse" | "garage" | "hotel";

export const categories: { label: string; icon: CategoryIcon; href: string }[] = [
  { label: "Vila", icon: "villa", href: "/properties?type=villa" },
  { label: "Apartamente", icon: "apartment", href: "/properties?type=apartment" },
  { label: "Toka", icon: "land", href: "/properties?type=land" },
  { label: "Dyqane", icon: "shop", href: "/properties?type=shop" },
  { label: "Zyre", icon: "office", href: "/properties?type=office" },
  { label: "Shtëpi", icon: "house", href: "/properties?type=house" },
  { label: "Magazina", icon: "warehouse", href: "/properties?type=warehouse" },
  { label: "Garazhe", icon: "garage", href: "/properties?type=garage" },
  { label: "Hotele", icon: "hotel", href: "/properties?type=hotel" },
];

/* ------------------------------------------------------------------ */
/* Properties                                                          */
/* ------------------------------------------------------------------ */
export type BusinessType = "sale" | "rent";

export interface Property {
  id: string;
  code: string;
  title: string;
  address: string;
  type: string;
  area: number;
  rooms: number;
  price: number | null;
  business: BusinessType;
  views: number;
  images: string[];
}

export const featuredProperties: Property[] = [
  {
    id: "f1", code: "BOT132784", title: "Godine Individuale Per Biznes Ne Rrugen E Durresit",
    address: "Rruga e Durrësit, Tiranë", type: "Commercial", area: 240, rooms: 1,
    price: 720000, business: "sale", views: 1057, images: [img("1600596542815-ffad4c1539a9", 900)],
  },
  {
    id: "f2", code: "TRN128455", title: "Vile Moderne Me Pishine Ne Lunder",
    address: "Lundër, Tiranë", type: "Vilë", area: 420, rooms: 5,
    price: 1250000, business: "sale", views: 2311, images: [img("1613490493576-7fde63acd811", 900)],
  },
  {
    id: "f3", code: "DRS130912", title: "Apartament 2+1 Me Pamje Nga Deti Ne Plazh",
    address: "Plazh, Durrës", type: "Apartament", area: 112, rooms: 2,
    price: 168000, business: "sale", views: 894, images: [img("1580041065738-e72023775cdc", 900)],
  },
  {
    id: "f4", code: "VLR127330", title: "Vile Me Oborr Dhe Pishine Ne Uji I Ftohte",
    address: "Uji i Ftohtë, Vlorë", type: "Vilë", area: 310, rooms: 4,
    price: null, business: "sale", views: 1622, images: [img("1613977257363-707ba9348227", 900)],
  },
  {
    id: "f5", code: "TRN131208", title: "Apartament Luksoz 3+1 Ne Bllok",
    address: "Rruga Ismail Qemali, Tiranë", type: "Apartament", area: 165, rooms: 3,
    price: 1800, business: "rent", views: 3048, images: [img("1600566753190-17f0baa2a6c3", 900)],
  },
  {
    id: "f6", code: "SRD129774", title: "Shtepi Private Ne Kodren E Qytetit",
    address: "Lagjia 4, Sarandë", type: "Shtëpi", area: 280, rooms: 4,
    price: 540000, business: "sale", views: 711, images: [img("1580587771525-78b9dba3b914", 900)],
  },
];

const interiors = [
  "1502672260266-1c1ef2d93688", "1522708323590-d24dbb6b0267", "1493809842364-78817add7ffb",
  "1484154218962-a197022b5858", "1586023492125-27b2c045efd7", "1613545325278-f24b0cae1224",
  "1516455590571-18256e5bb9ff", "1618221195710-dd6b41faaea6", "1631679706909-1844bbd07221",
  "1616594039964-ae9021a400a0", "1560448204-e02f11c3d0e2", "1554995207-c18c203602cb",
  "1501183638710-841dd1904471", "1505693416388-ac5ce068fe85", "1600210492486-724fe5c67fb0",
  "1600607687939-ce8a6c25118c", "1600566753190-17f0baa2a6c3",
];
/** Cover + two interior shots, never repeating the cover. */
const gallery = (cover: string, i: number) => {
  const pool = interiors.filter((id) => id !== cover);
  return [cover, pool[(i * 2) % pool.length], pool[(i * 2 + 1) % pool.length]].map((id) => img(id, 600));
};

const listedRaw: Omit<Property, "id" | "images">[] = [
  { code: "TRN133012", title: "Apartament 1+1 Prane Liqenit Artificial 🌿", address: "Rruga e Elbasanit, Tiranë", type: "Apartament", area: 68, rooms: 1, price: 650, business: "rent", views: 412 },
  { code: "DRS133047", title: "Apartament 2+1 Ne Shkembin E Kavajes", address: "Shkëmbi i Kavajës, Durrës", type: "Apartament", area: 96, rooms: 2, price: 112000, business: "sale", views: 538 },
  { code: "TRN132990", title: "Zyre Ne Qender Te Tiranes", address: "Bulevardi Dëshmorët e Kombit, Tiranë", type: "Zyrë", area: 140, rooms: 4, price: 2400, business: "rent", views: 276 },
  { code: "VLR132871", title: "Vile Buze Detit Ne Radhime 🌊", address: "Radhimë, Vlorë", type: "Vilë", area: 350, rooms: 5, price: 890000, business: "sale", views: 1340 },
  { code: "TRN132855", title: "Dyqan Ne Rrugen E Kavajes", address: "Rruga e Kavajës, Tiranë", type: "Dyqan", area: 85, rooms: 1, price: 1500, business: "rent", views: 198 },
  { code: "SHK132820", title: "Shtepi Tradicionale Ne Qender", address: "Rruga Kolë Idromeno, Shkodër", type: "Shtëpi", area: 190, rooms: 4, price: 230000, business: "sale", views: 455 },
  { code: "TRN132801", title: "Apartament 3+1 Ne Kompleksin Square 21", address: "Rruga Myslym Shyri, Tiranë", type: "Apartament", area: 148, rooms: 3, price: 315000, business: "sale", views: 902 },
  { code: "SRD132788", title: "Apartament Me Pamje Nga Deti", address: "Rruga Butrinti, Sarandë", type: "Apartament", area: 74, rooms: 1, price: 98000, business: "sale", views: 621 },
  { code: "PGR132760", title: "Vile Prane Liqenit Te Ohrit", address: "Tushemisht, Pogradec", type: "Vilë", area: 260, rooms: 4, price: null, business: "sale", views: 377 },
  { code: "TRN132741", title: "Toke Per Ndertim Ne Farke", address: "Farkë, Tiranë", type: "Tokë", area: 2100, rooms: 0, price: 380000, business: "sale", views: 254 },
  { code: "DRS132733", title: "Apartament 2+1 Ne Golem Per Sezonin", address: "Golem, Durrës", type: "Apartament", area: 88, rooms: 2, price: 900, business: "rent", views: 688 },
  { code: "TRN132702", title: "Penthouse Me Tarrace Ne Komunen E Parisit", address: "Komuna e Parisit, Tiranë", type: "Penthouse", area: 210, rooms: 3, price: 465000, business: "sale", views: 1489 },
];

const listedCovers = [
  "1522708323590-d24dbb6b0267", "1527030280862-64139fba04ca", "1497366216548-37526070297c",
  "1512917774080-9991f1c4c750", "1441986300917-64674bd600d8", "1576941089067-2de3c901e126",
  "1600607687939-ce8a6c25118c", "1580041065738-e72023775cdc", "1449844908441-8829872d2607",
  "1500382017468-9049fed747ef", "1502672260266-1c1ef2d93688", "1613545325278-f24b0cae1224",
];

export const listedProperties: Property[] = listedRaw.map((p, i) => ({
  ...p,
  id: `l${i + 1}`,
  images: gallery(listedCovers[i], i),
}));

/** `720,000 €` — comma thousands, space, euro sign (§3.1). Fixed locale avoids hydration mismatches. */
export const formatPrice = (price: number) => `${price.toLocaleString("en-US")} €`;

/* ------------------------------------------------------------------ */
/* Map section cities (§2.6)                                           */
/* ------------------------------------------------------------------ */
export const mapCities = [
  { key: "tirana", label: "Tirana", region: "tirane" },
  { key: "vlore", label: "Vlorë", region: "vlore" },
  { key: "durres", label: "Durrës", region: "durres" },
  { key: "shkoder", label: "Shkodër", region: "shkoder" },
  { key: "pogradec", label: "Pogradec", region: "korce" },
  { key: "sarande", label: "Sarandë", region: "vlore" },
] as const;

/* ------------------------------------------------------------------ */
/* City slider (§2.7)                                                  */
/* ------------------------------------------------------------------ */
export const cityImagesBg = img("1499678329028-101435549a4e", 1920);

export const citySlides = [
  { name: "Tirana", count: 6321, image: img("1527030280862-64139fba04ca", 800) },
  { name: "Durrës", count: 2148, image: img("1505142468610-359e7d316be0", 800) },
  { name: "Vlorë", count: 1764, image: img("1499678329028-101435549a4e", 800) },
  { name: "Sarandë", count: 982, image: img("1501785888041-af3ef285b470", 800) },
  { name: "Shkodër", count: 611, image: img("1515859005217-8a1f08870f59", 800) },
  { name: "Golem", count: 540, image: img("1507525428034-b723cf961d3e", 800) },
  { name: "Pogradec", count: 318, image: img("1506905925346-21bda4d32df4", 800) },
  { name: "Himarë", count: 296, image: img("1519046904884-53103b34b206", 800) },
];

/* ------------------------------------------------------------------ */
/* Sell CTA (§2.8)                                                     */
/* ------------------------------------------------------------------ */
export const sellImage = img("1494526585095-c41746248156", 900, 1200);
export const sellSteps = ["Paraqitni pronën tuaj", "Vlerësimi i pasurisë", "Merrni oferta"];

/* ------------------------------------------------------------------ */
/* Agents (§2.9)                                                       */
/* ------------------------------------------------------------------ */
export const agents = [
  { name: "Arben Hoxha", role: "Senior Agent", photo: img("1507003211169-0a1dd7228f2d", 500, 900) },
  { name: "Elira Kola", role: "Agent", photo: img("1494790108377-be9c29b29330", 500, 900) },
  { name: "Dritan Meta", role: "Partner Agent", photo: img("1500648767791-00dcc994a43e", 500, 900) },
  { name: "Anisa Gjoka", role: "Licensed Agent", photo: img("1438761681033-6461ffad8d80", 500, 900) },
  { name: "Klajdi Shehu", role: "Assistant Agent", photo: img("1472099645785-5658abf4ff4e", 500, 900) },
  { name: "Megi Leka", role: "Senior Agent", photo: img("1544005313-94ddf0286df2", 500, 900) },
  { name: "Sara Dervishi", role: "Agent", photo: img("1534528741775-53994a69daeb", 500, 900) },
  { name: "Ermal Basha", role: "Licensed Agent", photo: img("1506794778202-cad84cf45f1d", 500, 900) },
  { name: "Ilda Prifti", role: "Partner Agent", photo: img("1573496359142-b8d87734a5a2", 500, 900) },
  { name: "Gentian Rama", role: "Senior Agent", photo: img("1560250097-0b93528c311a", 500, 900) },
];

/* ------------------------------------------------------------------ */
/* Banner / About / Testimonials                                       */
/* ------------------------------------------------------------------ */
export const bannerImage = img("1568605114967-8130f3a36994", 1920);

export const aboutText =
  "Century 21 Albania është rrjeti më i madh i pasurive të paluajtshme në vend, me zyra në qytetet kryesore dhe qindra agjentë të licencuar. Ne ju shoqërojmë në çdo hap — nga vlerësimi i pronës dhe marketingu profesional, deri te negociata dhe nënshkrimi i kontratës — me transparencë dhe standardet e një marke ndërkombëtare.";

export const testimonialImages = {
  light: img("1586023492125-27b2c045efd7", 900, 1100),
  dark: img("1496417263034-38ec4f0b665a", 900, 1100),
};

export const testimonials = [
  {
    name: "Për Jurida Hoxha",
    message:
      "Shërbim i shkëlqyer nga fillimi deri në fund! Agjenti ishte gjithmonë i disponueshëm, na tregoi prona që përputheshin saktësisht me kërkesat tona dhe na ndihmoi me të gjitha procedurat ligjore. E rekomandoj pa hezitim këdo që kërkon një shtëpi të re në Tiranë.",
  },
  {
    name: "Për Erion Malaj",
    message:
      "Shitëm apartamentin tonë në Durrës brenda tre javësh. Vlerësimi ishte realist, fotot profesionale dhe komunikimi i vazhdueshëm. Ndihesha i qetë sepse dija që çdo detaj ishte në duar të sigurta.",
  },
  {
    name: "Për Blerina Çela",
    message:
      "Si familje që jetojmë jashtë vendit, kishim nevojë për dikë të besueshëm. Ekipi organizoi vizita virtuale, verifikoi dokumentet dhe na përfaqësoi në noter. Profesionalizëm i rrallë!",
  },
  {
    name: "Për Andi Topi",
    message:
      "Gjeta zyrën ideale për biznesin tim në qendër të Tiranës. Agjenti negocioi një çmim shumë më të mirë nga sa prisja dhe na këshilloi për çdo kusht të kontratës së qirasë.",
  },
  {
    name: "Për Klea Duka",
    message:
      "Përvojë fantastike! Blemë vilën tonë të ëndrrave në Vlorë. Nga vizita e parë deri te dorëzimi i çelësave gjithçka u menaxhua me kujdes dhe me shumë mirësjellje.",
  },
  {
    name: "Për Mario Gjini",
    message:
      "Ekip shumë korrekt dhe i përgatitur. Më ndihmuan të krahasoj disa oferta, të kuptoj tregun dhe në fund të marr vendimin e duhur pa asnjë presion.",
  },
];

/* ------------------------------------------------------------------ */
/* Offices / agencies (Zyrat) — not rendered on the homepage (§2)      */
/* ------------------------------------------------------------------ */
export interface Office {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  image: string;
}

export const offices: Office[] = [
  { id: "o1", name: "Century 21 Tirana Center", city: "Tiranë", address: "Bulevardi Dëshmorët e Kombit", phone: "+355 42 212 101", image: img("1497366216548-37526070297c", 800) },
  { id: "o2", name: "Century 21 Blloku", city: "Tiranë", address: "Rruga Ismail Qemali", phone: "+355 42 212 102", image: img("1497366811353-6870744d04b2", 800) },
  { id: "o3", name: "Century 21 Durrës", city: "Durrës", address: "Shëtitorja Taulantia", phone: "+355 52 212 103", image: img("1527030280862-64139fba04ca", 800) },
  { id: "o4", name: "Century 21 Vlorë", city: "Vlorë", address: "Lungomare, Vlorë", phone: "+355 33 212 104", image: img("1499678329028-101435549a4e", 800) },
  { id: "o5", name: "Century 21 Sarandë", city: "Sarandë", address: "Rruga Butrinti", phone: "+355 85 212 105", image: img("1501785888041-af3ef285b470", 800) },
  { id: "o6", name: "Century 21 Shkodër", city: "Shkodër", address: "Rruga Kolë Idromeno", phone: "+355 22 212 106", image: img("1515859005217-8a1f08870f59", 800) },
];
