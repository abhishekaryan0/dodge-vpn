import LegalPageShell from '@/components/legal/LegalPageShell';

export const metadata = {
  title: 'Terms of Service - DodgeVPN',
  description: 'Terms of Service for DodgeVPN.',
};

export default function TermsOfServicePage() {
  return (
    <LegalPageShell title="Terms of Service">
      <p>
        These Terms of Service govern your use of DodgeVPN products and services. By creating an
        account or using our software, you agree to these terms.
      </p>
      <p>
        Replace this page with your final legal text. It should cover eligibility, acceptable use,
        subscription billing, limitations of liability, and termination. Consult qualified counsel
        before publishing.
      </p>
      <p className="text-gray-500 text-xs sm:text-sm pt-4">
        Last updated: April 5, 2026
      </p>
    </LegalPageShell>
  );
}
