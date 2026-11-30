import {
  CalendarCheck,
  CalendarDays,
  Check,
  LayoutDashboard,
  Users,
  Wallet,
} from "lucide-react";

const hours = ["09:00", "09:30", "10:00"];

const appointments = [
  {
    row: 2,
    column: 2,
    name: "Lucas Martins",
    service: "Corte de cabelo",
    status: "Confirmado",
  },
  {
    row: 3,
    column: 3,
    name: "Mariana Santos",
    service: "Corte e barba",
    status: "Confirmado",
  },
  {
    row: 4,
    column: 2,
    name: "Gabriel Rocha",
    service: "Barba e cuidado",
    status: "Agendado",
  },
];

export function ProductPreview() {
  return (
    <div
      className="product-preview"
      role="img"
      aria-label="Prévia da agenda do Hora Clara. Os horários e atendimentos aparecem em colunas por profissional."
    >
      <div className="preview-toolbar">
        <span className="preview-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>Hora Clara / Agenda</span>
        <span className="preview-live">
          <i /> Demonstração
        </span>
      </div>
      <div className="preview-body">
        <div className="preview-sidebar" aria-hidden="true">
          <span className="preview-logo">
            <CalendarCheck size={20} />
          </span>
          <span>
            <LayoutDashboard size={17} />
          </span>
          <span className="selected">
            <CalendarDays size={17} />
          </span>
          <span>
            <Users size={17} />
          </span>
          <span>
            <Wallet size={17} />
          </span>
        </div>
        <div className="preview-content">
          <div className="preview-title">
            <div>
              <span className="preview-eyebrow">STUDIO AURORA</span>
              <strong>Agenda de hoje</strong>
            </div>
            <span className="preview-date">
              <CalendarDays size={13} /> Quinta, 5 nov.
            </span>
          </div>
          <div className="preview-summary">
            <div>
              <span>Atendimentos</span>
              <strong>8</strong>
            </div>
            <div>
              <span>Receita prevista</span>
              <strong>R$ 475</strong>
            </div>
          </div>
          <div className="preview-calendar">
            <span>Horário</span>
            <strong>Leonardo</strong>
            <strong>Beatriz</strong>
            {hours.map((hour, index) => (
              <span
                className="preview-time"
                key={hour}
                style={{ gridRow: index + 2, gridColumn: 1 }}
              >
                {hour}
              </span>
            ))}
            {appointments.map(({ row, column, name, service, status }) => (
              <div
                className={`preview-appointment ${column === 3 ? "preview-cyan" : ""}`}
                key={name}
                style={{ gridRow: row, gridColumn: column }}
              >
                <strong>{name}</strong>
                <span>{service}</span>
                <small>
                  {status === "Confirmado" ? <Check size={10} /> : null}
                  {status}
                </small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
