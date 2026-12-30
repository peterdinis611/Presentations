  let tsType = 'string';
  function tsTypePick(t) {
    tsType = t;
    document.querySelectorAll('#ts-type-btns .demo-btn-sm').forEach((b) => {
      b.classList.toggle('active', b.textContent === t);
    });
    tsTypeCheck();
  }
  function tsTypeCheck() {
    const v = document.getElementById('ts-type-input')?.value ?? '';
    const msg = document.getElementById('ts-type-msg');
    if (!msg) return;
    if (v.trim() === '') {
      msg.textContent = 'Zadej hodnotu pro typ ' + tsType;
      msg.style.color = '';
      return;
    }
    let ok = false;
    if (tsType === 'string') ok = v.length > 0;
    if (tsType === 'number') ok = !Number.isNaN(Number(v));
    if (tsType === 'boolean') ok = v === 'true' || v === 'false';
    msg.textContent = ok
      ? '✓ hodnota sedí na typ ' + tsType
      : '❌ hodnota nesedí na typ ' + tsType;
    msg.style.color = ok ? 'var(--c-green)' : 'var(--c-danger)';
  }
  function tsCompileRun(ok) {
    const el = document.getElementById('ts-compile-out');
    if (!el) return;
    el.innerHTML = ok
      ? '<span class="ok">tsc --noEmit\n✓ 0 errors</span>'
      : '<span class="err">tsc --noEmit\nahoj.ts:1:7 - error TS2322\nType \'number\' is not assignable to type \'string\'.</span>';
  }
  function objCheck() {
    const jmeno = document.getElementById('obj-jmeno')?.value.trim();
    const email = document.getElementById('obj-email')?.value.trim();
    const msg = document.getElementById('obj-msg');
    if (!msg) return;
    if (!jmeno) {
      msg.textContent = '❌ jmeno je povinné (string)';
      msg.style.color = 'var(--c-danger)';
      return;
    }
    msg.textContent = email
      ? '✓ { jmeno, email }'
      : '✓ { jmeno } — email vynechán (optional)';
    msg.style.color = 'var(--c-green)';
  }
  function unionPick(stav) {
    const map = { idle: 'Připraveno', loading: 'Načítám…', error: 'Chyba' };
    const msg = document.getElementById('union-msg');
    if (msg) msg.textContent = map[stav];
  }
  function genericPick(kind) {
    const out = document.getElementById('generic-out');
    if (!out) return;
    out.textContent = kind === 'num'
      ? 'prvni([10, 20, 30])\n→ 10\ntyp: number | undefined'
      : 'prvni(["a", "b"])\n→ "a"\ntyp: string | undefined';
  }
  function narrowRun() {
    const v = document.getElementById('nar-in')?.value ?? '';
    const msg = document.getElementById('nar-msg');
    if (!msg) return;
    const asNum = Number(v);
    if (v.trim() !== '' && !Number.isNaN(asNum) && String(asNum) === v.trim()) {
      msg.textContent = 'vypadá jako number — v TS bys musel převést Number(v)';
    } else {
      msg.textContent = 'typeof → string, délka ' + v.length;
    }
  }
  let classTodo = null;
  function classPaint() {
    const out = document.getElementById('cls-out');
    if (!out) return;
    out.textContent = classTodo
      ? JSON.stringify(classTodo, null, 2)
      : 'zatím žádná instance';
  }
  function classNew() {
    const text = (document.getElementById('cls-text')?.value || 'Úkol').trim() || 'Úkol';
    classTodo = { id: 1, text, hotovo: false };
    classPaint();
  }
  function classDone() {
    if (!classTodo) classNew();
    classTodo.hotovo = true;
    classPaint();
  }
  function guardPick(kind) {
    const samples = {
      ok: { id: 1, text: 'Nakoupit', hotovo: false },
      bad: { id: 1, text: 'Nakoupit' },
      str: 'Nakoupit',
    };
    const data = samples[kind];
    const inn = document.getElementById('guard-in');
    const msg = document.getElementById('guard-msg');
    if (inn) inn.textContent = JSON.stringify(data, null, 2);
    const ok = data && typeof data === 'object'
      && typeof data.id === 'number'
      && typeof data.text === 'string'
      && typeof data.hotovo === 'boolean';
    if (msg) {
      msg.textContent = ok ? '✓ jeTodo → true, můžeš číst data.text' : '❌ jeTodo → false, data nepoužij';
      msg.style.color = ok ? 'var(--c-green)' : 'var(--c-danger)';
    }
  }

  Object.assign(window, {
    tsTypePick, tsTypeCheck, tsCompileRun, objCheck, unionPick, genericPick, narrowRun,
    classNew, classDone, guardPick, quiz,
  });
  document.addEventListener('DOMContentLoaded', () => {
    tsTypePick('string');
    tsCompileRun(true);
  });
