# Nynerdly Security Toolkit
Version 1.0.0  
Maintained by Nynerdly Visuals


A lightweight Node.js toolkit designed to support surface-level security audits
and Secure-by-Design reviews on web endpoints.

This tool focuses on HTTP behavior analysis (status codes, redirections, headers,
response time) to help identify common exposure and configuration risks early,
before deeper security assessments or remediation work.


## Purpose

Nynerdly Security Toolkit is used as an **audit-support tool**, not as a standalone
security solution.

It helps:
- structure initial security reviews
- highlight obvious misconfigurations
- support human analysis and decision-making
- feed security reports and action plans

The value lies in **interpretation and remediation**, not in automation alone.


## What it does

- Scans HTTP endpoints
- Detects status codes (2xx, 3xx, 4xx, 5xx)
- Highlights redirections and exposed headers
- Measures response time
- Flags common surface-level security risks
- Exports results as a JSON report for further analysis


## What it does NOT do

- No exploitation
- No brute force
- No authentication bypass
- No vulnerability exploitation
- No automated attacks

This is a **diagnostic and audit-support tool**, not an offensive scanner.


## Intended usage

- Security posture checks
- Website surface audits
- Secure-by-Design reviews
- Pre-audit diagnostics
- Educational or internal security assessments

> ⚠️ This tool should only be used on systems you own or have explicit authorization to test.


## Disclaimer

This project does not replace professional security audits or penetration testing.
It is intended to support security reviews by providing visibility and structure
during the analysis phase.

## Demo

A short walkthrough of the toolkit is available here:  
👉 https://www.youtube.com/watch?v=KeV_locs6BM