/** Marks content the church still needs to supply. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="placeholder">Placeholder: {children}</span>;
}
