import LegalPageShell from '@/components/legal/LegalPageShell';

export const metadata = {
  title: 'Privacy Policy - DodgeVPN',
  description: 'Privacy Policy for DodgeVPN.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell title="Privacy Policy">
      <p>
        DodgeVPN is committed to protecting your privacy. This policy describes what information we
        collect, how we use it, and your choices.
      </p>
      <p>
        Replace this page with your complete privacy policy, including data categories, legal bases
        (where applicable), retention, international transfers, and contact details for privacy
        requests.
      </p>
      <p className="text-gray-500 text-xs sm:text-sm pt-4">
        Last updated: April 5, 2026
      </p>
    </LegalPageShell>
  );
}
