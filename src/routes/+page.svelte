<script>
  import { base } from '$app/paths';
  import { conventions, convert } from '$lib/converters.js';
  import { fade, fly } from 'svelte/transition';

  let input = $state('');
  let sourceType = $state('camel');
  let results = $state({});
  let showToast = $state(false);
  let toastMessage = $state('');

  let timer;

  $effect(() => {
    const value = input;
    const type = sourceType;
    clearTimeout(timer);
    timer = setTimeout(() => {
      results = value.trim() ? convert(value, type) : {};
    }, 150);
    return () => clearTimeout(timer);
  });

  async function copyText(text, label) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toastMessage = `Copied ${label}!`;
    } catch {
      toastMessage = `Copy failed`;
    }
    showToast = true;
    setTimeout(() => (showToast = false), 2000);
  }
</script>

<svelte:head>
  <title>Case Conversion Utility – camelCase ↔ snake_case ↔ PascalCase & More</title>
  <meta name="description" content="Free, instant, client-side converter between 11 naming conventions: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, Title Case, flatcase, UPPERCASE and more. 100% browser-based – no data leaves your device." />
  <meta name="keywords" content="case converter, naming convention converter, camelCase to snake_case, PascalCase converter, kebab-case tool, screaming snake case, dot case, flatcase, title case converter, free developer tool" />
  
  <meta property="og:title" content="Case Conversion Utility – Instant Conversion Between 11 Naming Conventions" />
  <meta property="og:description" content="Convert code identifiers instantly between camelCase, snake_case, PascalCase, kebab-case and 7 more formats. Fully client-side, privacy-first, real-time results with one-click copy." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- Add a real OG image in static/ if possible -->

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Case Conversion Utility – camelCase ↔ snake_case & More" />
  <meta name="twitter:description" content="Free browser tool for developers: convert between 11 common naming styles instantly. No sign-up, no tracking, works offline after first load." />
</svelte:head>


<div class="container py-4">
  <div class="text-center mb-5 mt-4" in:fade>
    <h1 class="display-4 fw-bold text-violet mb-3" style="font-family: 'Poppins', sans-serif;">Case Conversion</h1>
    <p class="lead text-muted mx-auto" style="max-width: 600px;">
      The smoothest way to switch between naming conventions for developers.
    </p>
  </div>

  <div class="row justify-content-center mb-5">
    <div class="col-lg-8">
      <div class="card p-4 shadow-lg border-0">
        <div class="card-body">
          <div class="mb-4">
            <!-- svelte-ignore a11y_label_has_associated_control -->
            <label class="form-label fw-bold small text-uppercase text-muted">Input Text</label>
            <textarea
              class="form-control form-control-lg bubbly-input"
              rows="3"
              bind:value={input}
              placeholder="e.g. MySuperVariable"
            ></textarea>
          </div>

          <div class="mb-2">
            <!-- svelte-ignore a11y_label_has_associated_control -->
            <label class="form-label fw-bold small text-uppercase text-muted">Original Format</label>
            <select class="form-select bubbly-input" bind:value={sourceType}>
              {#each conventions as c}
                <option value={c.value}>{c.label}</option>
              {/each}
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="mb-5">
    <div class="d-flex align-items-center justify-content-between mb-4">
      <h3 class="fw-bold m-0 text-violet">Output Results</h3>
      {#if Object.keys(results).length}
        <span class="badge rounded-pill px-3 py-2" style="background: var(--brand-violet);">
          {Object.keys(results).length} Formats
        </span>
      {/if}
    </div>

    {#if Object.keys(results).length}
      <div class="row g-4">
        {#each conventions as conv}
          {#if results[conv.value] !== undefined}
            <div class="col-md-6 col-lg-4" in:fly={{ y: 20, duration: 400 }}>
              <div class="card h-100 result-card">
                <div class="card-body d-flex flex-column">
                  <span class="small fw-bold text-violet text-uppercase mb-2">{conv.label}</span>
                  <div class="code-box text-break flex-grow-1">
                    {results[conv.value] || '—'}
                  </div>
onclick={() => copyText(results[conv.value], conv.label)}
                </div>
              </div>
            </div>
          {/if}
        {/each}
      </div>
    {:else}
      <div class="alert alert-light text-center py-5 bubbly-border" style="border-style: dashed !important;">
        <p class="m-0 text-muted">Start typing above to see the magic happen...</p>
      </div>
    {/if}
  </div>

  <hr class="my-5 opacity-10">

  <section id="about" class="py-5">
  <h2 class="fw-bold text-violet mb-4">About the Case Conversion Utility</h2>
  <div class="card p-4 shadow-sm">
    <p>
      The Case Conversion Utility is a lightweight, 100% client-side web tool created to solve one of the most repetitive yet surprisingly time-consuming tasks in software development: converting identifiers between different naming conventions.
    </p>
    <p>
      Modern codebases rarely live in a single language or ecosystem. JavaScript and TypeScript favor <strong>camelCase</strong> for variables and <strong>PascalCase</strong> for types/components, while Python, Ruby and many backend APIs prefer <strong>snake_case</strong>. Environment variables and constants often appear in <strong>SCREAMING_SNAKE_CASE</strong>, CSS classes and URL slugs demand <strong>kebab-case</strong>, configuration keys sometimes use <strong>dot.case</strong>, and documentation or user-facing strings may need <strong>Title Case</strong> or <strong>sentence case</strong>. Add <strong>flatcase</strong> and plain <strong>UPPERCASE</strong> into the mix, and developers frequently find themselves manually rewriting the same identifier multiple times.
    </p>
    <p>
      This tool eliminates that friction by supporting <strong>bidirectional conversion across eleven widely used conventions</strong>:
    </p>
    <ul class="list-unstyled ms-3">
      <li>• camelCase</li>
      <li>• PascalCase</li>
      <li>• snake_case</li>
      <li>• SCREAMING_SNAKE_CASE</li>
      <li>• kebab-case</li>
      <li>• SCREAMING-KEBAB-CASE</li>
      <li>• dot.case</li>
      <li>• Title Case</li>
      <li>• flatcase</li>
      <li>• UPPERCASE</li>
      <li>• sentence case</li>
    </ul>
    <p>
      Everything runs exclusively in your browser using modern JavaScript. There is no server, no API calls, no data collection, and no account required. After the initial page load, the utility works offline. Input is processed with a short debounce delay for smooth real-time updates, and results appear in clearly labeled cards with one-click copy buttons.
    </p>
    <p>
      The conversion engine intelligently detects word boundaries based on the selected source format: case transitions for camel/Pascal, separators for snake/kebab/dot, and fallback splitting for flat/upper. It preserves numbers, treats acronyms as single units when appropriate, strips invalid characters, and ensures semantic consistency across formats. This level of accuracy makes it reliable for real production identifiers — HTTPResponse200, USER_ID_42, get-user-data-v2, XMLHTTPRequest, and more.
    </p>
    <p>
      Built as part of the AxelBase suite of privacy-first developer utilities, the Case Conversion Utility prioritizes speed, simplicity and zero telemetry. It is open-source, statically hosted, and free forever — because consistent naming should not require subscriptions, sign-ups or compromises on privacy.
    </p>
    <p class="text-muted small mt-4">
      Whether you are refactoring legacy code, aligning frontend and backend schemas, generating environment variables, or writing documentation examples, this tool helps you maintain clean, idiomatic code across languages and teams — instantly.
    </p>
  </div>
</section>

<section id="how-to-use" class="py-5">
  <h2 class="fw-bold text-violet mb-4">How to Use the Case Conversion Utility</h2>
  <div class="row g-4">
    <div class="col-md-4">
      <div class="card h-100 p-4 text-center shadow-sm">
        <div class="fs-1 mb-3 text-primary">✍️</div>
        <h5 class="fw-semibold">1. Enter or Paste Your Text</h5>
        <p class="text-muted">
          Start by typing directly into the large textarea or paste any identifier, variable name, constant, class name, URL slug, or configuration key. The field supports multi-line input if needed, though most conversions work best with single identifiers. There is no length limit — the tool handles long strings efficiently.
        </p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card h-100 p-4 text-center shadow-sm">
        <div class="fs-1 mb-3 text-primary">⚙️</div>
        <h5 class="fw-semibold">2. Select the Source Convention</h5>
        <p class="text-muted">
          Choose the current naming style of your input from the dropdown. Accurate selection is key: camelCase for JavaScript variables, snake_case for Python/Ruby fields, kebab-case for CSS classes, SCREAMING_SNAKE_CASE for env vars, PascalCase for types/components, etc. If unsure, try the most likely option first — results update instantly and you can switch sources in one click to compare.
        </p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card h-100 p-4 text-center shadow-sm">
        <div class="fs-1 mb-3 text-primary">📋</div>
        <h5 class="fw-semibold">3. View & Copy Results</h5>
        <p class="text-muted">
          After a brief debounce (≈250 ms), ten converted versions appear in responsive cards. Each card shows the target convention name and the transformed text. Hover or tap a card to see the copy button — one click copies the exact string to your clipboard and shows a success toast. If something looks wrong, change the source convention and the results refresh immediately.
        </p>
      </div>
    </div>
  </div>

  <div class="mt-5">
    <h5 class="fw-semibold mb-3">Tips for Best Results</h5>
    <ul class="list-group list-group-flush">
      <li class="list-group-item">Paste short, clean identifiers first when testing unfamiliar formats.</li>
      <li class="list-group-item">Numbers and acronyms are preserved intelligently (HTTPResponse200 → http_response_200).</li>
      <li class="list-group-item">Special characters are cleaned automatically during splitting.</li>
      <li class="list-group-item">Use the tool offline after first visit — perfect for air-gapped environments.</li>
      <li class="list-group-item">Copy multiple formats in sequence when generating API payloads or cross-language mappings.</li>
    </ul>
    <p class="mt-4 text-muted small">
      The entire process is stateless and privacy-first: nothing is saved, logged or sent anywhere. This makes it safe for configuration keys, API fields, database columns, or any potentially sensitive identifier.
    </p>
  </div>
</section>

<section id="faq" class="py-5 mb-5">
  <h2 class="fw-bold text-violet mb-4">Frequently Asked Questions</h2>
  <div class="accordion bubbly-accordion" id="faqAccordion">

    <div class="accordion-item mb-3 border-0 shadow-sm">
      <h2 class="accordion-header">
        <button class="accordion-button rounded-4 collapsed fw-medium" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
          Is this tool completely free?
        </button>
      </h2>
      <div id="q1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Yes — 100% free, no sign-up, no premium tiers, no usage limits. The utility is open-source and available under a permissive license. You can use it as much as you want, for personal or commercial projects.
        </div>
      </div>
    </div>

    <div class="accordion-item mb-3 border-0 shadow-sm">
      <h2 class="accordion-header">
        <button class="accordion-button rounded-4 collapsed fw-medium" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
          Does it collect any data or require an internet connection after loading?
        </button>
      </h2>
      <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          No data is collected — ever. No input text, no IP address, no analytics, no cookies, no localStorage persistence. Everything runs 100% client-side. After the first load, the site works offline (progressive web app behavior via service worker if browser supports it).
        </div>
      </div>
    </div>

    <div class="accordion-item mb-3 border-0 shadow-sm">
      <h2 class="accordion-header">
        <button class="accordion-button rounded-4 collapsed fw-medium" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
          Which naming conventions are supported?
        </button>
      </h2>
      <div id="q3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Eleven formats in both directions: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, SCREAMING-KEBAB-CASE, dot.case, Title Case, flatcase, UPPERCASE, sentence case. All conversions respect word boundaries, numbers, and acronyms.
        </div>
      </div>
    </div>

    <div class="accordion-item mb-3 border-0 shadow-sm">
      <h2 class="accordion-header">
        <button class="accordion-button rounded-4 collapsed fw-medium" type="button" data-bs-toggle="collapse" data-bs-target="#q4">
          What happens with numbers, acronyms or special characters?
        </button>
      </h2>
      <div id="q4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Numbers stay attached to preceding words when natural (httpResponse200 → http_response_200). Acronyms like XMLHTTPRequest are treated as single units. Invalid/special characters are cleaned during splitting to produce valid output.
        </div>
      </div>
    </div>

    <div class="accordion-item mb-3 border-0 shadow-sm">
      <h2 class="accordion-header">
        <button class="accordion-button rounded-4 collapsed fw-medium" type="button" data-bs-toggle="collapse" data-bs-target="#q5">
          Why do I need to select a source convention?
        </button>
      </h2>
      <div id="q5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Accurate source selection ensures correct word boundary detection. camelCase splits on case changes, snake_case on underscores, etc. If results look wrong, try a different source — switching is instant.
        </div>
      </div>
    </div>

    <div class="accordion-item mb-3 border-0 shadow-sm">
      <h2 class="accordion-header">
        <button class="accordion-button rounded-4 collapsed fw-medium" type="button" data-bs-toggle="collapse" data-bs-target="#q6">
          Can I use this tool for sensitive data?
        </button>
      </h2>
      <div id="q6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Yes — because nothing leaves your browser, it is safe for API keys, database columns, env variables or any identifier. Still, avoid pasting production secrets as general best practice.
        </div>
      </div>
    </div>

    <div class="accordion-item mb-3 border-0 shadow-sm">
      <h2 class="accordion-header">
        <button class="accordion-button rounded-4 collapsed fw-medium" type="button" data-bs-toggle="collapse" data-bs-target="#q7">
          Will the conversion always be round-trip perfect?
        </button>
      </h2>
      <div id="q7" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          In most cases yes, but information can be lost with aggressive cleanup (e.g. special characters removed). Always verify critical identifiers after conversion.
        </div>
      </div>
    </div>

  </div>
</section>

</div>

{#if showToast}
  <div class="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3" style="z-index: 2000; margin-bottom: 80px;">
    <div class="toast show text-white border-0 rounded-pill px-3 shadow-lg" style="background: var(--brand-violet);" transition:fly={{ y: 50 }}>
      <div class="toast-body d-flex align-items-center gap-2">
        <span>✅</span> {toastMessage}
      </div>
    </div>
  </div>
{/if}

<style>
  .bubbly-input {
    border: 2px solid #eee;
    border-radius: 16px;
    padding: 12px 20px;
    transition: all 0.3s ease;
  }

  .bubbly-input:focus {
    border-color: var(--brand-violet);
    box-shadow: 0 0 0 4px var(--brand-violet-soft);
    outline: none;
  }

  .result-card {
    border-radius: 20px;
  }

  .code-box {
    background: #f8f9fa;
    padding: 15px;
    border-radius: 12px;
    font-family: 'Courier New', Courier, monospace;
    font-weight: 600;
    color: #444;
    border: 1px solid #eee;
  }

  .bubbly-border {
    border: 2px dashed var(--brand-violet-soft);
    border-radius: 24px;
  }

  .accordion-button:not(.collapsed) {
    background-color: var(--brand-violet-soft);
    color: var(--brand-violet);
    box-shadow: none;
  }

  .accordion-button {
    border-radius: 16px !important;
    font-weight: 600;
  }
</style>