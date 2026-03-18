<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Case Conversion Utility</title>
  <meta name="description" content="Terms of use for the Case Conversion Utility — a free, client-side naming convention converter with no warranties and no data collection." />
  <meta property="og:title" content="Terms and Conditions | Case Conversion Utility" />
  <meta property="og:description" content="Terms of use for the Case Conversion Utility — a free, client-side naming convention converter with no warranties and no data collection." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: March 19, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Case Conversion Utility</strong> (the “Service”), you agree to be bound by these Terms and Conditions (“Terms”). If you do not agree, do not use the Service.</p>

    <h2>2. Description of Service</h2>
    <p>The Service is a free, open-source, static web application that converts text between various programming naming conventions (camelCase, snake_case, PascalCase, kebab-case, etc.). All processing occurs <strong>exclusively in the user’s browser</strong> using JavaScript. No server-side component exists, and no user data is collected or stored.</p>

    <h2>3. License to Use</h2>
    <p>We grant you a limited, non-exclusive, non-transferable, revocable license to use the Service for personal, non-commercial purposes, subject to these Terms. You may not:</p>
    <ul>
      <li>Rehost or redistribute the Service as your own product without explicit permission</li>
      <li>Use the Service for any unlawful purpose</li>
      <li>Attempt to reverse-engineer, decompile or extract source code beyond what is publicly available</li>
      <li>Remove or obscure any copyright or attribution notices</li>
    </ul>

    <h2>4. No Data Collection – Your Responsibility</h2>
    <p>Because the Service is purely client-side, any text you input remains on your device. <strong>We have no access to it</strong>. You are solely responsible for:</p>
    <ul>
      <li>Any sensitive information you choose to paste into the tool</li>
      <li>Anything you copy to your clipboard using the copy buttons</li>
      <li>Securing your own device and browser environment</li>
    </ul>

    <h2>5. No Warranties</h2>
    <p>The Service is provided “as is” and “as available” without warranties of any kind, express or implied, including but not limited to accuracy of conversions, fitness for a particular purpose, or non-infringement. We do not guarantee that the tool will be error-free, uninterrupted, or suitable for any specific use case.</p>

    <h2>6. Limitation of Liability</h2>
    <p>To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential or punitive damages arising from your use of (or inability to use) the Service, even if advised of the possibility of such damages.</p>

    <h2>7. Changes to the Service or Terms</h2>
    <p>We may modify, suspend or discontinue the Service at any time without notice or liability. We may also update these Terms; continued use after changes constitutes acceptance of the new Terms.</p>

    <h2>8. Governing Law</h2>
    <p>These Terms are governed by the laws of Norway, without regard to conflict of law principles.</p>

    <h2>9. Contact</h2>
    <p>Questions about these Terms should be directed to the project’s GitHub repository issues page.</p>

    <p class="italic-note">*By using this utility you acknowledge that it is provided free of charge, without data collection, and with no guarantees or liability.*</p>
  </article>
</div>

<style>
  /* Identical style block as the Privacy page above */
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