/** Single source of site content. Copy is taken from arreywaah.com; em dashes replaced with commas/colons. */

export const company = {
  name: "Arrey Waah Entertainment",
  short: "Arrey Waah",
  url: "https://arreywaah.com",
  whatsapp: "919819297333", // country code + number, no + or spaces (wa.me format)
  // Coordinates from the map embedded on arreywaah.com/about-us
  mapUrl: "https://www.google.com/maps?q=19.0106361,72.8364003",
  intro: [
    "Step into the pulsating core of creativity at Arrey Waah Entertainment!",
    "Immerse yourself in a realm where innovation knows no bounds, and every project becomes a transformative journey into the extraordinary.",
    "Here, we don’t just execute tasks; we sculpt dreams into dazzling realities, turning the mundane into pure magic.",
  ],
  about: "Greetings from the avant-garde minds at Arrey Waah Entertainment! We emerged in an era where pixels collided with endless possibilities. Crafting digital experiences is not just a profession; it’s a rebellion against the ordinary. Join us as we rewrite the rules, one creative escapade at a time, for business buffs and the trendsetting cool cats alike.",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about", label: "About Us" },
  { href: "/arrey-waah", label: "Arrey Waah?" },
] as const;

export const socials = [
  { label: "Instagram", url: "https://instagram.com/arreywaah.com__" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=100087357945708" },
  { label: "YouTube", url: "https://youtube.com/@arreywaah" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/arrey-waah-b74050297/" },
] as const;

export const services = [
  {
    name: "360° Brand Solutions",
    image: "/images/services/ad-film.webp",
    short: "Commercials, corporate films and TV commercials.",
    includes: ["Commercials","Corporate films","TV commercials"],
    body: "Experience a realm where commercials transform into visual symphonies, resonating with your brand’s essence. Corporate films and TV commercials here aren’t just narratives; they’re captivating stories that linger in the minds of your audience.",
  },
  {
    name: "Creative Content Bonanza",
    image: "/images/services/video.webp",
    short: "Audio, viral videos, photography and animation.",
    includes: ["Audio","Viral videos","Photography","Animation"],
    body: "From mesmerizing audio to viral videos, captivating photography to enchanting animation, we are not just storytellers; we are architects of blockbusters. Brace yourself for content that doesn’t just speak; it roars, making an unforgettable impact.",
  },
  {
    name: "Campaigns That Rock",
    image: "/images/services/campaign.webp",
    short: "Strategic campaigns that shatter expectations.",
    includes: ["Strategic campaigns"],
    body: "We are the orchestrators of strategic campaigns, not just meeting deadlines but shattering expectations. Get campaigns that turn heads, raise eyebrows, and leave everyone exclaiming, “Arrey Waah!” Let’s create waves that echo beyond expectations.",
  },
  {
    name: "Mobile Magic",
    image: "/images/services/mobile.webp",
    short: "Mobile solutions that are revenue generators.",
    includes: ["Mobile solutions","B2B content"],
    body: "Our mobile solutions aren’t just answers; they’re revenue generators. Join us in the content creation revolution, where your B2B business becomes the talk of the town. It’s more than mobile magic; it’s a spellbinding journey to the zenith.",
  },
  {
    name: "Digital Wizardry",
    image: "/images/services/reel.webp",
    short: "Social media is our canvas, and we play to win.",
    includes: ["Social media","Facebook","Snapchat"],
    body: "Social media is our canvas, and we play to win. From Facebook fiestas to Snapchat soirees, we are here to make your brand the life of the digital party. Bid farewell to ordinary and usher in SHV 360 magic that captivates and shines!",
  },
] as const;

/** embed: false = owner disabled embedding, so the thumbnail opens YouTube instead. */
type WorkItem = { title: string; kind: string; client: string; url: string; embed?: false };

export const work = {
  intro:
    "Our work speaks volumes: imagination meets execution. We don’t just create content; we craft experiences that leave you saying, ‘Arrey Waah!’",
  items: ([
    { title: "Karna: Trailer", kind: "Trailer", client: "Sony LIV", url: "https://youtu.be/4wBzqYHh5ng" },
    { title: "OTT Promo: Hindi South Original", kind: "OTT promo", client: "Arrey Waah", url: "https://youtu.be/3mdAgDEorqo" },
    { title: "GEC Show: Shark Tank & MasterChef", kind: "Show promo", client: "Arrey Waah", url: "https://youtu.be/yHXzJLpQPOY" },
    { title: "Gan Gan Ganu (Marathi Film Ganu)", kind: "Music video", client: "Zee", url: "https://youtu.be/zX3jHhGmXSU" },
    { title: "Ganesha, The Vighnaharta", kind: "Music video", client: "Shemaroo", url: "https://youtu.be/K0yawfjt5z4" },
    { title: "Film Trailer: A Winter Tale at Shimla", kind: "Trailer", client: "Arrey Waah", url: "https://youtu.be/p-BQ-ZZlnxw" },
    { title: "Times Anime Promo", kind: "Promo", client: "Times", url: "https://youtu.be/JrCszHyy91M" },
    { title: "B4U Aflam Generic", kind: "Channel promo", client: "B4U", url: "https://youtu.be/PaYTEpphAMQ" },
    { title: "One Stop Flix", kind: "Channel promo", client: "Zee", url: "https://youtu.be/TPRkHZrpIlQ" },
    { title: "Flix of the Day", kind: "Channel promo", client: "Zee", url: "https://youtu.be/6nD_qnYoLRM" },
    { title: "Creed Promo", kind: "Promo", client: "Arrey Waah", url: "https://youtu.be/Yxr0j4THZpI" },
    { title: "Little Angels School, Mumbai", kind: "Documentary", client: "Little Angels School", url: "https://youtu.be/BUH32ZqVFhE", embed: false },
    { title: "Best Cinematography, Kala Ghoda Arts Festival", kind: "Music video", client: "Arrey Waah", url: "https://youtu.be/dEIyADpuOto", embed: false },
    { title: "Soul in Our Sculptures", kind: "Art film", client: "Arrey Waah", url: "https://youtu.be/ACh9Ctx4dB8" },
    { title: "Making of Soul in Our Sculptures", kind: "Behind the scenes", client: "Arrey Waah", url: "https://youtu.be/-1cx3pyKwBQ" },
    { title: "Brand Film", kind: "Brand film", client: "Arrey Waah", url: "https://youtu.be/w56fPGWUk-0" },
    { title: "Promo Reel", kind: "Promo", client: "Arrey Waah", url: "https://www.instagram.com/tv/CV2r2CsM3eu/" },
    { title: "20 Scripts, 10 Models", kind: "Digital", client: "FRND App", url: "https://youtu.be/jDZx-ab0ozg" },
    { title: "FRND App: Edit BTS", kind: "Behind the scenes", client: "FRND App", url: "https://youtu.be/A7vrqPZw3h4" },
    { title: "FRND App: ₹9 Recharge", kind: "Digital ad", client: "FRND App", url: "https://youtu.be/qcK5hkG8kjM" },
    { title: "FRND App: Acche Dost", kind: "Short", client: "FRND App", url: "https://youtube.com/shorts/PlCS6z7KbAY" },
    { title: "FRND App: Download", kind: "Short", client: "FRND App", url: "https://youtube.com/shorts/jsqziHncZnM" },
    { title: "Celebrating Women of Garnet", kind: "Event film", client: "Garnet Interiors & G Art", url: "https://youtu.be/caZ_OcK41R8" },
    { title: "Garnet Diwali Party", kind: "Event film", client: "Garnet Interiors & G Art", url: "https://youtu.be/9jEjDMskCCI" },
    { title: "Event Highlights", kind: "Event film", client: "Arrey Waah", url: "https://www.instagram.com/tv/CYELCRzrhVn/" },
    { title: "Garnet: Beyond Physical", kind: "Logo animation", client: "Garnet Interiors & G Art", url: "https://youtu.be/JdZgVD0SWeA" },
    { title: "BDR: Behind the Scenes", kind: "Pharma", client: "BDR", url: "https://youtu.be/0eypt-e1SR0" },
    { title: "What is Arrey Waah?", kind: "About us", client: "Arrey Waah", url: "https://youtu.be/qPuxHe6XLR4" },
    { title: "BigRock Customer Spotlight", kind: "Feature", client: "BigRock", url: "https://youtube.com/watch?v=T_FJJr5cjBw" },
  ] as WorkItem[]),
  profiles: {
    arreywaah: { label: "Watch on Arrey Waah’s Instagram", url: "https://instagram.com/arreywaah.com__" },
    garnet: { label: "Watch on Garnet Interiors & G Art", url: "https://instagram.com/garnetinteriors_gart" },
    partner: { label: "Our partner: Born South Media", url: "https://www.bornsouthmedia.in/" },
  },
} as const;

/** photo: path under /public, e.g. "/team/prasad.jpg". Omit and a lettered placeholder shows instead. */
export type Member = { name: string; role: string; photo?: string };

export const founder: Member = { name: "Prasad Balan", role: "Founder / Business Head" };

/** "Arrey Waah" written out in other scripts (phonetic transliterations), cycled in the footer. */
export const brandNames = [
  { lang: "en", label: "English", text: "Arrey Waah" },
  { lang: "hi", label: "Hindi", text: "अरे वाह" },
  { lang: "mr", label: "Marathi", text: "अरे वा" },
  { lang: "gu", label: "Gujarati", text: "અરે વાહ" },
  { lang: "bn", label: "Bengali", text: "আরে বাহ" },
  { lang: "pa", label: "Punjabi", text: "ਅਰੇ ਵਾਹ" },
  { lang: "ta", label: "Tamil", text: "அரே வாஹ்" },
  { lang: "te", label: "Telugu", text: "అరె వాహ్" },
  { lang: "kn", label: "Kannada", text: "ಅರೆ ವಾಹ್" },
  { lang: "ml", label: "Malayalam", text: "അരേ വാഹ്" },
  { lang: "ur", label: "Urdu", text: "ارے واہ", dir: "rtl" },
  { lang: "ja", label: "Japanese", text: "アレー ワー" },
  { lang: "ko", label: "Korean", text: "아레 와" },
  { lang: "zh", label: "Chinese", text: "阿雷哇" },
  { lang: "ru", label: "Russian", text: "Арей Ваа" },
  { lang: "el", label: "Greek", text: "Αρέι Βάα" },
] as { lang: string; label: string; text: string; dir?: "rtl" }[];
