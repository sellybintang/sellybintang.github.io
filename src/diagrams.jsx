// Simplified diagrams drawn only from the stack listed on the CV — no client
// data, code, or screenshots. Colours come from the theme tokens, so they
// follow light and dark mode.

export function ArchitectureDiagram(props) {
  const layers = [
    ['Browser', 'Razor Views · jQuery · Bootstrap'],
    ['Web app & REST API', 'ASP.NET MVC · C#'],
    ['Services', 'workflow automation · data processing'],
    ['Data access', 'Entity Framework · LINQ'],
    ['Database', 'SQL Server'],
  ]
  const top = 14
  const h = 44
  const gap = 18

  return (
    <svg
      viewBox="0 0 400 372"
      role="img"
      aria-label="Simplified architecture: browser, ASP.NET MVC web app and REST API, services, Entity Framework data access, SQL Server."
      {...props}
    >
      {layers.map(([title, detail], i) => {
        const y = top + i * (h + gap)
        const last = i === layers.length - 1
        return (
          <g key={title}>
            <rect
              x="20"
              y={y}
              width="360"
              height={h}
              rx="10"
              className={last ? 'fill-accent-soft stroke-accent/40' : 'fill-surface stroke-line'}
            />
            <text x="38" y={y + 27} className="fill-ink text-[13px] font-semibold">
              {title}
            </text>
            <text x="362" y={y + 27} textAnchor="end" className="fill-ink-3 font-mono text-[10.5px]">
              {detail}
            </text>
            {!last && (
              <path
                d={`M200 ${y + h + 4} v${gap - 8} m-4 -4 l4 4 l4 -4`}
                className="fill-none stroke-accent"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        )
      })}
      <rect x="20" y="330" width="360" height="30" rx="8" className="fill-none stroke-line" strokeDasharray="4 4" />
      <text x="200" y="349.5" textAnchor="middle" className="fill-ink-3 font-mono text-[10.5px]">
        Azure DevOps · Git · CI/CD pipelines
      </text>
    </svg>
  )
}

export function ServicesDiagram(props) {
  const services = [
    ['Transactions', 'payments'],
    ['Wallet', 'debit / credit'],
    ['Short links', 'URL shortener'],
    ['Chat', 'Socket.IO'],
    ['Notifications', 'RabbitMQ'],
    ['Email', 'Nodemailer'],
  ]
  const stores = ['PostgreSQL', 'MongoDB', 'Firebase']

  return (
    <svg
      viewBox="0 0 400 276"
      role="img"
      aria-label="Services built with Node.js and Express.js: transactions, wallet, short links, chat, notifications and email, using PostgreSQL, MongoDB and Firebase."
      {...props}
    >
      <rect x="20" y="14" width="360" height="40" rx="10" className="fill-ink" />
      <text x="200" y="38.5" textAnchor="middle" className="fill-bg text-[12.5px] font-semibold">
        REST APIs · Node.js + Express.js
      </text>
      <path d="M200 54 V70 M20 70 H380" className="fill-none stroke-line" strokeDasharray="3 3" />

      <text x="20" y="88" className="fill-ink-3 font-mono text-[9.5px] tracking-[0.12em]">
        SERVICES
      </text>
      {services.map(([title, detail], i) => {
        const x = 20 + (i % 3) * 124
        const y = 96 + Math.floor(i / 3) * 54
        return (
          <g key={title}>
            <rect x={x} y={y} width="112" height="46" rx="9" className="fill-surface stroke-line" />
            <text x={x + 56} y={y + 20} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
              {title}
            </text>
            <text x={x + 56} y={y + 35} textAnchor="middle" className="fill-ink-3 font-mono text-[9.5px]">
              {detail}
            </text>
          </g>
        )
      })}

      <text x="20" y="224" className="fill-ink-3 font-mono text-[9.5px] tracking-[0.12em]">
        DATA
      </text>
      {stores.map((name, i) => {
        const x = 20 + i * 124
        return (
          <g key={name}>
            <rect x={x} y="232" width="112" height="30" rx="15" className="fill-accent-soft stroke-accent/40" />
            <text x={x + 56} y="251" textAnchor="middle" className="fill-accent text-[11px] font-semibold">
              {name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
