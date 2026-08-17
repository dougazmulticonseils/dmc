import { MDXRemote } from "next-mdx-remote/rsc";

/**
 * Rendu du corps rédigé dans le CMS (champ `fields.mdx`).
 *
 * Les styles sont définis ici plutôt que dans le contenu : le client écrit du
 * texte, pas du HTML, et la mise en forme reste cohérente avec le reste du site
 * quoi qu'il saisisse. Mesure de ligne limitée à ~68 caractères (doc 08 §2.4).
 */

const composants = {
  h2: (p: React.ComponentProps<"h2">) => (
    <h2 {...p} className="text-h2 mt-12 mb-4 scroll-mt-28 first:mt-0" />
  ),
  h3: (p: React.ComponentProps<"h3">) => (
    <h3 {...p} className="text-h3 mt-8 mb-3 scroll-mt-28" />
  ),
  p: (p: React.ComponentProps<"p">) => <p {...p} className="mb-5 leading-relaxed" />,
  ul: (p: React.ComponentProps<"ul">) => <ul {...p} className="mb-6 space-y-2.5" />,
  ol: (p: React.ComponentProps<"ol">) => (
    <ol {...p} className="mb-6 list-decimal space-y-2.5 pl-5" />
  ),
  li: ({ children, ...p }: React.ComponentProps<"li">) => (
    <li {...p} className="flex gap-3">
      <span
        aria-hidden
        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600 [ol_&]:hidden"
      />
      <span>{children}</span>
    </li>
  ),
  strong: (p: React.ComponentProps<"strong">) => (
    <strong {...p} className="font-semibold text-ink-900" />
  ),
  a: (p: React.ComponentProps<"a">) => (
    <a {...p} className="text-brand-700 underline underline-offset-2 hover:text-brand-800" />
  ),
  blockquote: (p: React.ComponentProps<"blockquote">) => (
    <blockquote
      {...p}
      className="my-8 border-l-4 border-brand-500 bg-surface-2 py-4 pr-5 pl-6 text-lg font-light"
    />
  ),
  hr: () => <hr className="my-10 border-line" />,
};

export default function ContenuMdx({ source }: { source: string }) {
  if (!source?.trim()) return null;
  return (
    <div className="prose-col">
      <MDXRemote source={source} components={composants} />
    </div>
  );
}
