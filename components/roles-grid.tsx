import {
  HeartIcon,
  ShieldCheckIcon,
  SquareAcademicCap2Icon,
  SquareAcademicCapIcon,
  UsersGroupRoundedIcon,
  WalletMoneyIcon,
} from "@/components/icons";
import type { Feature } from "@/lib/catalogue";

const roleIcons = [
  ShieldCheckIcon,
  UsersGroupRoundedIcon,
  WalletMoneyIcon,
  SquareAcademicCapIcon,
  HeartIcon,
  SquareAcademicCap2Icon,
];
const roleTones = ["forest", "sky", "clay", "teal", "ochre", "slate"];

const roleTags: Record<string, string[]> = {
  "Super Admin": ["School settings", "Users", "Reports"],
  Staff: ["Student records", "Attendance", "Notices"],
  Accountant: ["Invoices", "Payments", "Reports"],
  Teacher: ["Classes", "Attendance", "Diary"],
  Parent: ["Children", "Diary", "Fees"],
  Student: ["Schedule", "Results", "Notices"],
};

export function RolesGrid({ items }: { items: Feature[] }) {
  return (
    <div className="roles-grid">
      {items.map(([, title, description, planned], index) => {
        const Icon = roleIcons[index % roleIcons.length];
        const tone = roleTones[index % roleTones.length];
        return (
          <article
            key={title}
            className={`role-card tone-${tone} reveal`}
            style={{ ["--reveal-delay" as string]: `${(index % 3) * 90}ms` }}
          >
            <span className="icon-tile">
              <Icon size={21} aria-hidden="true" />
            </span>
            <div className="role-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <ul className="role-tags" aria-label={`${title} workspace`}>
              {(roleTags[title] ?? []).map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
              {planned && <li className="role-planned">Planned</li>}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
