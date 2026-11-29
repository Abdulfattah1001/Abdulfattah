#!/usr/bin/env python3
"""Generate an ATS-friendly, selectable-text resume PDF for Aminu Fatai Shina.

Optional helper. Requires reportlab:  pip install reportlab
Writes to ../public/resume.pdf

Note: this script keeps its own copy of the resume text. If you edit
src/data/resume.ts, update the strings below too (or just use the site's
Print -> Save as PDF and replace public/resume.pdf).
"""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, HRFlowable, ListFlowable, ListItem, KeepTogether
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

OUT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "public", "resume.pdf"))

INK = HexColor("#111111")
MUTED = HexColor("#3c3c40")
ACCENT = HexColor("#11295a")
LINE = HexColor("#c8c8cc")

styles = getSampleStyleSheet()

def S(name, **kw):
    base = kw.pop("parent", styles["Normal"])
    return ParagraphStyle(name, parent=base, **kw)

name_style = S("Name", fontName="Helvetica-Bold", fontSize=20, leading=23, textColor=INK, spaceAfter=2)
title_style = S("Title", fontName="Helvetica", fontSize=10.5, leading=14, textColor=ACCENT, spaceAfter=3)
contact_style = S("Contact", fontName="Helvetica", fontSize=8.6, leading=12, textColor=MUTED, spaceAfter=2)
statement_style = S("Statement", fontName="Helvetica-Oblique", fontSize=9, leading=13, textColor=MUTED, spaceBefore=3, spaceAfter=2)
h2 = S("H2", fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=ACCENT, spaceBefore=11, spaceAfter=3)
body = S("Body", fontName="Helvetica", fontSize=9, leading=12.6, textColor=INK, alignment=TA_LEFT)
role = S("Role", fontName="Helvetica-Bold", fontSize=9.6, leading=12.5, textColor=INK, spaceBefore=5)
meta = S("Meta", fontName="Helvetica", fontSize=8.4, leading=11, textColor=MUTED, spaceAfter=1)
bullet = S("Bullet", fontName="Helvetica", fontSize=8.9, leading=12.2, textColor=INK)
skill_line = S("Skill", fontName="Helvetica", fontSize=8.9, leading=12.4, textColor=INK, spaceAfter=1)

def rule():
    return HRFlowable(width="100%", thickness=0.6, color=LINE, spaceBefore=2, spaceAfter=3)

def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(t, bullet), leftIndent=8, value="•") for t in items],
        bulletType="bullet", start="•", leftIndent=10, bulletColor=ACCENT, bulletFontSize=7,
        spaceBefore=1, spaceAfter=1,
    )

story = []

story.append(Paragraph("Aminu Fatai Shina", name_style))
story.append(Paragraph("Software Engineer &nbsp;·&nbsp; Systems Architect &nbsp;·&nbsp; Founder, Omnyrex", title_style))
story.append(Paragraph(
    "aminufattah6@gmail.com &nbsp;·&nbsp; github.com/Abdulfattah1001 &nbsp;·&nbsp; "
    "linkedin.com/in/abdulfattah-ameen &nbsp;·&nbsp; omnyrex.com &nbsp;·&nbsp; Nigeria · Open to remote",
    contact_style,
))
story.append(Paragraph(
    "&ldquo;I don&rsquo;t just build applications. I understand the systems, architectures, and "
    "infrastructure that make them possible.&rdquo;", statement_style))

story.append(Paragraph("PROFESSIONAL SUMMARY", h2))
story.append(rule())
story.append(Paragraph(
    "Software engineer focused on systems engineering, software architecture and real-time communication "
    "infrastructure. I build interconnected platforms rather than isolated applications, and I work to "
    "understand software beneath its abstractions &mdash; from backend services and distributed-systems "
    "concepts down to computer architecture and low-level execution. As founder of Omnyrex, I own technical "
    "direction and have designed and shipped production communication infrastructure, including an XMPP-based "
    "messaging platform with end-to-end encryption and multi-device synchronization. Final-year Computer &amp; "
    "Communication Engineering student combining a strong electronics and systems foundation with hands-on "
    "backend, Android and protocol-level engineering.", body))

story.append(Paragraph("TECHNICAL SKILLS", h2))
story.append(rule())
skill_rows = [
    ("Architecture &amp; Systems", "Software architecture &amp; system design, distributed-systems concepts, API design, concurrency &amp; async, performance optimization, production deployment"),
    ("Backend", "Node.js control-plane services, Firebase Auth, Firestore / MySQL / PostgreSQL, Redis, S3-compatible media pipelines (Sharp, ffmpeg), rate limiting, scheduled jobs"),
    ("Real-Time &amp; Comms", "XMPP (roster, presence, OOB media &mdash; XEP-0237 / XEP-0066), Signal Protocol &amp; end-to-end encryption, delivery/read states &amp; sync, group messaging, Twilio audio/video"),
    ("Android", "Kotlin, Jetpack Compose, mobile app architecture, state management, background processing, FCM, Room persistence"),
    ("Languages", "C++, Go, Kotlin, Java, TypeScript, JavaScript, x86 Assembly"),
    ("Systems &amp; Hardware (study &amp; exploration)", "Computer architecture, operating systems (personal OS experiment), embedded C/C++, Arduino &amp; ESP32, FreeRTOS, cryptography fundamentals"),
    ("Areas of interest", "AI &amp; LLMs, robotics, distributed infrastructure, digital communication systems"),
]
for label, items in skill_rows:
    story.append(Paragraph(f"<b>{label}:</b> {items}", skill_line))

story.append(Paragraph("PROFESSIONAL EXPERIENCE", h2))
story.append(rule())
story.append(Paragraph("Founder &amp; Software Engineer &mdash; Omnyrex (omnyrex.com)", role))
story.append(Paragraph("Remote · [Start date] – Present", meta))
story.append(bullets([
    "Own product and technical direction, and the architecture of the platform&rsquo;s communication infrastructure.",
    "Designed and built the Omnyrex messaging platform: a Node.js control plane for auth, conversation state and media, with XMPP handling real-time delivery.",
    "Made core architectural decisions around end-to-end encryption, message synchronization and delivery semantics.",
    "Evaluated and integrated third-party infrastructure (authentication, media, real-time communication) against reliability and cost constraints.",
    "Drove features to production readiness and maintained them in a live product; extended the architecture toward interconnected commerce.",
]))
story.append(Paragraph("DevOps Intern &mdash; HNG Internship", role))
story.append(Paragraph("Remote · Completed", meta))
story.append(bullets([
    "Completed the DevOps track of the HNG Internship. [Add specific tooling and deliverables when you want them listed.]",
]))

story.append(Paragraph("SELECTED PROJECTS", h2))
story.append(rule())

def project(title, desc, highlights, stack):
    block = [Paragraph(title, role), Paragraph(desc, body)]
    if highlights:
        block.append(bullets(highlights))
    block.append(Paragraph(f"<i>Stack:</i> {stack}", meta))
    return KeepTogether(block)

story.append(project(
    "Omnyrex Messaging &mdash; production real-time messaging platform (flagship)",
    "WhatsApp-style instant messaging on an XMPP real-time delivery layer with a Node.js control plane; end-to-end ownership from protocol-level delivery semantics to backend services and an Android client.",
    [
        "End-to-end encryption using the Signal Protocol, with recipient-specific encryption for status/media.",
        "Hybrid lazy contact discovery: client-side phone-number hashing, server-side matching, local caching, roster entries created only on a real chat relationship.",
        "RS256 JWT auth carrying XMPP jid claims; rotating refresh tokens in Redis + PostgreSQL; XEP-0237 presence and XEP-0066 OOB media.",
        "Pluggable S3-compatible media pipeline (Sharp, ffmpeg); FCM push with stale-token pruning; batched Redis SMISMEMBER and pipelined reads for phonebook-sync performance.",
    ],
    "Node.js, XMPP, Signal Protocol, Kotlin, Jetpack Compose, Redis, PostgreSQL, Firestore, Twilio",
))
story.append(project(
    "Stream &mdash; end-to-end encrypted social platform",
    "Privacy-first social platform built around end-to-end encryption, applying protocol-level communication engineering to a social product.",
    ["Signal Protocol E2E encryption over an XMPP real-time layer; Android client in Jetpack Compose."],
    "Signal Protocol, XMPP, Kotlin, Jetpack Compose",
))
story.append(project(
    "Omnyrex Commerce &mdash; multi-seller marketplace",
    "Central product catalog where independent sellers attach offers and pickup locations, with escrow-style payment handling until order confirmation.",
    [
        "Node.js + Firestore backend with an Android Jetpack Compose client.",
        "Terminal Africa shipping; OPay and Paystack payments with an escrow hold until confirmation.",
    ],
    "Node.js, Firestore, Kotlin, Jetpack Compose, Paystack, OPay",
))
story.append(project(
    "Diaspora &mdash; published Android application",
    "A published Android application on the Google Play Store. [Add a description of what Diaspora does and its engineering.]",
    [],
    "Kotlin, Android",
))
story.append(project(
    "C++ Key-Value Storage Engine",
    "Custom key-value storage engine written to understand database internals directly, with a simplified B-Tree index for ordered lookups.",
    [],
    "C++",
))
story.append(project(
    "Distributed Search Engine",
    "Distributed search engine exploring indexing, retrieval and distribution: inverted-index construction with Node.js services backed by LevelDB.",
    [],
    "Node.js, LevelDB",
))
story.append(project(
    "Sulex &mdash; offline-first point-of-sale",
    "Offline-first POS for hospitality that keeps working without a reliable network and reconciles on reconnect; local SQLite persistence, built in Go.",
    [],
    "Go, SQLite",
))

story.append(Paragraph("EDUCATION &amp; CERTIFICATIONS", h2))
story.append(rule())
story.append(Paragraph("B.Eng, Computer &amp; Communication Engineering &mdash; Abubakar Tafawa Balewa University", role))
story.append(Paragraph("Expected 2028 · Final-year standing", meta))
story.append(Paragraph(
    "Engineering foundation across computer systems, communication technologies, electronics and "
    "hardware&ndash;software integration &mdash; directly relevant to protocol engineering, embedded work and "
    "systems architecture.", body))
story.append(Spacer(1, 3))
story.append(Paragraph("<b>Certifications:</b> CS50: Introduction to Computer Science (HarvardX); Cisco Cybersecurity Training.", skill_line))


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(MUTED)
    canvas.drawCentredString(A4[0] / 2, 8 * mm, f"Aminu Fatai Shina  ·  aminufattah6@gmail.com  ·  Page {doc.page}")
    canvas.restoreState()

doc = SimpleDocTemplate(
    OUT, pagesize=A4,
    leftMargin=15 * mm, rightMargin=15 * mm, topMargin=13 * mm, bottomMargin=14 * mm,
    title="Aminu Fatai Shina — Resume", author="Aminu Fatai Shina",
    subject="Software Engineer & Systems Architect",
)
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print("PDF written to", OUT)
