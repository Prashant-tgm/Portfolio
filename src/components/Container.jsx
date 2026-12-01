/**
 * Container — centers content and applies consistent horizontal padding.
 * Usage: <Container> ... </Container>
 *        <Container className="py-16"> ... </Container>
 */
export function Container({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}
