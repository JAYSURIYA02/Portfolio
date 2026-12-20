import { Github, Gitlab } from 'lucide-react';

export default function RepoLink({ url }) {
  const gitlab = new URL(url).hostname === 'gitlab.com';
  const Icon = gitlab ? Gitlab : Github;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-white transition-colors hover:border-lime hover:text-lime"
    >
      <Icon className="h-3.5 w-3.5" />
      {gitlab ? 'GITLAB' : 'GITHUB'}
    </a>
  );
}
