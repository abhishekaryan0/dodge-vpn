import LegalPageShell from '@/components/legal/LegalPageShell';

type PageProps = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata() {
  return {
    title: 'Verify email - DodgeVPN',
    description: 'Email verification for your DodgeVPN account.',
    robots: { index: false, follow: false },
  };
}

export default async function VerifyEmailPage({ params }: PageProps) {
  await params;
  return (
    <LegalPageShell title="Verify your email">
      <p>
        Thanks for confirming your email address. If your account is linked to the DodgeVPN app,
        you can return to the app to continue.
      </p>
      <p>
        Need help? Contact{' '}
        <a href="mailto:support@dodgevpn.com" className="text-[#8000ED] hover:underline">
          support@dodgevpn.com
        </a>
        .
      </p>
    </LegalPageShell>
  );
}
