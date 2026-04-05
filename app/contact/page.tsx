import ContactForm from '@/components/contact/ContactForm';
import VirtualServers from '@/components/global/VirtualServers';
import Workflow from '@/components/global/Workflow';
import { FAQSection } from '@/components/global/FAQSection';
import { SECTION_GAP } from '@/const/const';

export const metadata = {
    title: 'Contact Us - DodgeVPN',
    description: 'Get in touch with the DodgeVPN team for any questions or support.',
};

export default function ContactPage() {
    return (
        <main className="mx-auto w-full pt-20">
            <ContactForm />
            
            <section className={SECTION_GAP}>
                <VirtualServers 
                    title="Available All Over World"
                    description="One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices — unlimited privacy, anywhere you go."
                />
            </section>

            <section className={SECTION_GAP}>
                <Workflow 
                    workflowBackground='home' 
                    sectionTitle="Adding Dodge VPN to your everyday routine"
                    description="With one account, you can have unlimited privacy across all your devices and browse the internet (Home, work, while-on-the-go), whenever you connect to the internet, your connection is secured, and your current work habits will not change."
                />
            </section>

            <section className={SECTION_GAP}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    description="Need some more information? Check out our Frequently Asked Questions page for more information about how DodgeVPN protects your data and privacy."
                />
            </section>
        </main>
    );
}
