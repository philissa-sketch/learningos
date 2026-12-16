// Small shared pieces for the kit's screens. Theme tokens only, so a school's
// own stylesheet repaints the kit the same way it repaints everything else.

export function Panel({ children, className = '' }) {
  return <div className={`rounded-lg border border-space-700 bg-space-800 p-4 ${className}`}>{children}</div>;
}

export function Button({ children, onClick, kind = 'primary', disabled = false, type = 'button' }) {
  const look =
    kind === 'primary'
      ? 'bg-signal-cyan text-space-950 hover:brightness-110'
      : 'border border-space-700 bg-space-900 text-ink-100 hover:border-signal-cyan/50';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${look}`}
    >
      {children}
    </button>
  );
}

export function Empty({ title, children }) {
  return (
    <Panel className="text-center">
      <p className="font-semibold text-ink-100">{title}</p>
      {children && <div className="mt-2 text-sm text-ink-500">{children}</div>}
    </Panel>
  );
}

export function Heading({ children, sub }) {
  return (
    <div className="mb-4">
      <h2 className="text-xl font-semibold text-ink-100">{children}</h2>
      {sub && <p className="mt-1 text-sm text-ink-500">{sub}</p>}
    </div>
  );
}
