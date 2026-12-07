import Image from "next/image";
import {
  BellIcon,
  ChartSquareIcon,
  ClipboardCheckIcon,
  DiplomaIcon,
  DocumentTextIcon,
  FileTextLineIcon,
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
] as const;

// Illustrative product UI. Names, numbers and statuses are sample data.
export function HeroDashboard() {
  return (
    <figure
      className="hero-phone-stage"
      aria-label="EasySchool parent app preview showing a student dashboard and parent features"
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

      <div className="hero-phone" aria-hidden="true">
        <div className="hero-phone-notch" />
        <div className="hero-phone-screen">
          <div className="hero-phone-top">
            <div className="hero-phone-brand">
              <span className="hero-phone-brand-mark">
                <Image
                  src="/brand/easy-school-mark.png"
                  alt=""
                  width={582}
                  height={445}
                  sizes="18px"
                />
              </span>
              <div>
                <strong>Student dashboard</strong>
                <small>Parent view</small>
              </div>
            </div>
            <span className="hero-phone-bell">
              <BellIcon size={14} />
              <i />
            </span>
          </div>

          <div className="hero-phone-student">
            <div className="hero-phone-avatar">AK</div>
            <div className="hero-phone-student-copy">
              <strong>Ayesha Khan</strong>
              <span>Grade 7-B • Roll 04</span>
            </div>
            <span className="hero-phone-status">Present</span>
          </div>

          <div className="hero-phone-stats">
            <div className="hero-phone-stat">
              <span className="hero-phone-stat-label">Attendance</span>
              <strong>96%</strong>
              <small>This month</small>
            </div>
            <div className="hero-phone-stat">
              <span className="hero-phone-stat-label">Fee due</span>
              <strong>PKR 2,500</strong>
              <small>September</small>
            </div>
          </div>

          <div className="hero-phone-panel">
            <div className="hero-phone-panel-head">
              <span>Today&apos;s updates</span>
              <span className="hero-phone-panel-dot" />
            </div>

            <div className="hero-phone-row">
              <span className="hero-phone-row-icon tone-teal">
                <FileTextLineIcon size={14} />
              </span>
              <div className="hero-phone-row-copy">
                <b>Daily diary</b>
                <small>English homework added</small>
              </div>
              <span className="hero-phone-row-meta">New</span>
            </div>

            <div className="hero-phone-row">
              <span className="hero-phone-row-icon tone-sky">
                <DocumentTextIcon size={14} />
              </span>
              <div className="hero-phone-row-copy">
                <b>Syllabus</b>
                <small>Science chapter 4 shared</small>
              </div>
              <span className="hero-phone-row-meta muted">View</span>
            </div>

            <div className="hero-phone-row">
              <span className="hero-phone-row-icon tone-amber">
                <ChartSquareIcon size={14} />
              </span>
              <div className="hero-phone-row-copy">
                <b>Learning report</b>
                <small>Maths progress: Excellent</small>
              </div>
              <span className="hero-phone-row-meta good">A+</span>
            </div>

            <div className="hero-phone-row">
              <span className="hero-phone-row-icon tone-violet">
                <DiplomaIcon size={14} />
              </span>
              <div className="hero-phone-row-copy">
                <b>Exam result</b>
                <small>Mid-term result published</small>
              </div>
              <span className="hero-phone-row-meta muted">Open</span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="sr-only">
        Sample student dashboard for parents showing attendance, syllabus, daily learning report,
        fee and finance, notifications, exam results, and daily diary.
      </figcaption>
    </figure>
  );
}
