/**
 * Nest providers without a pyramid: [A, B, C] renders <A><B><C>{children}</C></B></A>.
 * @param {object} props
 * @param {Array<import('react').ComponentType<{children: import('react').ReactNode}>>} props.providers
 * @param {import('react').ReactNode} props.children
 */
export function ComposeProviders({ providers, children }) {
  return providers.reduceRight((tree, Provider) => <Provider>{tree}</Provider>, children);
}
