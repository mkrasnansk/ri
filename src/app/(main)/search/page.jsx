"use client";
import PageBanner from "@/components/PageBanner";
import PageBannerTwo from "@/components/PageBannerTwo";
import SearchSection from "@/components/SearchSection";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
const fakeResults = [
  { id: 1, title: "Drevodom", slug: "/catalog" },
  { id: 2, title: "Bungalov RIDOMY", slug: "/catalog" },
  { id: 3, title: "Rodinný dom", slug: "/catalog" },
  { id: 4, title: "Moderný dom", slug: "/catalog" },
  { id: 5, title: "Katalóg domov", slug: "/catalog" },
  { id: 6, title: "Novostavby", slug: "/catalog" },
  { id: 7, title: "Pasívny dom", slug: "/catalog" },
  { id: 8, title: "Nízkoenergetický dom", slug: "/catalog" },
  { id: 9, title: "Montovaný dom", slug: "/catalog" },
  { id: 10, title: "Projekt domu", slug: "/calculator" },
  { id: 11, title: "Výstavba domu", slug: "/catalog" },
  { id: 12, title: "Stavba na kľúč", slug: "/catalog" },
  { id: 13, title: "Domy na mieru", slug: "/catalog" },
  { id: 14, title: "Cenová ponuka", slug: "/calculator" },
  { id: 15, title: "Poradenstvo", slug: "/catalog/services" },
  { id: 16, title: "Stavebná firma", slug: "/catalog" },
  { id: 19, title: "Energetická efektívnosť", slug: "/catalog" },
  { id: 20, title: "Udržateľné bývanie", slug: "/catalog" },
  { id: 21, title: "Inteligentný dom", slug: "/catalog" },
  { id: 22, title: "Domy s výhľadom", slug: "/catalog/services/pozemok" },
  { id: 24, title: "Domy pri vode", slug: "/catalog/services/pozemok" },
  { id: 26, title: "Domy v prírode", slug: "/catalog/services/pozemok" },
  { id: 28, title: "Domy s terasou", slug: "/catalog" },
  { id: 29, title: "Domy s garážou", slug: "/catalog" },
  { id: 31, title: "Domy s podkrovím", slug: "/catalog" },
  { id: 32, title: "Domy s krbom", slug: "/catalog" },
  { id: 33, title: "Domy s veľkými oknami", slug: "/catalog" },
  { id: 35, title: "Domy s modernou architektúrou", slug: "/catalog" },
  { id: 38, title: "Domy s prírodnými materiálmi", slug: "/catalog" },
  { id: 39, title: "Domy s ekologickými riešeniami", slug: "/catalog" },

  {
    id: 40,
    title: "Domy s nízkymi prevádzkovými nákladmi",
    slug: "/catalog",
  },
  { id: 41, title: "Domy s vysokou hodnotou", slug: "/catalog" },
  { id: 42, title: "Domy s rýchlou výstavbou", slug: "/catalog" },
  { id: 45, title: "Domy s inteligentnými technológiami", slug: "/catalog" },
  { id: 47, title: "Domy s kvalitnou výstavbou", slug: "/catalog" },
  { id: 48, title: "Domy s dlhodobou životnosťou", slug: "/catalog" },
  { id: 49, title: "Domy s nízkou údržbou", slug: "/catalog" },
  {
    id: 50,
    title: "Domy s vysokou spokojnosťou zákazníkov",
    slug: "/catalog",
  },
  { id: 51, title: "Domy s inovatívnymi riešeniami", slug: "/catalog" },
  { id: 53, title: "Domy s funkčným usporiadaním", slug: "/catalog" },
  { id: 54, title: "Domy s pohodlným bývaním", slug: "/catalog" },
  { id: 55, title: "Domy s kvalitným životným prostredím", slug: "/catalog" },
  { id: 56, title: "Domy s modernými technológiami", slug: "/catalog" },
  { id: 57, title: "Pomoc so stavbou", slug: "/catalog/services" },
  { id: 58, title: "Stavebný pozemok", slug: "/catalog/services/pozemok" },
  { id: 59, title: "Financovanie domu", slug: "/catalog/services/financing" },
  { id: 60, title: "Hypotekárny úver", slug: "/catalog/services/financing" },
  { id: 61, title: "Stavebný úver", slug: "/catalog/services/financing" },
  { id: 62, title: "Poradenstvo pri financovaní", slug: "/catalog/services" },
  { id: 63, title: "Právne služby", slug: "/catalog/services" },
  { id: 64, title: "Projektová dokumentácia", slug: "/catalog/services" },
  { id: 65, title: "Inžinierska činnosť", slug: "/catalog/services" },
  { id: 66, title: "Stavebný dozor", slug: "/catalog/services" },
  { id: 67, title: "Interiérový dizajn", slug: "/catalog/services" },
  { id: 68, title: "Záhradný dizajn", slug: "/catalog/services" },
  { id: 69, title: "Povolenie", slug: "/catalog/services/povolenie" },
  {
    id: 70,
    title: "Stavebné povolenie",
    slug: "/catalog/services/povolenie",
  },
  {
    id: 71,
    title: "Územné rozhodnutie",
    slug: "/catalog/services/povolenie",
  },
  { id: 72, title: "Ohlásenie stavby", slug: "/catalog/services/povolenie" },
  { id: 73, title: "Kolaudácia", slug: "/catalog/services/povolenie" },
  { id: 74, title: "Energetický certifikát", slug: "/catalog/services" },
  { id: 75, title: "3D vizualizácie", slug: "/catalog" },
  { id: 76, title: "Virtuálna prehliadka", slug: "/catalog/services" },
  { id: 77, title: "Referencie", slug: "/projects" },
  { id: 78, title: "Naše projekty", slug: "/projects" },
  { id: 79, title: "Realizované stavby", slug: "/projects" },
  { id: 81, title: "Blog", slug: "/blog" },
  { id: 82, title: "Novinky", slug: "/blog" },
  { id: 83, title: "Články o bývaní", slug: "/blog" },
  { id: 84, title: "Tipy a rady", slug: "/blog" },
  { id: 85, title: "Inšpirácie", slug: "/blog" },
  { id: 86, title: "Aktuality", slug: "/news" },
  { id: 87, title: "Udalosti", slug: "/news" },
  { id: 88, title: "Tlačové správy", slug: "/news" },
  { id: 89, title: "Nové projekty", slug: "/news" },
  { id: 90, title: "Zľavy a akcie", slug: "/news" },
  { id: 91, title: "Kontakt", slug: "/contact" },
  { id: 92, title: "Kde nás nájdete", slug: "/contact" },
  { id: 93, title: "Ako nás kontaktovať", slug: "/contact" },
  { id: 94, title: "O nás", slug: "/about" },
  { id: 95, title: "Náš tím", slug: "/team" },
  { id: 98, title: "Kariéra", slug: "/team/work" },
  { id: 99, title: "Pracujte s nami", slug: "/team/work" },
  { id: 100, title: "Proces výstavby", slug: "/faq" },
  { id: 101, title: "Často kladené otázky", slug: "/faq" },
  { id: 102, title: "Záruka kvality", slug: "/faq" },
  { id: 103, title: "Servis a podpora", slug: "/faq" },
  { id: 104, title: "Cena domu", slug: "/faq" },
  { id: 105, title: "Čas výstavby", slug: "/faq" },
  { id: 106, title: "Technológia výstavby", slug: "/faq" },
  { id: 107, title: "Materiály", slug: "/faq" },
  { id: 108, title: "Energetická efektívnosť", slug: "/faq" },
  { id: 109, title: "Udržateľnosť", slug: "/faq" },
  { id: 110, title: "Právne otázky", slug: "/contact" },
];
const Page = ({ params }) => {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const filtered = fakeResults.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <SearchSection
        subTitle={"Vyhladavanie "}
        breadTitle={<div className="uppercase gap-1">Novinky</div>}
        bgImage={"/img/other/bg.png"}
      />
      <section>
        <div className="container mil-p-60-60">
          <div className="mil-background-grid mil-softened"></div>
          <div className="flex justify-center">
            {/* <div className="col-lg-6">
              <PaginatedBlogPosts items={blogPosts} />
            </div> */}

            <div className="max-w-3xl mx-auto p-6">
              <h3 className=" mil-upper mil-up mil-mb-30">
                Výsledky vyhľadávania
              </h3>
              {query ? (
                <div className="mil-mb-60">
                  <p className="mb-6 mil-up text-lg uppercase mil-mb-10">
                    Hľadali ste: <strong className=" ">{query}</strong>
                  </p>
                  {filtered.length > 0 ? (
                    <ul className="list-disc pl-6 space-y-2 mil-mb-60">
                      {filtered.map((item) => (
                        <li key={item.id} className="mil-up hover:underline">
                          <Link
                            href={item.slug}
                            className="text-blue-600 hover:underline"
                          >
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>
                      Žiadne výsledky pre <strong>{query}</strong>.
                    </p>
                  )}
                </div>
              ) : (
                <p className="mil-upper mil-up mil-mb-60 ">
                  Zadajte hľadaný výraz do vyhľadávača.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Page;
