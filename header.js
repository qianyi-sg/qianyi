(function () {
  const host = document.getElementById('site-header');
  if (!host) return;

  const activeNav = host.getAttribute('data-active-nav') || '';
  const defaultLot = host.getAttribute('data-lot-number') || '';

  const navItems = [
    { key: 'home', label: 'Home', href: './index.html' },
    { key: 'lots', label: 'Lots 1–100', href: './index.html#lot-directory' },
    { key: 'etiquette', label: 'Etiquette', href: './etiquette.html' },
    { key: 'history', label: 'History', href: './history.html' },
    { key: 'about', label: 'About', href: './about.html' }
  ];

  const navLinksHtml = navItems
    .map((item) => {
      const isActive = item.key === activeNav;
      const cls = isActive
        ? 'text-[#2F5D50] font-semibold no-underline'
        : 'hover:text-[#1E1D1B] no-underline';
      return `<a href="${item.href}" class="${cls}">${item.label}</a>`;
    })
    .join('\n        ');

  host.innerHTML = `
    <header class="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E4DDD2] px-4 py-3">
      <div class="flex items-center justify-between gap-3">
        <a href="./index.html" class="inline-flex items-center no-underline shrink-0" aria-label="籤意 QianYi Home">
          <img
            src="./qianyi-logo.png"
            alt="籤意 QIANYI"
            class="h-11 w-auto object-contain block select-none"
          />
        </a>

        <form id="lot-jump-form" class="flex items-center gap-1.5 shrink-0" aria-label="Go to static lot page">
          <label for="lot-number-input" class="text-xs sm:text-sm font-semibold text-[#4A463F]">Lot</label>
          <input
            id="lot-number-input"
            type="number"
            min="1"
            max="100"
            value="${defaultLot}"
            placeholder="1–100"
            class="w-16 px-2 py-1 text-center text-xs sm:text-sm font-semibold rounded-lg bg-[#F2EFE9] border border-[#D8CFC2] text-[#1E1D1B] focus:outline-none focus:border-[#2F5D50]"
          />
          <button
            type="submit"
            class="px-2.5 py-1 rounded-lg bg-[#2F5D50] hover:bg-[#254A40] active:scale-[0.98] text-[#FAF8F5] text-xs font-semibold tracking-wide transition cursor-pointer"
          >
            Go
          </button>
        </form>
      </div>

      <div class="mt-2">
        <a href="./index.html" class="block no-underline">
          <span class="block font-zh-serif font-bold text-[15.5px] sm:text-[17px] leading-snug tracking-tight text-[#1E1D1B]">
            籤意 <span class="font-display font-semibold text-[#9E2A2B]">QianYi</span> · <span class="text-[#2F5D50]">四馬路觀音堂解籤</span>
          </span>
          <span class="block text-xs sm:text-[13px] font-medium leading-snug text-[#4A463F] mt-0.5">
            Kwan Im Thong Hood Cho Temple Divine Lot Interpretation
          </span>
        </a>
      </div>

      <nav aria-label="Primary navigation" class="mt-2.5 pt-2 border-t border-[#ECE6DC] flex flex-wrap items-center gap-4 text-xs font-medium text-[#4A463F]">
        ${navLinksHtml}
      </nav>
    </header>
  `;

  const headerEl = host.querySelector('header');
  if (headerEl) {
    headerEl.style.position = 'sticky';
    headerEl.style.top = '0';
    headerEl.style.zIndex = '30';
    headerEl.style.backgroundColor = 'rgba(250, 248, 245, 0.95)';
    headerEl.style.backdropFilter = 'blur(4px)';
    headerEl.style.webkitBackdropFilter = 'blur(4px)';
  }

  const form = document.getElementById('lot-jump-form');
  const input = document.getElementById('lot-number-input');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const clamped = Math.max(1, Math.min(100, parseInt(input.value, 10) || 1));
      window.location.href = `./lot-${clamped}.html`;
    });
  }
})();
