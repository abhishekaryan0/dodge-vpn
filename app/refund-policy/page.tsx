import LegalPageShell from '@/components/legal/LegalPageShell';

export const metadata = {
  title: 'Refund Policy - DodgeVPN',
  description: 'Refund Policy for DodgeVPN subscriptions and purchases.',
};

export default function RefundPolicyPage() {
  return (
    <LegalPageShell title="Refund Policy">
      <p className="text-gray-900 font-semibold">
        DodgeVPN Refund Policy
      </p>

      <p className="text-gray-900 font-medium">
        A No Questions Asked, Risk-Free, Stress-Free, 31-Day Refund Policy!
      </p>

      <p>
        If you aren’t satisfied with DodgeVPN’s service for any reason whatsoever, you can claim a
        refund within 31 days of your initial purchase. Remember, we will first try to resolve
        your issue successfully before processing the refund request.
      </p>

      <p>
        <span className="text-gray-900 font-medium">Note: For Auto-Recurring Customers:</span>{' '}
        Auto-recurring can be changed or canceled anytime before the date of renewal of your
        subscription by contacting our customer service at{' '}
        <a href="mailto:finance@dodgevpn.com" className="text-[#8000ED] hover:underline">
          finance@dodgevpn.com
        </a>
        . The 31-day refund policy does not apply to renewal payments.
      </p>

      <section className="space-y-2">
        <h2 className="text-gray-900 font-semibold text-lg">Trial Account Refund Policy</h2>
        <p>
          DodgeVPN offers a 7-day trial, giving you full access to all features before committing
          to a paid plan.
        </p>
        <p>
          At the end of your trial, your subscription will automatically renew, and you’ll be
          charged based on the plan you selected during sign-up. Please note that trial-based
          renewals are non-refundable. If you do not wish to continue, be sure to cancel or turn
          auto-renew off before your trial expires to avoid being charged.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-gray-900 font-semibold text-lg">How to File a Refund?</h2>
        <p>
          To file a refund, please send an email to{' '}
          <a href="mailto:finance@dodgevpn.com" className="text-[#8000ED] hover:underline">
            finance@dodgevpn.com
          </a>{' '}
          stating your VPN username and the reason for filing a refund.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-gray-900 font-semibold text-lg">How Soon Can I Expect the Refund to Complete?</h2>
        <p>
          DodgeVPN offers a totally transparent process when it comes to our refund policy.
          DodgeVPN is committed to processing refunds within 24 hours of a valid refund request.
          Payments may take up to 30 days to appear in your account depending on your bank, card,
          or payment provider.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-gray-900 font-semibold text-lg">Non-Refundable Exclusions</h2>
        <p>
          Please note that this refund policy does not apply to accounts issued for special
          purposes, including fight plan or special accounts.
        </p>
        <p>
          DodgeVPN supports a variety of payment methods to make it easy for you to get DodgeVPN.
          However, please note that some payment methods including Coinpayment, Google Play Store,
          and Apple App Store do not support the refund option. We have clearly marked such payment
          methods “non-refundable” during the checkout process, and they are not covered by this
          policy.
        </p>
        <p>This Refund Policy is subject to all DodgeVPN terms and conditions.</p>
      </section>

      <p className="text-gray-500 text-xs sm:text-sm pt-4">Last updated: April 10, 2026</p>
    </LegalPageShell>
  );
}
