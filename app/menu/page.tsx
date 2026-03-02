/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Menu — Le Bulgogi",
  description:
    "Explore Le Bulgogi's authentic 100% Halal Korean menu in Ajax, Ontario — Table BBQ, Korean Fried Chicken, Mains, Appetizers, Specials and more.",
};

/* ─── Types ─── */
interface MenuItem {
  code?: string;
  name: string;
  korean?: string;
  description: string;
  price: string;
  badge?: string;
  sub?: string;
}
interface MenuSection {
  title: string;
  subtitle?: string;
  note?: string;
  items: MenuItem[];
}

/* ─── Menu Data ─── */
const tableBBQ: MenuSection = {
  title: "Table BBQ",
  subtitle: "Authentic Korean charcoal grill — served tableside",
  note: "Minimum order of 2 · Mix items for $3 extra · Rice not included (+$3)",
  items: [
    { name: "Galbi Jjim", korean: "갈비찜", description: "Tender braised ribs in a delicious, rich soy sauce", price: "$26.99" },
    { name: "Slice Prime Beef Rib", korean: "갈비살", description: "Beef boneless prime short rib 250g", price: "$28.99" },
    { name: "Finger Meat", korean: "늑간살", description: "Beef rib finger meat 250g", price: "$23.99" },
    { name: "Beef Short Plate", korean: "우삼겹", description: "Thin sliced beef belly 250g", price: "$22.99" },
    { name: "Bulgogi", korean: "불고기", description: "Thin sliced AAA Angus marinated beef blade 500g", price: "$24.99", badge: "House Classic" },
    { name: "La Galbi", korean: "LA 갈비", description: "Marinated Korean style prime short rib 500g", price: "$32.99", badge: "Signature" },
    { name: "Spicy Chicken", korean: "매운닭갈비", description: "Hot spicy chicken thigh 400g", price: "$22.99" },
  ],
};

const appetizer: MenuSection = {
  title: "Appetizer",
  subtitle: "Crispy, savoury Korean street-food starters",
  items: [
    { code: "A1",  name: "Fries & Dip",              description: "Crispy potato fries served with your choice of dipping sauce",                                                                                         price: "$9.00" },
    { code: "A2",  name: "Secret Fries 🌶",           description: "Crispy potato fries drizzled with our sweet and chilli sauce with mayo",                                                                               price: "$10.00" },
    { code: "A3",  name: "Hot Spicy Fries 🌶🌶",      description: "Crispy potato fries drizzled with spicy Korean red chilli sauce with mayo",                                                                            price: "$10.00" },
    { code: "A4",  name: "Cheesling Fries",           description: "Crispy potato fries tossed with bb.q's special cheese powder",                                                                                         price: "$10.00" },
    { code: "A5",  name: "Kimchi Fries 🌶",           description: "Crispy potato fries topped with stir-fried kimchi paste, cream sauce, green onions & sesame seeds",                                                    price: "$13.00" },
    { code: "A6",  name: "Beef Bulgogi Fries",        description: "Crispy potato fries topped with bulgogi, soy garlic sauce, cream onion sauce, green onions & sesame seeds",                                            price: "$13.00" },
    { code: "A7",  name: "Cheese Balls 6pcs",         description: "Deep-fried rice balls stuffed with your choice of flavour",                                                                                             price: "$6.50 / $10.00", badge: "BEST", sub: "Original | Sweet Potato | Chocolate" },
    { code: "A8",  name: "Assorted Cheese Balls",     description: "2 pieces each of Cheese, Sweet Potato and Chocolate balls",                                                                                             price: "$6.50 / $11.00" },
    { code: "A9",  name: "So-Dukk So-Dukk",          description: "Crispy fried sausages and rice cakes topped with spicy secret sauce",                                                                                   price: "$10.00" },
    { code: "A10", name: "Corn Cheese",               description: "Creamy, melted cheese over sweet corn, baked to golden perfection",                                                                                     price: "$8.00" },
    { code: "A11", name: "Onion Rings",               description: "Crispy, golden-fried sweet onion slices drizzled with secret sauce and cheesling powder",                                                              price: "$8.00" },
    { code: "A12", name: "Crispy Shrimp Menbosha 6pcs", description: "Deep-fried minced shrimp stuffed toasts served with your choice of dipping sauce or powder",                                                       price: "$14.00", sub: "With Dip | Cheesling" },
    { name: "Spicy Dukk-Bokki 🌶", korean: "떡볶이",    description: "Stir-fried rice cakes & fish cakes in traditional Korean spicy sauce, topped with green onions and boiled egg",                                     price: "$15.00" },
    { name: "Cream Dukk-Bokki",   korean: "크림떡볶이", description: "Stir-fried rice cakes, sausage and onion in a rich cream sauce",                                                                                     price: "$16.00" },
  ],
};

const mains: MenuSection = {
  title: "Main",
  subtitle: "Hearty Korean mains — all include a bowl of rice",
  note: "Includes bowl of rice",
  items: [
    { name: "La Galbi",           korean: "LA 갈비",    description: "Marinated Korean style prime short rib",                          price: "$32.99" },
    { name: "Galbi Tang",         korean: "갈비탕",     description: "Large beef rib broth",                                             price: "$19.99" },
    { name: "Tteokgalbi",         korean: "떡갈비",     description: "Grilled minced Korean style short rib marinated in soy sauce",     price: "$19.99" },
    { name: "Bulgogi (Iron Plate)", korean: "철판불고기", description: "Thin sliced beef with veggies",                                  price: "$18.99", sub: "Soy or Spicy" },
    { name: "Bulgogi in Broth",   korean: "뚝배기 불고기", description: "Thin sliced beef with veggies in broth",                       price: "$18.99" },
    { name: "Soft Tofu Soup",     korean: "순두부찌개", description: "Spicy tofu soup with veggies",                                    price: "$16.99", sub: "Beef | Seafood | Mushroom" },
    { name: "Stone Pot Bibimbap", korean: "돌솥비빔밥", description: "Rice mixed with veggies and spicy sauce in stone pot",            price: "$16.99", badge: "Popular", sub: "Beef | Chicken | Mushroom | Tofu" },
    { name: "Fried Rice",         korean: "볶음밥",     description: "Korean style fried rice",                                         price: "$13.99", sub: "Veggie | Kimchi | Chicken" },
  ],
};

const friedChicken: MenuSection = {
  title: "Korean Fried Chicken",
  subtitle: "Boneless (1.2lb) or Wing (1.2lb) — crispy, sauced, and sensational",
  items: [
    { name: "Fried",  description: "Golden fried chicken or classic fried chicken",             price: "$23.00", sub: "Golden | Classic" },
    { name: "Sauced", description: "Your choice of sauce on crispy double-fried chicken",        price: "$24.00",
      sub: "Secret Sauce · Hot Spicy · Soy Garlic · Honey Garlic · Cheesling · Caribbean Spice · Gangjeong · Mala Hot · Gangnam Style · Galbi Q · Creamy Onion · Creamy Jalapeño" },
  ],
};

const specials: MenuSection = {
  title: "Specials",
  subtitle: "Chef's recommendations and seasonal favourites",
  items: [
    { name: "Honey Butter Bread",  description: "Fluffy bread filled with honey and butter, topped with whipped cream, chocolate syrup, and cinnamon",                       price: "$9.99",  badge: "Dessert" },
    { name: "Tteokbokki Jeongol",  korean: "떡볶이 전골", description: "Spicy rice cake hot pot. Add Combo +$13 — includes Beef Kimbap + Dumpling + Deep Fried Seaweed",     price: "$29.99" },
    { name: "Chicken Kalguksu",    korean: "닭 칼국수",   description: "Rich, deep broth simmered with chicken bones for over 5 hours",                                       price: "$17.99", badge: "Season Special" },
    { name: "Chicken Gomtang",     korean: "닭 곰탕",     description: "Milky chicken bone broth slow-simmered to silky perfection",                                          price: "$16.99", badge: "Season Special" },
    { name: "Dakdoritang",         korean: "닭도리탕",    description: "Korean spicy chicken stew — bold, fiery and deeply satisfying",                                        price: "$39.99" },
  ],
};

const lunchSpecials: MenuSection = {
  title: "Lunch Specials",
  subtitle: "Open – 4:00pm · Each plate $11.99",
  note: "$11.99 each · Available Open–4pm, every day",
  items: [
    { name: "Monday",    description: "Bibimbap — rice bowl with seasoned vegetables and gochujang",           price: "$11.99" },
    { name: "Tuesday",   description: "Bibimbap — rice bowl with seasoned vegetables and gochujang",           price: "$11.99" },
    { name: "Wednesday", description: "Galbi Tang — large beef rib broth (*rice not included)",                price: "$11.99" },
    { name: "Thursday",  description: "Tofu Soup — spicy soft tofu stew (*rice not included)",                 price: "$11.99" },
    { name: "Friday",    description: "Fried Chicken Over Rice",                                               price: "$11.99" },
    { name: "Saturday",  description: "Shrimp Menbosha — crispy deep-fried shrimp stuffed toasts",            price: "$11.99" },
    { name: "Sunday",    description: "Japchae — glass noodles stir-fried with seasonal vegetables",           price: "$11.99" },
  ],
};

const drinks: MenuSection = {
  title: "Drinks",
  subtitle: "Soft drinks and signature mocktails",
  items: [
    { name: "Coke",                  description: "355ml",               price: "$3.00" },
    { name: "Diet Coke",             description: "355ml",               price: "$3.00" },
    { name: "Zero Coke",             description: "355ml",               price: "$3.00" },
    { name: "Sprite",                description: "355ml",               price: "$3.00" },
    { name: "Ginger Ale",            description: "355ml",               price: "$3.00" },
    { name: "Fuze Iced Tea",         description: "341ml",               price: "$3.00" },
    { name: "Water",                 description: "500ml",               price: "$3.00" },
    { name: "Orange Juice",          description: "Freshly poured",      price: "$4.00" },
    { name: "Pineapple Juice",       description: "Freshly poured",      price: "$4.00" },
    { name: "Orange Shower",         description: "House signature mocktail", price: "$9.50", badge: "Mocktail" },
    { name: "Grape Mojito",          description: "House signature mocktail", price: "$9.50", badge: "Mocktail" },
    { name: "Tropical Crush",        description: "House signature mocktail", price: "$9.50", badge: "Mocktail" },
    { name: "Driving Sunrise",       description: "House signature mocktail", price: "$9.50", badge: "Mocktail" },
    { name: "Barbados Surprise",     description: "House signature mocktail", price: "$9.50", badge: "Mocktail" },
  ],
};

const allSections = [tableBBQ, appetizer, mains, friedChicken, specials, lunchSpecials, drinks];

/* ─── Item row — dark theme ─── */
function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="py-4 border-b border-[#F5ECD7]/[0.07] last:border-0">
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            {item.code && (
              <span className="text-[10px] tracking-widest font-['Lato'] font-bold text-[#C4922A]/40 shrink-0">
                {item.code}
              </span>
            )}
            <span className="font-semibold text-[#F5ECD7] text-base leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              {item.name}
            </span>
            {item.korean && (
              <span className="text-[#C4922A]/70 text-sm italic" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                {item.korean}
              </span>
            )}
            {item.badge && (
              <span className="text-[10px] tracking-widest uppercase font-['Lato'] font-bold text-[#C4922A] bg-[#C4922A]/15 px-2 py-0.5 rounded-sm shrink-0">
                {item.badge}
              </span>
            )}
          </div>
          <p className="text-[#EDE0C4]/55 text-sm mt-0.5 leading-snug" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
            {item.description}
          </p>
          {item.sub && (
            <p className="text-[#C4922A]/45 text-xs mt-1 font-['Lato'] tracking-wide">{item.sub}</p>
          )}
        </div>
        {item.price && (
          <span className="shrink-0 text-[#C4922A] font-bold text-base ml-4 mt-0.5 whitespace-nowrap" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {item.price}
          </span>
        )}
      </div>
    </div>
  );
}

/* ─── Lunch row — dark theme ─── */
function LunchRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#F5ECD7]/[0.07] last:border-0">
      <div>
        <p className="font-semibold text-[#F5ECD7] text-sm" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          {item.name}
        </p>
        <p className="text-[#EDE0C4]/55 text-sm" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
          {item.description}
        </p>
      </div>
      <span className="shrink-0 text-[#C4922A] font-bold text-sm ml-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
        {item.price}
      </span>
    </div>
  );
}

export default function MenuPage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <img src="/gallery/img-03.jpg" alt="" aria-hidden="true" className="hero-bg-img" style={{ filter: "brightness(0.45)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(8,3,8,0.75) 0%, rgba(28,10,18,0.55) 50%, rgba(8,3,8,0.75) 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-32" style={{ background: "linear-gradient(to top, #0D0608, transparent)" }} />

        {/* Floating accents */}
        <span className="absolute top-[25%] left-[8%] float-gentle pointer-events-none select-none text-[#B33030]/20 text-3xl" style={{ fontFamily: "Georgia" }}>✦</span>
        <span className="absolute bottom-[30%] right-[6%] float-gentle-slow pointer-events-none select-none text-[#C4922A]/15 text-2xl" style={{ fontFamily: "Georgia" }}>✦</span>

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-32 pb-16">
          <div className="inline-flex flex-wrap justify-center items-center gap-2 bg-[#B33030]/20 border border-[#B33030]/35 backdrop-blur-sm px-4 py-2 rounded-sm mb-6 fade-up max-w-[320px] sm:max-w-none mx-auto">
            <span>☪</span>
            <span className="text-[10px] tracking-[0.22em] uppercase font-['Lato'] font-bold text-[#C4922A] text-center">
              100% Halal · No Pork · No Alcohol
            </span>
          </div>
          <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-5 fade-up">
            — From Our Kitchen —
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-[#F5ECD7] leading-tight mb-4 fade-up-delay-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our Menu
          </h1>
          <div className="flex items-center justify-center gap-5 my-6 fade-up-delay-2">
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(179,48,48,0.6))" }} />
            <span className="text-[#B33030] text-lg" style={{ fontFamily: "Georgia" }}>✦</span>
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(179,48,48,0.6))" }} />
          </div>
          <p className="text-[#EDE0C4]/75 text-lg leading-relaxed fade-up-delay-2" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
            Every dish tells a story of Korean tradition — slow-cooked, lovingly seasoned, and served from our kitchen to yours.
          </p>
        </div>
      </section>

      {/* ═══ MENU CONTENT — dark ═══ */}
      <div style={{ background: "#0D0608" }} className="px-4 md:px-8 py-16">
        <div className="max-w-5xl mx-auto">

          {/* Allergen notice */}
          <ScrollReveal>
            <div className="text-center mb-14 border border-[#B33030]/20 rounded-sm px-6 py-4" style={{ background: "rgba(179,48,48,0.05)" }}>
              <p className="text-[#EDE0C4]/50 text-sm italic" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                All dishes prepared fresh daily. Please advise your server of any dietary restrictions. &nbsp;·&nbsp;
                Our food may contain Milk, Eggs, Wheat, Soybean, Gluten, Peanuts, Tree Nuts, Shrimp.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-10">
            {allSections.map((section, si) => (
              <ScrollReveal key={section.title} delay={si * 60}>
                <div className="rounded-sm overflow-hidden" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(179,48,48,0.18)" }}>
                  {/* Section header */}
                  <div className="px-6 md:px-10 py-8 border-b border-[#B33030]/15" style={{ background: "rgba(179,48,48,0.06)" }}>
                    <p className="gold-shimmer text-[10px] tracking-[0.35em] uppercase font-['Lato'] font-bold mb-2">
                      {section.subtitle}
                    </p>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#F5ECD7]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {section.title}
                    </h2>
                    {section.note && (
                      <p className="text-[10px] tracking-[0.15em] uppercase font-['Lato'] font-bold text-[#C4922A]/50 mt-3 bg-[#C4922A]/10 inline-block px-3 py-1 rounded-sm">
                        {section.note}
                      </p>
                    )}
                  </div>

                  {/* Items */}
                  <div className="px-6 md:px-10 py-2">
                    {section.title === "Lunch Specials" ? (
                      <div className="max-w-lg mx-auto">
                        {section.items.map((item) => <LunchRow key={item.name} item={item} />)}
                      </div>
                    ) : section.title === "Korean Fried Chicken" ? (
                      <div>
                        {section.items.map((item) => <MenuItemRow key={item.name} item={item} />)}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                        {section.items.map((item) => (
                          <MenuItemRow key={`${item.code ?? ""}-${item.name}`} item={item} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Footer notes */}
          <ScrollReveal>
            <div className="mt-16 text-center">
              <div className="line-separator mb-8 max-w-xs mx-auto">
                <span className="text-[#B33030]/40 text-lg" style={{ fontFamily: "Georgia" }}>✦</span>
              </div>
              <p className="text-[#EDE0C4]/40 text-sm mb-2" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                Prices do not include tax. Images are for illustration purposes only. Actual items may vary.
              </p>
              <p className="text-[#EDE0C4]/40 text-sm mb-6" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
              </p>
              <p className="text-[10px] tracking-[0.25em] uppercase font-['Lato'] font-bold text-[#C4922A]/40">
                Menu updated March 2026 · Subject to change without notice
              </p>
              <div className="mt-10">
                <a href="https://tableagent.com/toronto/le-bulgogi/table-search" target="_blank" rel="noopener noreferrer" className="btn-vintage btn-primary">
                  Reserve a Table
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
