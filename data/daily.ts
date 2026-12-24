export interface DailyMessage {
  id: number;
  title: string;
  category: string;
  citation: string;
}

export const DAILY_MESSAGES: DailyMessage[] = [
  {
    id: 1,
    title: 'فیلتر سیگار؛ زباله‌ای کوچک با آلودگی ماندگار',
    category: 'بهداشت محیط و بازیافت',
    citation: 'Yazdani E, Shekoohiyan S, Moussavi Gh. Investigation of Hydrothermal Carbonization Process for Optimizing Hydrochar Production from Cigarette Filter Waste. Journal of Research in Environmental Health. 2026;11(4):33–56.'
  },
  {
    id: 2,
    title: 'آنتی‌بادی توکسوپلاسموزیس در بیماران مبتلا به سکته قلبی بیشتر از افراد سالم مشاهده شد.',
    category: 'بیماری‌های قلب و عروق و انگل‌شناسی',
    citation: 'Gohari O, Dalimi A, Pirestani M. Toxoplasma infection in patients with myocardial infarction. Wien Klin Wochenschr. 2020.'
  },
  {
    id: 3,
    title: 'رفتار رانندگی فقط بر مصرف سوخت اثر نمی‌گذارد؛ می‌تواند در میزان انتشار آلاینده‌ها نیز نقش داشته باشد.',
    category: 'ارتقای سلامت و بهداشت هوا',
    citation: 'Mokhtari M, Amin Shokravi F, Shahbazi H. Scientific Reports. 2025.'
  },
  {
    id: 4,
    title: 'برخی داروهای ضدسرطان می‌توانند اثر داروهای ضدقارچ را افزایش دهند',
    category: 'قارچ‌شناسی پزشکی و داروشناسی',
    citation: 'Amirzadeh-Ghasemi F, Ghazvini RD, Khodavaisy S, Hashemi SJ, Ahmadi A, Ardi P, Abastabar M, Roostaei D, Rafat Z. Investigation of the antifungal activity of panobinostat, tamoxifen, and miltefosine alone and in combination with some conventional antifungal drugs against fluconazole-resistant Candida species. Iranian Journal of Microbiology. 2025 Oct;17(5):848.'
  }
];
