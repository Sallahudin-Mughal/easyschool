import {
  Users,
  GraduationCap,
  Heart,
  QrCode,
  CalendarCheck,
  Wallet,
  Receipt,
  CreditCard,
  ShieldCheck,
  Banknote,
  BookOpen,
  FileText,
  CalendarDays,
  Megaphone,
  MessageCircle,
  IdCard,
  Plane,
  LayoutDashboard,
  Smartphone,
  Lock,
  Globe,
  BriefcaseBusiness,
  UserCheck,
  Award,
  Mail,
  Phone,
  FileChartColumn,
} from "lucide-react";
import type { Feature } from "@/lib/catalogue";
const icons = [
  Users,
  BriefcaseBusiness,
  UserCheck,
  QrCode,
  CalendarCheck,
  Banknote,
  Receipt,
  CreditCard,
  ShieldCheck,
  Wallet,
  Award,
  FileText,
  CalendarDays,
  Megaphone,
  Mail,
  MessageCircle,
  Phone,
  IdCard,
  Plane,
  LayoutDashboard,
  Smartphone,
  FileChartColumn,
  Lock,
  Globe,
];
const moduleTones = [
  "forest",
  "sky",
  "emerald",
  "purple",
  "rose",
  "amber",
  "pink",
  "violet",
  "teal",
  "lime",
  "fuchsia",
  "cyan",
  "forest",
  "rose",
  "orange",
  "green",
  "blue",
  "purple",
  "amber",
  "forest",
  "emerald",
  "sky",
  "slate",
  "pink",
];
const roleIcons = [ShieldCheck, Users, Wallet, BookOpen, Heart, GraduationCap];
const roleTones = ["forest", "sky", "amber", "rose", "teal", "purple"];
export function Catalogue({
  items,
  id,
  className,
}: {
  items: Feature[];
  id: string;
  className: string;
}) {
  return (
    <div id={id} className={className}>
      {items.map(([, title, description, planned], i) => {
        const Icon =
          className === "roles"
            ? roleIcons[i % roleIcons.length]
            : icons[i % icons.length];
        return (
          <article
            key={title}
            className={`catalogue-card tone-${i % 6}`}
            data-tone={className === "roles" ? roleTones[i] : moduleTones[i]}
          >
            <span className="icon">
              <Icon size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
            {planned && (
              <small className="planned">
                Planned / configuration required
              </small>
            )}
          </article>
        );
      })}
    </div>
  );
}
