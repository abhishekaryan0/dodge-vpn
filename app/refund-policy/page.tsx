import LegalPageShell from '@/components/legal/LegalPageShell';

export const metadata = {
  title: 'Refund Policy - DodgeVPN',
  description: 'Refund Policy for DodgeVPN subscriptions and purchases.',
};

export default function RefundPolicyPage() {
  return (
    <LegalPageShell title="Refund Policy">
      <p>
        This policy explains when refunds may be available for DodgeVPN purchases and how to
        request them.
      </p>
      <p>
        Replace this page with your actual refund rules, time windows, exceptions, and how users
        should contact billing support (for example{' '}
        <a href="mailto:support@dodgevpn.com" className="text-[#8000ED] hover:underline">
          support@dodgevpn.com
        </a>
        ).
      </p>
      <p className="text-gray-500 text-xs sm:text-sm pt-4">
        Last updated: April 5, 2026
      </p>
    </LegalPageShell>
  );
}
