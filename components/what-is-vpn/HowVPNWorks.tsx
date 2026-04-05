import Image from 'next/image';
import Heading from '@/components/global/Heading';

const vpnSections = [
    {
        type: 'content',
        title: "How Does a VPN Work?",
        description: "When you connect using a VPN, your Internet traffic passes through a private, encrypted connection (tunnel) between your device and the Internet. This prevents third parties from monitoring or tracking you as you surf the web.",
        list: [
            <span key="1"><strong className="text-gray-900 font-semibold">Secure Connection:</strong><br/>The connection to DodgeVPN is routed through a secure server, providing a secure environment for your Internet activities.</span>,
            <span key="2"><strong className="text-gray-900 font-semibold">IP Masking:</strong><br/>Your original IP address is masked and replaced with an IP address that represents a virtual connection to the Internet, thus hiding your true identity and geographic location.</span>,
            <span key="3"><strong className="text-gray-900 font-semibold">Data Encryption:</strong><br/>All of your data is encrypted using cutting-edge security protocols, protecting your private data from being compromised or stolen.</span>,
            <span key="4"><strong className="text-gray-900 font-semibold">Browse Privately:</strong><br/>You can browse, stream, and work online freely, with added levels of privacy and security.</span>
        ]
    },
    {
        type: 'image',
        image: "/what-is-vpn/how-vpn-works.png",
        description: "DodgeVPN utilizes a combination of modern VPN technology to provide you with a secure, private, and dependable internet connection. By using encryption techniques and current networking standards, DodgeVPN is able to protect your information while providing fast and dependable performance across all of your devices."
    },
    {
        type: 'content',
        title: "What VPN Protocols Are You Using?",
        description: "The VPN Protocols you are using refer to the method used to encrypt and transfer your information from your computer or device to the VPN server. By using only secure and efficient VPN protocols, DodgeVPN can provide you with the best privacy, speed, and reliability based on your current network conditions.",
        list: [
            <span key="1"><strong className="text-gray-900 font-semibold">Secure Encryption Protocols:</strong><br/>DodgeVPN uses industry-standard encryption protocols to ensure that your information is protected from being stolen or viewed by others.</span>,
            <span key="2"><strong className="text-gray-900 font-semibold">Speed-Compatible Protocols:</strong><br/>The VPN Protocols available through DodgeVPN are designed specifically to enable fast Internet connections while still providing excellent security. These VPN Protocols are perfect for checking e-mail, watching video, or working remotely.</span>,
            <span key="3"><strong className="text-gray-900 font-semibold">Automatic Network-Adaptation:</strong><br/>All VPN Protocols available through DodgeVPN automatically adjust to the characteristics of different networks, such as home networks, cellular networks, and public hot spots. As a result, every time you connect to a new network, your information will remain safe.</span>,
            <span key="4"><strong className="text-gray-900 font-semibold">Reliable And Stable Connections:</strong><br/>All VPN connections are managed with advanced connection management techniques to ensure that your connection remains stable and secure while you are connected.</span>
        ]
    }
];

const HowVPNWorks = () => {
    return (
        <section className="bg-white">
            <div className="mx-auto max-w-350 px-4 2xl:px-10 flex flex-col gap-5 sm:gap-10">
                {vpnSections.map((section, index) => (
                    <div key={index} className="flex flex-col gap-6 sm:gap-8">
                        {section.type === 'content' ? (
                            <>
                                <Heading
                                    cardTitle={section.title}
                                    description={section.description}
                                    align="left"
                                    className="max-w-none"
                                />
                                {section.list && (
                                    <ul className="flex flex-col gap-4">
                                        {section.list.map((item, i) => (
                                            <li key={i} className="flex gap-2 text-xs sm:text-sm lg:text-base text-gray-500 leading-relaxed font-normal">
                                                <span className="shrink-0">{i + 1}.</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-8">
                                <Heading
                                    cardTitle={section.title}
                                    align="center"
                                    className="max-w-2xl"
                                />
                                <div className="w-full relative py-4">
                                    <Image
                                        src={section.image!}
                                        alt={'how-vpn-works'}
                                        width={1200}
                                        height={600}
                                        className="w-full h-auto object-contain"
                                    />
                                </div>
                                {section.description && (
                                    <p className="text-xs sm:text-sm lg:text-base text-gray-500 leading-relaxed text-left w-full mt-4">
                                        {section.description}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowVPNWorks;
