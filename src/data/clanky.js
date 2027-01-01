// Články pro celý web. Odsud je bere Blog, Úvod (čtyři nejnovější) i odkazy pod každým článkem.
//
// Nový článek:
//  1. vytvoř soubor src/pages/blog/06-nazev.vue (nejlepší je zkopírovat 03-pristresek.vue)
//  2. obrázek 1200 × 800 dej do src/assets/blog a přidej jeho import níže
//  3. přidej článek sem NAHORU, slug je název souboru bez .vue
//  4. přidej titulek a popis do src/data/stranky.js, jinak se článek neukáže správně při sdílení
import vodaImage from '@/assets/blog/05-voda.jpg'
import hamakaImage from '@/assets/blog/04-zimnihamaka.jpg'
import pristresekImage from '@/assets/blog/03-kdePristresek.jpg'
import chybyImage from '@/assets/blog/02-zacatecnickeChyby.jpg'
import pobytImage from '@/assets/blog/01-spani.jpg'

const articles = [
  {
    slug: '05-voda',
    title: 'Voda na vandru: kde ji bereme a kdy ji upravujeme',
    text: 'Kolik jí neseme a podle čeho poznáme dobrou studánku.',
    author: 'Deflector',
    icon: 'mdi-water',
    image: vodaImage
  },
  {
    slug: '04-zimnihamaka',
    title: 'Jak na zimní spaní v hamace',
    text: 'Co je potřeba a na co nezapomenout.',
    author: 'Deflector',
    icon: 'mdi-snowflake',
    image: hamakaImage
  },
  {
    slug: '03-pristresek',
    title: 'Výběr vhodného místa pro bushcraft tábor',
    text: 'Jak najít ideální místo pro stavbu přístřešku.',
    author: 'Deflector',
    icon: 'mdi-home-roof',
    image: pristresekImage
  },
  {
    slug: '02-pet-chyb',
    title: '5 největších chyb začínajícího bushcraftera',
    text: 'A jak se jim vyhnout.',
    author: 'Deflector',
    icon: 'mdi-alert-circle-outline',
    image: chybyImage
  },
  {
    slug: '01-pobyt',
    title: 'Pobyt a spaní v přírodě legálně',
    text: 'Základní informace o tom, kde a jak se v přírodě smí spát.',
    author: 'Nikča',
    icon: 'mdi-scale-balance',
    image: pobytImage
  }
]

export default articles.map((article) => ({ ...article, to: `/blog/${article.slug}` }))
