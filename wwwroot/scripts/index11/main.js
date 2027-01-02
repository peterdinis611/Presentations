(function () {
  class DemoPozdrav extends HTMLElement {
    static get observedAttributes() { return ['jmeno']; }
    connectedCallback() { this.paint(); }
    attributeChangedCallback() { if (this.isConnected) this.paint(); }
    paint() {
      const jmeno = this.getAttribute('jmeno') || 'světe';
      this.textContent = 'Ahoj, ' + jmeno;
    }
  }

  class DemoStitek extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          .obal {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 999px;
            background: #0f766e;
            color: #ecfeff;
            font: 600 13px/1.3 system-ui, sans-serif;
          }
        </style>
        <span class="obal"><slot>štítek</slot></span>
      `;
    }
  }

  class DemoKarta extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          .karta {
            display: block;
            padding: 14px 16px;
            border-radius: 12px;
            border: 1px solid #99f6e4;
            background: #f0fdfa;
            color: #134e4a;
            font: 14px/1.45 system-ui, sans-serif;
          }
          h3 { margin: 0 0 6px; font-size: 1rem; }
        </style>
        <article class="karta">
          <h3><slot name="nadpis">Nadpis karty</slot></h3>
          <p><slot>Sem patří text.</slot></p>
        </article>
      `;
    }
  }

  if (!customElements.get('demo-pozdrav')) customElements.define('demo-pozdrav', DemoPozdrav);
  if (!customElements.get('demo-stitek')) customElements.define('demo-stitek', DemoStitek);
  if (!customElements.get('demo-karta')) customElements.define('demo-karta', DemoKarta);

  function wcAttrSet(jmeno) {
    const el = document.getElementById('wc-attr-demo');
    const msg = document.getElementById('wc-attr-msg');
    if (!el) return;
    el.setAttribute('jmeno', jmeno);
    if (msg) msg.textContent = 'setAttribute("jmeno", "' + jmeno + '") → ' + el.textContent;
  }

  function wcShadowPick(mode) {
    const box = document.getElementById('wc-shadow-box');
    const msg = document.getElementById('wc-shadow-msg');
    if (!box || !msg) return;
    box.dataset.mode = mode;
    document.querySelectorAll('#wc-shadow-btns .demo-btn-sm').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    if (mode === 'open') {
      msg.textContent = 'open: this.shadowRoot vrací ShadowRoot. Stránka může číst a ladit strom.';
    } else {
      msg.textContent = 'closed: this.shadowRoot je null. Styly zvenku se pořád nedostanou dovnitř.';
    }
  }

  function wcSlotPick(kind) {
    const wrap = document.getElementById('wc-slot-wrap');
    const msg = document.getElementById('wc-slot-msg');
    if (!wrap || !msg) return;
    wrap.innerHTML = kind === 'named'
      ? '<demo-karta><span slot="nadpis">Kurz 2027</span>Vlastní HTML značka se Shadow DOM.</demo-karta>'
      : '<demo-karta>Jen výchozí slot — bez pojmenovaného nadpisu.</demo-karta>';
    document.querySelectorAll('#wc-slot-btns .demo-btn-sm').forEach((b) => {
      b.classList.toggle('active', b.dataset.kind === kind);
    });
    msg.textContent = kind === 'named'
      ? 'slot="nadpis" jde do <slot name="nadpis">. Zbytek padá do výchozího slotu.'
      : 'Bez slot="…" obsah skončí ve výchozím <slot>.';
  }

  function wcEventFire() {
    const out = document.getElementById('wc-event-out');
    if (!out) return;
    out.textContent = 'poslouchám…';
  }

  function bindEventDemo() {
    const btn = document.getElementById('wc-event-btn');
    const out = document.getElementById('wc-event-out');
    if (!btn || !out || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('kurz-klik', (e) => {
      out.textContent = 'detail.pocet = ' + e.detail.pocet;
    });
    btn.addEventListener('click', () => {
      const pocet = Number(btn.dataset.pocet || '0') + 1;
      btn.dataset.pocet = String(pocet);
      btn.dispatchEvent(new CustomEvent('kurz-klik', {
        bubbles: true,
        composed: true,
        detail: { pocet },
      }));
    });
  }

  Object.assign(window, { wcAttrSet, wcShadowPick, wcSlotPick, wcEventFire });

  document.addEventListener('DOMContentLoaded', () => {
    wcAttrSet('Anna');
    wcShadowPick('open');
    wcSlotPick('named');
    bindEventDemo();
  });
})();
