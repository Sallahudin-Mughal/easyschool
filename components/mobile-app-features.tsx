"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import {
  ChartSquareIcon,
  ClipboardCheckIcon,
  DiplomaIcon,
  DocumentTextIcon,
  FileTextLineIcon,
  MegaphoneIcon,
  WalletLineIcon,
} from "@/components/icons";

const highlights = [
  { icon: ClipboardCheckIcon, title: "Attendance", tone: "tone-moss" },
  { icon: FileTextLineIcon, title: "Daily Diary", tone: "tone-sky" },
  { icon: ChartSquareIcon, title: "Daily Learning report", tone: "tone-amber" },
  { icon: WalletLineIcon, title: "Fee & Finance", tone: "tone-clay" },
  { icon: MegaphoneIcon, title: "Notice", tone: "tone-green" },
  { icon: DiplomaIcon, title: "Exams & result", tone: "tone-violet" },
  { icon: DocumentTextIcon, title: "Syllabus", tone: "tone-teal" },
] as const;

function handleCardPointerMove(event: ReactPointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function MobileAppFeatures() {
  return (
    <div className="mobile-app-cards">
      {highlights.map((item, index) => (
        <article
          key={item.title}
          className="mobile-app-card reveal"
          style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
          onPointerMove={handleCardPointerMove}
        >
          <span className={`icon-tile ${item.tone}`}>
            <item.icon size={24} aria-hidden="true" />
          </span>
          <h3>{item.title}</h3>
        </article>
      ))}
    </div>
  );
}
