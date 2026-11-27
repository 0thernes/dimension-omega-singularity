# Security Policy

## Supported Versions

| Version | Supported |
|---|---|
| `5.4.x` (`main`) | Yes |
| `< 5.4.0` | No |

## Security Model

`dimension-omega-singularity` is a purely client-side static HTML/JavaScript/WebGL2 web application hosted on GitHub Pages. It runs no backend server, stores no user accounts, processes no personal data, and uses no API keys or secrets.

Note: `index.html` and `studio.html` currently reference external Tailwind CSS script CDNs; users requiring air-gapped execution should inspect network requests or vendor the stylesheet locally.

## Reporting a Vulnerability

Please report security concerns privately rather than opening a public issue:
- GitHub Private Vulnerability Reporting: <https://github.com/0thernes/dimension-omega-singularity/security/advisories/new>
- Email: `0_0@0thernes.art` (Alexander Stephen Donahue, Independent Researcher, 0thernes, Spokane, WA, USA)

Acknowledgment target: within 72 hours.
