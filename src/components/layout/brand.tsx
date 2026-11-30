import Link from "next/link";
import { CalendarCheck } from "lucide-react";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="igluu, página inicial">
      <span className="brand-symbol" aria-hidden="true">
        <CalendarCheck size={21} strokeWidth={2.2} />
      </span>
      <span>igluu</span>
    </Link>
  );
}

export function Credit() {
  return <p className="credit">© {new Date().getFullYear()} igluu</p>;
}
