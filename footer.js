(function () {
  const host = document.getElementById('site-footer');
  if (!host) return;

  host.innerHTML = `
    <footer class="border-t border-[#E4DDD2] bg-[#F2EFE9] px-4 py-5 text-xs text-[#4A463F] space-y-2">
      <div class="flex flex-wrap items-center gap-4 font-medium">
        <a href="./index.html" class="hover:text-[#1E1D1B] no-underline">Home</a>
        <a href="./etiquette.html" class="hover:text-[#1E1D1B] no-underline">Etiquette</a>
        <a href="./history.html" class="hover:text-[#1E1D1B] no-underline">History</a>
        <a href="./about.html" class="hover:text-[#1E1D1B] no-underline">About</a>
        <a href="./about.html#support" class="hover:text-[#1E1D1B] no-underline">Support</a>
        <a href="./privacy.html" class="hover:text-[#1E1D1B] no-underline">Privacy</a>
      </div>
      <p>
        <span class="font-zh-serif font-semibold text-[#1E1D1B]">籤是問路，不是定數 · 境隨心轉</span> — The lot points the way, not your fate; circumstances shift as the heart shifts.
      </p>
      <p class="text-[#6E685F]">&copy; 2026 QianYi. All rights reserved.</p>
    </footer>
  `;
})();
