interface HeaderProps {
  title?: string;
  openCount: number;
  totalCount: number;
}

export function Header({ title = 'TaskFlow', openCount, totalCount }: HeaderProps) {
  const label = openCount === 1 ? 'open task' : 'open tasks';

  return (
    <header className="header">
      <h1 className="header__title">{title}</h1>
      <p className="header__count" aria-live="polite">
        <strong>{openCount}</strong> {label}
        {totalCount > 0 && <span className="header__total"> · {totalCount} total</span>}
      </p>
    </header>
  );
}
