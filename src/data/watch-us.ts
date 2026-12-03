import type { WatchOffer } from '../types'

export interface RegionWatch {
  /** JustWatch movie page, or a US search URL when no movie page matched this film. */
  url: string
  offers: WatchOffer[]
}

/**
 * United States streaming offers read from JustWatch US in December 2026.
 * Subscription and ad-supported streams only. Buy and rent are omitted.
 * Netflix's ads plan and Prime's ads plan are the same services, so they are not listed twice.
 * An empty list means no mapped US app had the film.
 */
export const WATCH_US: Record<string, RegionWatch> = {
  '12th-fail': {
    url: 'https://www.justwatch.com/us/movie/12th-fail',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'hulu', access: 'subscription' },
    ],
  },
  '2018': {
    url: 'https://www.justwatch.com/us/movie/2018-2023',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  '3-idiots': {
    url: 'https://www.justwatch.com/us/movie/3-idiots',
    offers: [],
  },
  '83': {
    url: 'https://www.justwatch.com/us/movie/83',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'aadujeevitham': {
    url: 'https://www.justwatch.com/us/movie/aadujeevitham',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'aavesham': {
    url: 'https://www.justwatch.com/us/movie/aavesham-2024',
    offers: [
      { platform: 'prime', access: 'subscription' },
      { platform: 'hulu', access: 'subscription' },
    ],
  },
  'amar-singh-chamkila': {
    url: 'https://www.justwatch.com/us/movie/amar-singh-chamkila',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'amaran': {
    url: 'https://www.justwatch.com/us/movie/amaran-2024',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'an-action-hero': {
    url: 'https://www.justwatch.com/us/movie/an-action-hero',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'andhadhun': {
    url: 'https://www.justwatch.com/us/movie/andhadhun',
    offers: [],
  },
  'animal': {
    url: 'https://www.justwatch.com/us/movie/animal-2022',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'article-370': {
    url: 'https://www.justwatch.com/us/movie/article-370',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'fubo', access: 'subscription' },
    ],
  },
  'atrangi-re': {
    url: 'https://www.justwatch.com/us/movie/atrangi-re',
    offers: [
      { platform: 'fubo', access: 'subscription' },
    ],
  },
  'avengers-doomsday': {
    url: 'https://www.justwatch.com/us/movie/avengers-the-kang-dynasty',
    offers: [],
  },
  'baahubali-2': {
    url: 'https://www.justwatch.com/us/movie/baahubali-2-the-conclusion',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'hulu', access: 'subscription' },
    ],
  },
  'badhaai-do': {
    url: 'https://www.justwatch.com/us/movie/badhaai-do',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'bhediya': {
    url: 'https://www.justwatch.com/us/movie/bhediya',
    offers: [],
  },
  'bhool-bhulaiyaa-2': {
    url: 'https://www.justwatch.com/us/movie/bhool-bhulaiyaa-2',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'bhool-bhulaiyaa-3': {
    url: 'https://www.justwatch.com/us/movie/bhool-bhulaiyaa-3',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'fubo', access: 'subscription' },
    ],
  },
  'border-2': {
    url: 'https://www.justwatch.com/us/movie/border-2-2026',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'brahmastra-part-one-shiva': {
    url: 'https://www.justwatch.com/us/movie/brahmastra',
    offers: [
      { platform: 'hulu', access: 'subscription' },
    ],
  },
  'chak-de-india': {
    url: 'https://www.justwatch.com/us/movie/chak-de-india',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'chandigarh-kare-aashiqui': {
    url: 'https://www.justwatch.com/us/movie/chandigarh-kare-aashiqui',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'chandu-champion': {
    url: 'https://www.justwatch.com/us/movie/chandu-champion',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'chhaava': {
    url: 'https://www.justwatch.com/us/movie/chaava',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'crew': {
    url: 'https://www.justwatch.com/us/movie/the-crew-2024',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'fubo', access: 'subscription' },
    ],
  },
  'dangal': {
    url: 'https://www.justwatch.com/us/movie/dangal',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'darlings': {
    url: 'https://www.justwatch.com/us/movie/darlings',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'devara-part-1': {
    url: 'https://www.justwatch.com/us/movie/ntr-30',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'dhurandhar': {
    url: 'https://www.justwatch.com/us/movie/dhurandhar-2025',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'dhurandhar-the-revenge': {
    url: 'https://www.justwatch.com/us/movie/dhurandhar-the-revenge',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'drishyam': {
    url: 'https://www.justwatch.com/us/movie/drishyam',
    offers: [],
  },
  'drishyam-2': {
    url: 'https://www.justwatch.com/us/movie/drishyam-2-2022',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'drishyam-3': {
    url: 'https://www.justwatch.com/us/movie/drishyam-the-conclusion',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'dunki': {
    url: 'https://www.justwatch.com/us/movie/dunki',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'eetha': {
    url: 'https://www.justwatch.com/us/movie/eetha',
    offers: [],
  },
  'fighter': {
    url: 'https://www.justwatch.com/us/movie/fighter-2022',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'gadar-2': {
    url: 'https://www.justwatch.com/us/movie/gadar-2',
    offers: [],
  },
  'gangubai': {
    url: 'https://www.justwatch.com/us/movie/gangubai-kathiawadi',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'great-indian-kitchen': {
    url: 'https://www.justwatch.com/us/movie/the-great-indian-kitchen',
    offers: [],
  },
  'gulabo-sitabo': {
    url: 'https://www.justwatch.com/us/movie/gulabo-sitabo',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'gully-boy': {
    url: 'https://www.justwatch.com/us/movie/gully-boy',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'haseen-dillruba': {
    url: 'https://www.justwatch.com/us/movie/haseen-dillruba',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'i-want-to-talk': {
    url: 'https://www.justwatch.com/us/movie/untitled-abhishek-bachhan-shoojit-sircar-project',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'jaane-jaan': {
    url: 'https://www.justwatch.com/us/movie/jaane-jaan',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'jai-bhim': {
    url: 'https://www.justwatch.com/us/movie/jai-bhim',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'jailer': {
    url: 'https://www.justwatch.com/us/movie/jailer-2023',
    offers: [],
  },
  'jawan': {
    url: 'https://www.justwatch.com/us/movie/jawan',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'jhund': {
    url: 'https://www.justwatch.com/us/movie/jhund',
    offers: [],
  },
  'kahaani': {
    url: 'https://www.justwatch.com/us/movie/kahaani',
    offers: [],
  },
  'kalki-2898-ad': {
    url: 'https://www.justwatch.com/us/movie/kalki-2898-ad',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'prime', access: 'subscription' },
      { platform: 'fubo', access: 'subscription' },
    ],
  },
  'kantara': {
    url: 'https://www.justwatch.com/us/movie/kantara',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'kantara-chapter-1': {
    url: 'https://www.justwatch.com/us/movie/kantara-chapter-1',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'kgf-chapter-2': {
    url: 'https://www.justwatch.com/us/movie/k-g-f-chapter-2',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'kill': {
    url: 'https://www.justwatch.com/us/movie/kill-2024',
    offers: [],
  },
  'king': {
    url: 'https://www.justwatch.com/us/movie/king-2026',
    offers: [],
  },
  'kumbalangi-nights': {
    url: 'https://www.justwatch.com/us/movie/kumbalangi-nights',
    offers: [],
  },
  'laapataa-ladies': {
    url: 'https://www.justwatch.com/us/movie/laapataa-ladies',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'leo': {
    url: 'https://www.justwatch.com/us/movie/leo-2023-1',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'ludo': {
    url: 'https://www.justwatch.com/us/movie/ludo-2020',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'maharaj': {
    url: 'https://www.justwatch.com/us/movie/maharaj',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'maharaja': {
    url: 'https://www.justwatch.com/us/movie/maharaja-2024',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'manjummel-boys': {
    url: 'https://www.justwatch.com/us/movie/manjummel-boys',
    offers: [
      { platform: 'hulu', access: 'subscription' },
    ],
  },
  'master': {
    url: 'https://www.justwatch.com/us/movie/master-2021',
    offers: [
      { platform: 'prime', access: 'subscription' },
      { platform: 'sunnxt', access: 'subscription' },
    ],
  },
  'merry-christmas': {
    url: 'https://www.justwatch.com/us/movie/merry-christmas-2024',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'mimi': {
    url: 'https://www.justwatch.com/us/movie/mimi-2021',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'monica-o-my-darling': {
    url: 'https://www.justwatch.com/us/movie/monica-o-my-darling',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'mrs-chatterjee-vs-norway': {
    url: 'https://www.justwatch.com/us/movie/mrs-chatterjee-v-s-norway',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'munjya': {
    url: 'https://www.justwatch.com/us/movie/munjha',
    offers: [],
  },
  'omg-2': {
    url: 'https://www.justwatch.com/us/movie/omg-2',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'pathaan': {
    url: 'https://www.justwatch.com/us/movie/pathaan',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'piku': {
    url: 'https://www.justwatch.com/us/movie/piku',
    offers: [],
  },
  'ponniyin-selvan': {
    url: 'https://www.justwatch.com/us/movie/ponniyin-selvan-part-i',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'ponniyin-selvan-part-ii': {
    url: 'https://www.justwatch.com/us/movie/ponniyin-selvan-part-two',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'premam': {
    url: 'https://www.justwatch.com/us/movie/premam',
    offers: [],
  },
  'pushpa-2-the-rule': {
    url: 'https://www.justwatch.com/us/movie/pushpa-the-rule-part-2',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'pushpa-the-rise': {
    url: 'https://www.justwatch.com/us/movie/pushpa-the-rise-part-1',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'qala': {
    url: 'https://www.justwatch.com/us/movie/qala',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'queen': {
    url: 'https://www.justwatch.com/us/movie/queen',
    offers: [],
  },
  'raat-akeli-hai': {
    url: 'https://www.justwatch.com/us/movie/raat-akeli-hai',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'raid-2': {
    url: 'https://www.justwatch.com/us/movie/raid-2',
    offers: [
      { platform: 'netflix', access: 'subscription' },
      { platform: 'fubo', access: 'subscription' },
    ],
  },
  'ramayana-part-1': {
    url: 'https://www.justwatch.com/us/movie/ramayana',
    offers: [],
  },
  'rocketry-the-nambi-effect': {
    url: 'https://www.justwatch.com/us/movie/rocketry-the-nambi-effect',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'rocky-aur-rani-kii-prem-kahaani': {
    url: 'https://www.justwatch.com/us/movie/rocky-aur-rani-ki-prem-kahani',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'rrr': {
    url: 'https://www.justwatch.com/us/movie/roudram-ranam-rudhiram',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'saiyaara': {
    url: 'https://www.justwatch.com/us/movie/saiyaara',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'salaar-part-1-ceasefire': {
    url: 'https://www.justwatch.com/us/movie/salaar',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'sam-bahadur': {
    url: 'https://www.justwatch.com/us/movie/sam-bahadur',
    offers: [],
  },
  'sandeep-aur-pinky-faraar': {
    url: 'https://www.justwatch.com/us/movie/sandeep-aur-pinky-faraar',
    offers: [],
  },
  'sardar-udham': {
    url: 'https://www.justwatch.com/us/movie/sardar-udham',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'serious-men': {
    url: 'https://www.justwatch.com/us/movie/serious-men',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'shaitaan': {
    url: 'https://www.justwatch.com/us/movie/black-magic-2024',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'shakuntala-devi': {
    url: 'https://www.justwatch.com/us/movie/shakuntala-devi',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'sherni': {
    url: 'https://www.justwatch.com/us/movie/sherni-2021',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'shershaah': {
    url: 'https://www.justwatch.com/us/movie/shershaah',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'shubh-mangal-zyada-saavdhan': {
    url: 'https://www.justwatch.com/us/movie/shubh-mangal-zyada-saavdhan',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'singham-again': {
    url: 'https://www.justwatch.com/us/movie/singham-again-2024-0',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'sita-ramam': {
    url: 'https://www.justwatch.com/us/movie/sita-ramam',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'sitaare-zameen-par': {
    url: 'https://www.justwatch.com/us/movie/sitaare-zameen-par',
    offers: [],
  },
  'sky-force': {
    url: 'https://www.justwatch.com/us/movie/sky-force',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'soorarai-pottru': {
    url: 'https://www.justwatch.com/us/movie/soorarai-pottru',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'sooryavanshi': {
    url: 'https://www.justwatch.com/us/movie/sooryavanshi',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'stree': {
    url: 'https://www.justwatch.com/us/movie/stree',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'stree-2': {
    url: 'https://www.justwatch.com/us/movie/stree-2',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'tanhaji-the-unsung-warrior': {
    url: 'https://www.justwatch.com/us/movie/tanhaji-the-unsung-warrior',
    offers: [],
  },
  'teri-baaton-mein-aisa-uljha-jiya': {
    url: 'https://www.justwatch.com/us/movie/untitled-shahid-kapoor-kriti-sanon-film',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'thamma': {
    url: 'https://www.justwatch.com/us/movie/vampires-of-vijay-nagar',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'thappad': {
    url: 'https://www.justwatch.com/us/movie/thappad',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'the-kashmir-files': {
    url: 'https://www.justwatch.com/us/movie/the-kashmir-files',
    offers: [],
  },
  'the-kerala-story': {
    url: 'https://www.justwatch.com/us/movie/the-kerala-story',
    offers: [],
  },
  'tiger-3': {
    url: 'https://www.justwatch.com/us/movie/tiger-3-2023',
    offers: [
      { platform: 'prime', access: 'subscription' },
    ],
  },
  'tribhanga': {
    url: 'https://www.justwatch.com/us/movie/tribhanga',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'tu-jhoothi-main-makkaar': {
    url: 'https://www.justwatch.com/us/movie/untitled-luv-ranjan-film',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'uunchai': {
    url: 'https://www.justwatch.com/us/movie/uunchai',
    offers: [],
  },
  'vikram': {
    url: 'https://www.justwatch.com/us/movie/vikram',
    offers: [],
  },
  'vikram-vedha': {
    url: 'https://www.justwatch.com/us/search?q=Vikram%20Vedha',
    offers: [],
  },
  'war-2': {
    url: 'https://www.justwatch.com/us/movie/war-2',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
  'znmd': {
    url: 'https://www.justwatch.com/us/movie/zindagi-na-milegi-dobara',
    offers: [
      { platform: 'netflix', access: 'subscription' },
    ],
  },
}

export function watchUs(id: string, title: string): RegionWatch {
  return (
    WATCH_US[id] ?? {
      url: `https://www.justwatch.com/us/search?q=${encodeURIComponent(title)}`,
      offers: [],
    }
  )
}
