import LegalPageShell from '@/components/legal/LegalPageShell';
import packageJson from '../../package.json';

export const metadata = {
  title: 'App Version - DodgeVPN',
  description: 'Current DodgeVPN website and release version information.',
};

export default function AppVersionPage() {
  return (
    <LegalPageShell title="App version">
      <p>
        Website release version:{' '}
        <span className="font-semibold text-gray-900">{packageJson.version}</span>
      </p>
      <p>
        Mobile and desktop app build numbers may differ and are shown inside each app&apos;s
        settings or about screen. Use this page when a store or partner asks for a public version
        reference tied to this site.
      </p>
    </LegalPageShell>
  );
}
