import Image from "next/image";
import {
  BellIcon,
  ChartSquareIcon,
  ClipboardCheckIcon,
  DiplomaIcon,
  DocumentTextIcon,
  FileTextLineIcon,
  UsersGroupRoundedIcon,
  WalletIcon,
} from "@/components/icons";

const features = [
  { key: "attendance", label: "Attendance", Icon: ClipboardCheckIcon, tone: "green", pos: "p1" },
  { key: "syllabus", label: "Syllabus", Icon: DocumentTextIcon, tone: "sky", pos: "p2" },
  { key: "report", label: "Daily Learning Report", Icon: ChartSquareIcon, tone: "amber", pos: "p3" },
  { key: "fee", label: "Fee & Finance", Icon: WalletIcon, tone: "clay", pos: "p4" },
  { key: "notifications", label: "Notifications", Icon: BellIcon, tone: "rose", pos: "p5" },
  { key: "exams", label: "Exams Results", Icon: DiplomaIcon, tone: "violet", pos: "p6" },
  { key: "diary", label: "Daily Diary", Icon: FileTextLineIcon, tone: "teal", pos: "p7" },
  { key: "homework", label: "Homework", Icon: DocumentTextIcon, tone: "sky", pos: "p8" },
  { key: "profile", label: "Student Profile", Icon: UsersGroupRoundedIcon, tone: "green", pos: "p9" },
] as const;

const students = [
  { name: "Ayesha Khan", cls: "7-B", status: "Present", tone: "ok" },
  { name: "Hamza Ali", cls: "7-B", status: "Present", tone: "ok" },
  { name: "Zara Ahmed", cls: "7-B", status: "Late", tone: "late" },
  { name: "Bilal Noor", cls: "7-B", status: "Absent", tone: "absent" },
];

// Illustrative product UI. Names, numbers and statuses are sample data.
export function HomeHeroVisual() {
  return (
    <figure
      className="hero-showcase hero-showcase-laptop"
      aria-label="EasySchool school dashboard on laptop with key features around it"
    >
      <div className="hero-phone-glow" aria-hidden="true" />

      {features.map(({ key, label, Icon, tone, pos }) => (
        <div key={key} className={`hero-float-card ${pos} tone-${tone}`} aria-hidden="true">
          <span className="hero-float-icon">
            <Icon size={20} />
          </span>
          <span className="hero-float-label">{label}</span>
        </div>
      ))}

      <div className="hero-device-cluster">
        <div className="hero-laptop" aria-hidden="true">
          <div className="hero-laptop-screen">
            <div className="hero-laptop-topbar">
              <div className="hero-laptop-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="hero-laptop-title">EasySchool • Admin Dashboard</div>
              <div className="hero-laptop-topbar-space" />
            </div>
            <div className="hero-laptop-body">
              <aside className="hero-laptop-side">
                <div className="hero-laptop-brand">
                  <Image src="/brand/easy-school-mark.png" alt="" width={582} height={445} sizes="18px" />
                </div>
                <span className="hero-laptop-nav active"><ClipboardCheckIcon size={13} /></span>
                <span className="hero-laptop-nav"><UsersGroupRoundedIcon size={13} /></span>
                <span className="hero-laptop-nav"><WalletIcon size={13} /></span>
                <span className="hero-laptop-nav"><ChartSquareIcon size={13} /></span>
                <span className="hero-laptop-nav"><BellIcon size={13} /></span>
              </aside>
              <div className="hero-laptop-main">
                <div className="hero-laptop-head">
                  <div>
                    <strong>Good morning, Admin</strong>
                    <small>Monday, 14 September 2026</small>
                  </div>
                  <span className="hero-laptop-pill">Live overview</span>
                </div>
                <div className="hero-laptop-kpis">
                  <div className="hero-laptop-kpi">
                    <span>Students</span>
                    <strong>1,284</strong>
                    <small className="up">+12 this term</small>
                  </div>
                  <div className="hero-laptop-kpi">
                    <span>Attendance</span>
                    <strong>93.5%</strong>
                    <small className="up">1,200 present</small>
                  </div>
                  <div className="hero-laptop-kpi">
                    <span>Fee collected</span>
                    <strong>PKR 8.7L</strong>
                    <small>78% this month</small>
                  </div>
                </div>
                <div className="hero-laptop-panels">
                  <div className="hero-laptop-panel">
                    <div className="hero-laptop-panel-head">
                      <span>Today&apos;s attendance</span>
                      <span className="tag">Grade 7-B</span>
                    </div>
                    <div className="hero-laptop-list">
                      {students.map((s) => (
                        <div className="hero-laptop-row" key={s.name}>
                          <span className="avatar">{s.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span>
                          <span className="name">{s.name}</span>
                          <span className="cls">{s.cls}</span>
                          <span className={`status ${s.tone}`}>{s.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="hero-laptop-panel side">
                    <div className="hero-laptop-panel-head">
                      <span>Parent updates</span>
                    </div>
                    <div className="hero-laptop-update">
                      <span className="dot teal"><FileTextLineIcon size={11} /></span>
                      <div><b>Daily diary</b><small>Homework sent</small></div>
                    </div>
                    <div className="hero-laptop-update">
                      <span className="dot amber"><ChartSquareIcon size={11} /></span>
                      <div><b>Learning report</b><small>Weekly progress ready</small></div>
                    </div>
                    <div className="hero-laptop-update">
                      <span className="dot violet"><DiplomaIcon size={11} /></span>
                      <div><b>Exam result</b><small>Mid-term published</small></div>
                    </div>
                    <div className="hero-laptop-update">
                      <span className="dot clay"><WalletIcon size={11} /></span>
                      <div><b>Fee reminder</b><small>12 invoices due</small></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-laptop-base">
            <div className="hero-laptop-notch" />
          </div>
        </div>


      </div>

      <figcaption className="sr-only">
        Sample EasySchool school dashboard on laptop showing attendance, syllabus, daily learning
        report, fee and finance, notifications, exam results, daily diary, homework, and student
        profile.
      </figcaption>
    </figure>
  );
}
