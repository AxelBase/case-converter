<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = $state(false);

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="custom-navbar sticky-top shadow-sm">
  <nav class="container d-flex justify-content-between align-items-center py-2">
    <div class="d-flex align-items-center gap-4">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="brand-logo" />
        <span class="brand-name">AxelBase</span>
      </a>

      <!-- svelte-ignore event_directive_deprecated -->
      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline">Buy me a Coffee</span>
        </button>

        {#if isDropdownOpen}
          <!-- svelte-ignore event_directive_deprecated -->
          <div class="bmac-dropdown mt-3" transition:fly={{ y: -10, duration: 300 }}>
            <!-- svelte-ignore event_directive_deprecated -->
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>
            <a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9" on:click={closeDropdown} class="crypto-link">
              <small>Buy via Bitcoin</small>
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav-links d-none d-lg-flex align-items-center gap-4 m-0 list-unstyled">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#how-to-use">How to Use</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<!-- svelte-ignore slot_element_deprecated -->
<main>
  <slot />
</main>

<footer class="custom-footer">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center h-100">
    <p class="m-0 fw-semibold">© {currentYear} AxelBase Case Converter</p>
    <div class="d-flex gap-4">
      <a href="{base}/privacy" class="footer-link">Privacy Policy</a>
      <a href="{base}/terms" class="footer-link">Terms & Conditions</a>
    </div>
  </div>
</footer>

<style>
  .custom-navbar {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--brand-violet-soft);
    z-index: 1050;
  }

  .brand-logo {
    height: 38px;
    margin-right: 12px;
    transition: transform 0.3s ease;
  }

  .brand-logo:hover {
    transform: rotate(15deg) scale(1.1);
  }

  .brand-name {
    font-family: 'Poppins', sans-serif;
    font-weight: 700;
    font-size: 1.5rem;
    color: var(--brand-violet);
  }

  .nav-link-custom {
    color: #555;
    font-weight: 600;
    font-size: 0.95rem;
    text-decoration: none;
    transition: all 0.3s ease;
    padding: 5px 10px;
    border-radius: 8px;
  }

  .nav-link-custom:hover {
    color: var(--brand-violet);
    background: var(--brand-violet-soft);
  }

  /* Coffee Button */
  .bmac-button {
    background: var(--brand-violet);
    color: white;
    border: none;
    padding: 8px 20px;
    border-radius: 50px;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    box-shadow: 0 4px 15px var(--brand-violet-soft);
  }

  .bmac-button:hover {
    transform: scale(1.05) translateY(-2px);
    background: var(--brand-violet-hover);
  }

  /* Bubbly Dropdown */
  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 220px;
    background: white;
    border-radius: 20px;
    box-shadow: 0 15px 40px rgba(0,0,0,0.15);
    overflow: hidden;
    padding: 10px 0;
    z-index: 100;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: #444;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: var(--brand-violet-soft);
    color: var(--brand-violet);
    padding-left: 25px;
  }

  .bmac-dropdown .amount {
    color: var(--brand-violet);
    font-weight: 800;
  }

  .custom-amount {
    border-top: 1px solid #eee;
    margin-top: 5px;
    justify-content: center !important;
  }

  .crypto-link {
    background: #f8f9fa;
    justify-content: center !important;
  }

  /* Footer */
  .custom-footer {
    position: relative;
    bottom: 0;
    width: 100%;
    height: 70px;
    background: white;
    border-top: 1px solid var(--brand-violet-soft);
    z-index: 1000;
    font-size: 0.85rem;
    color: #666;
  }

  .footer-link {
    text-decoration: none;
    color: #666;
    transition: color 0.3s ease;
  }

  .footer-link:hover {
    color: var(--brand-violet);
  }

  main {
    padding-top: 40px;
  }
</style>