import FreedomSection from '@/components/home/FreedomSection';
import BottomCTA from '@/components/home/BottomCTA';
import { SECTION_GAP } from '@/const/const';
import OurKeyFeatures from '@/components/global/OurKeyFeatures';
import VirtualServers from '@/components/global/VirtualServers';
import Workflow from '@/components/global/Workflow';
import { FAQSection } from '@/components/global/FAQSection';
import WhatClientsSays from '@/components/home/WhatClientsSays';
import NewsInsights from '@/components/home/NewsAndInsights';
import HowItWorks from '@/components/features/HowItWorks';
import { UnlimitedConnections } from '@/components/home/UnlimitedConnections';
import Hero from '@/components/home/Hero';
import { FAQS } from '@/lib/constants';

export default function Home() {
  const homeFaqs = FAQS.map(faq => {
      if(faq.question === 'Is Dodge VPN safe to use?') {
          return { ...faq, answer: "Yes, Dodge does offer a safe way to use the internet. We utilize military grade encryption to keep your information private and protected by our no-log policy." };
      }
      if(faq.question === 'What we secure and how we secure your data ?') {
          return { ...faq, question: "How do we secure your information, and what do we do with it?", answer: "Yes, Dodge does offer a safe way to use the internet. We utilise military-grade encryption to keep your information private and protected through our no-log policy." };
      }
      if(faq.question === 'How do I install Dodge VPN?') {
          return { ...faq, question: "How to install Dodge VPN?", answer: "To install Dodge VPN, it is very easy. Simply download our app by following a few easy steps to connect in just a couple of minutes." };
      }
      return faq;
  });

  return (
    <div className={`mx-auto w-full`}>
      <Hero />
      <section className={SECTION_GAP}>
        <OurKeyFeatures 
            title='Key Features of Our VPN' 
            description="One account gives complete protection and unlimited privacy across all your devices."
            buttonVarient="primary" 
            except={['encryption', 'countries']} 
            featureOverrides={{
                killswitch: {
                    title: "Firewall that can Kill the Killswitch",
                    description: "Dodge VPN Firewall blocks all types of leaks, including (but not limited to): traffic, DNS, and IPv6 leaks."
                },
                autoconnect: {
                    title: "Auto Connect And Easy Switching",
                    description: "Access content from anywhere with our vast network of servers around the world."
                },
                categorized: {
                    title: "Specially Categorized",
                    description: "Access content from anywhere with our global network of servers."
                }
            }}
        />
      </section>
      <section className={SECTION_GAP}>
        <FreedomSection 
            title="Without Infringement on your Privacy"
            description="Dodge VPN provides you with a safe way of surfing online. You will benefit from securely encrypting all your online activity, remaining completely anonymous from hacking or tracking, and having access to anything on the internet without limits or surveillance."
        />
      </section>
      <section className={SECTION_GAP}>
        <VirtualServers 
            title="Virtual Servers All Over the World"
            description="One account protects all your devices — unlimited privacy, anywhere you go."
        />
      </section>
      <section className={SECTION_GAP}>
        <HowItWorks 
            except={['digital-privacy']} 
            title="How It Works"
            description="Secure all of your devices with just one Dodge VPN account, providing you with complete privacy and seamless protection wherever you connect."
            itemOverrides={{
                'wifi-protection': {
                    title: "Wi-Fi Security",
                    description: "Automatically encrypt your activity and data while on both private and public Wi-Fi networks, protecting you from hackers, trackers, and unsecured Wi-Fi hotspots."
                },
                'smart-location': {
                    title: "Smart Location Selection",
                    description: "Instantly select the best server location for faster speed, stable connection, and unrestricted access to global content—no need to manually configure."
                }
            }}
        />
      </section>
      <section className={SECTION_GAP}>
        <Workflow 
            workflowBackground='home' 
            sectionTitle="Incorporate into your regular schedule"
            description="An account that can protect all of the devices you own — giving you secure, unrestricted browsing wherever you are. An account that provides unlimited security on each of the devices you own."
        />
      </section>
      <section className={SECTION_GAP}>
        <WhatClientsSays 
            title="From Our Clients"
            description="Real experiences from people who use Dodge VPN as a solution for private browsing and secure internet access."
            testimonialOverrides={{
                title: "Best VPN Ever!!!",
                description: "\"Dodge VPN has been awesome to work with. It provides safe protection across all different device types, and continues to perform at top speed regardless of my location. I feel 100% secure when I surf the internet while using public wifi, and can surf with confidence knowing that my privacy is well taken care of.\""
            }}
        />
      </section>
      <section className={SECTION_GAP}>
        <NewsInsights 
            title="News & Insights"
            description="Receive up-to-date privacy trends, security tips and other information regarding online safety and digital freedom."
        />
      </section>
      <section className={SECTION_GAP}>
        <UnlimitedConnections 
            title="Unlimited Connections On Every Device"
            description="You can access Dodge VPN with apps available for every platform and device."
        />
      </section>
      <section className={SECTION_GAP}>
        <FAQSection 
            title="FAQs"
            description="Find out everything else you want to know about using Dodge VPN safely and securely."
            faqsOverride={homeFaqs}
        />
      </section>
      <section className={SECTION_GAP}>
        <BottomCTA 
            title="Begin your day securely – stay safe by securing everything."
            description=""
        />
      </section>
    </div>
  );
}
