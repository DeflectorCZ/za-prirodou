// Titulky a popisy stránek pro Google a pro sdílení na Facebooku, WhatsAppu apod.
// Odsud se při sestavení webu udělá i sitemap.xml (viz stranky-plugin.js).
//
// Nová stránka nebo článek = nový řádek tady:
//   path         adresa bez domény
//   title        do 60 znaků, za něj se samo doplní „ | Deflector Bushcraft“
//   description  jedna až dvě věty, zhruba 100 až 155 znaků
//   image        náhled pro sdílení v public/nahledy, 1200 × 630 px, jen .jpg (nepovinný)
//
// Tenhle soubor čte i vite.config.js, proto sem nedávej import obrázků.
export const SITE_URL = 'https://deflectorbushcraft.cz'
export const SITE_NAME = 'Deflector Bushcraft'

const DEFAULT_IMAGE = 'vychozi.jpg'

const pages = [
  {
    path: '/',
    title: 'Deflector Bushcraft: bushcraft, vandry a příroda',
    fullTitle: true,
    description: 'Trasy na vandry s mapou a videem, výbava vyzkoušená v terénu, základy bushcraftu a spaní v hamace. Web Deflectora a Nikči.',
    image: 'vychozi.jpg'
  },
  {
    path: '/about',
    title: 'O nás',
    description: 'Jsme Deflector a Nikča. Podívej se, kdo stojí za kanálem Deflector Bushcraft a kolik výprav už máme v nohách.',
    image: 'o-nas.jpg'
  },
  {
    path: '/bushcraft',
    title: 'Bushcraft: co to je a jak začít',
    description: 'Co je bushcraft, čím se liší od survivalu a co se v Česku v lese smí. K tomu videa o rozdělání ohně, stavbě přístřešku a výrobě v táboře.',
    image: 'bushcraft.jpg'
  },
  {
    path: '/trasy-tipy',
    title: 'Naše trasy: tipy na vandry a treky',
    description: 'Kam vyrazit na vandr v Česku a na Slovensku. Trasy, které jsme sami prošli, s délkou, náročností, videem a skoro vždy i mapou.',
    image: 'trasy.jpg'
  },
  {
    path: '/vybava',
    title: 'Výbava na bushcraft, vandry a treky',
    description: 'S čím chodíme ven: vaření, batohy a výstroj, spaní v hamace i oblečení. Přehled věcí, které sami nosíme.',
    image: 'vybava.jpg'
  },
  {
    path: '/recenze',
    title: 'Recenze outdoorové výbavy z terénu',
    description: 'Čelovky, boty, nože, vařiče a další výbava, kterou jsme vzali ven a vyzkoušeli. Krátké shrnutí, to hlavní v bodech a video.',
    image: 'recenze.jpg'
  },
  {
    path: '/priroda',
    title: 'Příroda: byliny, stromy a život v lese',
    description: 'Co kolem tebe v lese roste a proč to tam funguje. Poznej stromy a byliny z našich lesů a podívej se na videa o přírodě.',
    image: 'priroda.jpg'
  },
  {
    path: '/priroda/bylinky',
    title: 'Bylinky a stromy: jak je poznáš',
    description: 'Oskeruše, lípa, bříza, modřín, habr, jaterník a další. Podle čeho je v lese poznáš, čím jsou zajímavé a video přímo z terénu.',
    image: 'bylinky.jpg'
  },
  {
    path: '/priroda/vzdelavani',
    title: 'Videa o přírodě a poznávačky stromů',
    description: 'Letokruhy, doupné stromy, jak se les sám obnovuje a dvě poznávačky, kde si vyzkoušíš, kolik listnáčů a jehličnanů znáš.',
    image: 'vzdelavani.jpg'
  },
  {
    path: '/priroda/vzdelavani/okultni-srazky',
    title: 'Okultní srážky: jak les chytá vodu z mlhy',
    description: 'Neprší, a stejně ti v lese kape za krk. Jak stromy vyčešou vodu z mlhy, kolik jí za rok zachytí hektar lesa a kdo to umí nejlíp.',
    image: 'okultni-srazky.jpg',
    article: true
  },
  {
    path: '/blog',
    title: 'Blog o bushcraftu a spaní venku',
    description: 'Tipy a zkušenosti z bushcraftu a pobytu venku. Co bychom rádi věděli, když jsme sami začínali.',
    image: 'vychozi.jpg'
  },
  {
    path: '/blog/05-voda',
    title: 'Voda na vandru: kde ji brát a kdy upravit',
    description: 'Kolik vody neseme v létě a v zimě, podle čeho poznáme dobrou studánku a kdy vodu filtrovat nebo převařit. Zkušenosti z vandrů.',
    image: 'blog-05-voda.jpg',
    article: true
  },
  {
    path: '/blog/04-zimnihamaka',
    title: 'Jak na zimní spaní v hamace',
    description: 'Proč je v hamace větší zima než na zemi, jestli zvolit underquilt, nebo karimatku, a v čem v mrazu spíme my.',
    image: 'blog-04-zimnihamaka.jpg',
    article: true
  },
  {
    path: '/blog/03-pristresek',
    title: 'Výběr místa pro bushcraft tábor',
    description: 'Jak v lese najít dobré místo na přístřešek: světové strany, voda a další věci, které se vyplatí zkontrolovat, než začneš stavět.',
    image: 'blog-03-pristresek.jpg',
    article: true
  },
  {
    path: '/blog/02-pet-chyb',
    title: '5 chyb začínajícího bushcraftera',
    description: 'Těžký batoh, špatně odhadnuté počasí a další chyby, které na začátku dělá skoro každý. A jak se jim vyhnout.',
    image: 'blog-02-pet-chyb.jpg',
    article: true
  },
  {
    path: '/blog/01-pobyt',
    title: 'Spaní v přírodě legálně: kde se smí',
    description: 'Jaký je rozdíl mezi přespáním a tábořením, kde se v české přírodě spát smí, kde ne a jak se u toho chovat.',
    image: 'blog-01-pobyt.jpg',
    article: true
  },
  {
    path: '/kontakty',
    title: 'Kontakty',
    description: 'Máš dotaz na výbavu, tip na trasu nebo nabídku spolupráce? Tady zjistíš, kam se nám ozvat.',
    image: 'kontakty.jpg'
  }
]

// Údaje pro jednu adresu. Když stránka v seznamu chybí, vrátí jen obecný titulek bez url.
export function pageMeta(path) {
  const clean = path.replace(/\/+$/, '') || '/'
  const page = pages.find((item) => item.path === clean)

  if (!page) {
    return { title: SITE_NAME, shareTitle: SITE_NAME, description: '', url: null, image: `${SITE_URL}/nahledy/${DEFAULT_IMAGE}`, article: false }
  }
  return {
    title: page.fullTitle ? page.title : `${page.title} | ${SITE_NAME}`,
    shareTitle: page.title,
    description: page.description,
    url: SITE_URL + page.path,
    image: `${SITE_URL}/nahledy/${page.image || DEFAULT_IMAGE}`,
    article: page.article === true
  }
}

export default pages
