# QA Report — Master Computer Networks 2027

- **Built:** 2026-12-30 11:32:13 AZ
- **Framing:** LAB / Free Self-Study (Synthetic Kokoro ONNX Dual-Trainer VO: `am_michael` + `af_bella`; zero Microsoft TTS)
- **Source Credit:** Topic outline inspired by `@Avishekk_` (X, Dec 30, 2026; `https://x.com/Avishekk_/status/2138176887839141910`). Original explanations, animated flows, 1-page PDF cheat sheets, and 60 interactive quiz questions. RFC citations in `qa/sources.md`.
- **Total Runtime:** **40m 29s** (2429.6s across 10 episodes — target 30–40 min)
- **Overall Media QA:** **ALL 10 PASS**

## Episode QA Table

| Code | Title | Duration | LUFS | dBTP | Dark Frames (2s) | VO Coverage / Max Gap | Captions (VTT) | Min Text | Status |
|---|---|---:|---:|---:|---:|---|---:|---:|---|
| EP01 | OSI vs TCP/IP, Encapsulation & The URL Journey | 4:46 (286.82s) | -16.1 | -3.2 | 0/143 (min 221.5) | 97.2% / max gap 1.82s (silent>3s=0) | 65 cues / 0 ov | 44px | PASS |
| EP02 | IP Addressing, Subnetting Math, ARP, DHCP, VLANs & NAT | 4:50 (290.12s) | -16.1 | -3.3 | 0/145 (min 221.6) | 97.2% / max gap 1.82s (silent>3s=0) | 57 cues / 0 ov | 44px | PASS |
| EP03 | DNS Lookup Chain, Records, Caching & DNSSEC | 4:06 (246.92s) | -16.1 | -3.2 | 0/123 (min 222.6) | 96.7% / max gap 1.82s (silent>3s=0) | 59 cues / 0 ov | 44px | PASS |
| EP04 | TCP Reliability, 3-Way Handshake, State Machine & Teardown | 4:25 (265.26s) | -16.1 | -3.2 | 0/133 (min 222.0) | 96.9% / max gap 1.82s (silent>3s=0) | 65 cues / 0 ov | 44px | PASS |
| EP05 | TCP Flow Control, Congestion Control (CUBIC & BBR) & Bufferbloat | 4:11 (251.66s) | -16.1 | -3.3 | 0/126 (min 221.8) | 96.8% / max gap 1.82s (silent>3s=0) | 59 cues / 0 ov | 44px | PASS |
| EP06 | UDP, QUIC & HTTP/1.1 -> HTTP/2 -> HTTP/3 Evolution | 3:40 (220.91s) | -16.1 | -3.2 | 0/110 (min 221.9) | 96.8% / max gap 1.82s (silent>3s=0) | 47 cues / 0 ov | 44px | PASS |
| EP07 | TLS 1.3, HTTPS, Certificates & HTTP Caching | 3:44 (224.71s) | -16.1 | -3.1 | 0/112 (min 220.8) | 96.8% / max gap 1.82s (silent>3s=0) | 54 cues / 0 ov | 44px | PASS |
| EP08 | Routing (OSPF & BGP), CDNs, Anycast & Load Balancing | 3:47 (227.41s) | -16.1 | -3.3 | 0/114 (min 222.1) | 96.9% / max gap 1.82s (silent>3s=0) | 50 cues / 0 ov | 44px | PASS |
| EP09 | Real-Time Protocols (SSE, WebSocket, gRPC) & Network Security | 3:36 (216.45s) | -16.1 | -3.3 | 0/108 (min 221.8) | 96.7% / max gap 1.82s (silent>3s=0) | 52 cues / 0 ov | 44px | PASS |
| EP10 | Network Troubleshooting Toolkit & Production Resilience | 3:19 (199.29s) | -16.1 | -3.0 | 0/100 (min 221.3) | 96.4% / max gap 1.82s (silent>3s=0) | 50 cues / 0 ov | 44px | PASS |

## Hub QA (Zero CDNs, Desktop 1440x900 & Mobile 390x844)

- **Desktop (1440x900):** consoleErrors=0, pageErrors=0, externalCDNRequests=0, episodesRendered=10/10, screenshot=`qa/hub_desktop.png`
- **Mobile (390x844):** consoleErrors=0, pageErrors=0, externalCDNRequests=0, episodesRendered=10/10, screenshot=`qa/hub_mobile390.png`

## Deliverables & Integrity

- **1-Page PDF Cheat Sheets:** 10/10 verified `Pages: 1` via `pdfinfo` (`pdfs/EP01_cheatsheet.pdf` .. `pdfs/EP10_cheatsheet.pdf`)
- **Interactive Quiz Bank:** 60 questions (6 per episode) with RFC-backed explanations embedded in `hub-data.js`
- **MANIFEST.json:** 52 files published in this edition, hashed with SHA-256.

## Public edition

This report describes the original course build. The public GitHub Pages edition includes the course hub, episode videos, captions, and PDF cheat sheets. Exported upload packs, build sources, and separate QA artifacts are not included.
