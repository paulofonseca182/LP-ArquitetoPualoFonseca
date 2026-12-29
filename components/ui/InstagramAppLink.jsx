export function InstagramAppLink({ href, children, ...props }) {
  return <a {...props} href={href} target="_self" rel="noopener noreferrer">{children}</a>;
}
