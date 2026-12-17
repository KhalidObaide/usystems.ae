import type { MDXComponents } from "mdx/types";

/** Typography for the legal pages written in MDX. */
const components: MDXComponents = {
  h2: (props) => <h2 className="mt-10 mb-3 text-2xl font-bold" {...props} />,
  h3: (props) => <h3 className="mt-6 mb-2 text-xl font-bold" {...props} />,
  p: (props) => <p className="mt-3 max-w-3xl text-lg text-ink-soft" {...props} />,
  ul: (props) => <ul className="mt-3 max-w-3xl list-disc space-y-1.5 ps-6 text-lg text-ink-soft" {...props} />,
  a: (props) => <a className="font-semibold text-ink underline underline-offset-2" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
