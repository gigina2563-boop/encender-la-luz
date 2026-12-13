# Corporate Website & Hiring Hub

A responsive, search-indexed company website and recruitment hub built on Manus Webdev. Present your service pillars, verified client case studies, open roles, employee interviews, company updates, and applicant pipeline from a single workspace.

## Core Capabilities

- **Client Overview & Open Roles Switcher:** Visitors toggle directly between service capabilities and active job postings above the fold.
- **Multi-Region Sample Presets:** Explore complete company profiles for the **United States (Austin, TX)**, **Japan (Tokyo — New Graduate & Mid-Career tracks)**, and **UAE (Dubai DIFC)** with zero external API keys required.
- **9-Language Localization:** English (`en`), Japanese (`ja`), Simplified Chinese (`zh-CN`), Traditional Chinese Taiwan (`zh-TW`), Traditional Chinese Hong Kong (`zh-HK`), Korean (`ko`), Portuguese Brazil (`pt-BR`), Spanish Spain (`es-ES`), and Spanish Latin America (`es-LA`).
- **Hiring Hub & Applicant Pipeline:** Filter roles by department, location, and employment type; collect applications with multi-file upload and automatic SHA-256 deduplication; review candidates across `New -> Screening -> Interview -> Offer`.
- **Switch to Production Wizard:** One-click transition from Demo Mode to live company operations, replacing sample data with your own company profile, headquarters, and optional notification channels.
- **Search Discoverability:** Server-rendered initial HTML with per-route `<title>`, `<meta name="description">`, `<meta name="keywords">`, Open Graph, Twitter Card, JSON-LD (`Organization` and `JobPosting`), `/sitemap.xml`, `/robots.txt`, and HTTP 404 handling.
- **Role-Based Manus MCP Integration:** Exposes `/api/mcp` (JSON-RPC 2.0) with one-click copyable JSON configuration under **Let Manus use it for me** (`/mcp`).

## Workspace Ownership & Access

- The person who deploys this workspace automatically becomes the **Owner / Admin** on first sign-in. No administrator email addresses are hardcoded.
- Demo Mode allows evaluating the Admin Workspace, Onboarding Tour, and MCP tools immediately without external credentials.
- In Production Mode, mutating admin operations require an authenticated Owner/Admin session or a valid workspace MCP Bearer token.

## Optional External Integrations (Notifications)

Core functionality works with zero external API keys. To receive real-time Slack or email alerts when new candidates apply or clients submit inquiries:

1. **Slack Incoming Webhook (Optional):**
   - Open [Slack App Directory](https://api.slack.com/apps) -> **Create New App** -> **From scratch** -> enable **Incoming Webhooks** -> click **Add New Webhook to Workspace** and pick your hiring channel (for example `#hiring-alerts`).
   - Copy the Webhook URL (`https://hooks.slack.com/services/...`).
   - Open **Admin Workspace** (`/admin`) -> **Settings & Alerts** -> paste the URL into **Slack Incoming Webhook URL** and click **Save Settings**.
   - Confirm activation: the missing-configuration notice disappears automatically across all pages and new applications post directly to the selected channel.

2. **Team Alert Email (Optional):**
   - Open **Admin Workspace** (`/admin`) -> **Settings & Alerts** -> enter your hiring inbox under **Hiring Alert Email** and click **Save Settings**.

3. **Scheduled Daily Applicant Digest:**
   - Pause or resume automatic daily applicant checks anytime inside **Admin Workspace** -> **Settings & Alerts** via the **Stop checking** / **Resume digest** button.

## Connecting to Manus via MCP

1. Open `/mcp` (**Let Manus use it for me**) on your deployed site.
2. Click **Copy JSON Configuration**.
3. In Manus, navigate to **Connectors -> Add -> Custom -> Paste JSON**.
4. Save the connector. Manus can now call `list_job_postings`, `create_job_posting`, `update_job_posting`, `summarize_new_applicants`, `publish_company_update`, and `update_case_study` on your behalf.

## Development Commands

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate` / `pnpm db:push`: apply or push Drizzle MySQL schema changes.
- `pnpm check` / `pnpm test`: TypeScript type checking and Vitest test suite.

## GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. After pushing the project to GitHub,
open **Settings -> Pages**, choose **GitHub Actions** as the source, and wait for the workflow to
finish. The workflow builds the static Vite output and publishes it automatically at
`https://<usuario>.github.io/<repositorio>/`.
