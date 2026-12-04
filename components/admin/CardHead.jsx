import { Info } from "lucide-react";

/** Heading of an admin card: icon and title on the left, a short hint on the right. */
export default function CardHead({ icon: Icon, title, pill, as: Tag = "h3" }) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
      <Tag className="flex items-center gap-3 text-xl font-bold text-navy-950">
        {Icon && <Icon size={22} aria-hidden="true" className="shrink-0" />}
        {title}
      </Tag>
      {pill && (
        <p className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-medium text-navy-900">
          <Info size={17} aria-hidden="true" className="shrink-0" />
          {pill}
        </p>
      )}
    </div>
  );
}
