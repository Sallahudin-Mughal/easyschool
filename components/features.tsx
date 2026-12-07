"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import {
  ArrowUpRightIcon,
  BanknoteLineIcon,
  BellIcon,
  CheckCircleIcon,
  FileTextLineIcon,
  QrCodeIcon,
  WalletIcon,
} from "@/components/icons";

const students = [
  { initials: "AK", name: "Ayesha Khan", status: "Present", tone: "ok" },
  { initials: "HA", name: "Hamza Ali", status: "Present", tone: "ok" },
  { initials: "ZA", name: "Zara Ahmed", status: "Late", tone: "late" },
  { initials: "BN", name: "Bilal Noor", status: "Absent", tone: "absent" },
];

function handleCardPointerMove(event: ReactPointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Features() {
  return (
    <section className="home-section features-section" id="product">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Why EasySchool</span>
          <h2>
            Less chasing paper.
            <br />
            More school day.
          </h2>
          <p>
            Attendance, fees, classrooms and families share one record, so your
            team stops re-typing what the school already knows.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card reveal" onPointerMove={handleCardPointerMove}>
            <div className="feature-copy">
              <span className="icon-tile tone-clay">
                <QrCodeIcon size={22} aria-hidden="true" />
              </span>
              <h3>QR attendance that records itself</h3>
              <p>
                Students scan in, the register fills, and the morning stays
                calm.
              </p>
              <small className="card-note">
                Illustrative layout A� real attendance can be recorded manually
                or by QR.
              </small>
            </div>
            <div className="register-mock card-mock" aria-hidden="true">
              <div className="register-head">
                <span>Grade 7B</span>
                <span className="head-mark">
                  <CheckCircleIcon size={12} strokeWidth={2} /> 24 / 26
                </span>
              </div>
              <ul className="register-list">
                {students.map((student) => (
                  <li key={student.name}>
                    <span className="avatar">{student.initials}</span>
                    <span className="r-name">{student.name}</span>
                    <span className={`status-pill ${student.tone}`}>
                      {student.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="feature-card reveal" style={{ ["--reveal-delay" as string]: "90ms" }} onPointerMove={handleCardPointerMove}>
            <div className="feature-copy">
              <span className="icon-tile tone-sky">
                <WalletIcon size={22} aria-hidden="true" />
              </span>
              <h3>Fees that keep themselves clear</h3>
              <p>
                Send invoices in PKR, see what is paid, and follow up with care.
              </p>
              <small className="card-note">
                Illustrative layout A� fee workflows are configurable.
              </small>
            </div>
            <div className="invoice-mock card-mock" aria-hidden="true">
              <div className="invoice-row">
                <div>
                  <strong>Tuition A� September</strong>
                  <small>Grade 7 A� due 10 Sep</small>
                </div>
                <span className="status-pill paid">Paid</span>
              </div>
              <div className="invoice-row">
                <div>
                  <strong>Transport</strong>
                  <small>Term 2 A� due 10 Sep</small>
                </div>
                <span className="status-pill due">Due</span>
              </div>
              <div className="invoice-foot">
                <span className="invoice-total">
                  <small>Collected</small>
                  <strong>PKR 8.7L</strong>
                </span>
                <span className="mock-link">
                  View invoices <ArrowUpRightIcon size={12} strokeWidth={2} />
                </span>
              </div>
            </div>
          </article>

          <article className="feature-card reveal" style={{ ["--reveal-delay" as string]: "180ms" }} onPointerMove={handleCardPointerMove}>
            <div className="feature-copy">
              <span className="icon-tile tone-moss">
                <BellIcon size={22} aria-hidden="true" />
              </span>
              <h3>Everyone stays in the loop</h3>
              <p>
                Notices, fees and report cards reach the family on time, in the
                language they read.
              </p>
            </div>
            <div className="notif-mock card-mock" aria-hidden="true">
              <div className="notif-item">
                <span className="mini-notif-icon tone-moss">
                  <CheckCircleIcon size={14} />
                </span>
                <div>
                  <strong>Ayesha arrived at school</strong>
                  <small>Attendance A� 8:01 AM</small>
                </div>
              </div>
              <div className="notif-item">
                <span className="mini-notif-icon tone-clay">
                  <BanknoteLineIcon size={14} />
                </span>
                <div>
                  <strong>Fee invoice ready</strong>
                  <small>September A� PKR 12,500</small>
                </div>
              </div>
              <div className="notif-item">
                <span className="mini-notif-icon tone-sky">
                  <FileTextLineIcon size={14} />
                </span>
                <div>
                  <strong>Report card published</strong>
                  <small>Mid-term results available</small>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
