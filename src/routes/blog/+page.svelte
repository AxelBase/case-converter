<script lang="ts">
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Why Naming Conventions Matter in Modern Code',
      description: 'Explore how inconsistent casing leads to bugs, poor readability, and team friction — and how instant conversion helps maintain clean identifiers.'
    },
    {
      href: '/blog/posts/post2',
      title: 'Understanding the Core Conversion Mechanics',
      description: 'A breakdown of how the utility detects word boundaries in camelCase, PascalCase, snake_case, and other formats effortlessly.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Choosing the Right Source Convention',
      description: 'Tips for identifying the original format of your text — common pitfalls when source selection is wrong and how to fix them.'
    },
    {
      href: '/blog/posts/post4',
      title: 'Real-Time Conversion: Technical Flow Explained',
      description: 'How debounced input processing and client-side word splitting deliver sub-50ms updates for all 11 conventions.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Handling Edge Cases and Special Characters',
      description: 'Deep look at preserving numbers, treating acronyms correctly, and maintaining meaning when converting between formats.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Best Practices: When to Use Each Convention',
      description: 'Practical guidance on picking camelCase for JS, SCREAMING_SNAKE for constants, and kebab-case for CSS/URLs.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Boosting Productivity with One-Click Copy',
      description: 'How the per-result copy buttons and success toasts streamline workflows — from refactoring legacy code to generating API payloads.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | Case Conversion Utility Insights</title>
  <meta name="description" content="Articles and guides on naming conventions, conversion techniques, and best practices." />
</svelte:head>

<div class="container blog-container py-5">
  <header class="blog-header text-center mb-5" in:fade={{ duration: 800 }}>
    <div class="badge rounded-pill px-3 py-2 mb-3 shadow-sm" style="background: var(--brand-violet-soft); color: var(--brand-violet); border: 1px solid var(--brand-violet);">
      Dev Resources
    </div>
    <h1 class="display-4 fw-bold text-violet mb-3" style="font-family: 'Poppins', sans-serif;">
      Case Conversion Insights
    </h1>
    <p class="subtitle mx-auto">
      Practical guides to mastering naming conventions and writing cleaner, more maintainable code — powered by our private, browser-only utility.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post, i}
      <div in:fly={{ y: 30, duration: 500, delay: i * 100 }}>
        <a href="{base}{post.href}" class="card post-card h-100">
          <div class="card-body d-flex flex-column p-4">
            <div class="icon-circle mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-violet">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/>
              </svg>
            </div>
            <h2 class="post-title mb-3">{post.title}</h2>
            <p class="post-description flex-grow-1">{post.description}</p>
            <div class="read-more mt-3">
              <span>Read Article</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .blog-container {
    max-width: 1100px;
  }

  .subtitle {
    font-size: 1.15rem;
    color: #666;
    max-width: 750px;
    line-height: 1.6;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  .post-card {
    text-decoration: none;
    color: inherit;
    border: 1px solid var(--brand-violet-soft);
    border-radius: 28px;
    background: white;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .post-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(146, 78, 125, 0.12) !important;
    border-color: var(--brand-violet);
  }

  .icon-circle {
    width: 48px;
    height: 48px;
    background: var(--brand-violet-soft);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }

  .post-card:hover .icon-circle {
    background: var(--brand-violet);
    color: white;
    transform: scale(1.1) rotate(-5deg);
  }

  .post-card:hover .icon-circle :global(svg) {
    stroke: white;
  }

  .post-title {
    font-size: 1.35rem;
    font-weight: 700;
    line-height: 1.3;
    color: #222;
    transition: color 0.3s ease;
  }

  .post-card:hover .post-title {
    color: var(--brand-violet);
  }

  .post-description {
    font-size: 0.95rem;
    color: #6c757d;
    line-height: 1.6;
  }

  .read-more {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--brand-violet);
    font-weight: 700;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .read-more svg {
    transition: transform 0.3s ease;
  }

  .post-card:hover .read-more svg {
    transform: translateX(8px);
  }

  /* Text Violet Utility */
  .text-violet {
    color: var(--brand-violet);
  }
</style>