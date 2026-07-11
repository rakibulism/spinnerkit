# Security Policy

## Supported Versions

This project ships as a single rolling `main` branch (no long-term support
branches). Security fixes are made against the latest release only.

| Version | Supported          |
| ------- | ------------------ |
| latest  | :white_check_mark: |
| < latest | :x:                |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report it privately by:

1. Using [GitHub's private vulnerability reporting](https://github.com/rakibulism/spinnerkit/security/advisories/new) on this repository, or
2. Emailing **40rakib70@gmail.com** with a description of the issue, steps to reproduce, and any relevant code or configuration.

Please include:

- A description of the vulnerability and its potential impact
- Steps to reproduce, or a minimal proof-of-concept
- The affected version/commit

## What to Expect

- Acknowledgement of your report within a few days
- An assessment of the issue and, if confirmed, a plan and timeline for a fix
- Credit in the release notes, if you'd like it

Since Spinnerkit is a client-side React component library with no server,
network, or auth surface, most reports will relate to build tooling, the
docs site, or dependency vulnerabilities rather than the loader components
themselves — but all reports are welcome.
