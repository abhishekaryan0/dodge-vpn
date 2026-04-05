// Layout Constants
export const SECTION_GAP = "py-6 sm:py-8 lg:py-10";

export const autoConnectServer1 = [

    { country: 'Germany', ip: '192.98.78.6789', flag: 'twemoji:flag-germany', theme: 'light', active: false },
    { country: 'Italy', ip: '192.98.78.6789', flag: 'twemoji:flag-italy', theme: 'dark', active: false },
    { country: 'France', ip: '192.98.78.6789', flag: 'twemoji:flag-france', theme: 'light', active: false },
    { country: 'United States', ip: '192.98.78.6789', flag: 'twemoji:flag-united-states', theme: 'light', active: false },
    { country: 'United Kingdom', ip: '192.98.78.6789', flag: 'twemoji:flag-united-kingdom', theme: 'light', active: false },
];

export const platforms = [
    { name: 'Windows', icon: '/Logo/windows.png', downloadUrl: '#' },
    { name: 'IOS', icon: '/Logo/apple.png', downloadUrl: '#' },
    { name: 'Android', icon: '/Logo/android.png', downloadUrl: '#' },
    { name: 'Mac OS', icon: '/Logo/macos.png', downloadUrl: '#' },
];

export const downloadSteps = [
    {
        id: 1,
        stepLabel: 'Step 1',
        title: 'Create an account',
        description: 'Never miss a game or an episode again! Securely access sports, entertainment and apps from around the world - no matter where you are.',
        image: '/download/download_hero_shield.png', // Placeholder reusing existing asset
    },
    {
        id: 2,
        stepLabel: 'Step 2',
        title: 'Download Dodge VPN and log in',
        description: 'Never miss a game or an episode again! Securely access sports, entertainment and apps from around the world - no matter where you are.',
        image: '/features/feature-hero.png', // Placeholder reusing existing asset
    },
    {
        id: 3,
        stepLabel: 'Step 3',
        title: 'Connect to a server',
        description: 'Never miss a game or an episode again! Securely access sports, entertainment and apps from around the world - no matter where you are.',
        image: '/what-is-vpn/how-vpn-works.png', // Placeholder reusing existing asset
    },
];

export interface ProtectedApp {
    name: string;
    icon: string;
    type: 'icon' | 'image';
    textColor?: string;
}

export interface AppCategory {
    id: string;
    title: string;
    apps: ProtectedApp[];
}

export const protectedApps: AppCategory[] = [
    {
        id: 'streaming',
        title: 'VPN For Streaming',
        apps: [
            { name: 'Disney+ Hotstar', icon: '/Logo/hotstar.png', type: 'image' },
            { name: 'Youtube', icon: 'logos:youtube-icon', type: 'icon' },
            { name: 'Sony Liv', icon: '/Logo/sonyliv.png', type: 'image' },
            { name: 'Disney+', icon: '/Logo/disney.png', type: 'image' },
            { name: 'Netflix', icon: 'logos:netflix-icon', type: 'icon' },
            { name: 'Hulu', icon: 'cib:hulu', type: 'icon' },
            { name: 'HBO Max', icon: 'streamline-logos:hbo-max-logo', type: 'icon' },
        ]
    },
    {
        id: 'gaming',
        title: 'VPN For Gaming',
        apps: [
            { name: 'PUBG Mobile', icon: 'arcticons:pubg', type: 'icon', textColor: 'text-[#090907]' },
            { name: 'Roblox', icon: 'material-icon-theme:roblox', type: 'icon', textColor: 'text-[#090907]' },
            { name: 'Mobile Legends', icon: 'arcticons:mobile-legends-bang-bang', type: 'icon', textColor: 'text-[#090907]' },
            { name: 'Among Us', icon: 'tabler:brand-among-us', type: 'icon', textColor: 'text-[#090907]' },
        ]
    },
    {
        id: 'social',
        title: 'VPN For Social Media',
        apps: [
            { name: 'TikTok', icon: 'logos:tiktok-icon', type: 'icon' },
            { name: 'Facebook', icon: 'logos:facebook', type: 'icon' },
            { name: 'Instagram', icon: 'logos:instagram-icon', type: 'icon' },
            { name: 'Snapchat', icon: 'streamline-ultimate-color:snapchat-logo', type: 'icon' },
            { name: 'Twitter', icon: 'logos:twitter', type: 'icon' },
        ]
    },
    {
        id: 'sports',
        title: 'VPN For Sports',
        apps: [
            { name: 'ESPN+', icon: 'cbi:espn', type: 'icon', textColor: 'text-[#da020e]' },
            { name: 'DAZN', icon: 'simple-icons:dazn', type: 'icon', textColor: 'text-[#8000ED]' },
            { name: 'NBA League Pass', icon: 'simple-icons:nba', type: 'icon', textColor: 'text-[#8000ED]' },
            { name: 'NFL', icon: 'arcticons:nfl', type: 'icon', textColor: 'text-[#013369]' },
        ]
    }
];

export const autoConnectServer2 = [
    { country: 'Austria', ip: '192.98.78.6789', flag: 'twemoji:flag-austria', theme: 'dark', active: false },
    { country: 'Italy', ip: '192.98.78.6789', flag: 'twemoji:flag-italy', theme: 'dark', active: false },
    { country: 'Germany', ip: '192.98.78.6789', flag: 'twemoji:flag-germany', theme: 'light', active: false },
    { country: 'France', ip: '192.98.78.6789', flag: 'twemoji:flag-france', theme: 'light', active: false },
    { country: 'United States', ip: '192.98.78.6789', flag: 'twemoji:flag-united-states', theme: 'light', active: false },
    { country: 'United Kingdom', ip: '192.98.78.6789', flag: 'twemoji:flag-united-kingdom', theme: 'light', active: false },
];

export const virtualServers = [
    { country: 'Austria', flag: 'twemoji:flag-austria' },
    { country: 'United Kingdom', flag: 'twemoji:flag-united-kingdom' },
    { country: 'Belgium', flag: 'twemoji:flag-belgium' },
    { country: 'Brazil', flag: 'twemoji:flag-brazil' },
    { country: 'Canada', flag: 'twemoji:flag-canada' },
    { country: 'Sau Paulo', flag: 'twemoji:flag-brazil' },
    { country: 'China', flag: 'twemoji:flag-china' },
    { country: 'Denmark', flag: 'twemoji:flag-denmark' },
    { country: 'Finland', flag: 'twemoji:flag-finland' },
    { country: 'France', flag: 'twemoji:flag-france' },
    { country: 'Germany', flag: 'twemoji:flag-germany' },
    { country: 'India', flag: 'twemoji:flag-india' },
    { country: 'Italy', flag: 'twemoji:flag-italy' },
    { country: 'Japan', flag: 'twemoji:flag-japan' },
    { country: 'Mexico', flag: 'twemoji:flag-mexico' },
    { country: 'Spain', flag: 'twemoji:flag-spain' },
    { country: 'Sweden', flag: 'twemoji:flag-sweden' },
    { country: 'Norway', flag: 'twemoji:flag-norway' },
    { country: 'Australia', flag: 'twemoji:flag-australia' },
    { country: 'Singapore', flag: 'twemoji:flag-singapore' },
];

export const workflowIcons = [
    { src: '/workflow/pubg@2x.png', top: '20%', left: '-10%', size: 65, rotate: 5 },
    { src: '/workflow/pokemon.png', top: '1%', left: '25%', size: 40, rotate: 10 },
    { src: '/workflow/mobile-legends.png', top: '1%', left: '50%', size: 56, rotate: -5 },
    { src: '/workflow/pubg@2x.png', top: '10%', left: '70%', size: 44, rotate: 12 },
    { src: '/workflow/Instagram.png', top: '40%', left: '60%', size: 28, rotate: -10 },
    { src: '/workflow/ea-fc@2x.png', top: '18%', left: '80%', size: 60, rotate: 15 },
    { src: '/workflow/disney.png', top: '35%', left: '30%', size: 80, rotate: 5 },
    { src: '/workflow/netflix@2x.png', top: '80%', left: '30%', size: 48, rotate: -12 },
    { src: '/workflow/Gmail.png', top: '30%', left: '50%', size: 24, rotate: 0 },
    { src: '/workflow/free-fire.png', top: '75%', left: '45%', size: 100, rotate: 10 },
    { src: '/workflow/sonyliv@2x.png', top: '55%', left: '20%', size: 32, rotate: 8 },
    { src: '/workflow/hotstar.png', top: '40%', left: '5%', size: 36, rotate: -15 },
    { src: '/workflow/Everlook.png', top: '70%', left: '10%', size: 40, rotate: -5 },
    { src: '/workflow/Airbrush.png', top: '15%', left: '10%', size: 32, rotate: 12 },
    { src: '/workflow/jiotv@2x.png', top: '55%', left: '65%', size: 44, rotate: 0 },
];