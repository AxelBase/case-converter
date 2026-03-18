<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Choosing the Right Source Convention | Case Converter Blog</title>
  <meta name="description" content="Learn how to correctly identify the source naming convention of your text to get accurate conversions every time you use the utility." />
  <meta property="og:title" content="Choosing the Right Source Convention | Case Converter Blog" />
  <meta property="og:description" content="Learn how to correctly identify the source naming convention of your text to get accurate conversions every time you use the utility." />
  <meta property="og:url" content="{base}/blog/posts/post3" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Choosing the Right Source Convention</p>
  </div>

  <article class="prose">
    <h1>Choosing the Right Source Convention</h1>
    
    <p class="post-meta">Published: March 14, 2026</p>
    
    <p>The accuracy of any conversion depends entirely on correctly identifying the source format. Selecting the wrong convention leads to broken word boundaries and meaningless output. Learning to recognize common patterns saves time and prevents frustration.</p>
    
    <h2>Quick Recognition Guide</h2>
    <p>camelCase usually appears in JavaScript variables and JSON keys with lowercase first letter and capital letters marking new words. PascalCase is similar but starts with uppercase, common in class names, React components, and TypeScript types.</p>
    
    <p>snake_case features lowercase words separated by underscores and is standard in Python, Ruby, and many configuration files. SCREAMING_SNAKE_CASE uses all uppercase with underscores, typical for constants and environment variables.</p>
    
    <p>kebab-case joins lowercase words with hyphens and dominates CSS classes, HTML attributes, and URL slugs. SCREAMING-KEBAB-CASE is less common but appears in some CLI tools and header names. dot.case separates words with periods and is frequent in file extensions or package naming.</p>
    
    <h2>Tricky Cases to Watch For</h2>
    <p>Some identifiers mix styles unintentionally, such as HttpResponse200 or user-id-42. When unsure, look at the dominant separator or case pattern. If the text contains underscores, try snake_case first. Hyphens usually indicate kebab-case. No separators with mixed case point toward camelCase or PascalCase.</p>
    
    <p>UPPERCASE and flatcase are easy to spot: all capitals with no separators or all lowercase concatenated. Title Case and sentence case are prose-like, with spaces and selective capitalization.</p>
    
    <h2>Tips for Best Results</h2>
    <ul>
      <li>Start with the convention you suspect is used in the original context</li>
      <li>If results look wrong, try the next most likely option</li>
      <li>Paste short, clear examples first to confirm behavior</li>
      <li>Use the real-time preview to compare output quality</li>
      <li>Remember that numbers and acronyms are preserved best when the source is correct</li>
    </ul>
    
    <p>With practice, identifying the source becomes second nature. The utility shows all ten possible targets instantly, so experimenting with different sources takes only seconds and quickly reveals the correct one. Accurate source selection unlocks the full reliability of the tool.</p>
  </article>
</div>

<style>
  /* [same style block as in your example – copied here for completeness] */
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
</style>