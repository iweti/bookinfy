import Link from "next/link";
import { CalendarCheck } from "lucide-react";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Hora Clara, página inicial">
      <span className="brand-symbol" aria-hidden="true">
        <CalendarCheck size={21} strokeWidth={2.2} />
      </span>
      <span>
        Hora <span className="brand-accent">Clara</span>
      </span>
    </Link>
  );
}

export function Credit() {
  return <p className="credit">© {new Date().getFullYear()} Hora Clara</p>;
}
