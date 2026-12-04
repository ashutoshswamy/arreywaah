/** Single source of site content. Copy is taken from arreywaah.com; em dashes replaced with commas/colons. */

export const company = {
  name: "Arrey Waah Entertainment",
  short: "Arrey Waah",
  url: "https://arreywaah.com",
  // Coordinates from the map embedded on arreywaah.com/about-us
  mapUrl: "https://www.google.com/maps?q=19.0106361,72.8364003",
  intro: [
    "Step into the pulsating core of creativity at Arrey Waah Entertainment!",
    "Immerse yourself in a realm where innovation knows no bounds, and every project becomes a transformative journey into the extraordinary.",
    "Here, we don’t just execute tasks; we sculpt dreams into dazzling realities, turning the mundane into pure magic.",
  ],
  cta: "Ready to elevate your brand to new heights? Let’s connect! Drop us a message, send a carrier pigeon, or break into the funky pigeon dance: we are all ears. At Arrey Waah Entertainment, we don’t just make connections; we create collaborations that sizzle. Let the creative rendezvous begin!",
  about: "Greetings from the avant-garde minds at Arrey Waah Entertainment! We emerged in an era where pixels collided with endless possibilities. Crafting digital experiences is not just a profession; it’s a rebellion against the ordinary. Join us as we rewrite the rules, one creative escapade at a time, for business buffs and the trendsetting cool cats alike.",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/our-team", label: "Our Team" },
  { href: "/about", label: "About Us" },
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
    image: "/hero/ad-film.webp",
    short: "Commercials, corporate films and TV commercials.",
    includes: ["Commercials","Corporate films","TV commercials"],
    body: "Experience a realm where commercials transform into visual symphonies, resonating with your brand’s essence. Corporate films and TV commercials here aren’t just narratives; they’re captivating stories that linger in the minds of your audience.",
  },
  {
    name: "Creative Content Bonanza",
    image: "/hero/video.webp",
    short: "Audio, viral videos, photography and animation.",
    includes: ["Audio","Viral videos","Photography","Animation"],
    body: "From mesmerizing audio to viral videos, captivating photography to enchanting animation, we are not just storytellers; we are architects of blockbusters. Brace yourself for content that doesn’t just speak; it roars, making an unforgettable impact.",
  },
  {
    name: "Campaigns That Rock",
    image: "/hero/campaign.webp",
    short: "Strategic campaigns that shatter expectations.",
    includes: ["Strategic campaigns"],
    body: "We are the orchestrators of strategic campaigns, not just meeting deadlines but shattering expectations. Get campaigns that turn heads, raise eyebrows, and leave everyone exclaiming, “Arrey Waah!” Let’s create waves that echo beyond expectations.",
  },
  {
    name: "Mobile Magic",
    image: "/hero/mobile.webp",
    short: "Mobile solutions that are revenue generators.",
    includes: ["Mobile solutions","B2B content"],
    body: "Our mobile solutions aren’t just answers; they’re revenue generators. Join us in the content creation revolution, where your B2B business becomes the talk of the town. It’s more than mobile magic; it’s a spellbinding journey to the zenith.",
  },
  {
    name: "Digital Wizardry",
    image: "/hero/reel.webp",
    short: "Social media is our canvas, and we play to win.",
    includes: ["Social media","Facebook","Snapchat"],
    body: "Social media is our canvas, and we play to win. From Facebook fiestas to Snapchat soirees, we are here to make your brand the life of the digital party. Bid farewell to ordinary and usher in SHV 360 magic that captivates and shines!",
  },
] as const;

export const work = {
  intro:
    "At Arrey Waah Entertainment, our work speaks volumes: where imagination meets execution, and creativity knows no bounds. Dive into a world of cinematic marvels and groundbreaking projects that redefine entertainment. Because at Arrey Waah, we don’t just create content; we craft experiences that leave you saying, ‘Arrey Waah!’",
  items: [
    { title: "Promotional Track for Marathi Film Ganu", kind: "Film promo", client: "arreywaah" },
    { title: "Shemaroo Music Video: Ganesha, The Vighnaharta", kind: "Music video", client: "arreywaah" },
    { title: "Film Trailer: A Winter Tale at Shimla", kind: "Trailer", client: "arreywaah" },
    { title: "Sawan Laaye (For Pocket Films)", kind: "Music video", client: "arreywaah" },
    { title: "G-Art Brand Launch Film", kind: "Brand film", client: "garnet" },
    { title: "Making (Behind the scene for G Art Film)", kind: "Behind the scenes", client: "garnet" },
    { title: "Garnet Diwali Meet", kind: "Event film", client: "garnet" },
  ],
  profiles: {
    arreywaah: { label: "Watch on Arrey Waah’s Instagram", url: "https://instagram.com/arreywaah.com__" },
    garnet: { label: "Watch on Garnet Interiors & G Art", url: "https://instagram.com/garnetinteriors_gart" },
  },
} as const;

/** photo: path under /public, e.g. "/team/prasad.jpg". Omit and a lettered placeholder shows instead. */
export type Member = { name: string; role: string; photo?: string };

export const team = {
  intro:
    "Meet the maverick geniuses behind the scenes at Arrey Waah Entertainment! More than a team, we are a circus of creative chaos. Directors who dream in pixels, content wizards spinning unforgettable tales: we are rebels on a mission, making your brand the talk of the town with every daring idea.",
  members: [
    { name: "Prasad Balan", role: "Founder / Business Head" },
    { name: "Sagar Parker", role: "Executive Producer" },
    { name: "Samar Singh", role: "Creative Director" },
    { name: "Uday Kamble", role: "Creative Producer" },
    { name: "Vithal Nerurkar", role: "Fine Artist" },
  ] as Member[],
} as const;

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
