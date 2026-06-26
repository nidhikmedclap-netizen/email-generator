"use client";

import { useCallback, useRef, useState } from "react";
import {
  buildTemplate,
  buildTemplateData,
  getAutoTemplateNumber,
  TEMPLATE_COUNT,
} from "@/lib/templates";
import { getTemplateName, TEMPLATE_NAMES } from "@/lib/template-registry";
import type { TemplateId } from "@/lib/types";

const TEMPLATE_OPTIONS: { value: TemplateId; label: string }[] = [
  { value: "auto", label: "🔄 Auto-rotate (unique per email)" },
  ...Object.entries(TEMPLATE_NAMES).map(([num, name]) => ({
    value: String(num) as TemplateId,
    label: `Template ${num} – ${name}`,
  })),
];

function defaultTodayDate() {
  return new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function EmailGenerator() {
  const [businessName, setBusinessName] = useState("");
  const [patientName, setPatientName] = useState("");
  const [petName, setPetName] = useState("");
  const [approvalDate, setApprovalDate] = useState("");
  const [todayDate, setTodayDate] = useState(defaultTodayDate);
  const [doctorName, setDoctorName] = useState("");
  const [reviewLink, setReviewLink] = useState("");
  const [templateSelect, setTemplateSelect] = useState<TemplateId>("auto");

  const [generated, setGenerated] = useState(false);
  const [currentHTML, setCurrentHTML] = useState("");
  const [currentPlainText, setCurrentPlainText] = useState("");
  const [currentSubject, setCurrentSubject] = useState("");
  const [templateNum, setTemplateNum] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copiedPlain, setCopiedPlain] = useState(false);

  const autoCounterRef = useRef(0);

  const generateEmail = useCallback(() => {
    const data = buildTemplateData({
      businessName,
      patientName,
      petName,
      approvalDate,
      todayDate,
      doctorName,
      reviewLink,
    });

    let num: number;
    if (templateSelect === "auto") {
      autoCounterRef.current += 1;
      num = getAutoTemplateNumber(autoCounterRef.current);
    } else {
      num = parseInt(templateSelect, 10);
    }

    const result = buildTemplate(num, data);
    setCurrentHTML(result.html);
    setCurrentPlainText(result.plainText);
    setCurrentSubject(result.subject);
    setTemplateNum(num);
    setGenerated(true);
    setCopied(false);
    setCopiedPlain(false);
  }, [
    businessName,
    patientName,
    petName,
    approvalDate,
    todayDate,
    doctorName,
    reviewLink,
    templateSelect,
  ]);

  const copyHTML = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(currentHTML);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard may be unavailable in some contexts
    }
  }, [currentHTML]);

  const copyPlainText = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(currentPlainText);
      setCopiedPlain(true);
      setTimeout(() => setCopiedPlain(false), 2500);
    } catch {
      // clipboard may be unavailable in some contexts
    }
  }, [currentPlainText]);

  const downloadHTML = useCallback(() => {
    const slug = patientName.trim().replace(/\s+/g, "-") || "patient";
    const blob = new Blob([currentHTML], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `review-email-${slug}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [currentHTML, patientName]);

  return (
    <>
      <header className="app-header">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
          <circle cx="14" cy="14" r="14" fill="rgba(255,255,255,0.2)" />
          <path
            d="M8 16c1.5-2 4-3.5 6-3.5s4.5 1.5 6 3.5"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="11" cy="12" r="1.5" fill="white" />
          <circle cx="17" cy="12" r="1.5" fill="white" />
        </svg>
        <h1>Review Email Tool</h1>
        <span>{TEMPLATE_COUNT} Templates · Spam-Resistant</span>
      </header>

      <div className="layout">
        <aside className="panel">
          <h2>Details</h2>

          <div className="field">
            <label htmlFor="businessName">Business / Clinic Name</label>
            <input
              id="businessName"
              type="text"
              placeholder="e.g. Clinic"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="patientName">Patient&apos;s Full Name</label>
            <input
              id="patientName"
              type="text"
              placeholder="e.g. Sarah Johnson"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="petName">Pet / ESA Name</label>
            <input
              id="petName"
              type="text"
              placeholder="e.g. Biscuit"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="approvalDate">Date of Approval</label>
            <input
              id="approvalDate"
              type="text"
              placeholder="e.g. June 10, 2025"
              value={approvalDate}
              onChange={(e) => setApprovalDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="todayDate">Today&apos;s Date</label>
            <input
              id="todayDate"
              type="text"
              placeholder="e.g. June 26, 2026"
              value={todayDate}
              onChange={(e) => setTodayDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="doctorName">Approving Doctor</label>
            <input
              id="doctorName"
              type="text"
              placeholder="e.g. Dr. Amanda Pierce"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="reviewLink">Review Collection Link</label>
            <input
              id="reviewLink"
              type="text"
              placeholder="https://g.page/r/..."
              value={reviewLink}
              onChange={(e) => setReviewLink(e.target.value)}
            />
          </div>

          <div className="divider" />

          <div className="field">
            <label htmlFor="templateSelect">Template Style</label>
            <select
              id="templateSelect"
              value={templateSelect}
              onChange={(e) => setTemplateSelect(e.target.value as TemplateId)}
            >
              {TEMPLATE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button type="button" className="btn-generate" onClick={generateEmail}>
            Generate Email →
          </button>

          <div className="template-info">
            <strong>🛡️ Built to avoid spam filters:</strong>
            Personalized subject lines · One review link only · Plain
            conversational tone · No promotional words · No emojis in subjects ·
            Hidden preheader text · Plain-text version included · Text-heavy
            layout (no images) · Proper unsubscribe line
          </div>
        </aside>

        <section className="preview-area">
          {!generated ? (
            <div className="empty-state">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden>
                <rect
                  x="8"
                  y="12"
                  width="40"
                  height="32"
                  rx="4"
                  stroke="#cbd5e0"
                  strokeWidth="2"
                />
                <path
                  d="M8 18l20 14 20-14"
                  stroke="#cbd5e0"
                  strokeWidth="2"
                />
              </svg>
              <p>Fill in the details and click Generate Email</p>
            </div>
          ) : (
            <div className="generated-output">
              <div className="preview-toolbar">
                <span>
                  Template {templateNum} – {getTemplateName(templateNum)}{" "}
                  <span className="counter-badge">#{templateNum}</span>
                </span>
                <div className="spacer" />
                <button
                  type="button"
                  className={`btn-copy${copiedPlain ? " copied" : ""}`}
                  onClick={copyPlainText}
                >
                  {copiedPlain ? "✓ Copied!" : "Copy Plain Text"}
                </button>
                <button
                  type="button"
                  className={`btn-copy${copied ? " copied" : ""}`}
                  onClick={copyHTML}
                >
                  {copied ? "✓ Copied!" : "Copy HTML"}
                </button>
                <button
                  type="button"
                  className="btn-download"
                  onClick={downloadHTML}
                >
                  Download .html
                </button>
              </div>
              <div className="subject-line-box">
                <span className="label">Subject:</span>
                <span className="subject-text">{currentSubject}</span>
              </div>
              <div className="iframe-wrapper">
                <iframe
                  title="Email preview"
                  sandbox="allow-same-origin"
                  srcDoc={currentHTML}
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
