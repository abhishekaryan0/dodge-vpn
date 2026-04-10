export const COUNTRIES = [
  'Australia', 'Belgium', 'Canada', 'China', 'Denmark', 'France', 'Germany',
  'India', 'Italy', 'Japan', 'Mexico', 'Netherlands', 'New Zealand', 'Norway',
  'Poland', 'Portugal', 'Russia', 'Singapore', 'South Africa', 'South Korea',
  'Spain', 'Sweden', 'Switzerland', 'Turkey', 'United Arab Emirates',
  'United Kingdom', 'United States'
];

export const FAQ_CATEGORIES = ['General', 'Account & Billing', 'About', 'Pricing', 'Technical Issues'];

export interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FAQ[] = [
  {
    question: 'Is Dodge VPN safe to use?',
    answer: 'Yes, Dodge VPN is completely safe to use. We use military-grade encryption to protect your data and maintain a strict no-logs policy, ensuring your online activities remain private and secure.',
    category: 'General'
  },
  {
    question: 'What we secure and how we secure your data ?',
    answer: 'Yes, Dodge VPN is completely safe to use. We use military-grade encryption to protect your data and maintain a strict no-logs policy, ensuring your online activities remain private and secure.',
    category: 'General'
  },
  {
    question: 'How do I install Dodge VPN?',
    answer: 'Installing Dodge VPN is simple. Download the app from our website, follow the installation wizard, and you\'ll be connected in minutes.',
    category: 'General'
  },
  {
    question: 'Can I use Dodge VPN on multiple devices?',
    answer: 'Yes, Dodge VPN supports unlimited connections across all your devices, including Windows, Mac, iOS, and Android.',
    category: 'Account & Billing'
  },

  {
    question: 'What is a VPN?',
    answer: 'A VPN (Virtual Private Network) encrypts your internet connection and routes it through a secure server, protecting your privacy and allowing you to browse anonymously.',
    category: 'About'
  },
  {
    question: 'How much does Dodge VPN cost?',
    answer: 'Dodge VPN offers flexible pricing plans to suit your needs. Check our pricing page for current rates and special offers.',
    category: 'Pricing'
  },
  {
    question: 'Why is my connection slow?',
    answer: 'Connection speed can vary based on your location and the server you\'re connected to. Try switching to a server closer to your location for better performance.',
    category: 'Technical Issues'
  }
];

export const STATISTICS = [
  { value: '99.9%', label: 'Uptime guaranteed monthly' },
  { value: '24+', label: 'Years serving our customers' },
  { value: '152+', label: 'Trusted over 150+ countries' }
];

export const DEVICES = [
  { icon: '🪟', name: 'Windows' },
  { icon: '🍎', name: 'iOS' },
  { icon: '🤖', name: 'Android' },
  { icon: '💻', name: 'Mac' }
];

export const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/what-is-vpn', label: 'What is VPN?' },
  { href: '/pricing', label: 'Pricing' },
  {
    href: '/vpn-usecases',
    label: 'VPN Usecases',
    hasDropdown: true,
    dropdownItems: [
      { label: 'VPN for Streaming', href: '/vpn-for-streaming' },
      { label: 'VPN for Gaming', href: '/vpn-for-gaming' },
      { label: 'Digital Privacy', href: '/digital-privacy' },
      { label: 'VPN for Sports', href: '/vpn-for-sports' },
      { label: 'VPN for Social Media', href: '/vpn-for-social' },
      { label: 'VPN for Messaging', href: '/vpn-for-messaging' },
      { label: 'VPN for Music', href: '/vpn-for-music' },
      { label: 'VPN for Gmail', href: '/vpn-for-gmail' },
    ]
  },
  { href: '/news-and-insights', label: 'News & Insights' },
  { href: '/download', label: 'Download VPN' }
];

export const countriesList = [
  { code: 'at', name: 'Austria', bg: 'bg-[#666]', text: 'text-white' },
  { code: 'gb', name: 'UK', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'be', name: 'Belgium', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'br', name: 'Brazil', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'ca', name: 'Canada', bg: 'bg-[#ddd]', text: 'text-[#555]' },
  { code: 'mx', name: 'Mexico', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'cn', name: 'China', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'dk', name: 'Denmark', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'fi', name: 'Finland', bg: 'bg-[#666]', text: 'text-white' },
  { code: 'fr', name: 'France', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'de', name: 'Germany', bg: 'bg-[#333]', text: 'text-white' },
  { code: 'in', name: 'India', bg: 'bg-[#555]', text: 'text-white', highlight: true },
  { code: 'jp', name: 'Japan', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'us', name: 'USA', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'nl', name: 'Netherlands', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'es', name: 'Spain', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'se', name: 'Sweden', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'no', name: 'Norway', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'ch', name: 'Switzerland', bg: 'bg-[#666]', text: 'text-white' },
  { code: 'ie', name: 'Ireland', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'pl', name: 'Poland', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'cz', name: 'Czech', bg: 'bg-[#ddd]', text: 'text-[#555]' },
  { code: 'gr', name: 'Greece', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'pt', name: 'Portugal', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'hu', name: 'Hungary', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'ro', name: 'Romania', bg: 'bg-[#666]', text: 'text-white' },
  { code: 'ua', name: 'Ukraine', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'ru', name: 'Russia', bg: 'bg-[#333]', text: 'text-white' },
  { code: 'tr', name: 'Turkey', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'id', name: 'Indonesia', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'my', name: 'Malaysia', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'th', name: 'Thailand', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'vn', name: 'Vietnam', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'au', name: 'Australia', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'nz', name: 'New Zealand', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'za', name: 'South Africa', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'ae', name: 'UAE', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'il', name: 'Israel', bg: 'bg-[#f0f0f0]', text: 'text-gray-500' },
  { code: 'ar', name: 'Argentina', bg: 'bg-[#666]', text: 'text-white' },
  { code: 'cl', name: 'Chile', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'co', name: 'Colombia', bg: 'bg-[#444]', text: 'text-white' },
  { code: 'pe', name: 'Peru', bg: 'bg-[#ddd]', text: 'text-[#555]' },
  { code: 'eg', name: 'Egypt', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'sa', name: 'Saudi Arabia', bg: 'bg-[#555]', text: 'text-white' },
  { code: 'om', name: 'Oman', bg: 'bg-[#555]', text: 'text-white' },
];

export interface PricingPlan {
  slug: string;
  name: string;
  saveText: string;
  price: string;
  oldPrice: string;
  billedText: string;
  isPopular?: boolean;
  guaranteeText: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    slug: "1-month",
    name: "1 Month Plan",
    saveText: "basic plan",
    price: "12.99",
    oldPrice: "12.99/mo",
    billedText: "Billed monthly",
    guaranteeText: "7 Days money back guarantee"
  },
  {
    slug: "12-months",
    name: "12 Months Plan",
    saveText: "save up to 70%",
    price: "3.39",
    oldPrice: "3.39/mo",
    billedText: "Billed 0 monthly",
    isPopular: true,
    guaranteeText: "7 Days money back guarantee"
  },
  {
    slug: "24-months",
    name: "24 Months Plan",
    saveText: "save up to 80%",
    price: "2.39",
    oldPrice: "3.39/mo",
    billedText: "Billed 0 monthly",
    guaranteeText: "7 Days money back guarantee"
  }
];

export const FOOTER_LINKS = [
  {
    title: 'Policy',
    links: [
      { label: 'No-log Policy', href: '/privacy-policy' },
      { label: 'Term of Service', href: '/terms-of-service' },
      { label: 'Privacy Statement', href: '/privacy-policy' },
      { label: 'App Privacy Policy', href: '/app-privacy-policy' },
      { label: 'Refund Policy', href: '/refund-policy' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'How It Works', href: '/what-is-vpn#how-vpn-works' },
      { label: 'Server Location', href: '/pricing#server-location' },
      { label: 'Cookie Preferences', href: '#' }
    ]
  },
  {
    title: 'Discover',
    links: [
      { label: 'VPN UseCases', href: '/vpn-usecases' },
      { label: 'VPN For Streaming', href: '/what-is-vpn' },
      { label: 'VPN For Gaming', href: '/vpn-for-gaming' },
      { label: 'VPN Social', href: '/vpn-for-social' },
      { label: 'VPN for Messaging', href: '/vpn-for-messaging' },
      { label: 'VPN for Music', href: '/vpn-for-music' },
      { label: 'VPN for Gmail', href: '/vpn-for-gmail' }
    ]
  }
];

export const CONTACT_INFO = [
  {
    type: 'email',
    text: 'support@dodgevpn.com',
    href: 'mailto:support@dodgevpn.com'
  }
];

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  slug: string;
}

export const ARTICLE_CATEGORIES = [
  'All Categories',
  'Cybersecurity',
  'VPN',
  'How-to',
  'Dodge VPN',
  'Service-Up'
];

export const TOP_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop',
    date: '24th November, 2018',
    category: 'Cybersecurity',
    slug: 'one-account-protects-all-devices'
  },
  {
    id: '2',
    title: 'How to protect your online privacy in 2024',
    excerpt: 'One account protects all your devices – unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    date: '20th November, 2018',
    category: 'VPN',
    slug: 'protect-online-privacy-2024'
  },
  {
    id: '3',
    title: 'Understanding encryption and secure browsing',
    excerpt: 'One account protects all your devices – unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
    date: '18th November, 2018',
    category: 'How-to',
    slug: 'understanding-encryption-secure-browsing'
  },
  {
    id: '3b',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'One account protects all your devices – unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=600&fit=crop',
    date: '15th November, 2018',
    category: 'Dodge VPN',
    slug: 'one-account-all-devices'
  }
];

export const RECENT_ARTICLES: Article[] = [
  {
    id: '4',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects...',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'Cybersecurity',
    slug: 'one-account-protects-devices-recent'
  },
  {
    id: '5',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects...',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'VPN',
    slug: 'vpn-security-guide'
  },
  {
    id: '6',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects...',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'Dodge VPN',
    slug: 'dodge-vpn-features'
  }
];

export const ALL_ARTICLES: Article[] = [
  {
    id: '7',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'Cybersecurity',
    slug: 'cybersecurity-best-practices'
  },
  {
    id: '8',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'VPN',
    slug: 'vpn-setup-guide'
  },
  {
    id: '9',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'How-to',
    slug: 'how-to-stay-anonymous'
  },
  {
    id: '10',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'Cybersecurity',
    slug: 'data-protection-tips'
  },
  {
    id: '11',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'VPN',
    slug: 'whatsapp-vpn-protection'
  },
  {
    id: '12',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'Dodge VPN',
    slug: 'dodge-vpn-new-features'
  },
  {
    id: '13',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'Cybersecurity',
    slug: 'cybersecurity-trends'
  },
  {
    id: '14',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'VPN',
    slug: 'vpn-for-streaming'
  },
  {
    id: '15',
    title: 'One account protects all your devices – unlimited',
    excerpt: 'Anywhere you go, One account protects all your devices unlimited Anywhere you go, One account protects all your devices unlimited.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    date: '24th November, 2018',
    category: 'How-to',
    slug: 'secure-browsing-tips'
  }
];