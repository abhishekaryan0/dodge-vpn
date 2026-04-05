import type { ReactNode } from 'react';

type LegalPageShellProps = {
  title: string;
  children: ReactNode;
};

export default function LegalPageShell({ title, children }: LegalPageShellProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 sm:px-6 pt-24 pb-16">
      <article>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-8">{title}</h1>
        <div className="text-gray-600 space-y-4 text-sm sm:text-base leading-relaxed">{children}</div>
      </article>
    </main>
  );
}
