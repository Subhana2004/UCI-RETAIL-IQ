# Security baseline

Public static demonstration using historical UCI data. All browser data, including source customer IDs, is public; do not replace with private client data. No backend, credentials, authentication or privileged endpoints are required. The production output contains index.html, app.js, engine.js, analytics-worker.js, snapshot.js, analyst-charts.js and data.js only. The raw archive remains public in GitHub by design.

- Same-origin scripts only; no inline executable script or eval allowed by CSP. Inline styles remain permitted for dynamic charts and Google Fonts is explicitly allowed.
- Frame embedding, object loading, outbound fetch/XHR requests (connect-src), forms and unnecessary browser permissions restricted. Same-origin dedicated workers are explicitly allowed for analytics; no third-party worker origins are permitted. HTTPS and MIME-sniffing protections configured.
- CSV text columns guard against spreadsheet formula prefixes; numeric values retain numeric meaning. HTML labels use contextual escaping. Date and country inputs are range-checked.
- No external analytics or user-data collection by application code. Vercel and Google Fonts may process ordinary network metadata.
- Dataset outer ZIP and workbook SHA-256 verified by importer and hourly build parser. ZIP members have bounded decompression. Generated public output is rebuilt from a fixed allowlist. Runtime has no npm dependencies; preprocessing dependencies are version-pinned, CI actions SHA-pinned, importer manually dispatched only. Playwright upgraded to 1.55.1 to address GHSA-7mvr-c777-76hp; dependency audits are automated. Transitive dependency locking and repository settings review remain separate.

Not a penetration-test certification. Verify response headers and browser behavior on production after deployment. For private datasets add server-side access control; never rely on client-side filters to hide data.
