<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Case Conversion Utility</title>
  <meta name="description" content="Our privacy policy explains that we collect no personal data, usage information or input content — everything runs entirely in your browser." />
  <meta property="og:title" content="Privacy Policy | Case Conversion Utility" />
  <meta property="og:description" content="Our privacy policy explains that we collect no personal data, usage information or input content — everything runs entirely in your browser." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: March 19, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Case Conversion Utility</strong>, a completely client-side, static web tool for converting text between common naming conventions (camelCase, snake_case, PascalCase, kebab-case, etc.). This Privacy Policy explains our practices regarding any information related to your use of the service. Because the tool operates <strong>entirely within your browser</strong>, we collect, store, transmit or process <strong>no personal data whatsoever</strong>.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect or have access to:</p>
    <ul>
      <li>Personal identifiable information (names, email addresses, IP addresses, etc.)</li>
      <li>Any text you type or paste into the input field</li>
      <li>Device information, browser fingerprints, location data or usage analytics</li>
      <li>Clipboard contents beyond what you explicitly copy using the provided buttons</li>
      <li>Any form of session tracking, cookies, localStorage persistence or server logs</li>
    </ul>
    <p>All processing — including input parsing, word boundary detection, case conversion and result rendering — happens <strong>locally in JavaScript</strong>. Nothing ever leaves your device.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the utility:</p>
    <ul>
      <li>Your input text is read directly from the browser’s DOM</li>
      <li>Conversion logic executes in memory using pure JavaScript functions</li>
      <li>Results are displayed instantly via Svelte reactivity</li>
      <li>Copy-to-clipboard uses the standard <em>Clipboard API</em> (requires user permission)</li>
    </ul>
    <p>No data is sent to any server — not ours, not third-party CDNs (beyond static asset delivery), and not analytics providers.</p>

    <h2>4. Third-Party Services & CDNs</h2>
    <p>We load Bootstrap and its icons via public CDN links for styling. These requests only fetch immutable CSS/JS files; no tracking scripts or user-specific parameters are included. No third-party analytics, advertising, or A/B testing tools are present.</p>

    <h2>5. Cookies & Tracking Technologies</h2>
    <p>The site is <strong>stateless</strong> and uses <strong>no cookies</strong>, no tracking pixels, no localStorage for persistent data, and no session identifiers. Every visit is independent.</p>

    <h2>6. Security Considerations</h2>
    <p>Since we do not handle any data, traditional server-side security risks do not apply. We recommend that you:</p>
    <ul>
      <li>Use a modern, updated browser</li>
      <li>Avoid pasting sensitive production credentials or secrets</li>
      <li>Be aware that anything you copy to clipboard can be pasted elsewhere</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>The utility is not directed to children under 13. We do not knowingly process data from children.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may revise this policy to reflect site updates. Changes will be posted here with a new effective date. Continued use constitutes acceptance of the updated terms.</p>

    <h2>9. Contact</h2>
    <p>Questions about this policy? Reach out via the GitHub repository issues page linked in the footer.</p>

    <p class="italic-note">*This policy reflects our core commitment: zero data collection, maximum user privacy.*</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2 {
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }

  .prose p {
    color: var(--text-primary);
  }

  .prose ul {
    list-style-type: disc;
    padding-left: 1.5rem;
    color: var(--text-primary);
  }

  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>