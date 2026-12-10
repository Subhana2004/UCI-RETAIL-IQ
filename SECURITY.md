# Security baseline

Public static demonstration using historical UCI data. All browser data, including source customer IDs, is public; do not replace with private client data. No backend, credentials, authentication or privileged endpoints are required. The production output contains index.html, app.js, engine.js, analytics-worker.js, snapshot.js and data.js only. The raw archive remains public in GitHub by design.

- Same-origin scripts only; no inline executable script or eval allowed by CSP. Inline styles remain permitted for dynamic charts and Google Fonts is explicitly allowed.
- Frame embedding, object loading, outbound fetch/XHR requests (connect-src), forms and unnecessary browser permissions restricted. Same-origin dedicated workers are explicitly allowed for analytics; no third-party worker origins are permitted. HTTPS and MIME-sniffing protections configured.
- CSV text columns guard against spreadsheet formula prefixes; numeric values retain numeric meaning. HTML labels use contextual escaping. Date and country inputs are range-checked.
- No external analytics or user-data collection by application code. Vercel and Google Fonts may process ordinary network metadata.
- Dataset workbook SHA-256 verified by importer. Runtime has no npm dependencies; preprocessing dependencies are version-pinned but transitive dependencies and CI action tags require separate supply-chain review.

Not a penetration-test certification. Verify response headers and browser behavior on production after deployment. For private datasets add server-side access control; never rely on client-side filters to hide data.
