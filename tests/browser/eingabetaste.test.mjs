// Gehaltene Eingabetaste im Browser (js/seite.js, eingabetasteBegrenzen; Leitfaden Abschn. 5.4): Geht der Fokus während
// des Haltens weiter, löst die Wiederholung das neue Element nicht aus. Dazu der Fokus im Quiz (js/quiz-seite.js) und in
// „Erste Schritte“ (js/ablauf.js), beim Umschalter der Tafeln und „Quiz starten“ vor dem Laden des Skripts, alles an den
// Seiten der Vorlage. Lokal: node --test tests/browser/*.test.mjs.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox } from 'playwright';
import { server } from '../../tools/server.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
/** @type {import('node:http').Server} */
let srv;
/** @type {import('playwright').Browser} */
let b;
let basis = '';
before(async () => {
  srv = await server(ROOT);
  basis = `http://127.0.0.1:${/** @type {import('node:net').AddressInfo} */ (srv.address()).port}/`;
  b = await chromium.launch(process.env.CHROMIUM_PFAD ? { executablePath: process.env.CHROMIUM_PFAD } : { channel: 'chromium' });
});
after(async () => { await b?.close(); srv?.close(); });

/**
 * Zwei Knöpfe: „eins“ zählt und gibt den Fokus an „zwei“ weiter, „zwei“ zählt nur; dazu ein Textfeld.
 * @param {boolean} begrenzt
 */
async function seite(begrenzt) {
  const p = await b.newPage();
  await p.goto(`${basis}tests/browser/help.html`);
  await p.evaluate(async (an) => {
    document.body.innerHTML = '<button id="eins">0</button><button id="zwei">0</button><textarea id="text"></textarea>';
    const [eins, zwei] = [...document.querySelectorAll('button')];
    const zaehlen = (/** @type {Element} */ k) => { k.textContent = String(Number(k.textContent) + 1); };
    eins.addEventListener('click', () => { zaehlen(eins); zwei.focus(); });
    zwei.addEventListener('click', () => zaehlen(zwei));
    const laden = (/** @type {string} */ u) => import(u);
    if (an) (await laden('/js/seite.js')).eingabetasteBegrenzen();
  }, begrenzt);
  const stand = () => p.evaluate(() => [...document.querySelectorAll('button')].map((k) => Number(k.textContent)));
  const halten = async (/** @type {number} */ n) => { for (let i = 0; i < n; i++) await p.keyboard.down('Enter'); };
  return { p, stand, halten };
}

test('ohne Begrenzung löst die gehaltene Taste das neue Ziel aus (Gegenprobe)', async () => {
  const { p, stand, halten } = await seite(false);
  await p.focus('#eins'); await halten(4);
  assert.deepEqual(await stand(), [1, 3]);
  await p.close();
});

test('mit Begrenzung wirkt die gehaltene Taste nur, wo sie gedrückt wurde', async () => {
  const { p, stand, halten } = await seite(true);
  await p.focus('#eins'); await halten(4);
  assert.deepEqual(await stand(), [1, 0], 'Fokus auf „zwei“, nicht ausgelöst');
  await p.keyboard.up('Enter'); await halten(3);
  assert.deepEqual(await stand(), [1, 3], 'neu gedrückt: Halten wiederholt wie sonst');
  await p.keyboard.up('Enter');
  // eine andere losgelassene Taste hebt die Begrenzung nicht auf
  await p.focus('#eins'); await p.keyboard.down('Shift'); await halten(1); await p.keyboard.up('Shift'); await halten(2);
  assert.deepEqual(await stand(), [2, 3]);
  await p.keyboard.up('Enter');
  await p.focus('#text'); await halten(3); await p.keyboard.up('Enter');
  assert.equal(await p.locator('#text').inputValue(), '\n\n\n', 'Textfeld: Zeilen wie sonst');
  await p.close();
});

/** Die Vorlage hat keine Kopie der gemeinsamen Dateien: lib/common/ kommt aus diesem Repository. @param {import('playwright').Page} p */
const gemeinsam = (p) => p.route('**/vorlagen/app/lib/common/**', (r) => r.fulfill({ path: join(ROOT, new URL(r.request().url()).pathname.replace('/vorlagen/app/lib/common/', '')) }));

test('Quiz: die gehaltene Taste überspringt keine Rückmeldung, der Fokus geht nie verloren', async () => {
  const p = await b.newPage();
  await gemeinsam(p);
  const fokus = () => p.evaluate(() => document.activeElement?.id || document.activeElement?.className || document.activeElement?.tagName);
  const zaehler = () => p.locator('#zaehler').innerText();
  const halten = async () => { for (let i = 0; i < 4; i++) await p.keyboard.down('Enter'); await p.keyboard.up('Enter'); await p.waitForTimeout(50); };
  await p.goto(`${basis}vorlagen/app/quiz.html?entwurf`);
  await p.waitForSelector('#los:enabled');
  await p.focus('#los'); await halten();
  assert.equal(await fokus(), 'frage', 'gestartet: Fokus auf der Frage');
  const n = Number((await zaehler()).match(/von (\d+)/)?.[1]);
  for (let i = 1; i <= n; i++) {
    assert.match(await zaehler(), new RegExp(`^Frage ${i} `));
    await p.locator('.antwort').first().focus(); await halten();
    if (await p.locator('#pruefen').isVisible()) { await p.focus('#pruefen'); await halten(); } // Mehrfachauswahl
    assert.equal(await p.locator('#rueck').isVisible(), true, `Frage ${i}: Rückmeldung sichtbar`);
    assert.equal(await fokus(), 'weiter');
    await halten();
    assert.equal(await fokus(), i < n ? 'frage' : 'ergebnis', `nach Frage ${i}`);
  }
  await p.focus('#neu'); await halten();
  assert.equal(await fokus(), 'start-title', 'neues Quiz: Fokus auf der Überschrift');
  await halten();
  assert.equal(await p.locator('#start').isVisible(), true, 'nochmals Enter startet kein neues Quiz');
  await p.focus('#los'); await halten(); await p.focus('#abbrechen'); await halten();
  assert.equal(await fokus(), 'start-title', 'ohne Antwort beendet');
  // ohne Fokus: Enter der Seite geht weiter und setzt ihn auf die Frage
  await p.focus('#los'); await halten(); await p.locator('.antwort').first().click();
  await p.evaluate(() => /** @type {HTMLElement} */ (document.activeElement).blur()); await halten();
  assert.equal(await fokus(), n > 1 ? 'frage' : 'ergebnis');
  await p.close();
});

test('Erste Schritte: der Fokus geht nach jeder Handlung weiter (#182)', async () => {
  const p = await b.newPage();
  await gemeinsam(p);
  await p.goto(`${basis}vorlagen/app/index.html`);
  await p.waitForSelector('#intro [data-tun]');
  const nav = () => p.evaluate(() => /** @type {HTMLElement | null} */ (document.activeElement)?.dataset.nav);
  const n = Number((await p.locator('#intro .ablauf-fortschritt').innerText()).match(/von (\d+)/)?.[1]);
  assert.ok(n > 1);
  for (let i = 1; i <= n; i++) {
    await p.focus('#intro [data-tun]');
    for (let k = 0; k < 4; k++) await p.keyboard.down('Enter');
    await p.keyboard.up('Enter');
    assert.match(await p.locator('#intro .ablauf-fortschritt').innerText(), new RegExp(`^Schritt ${i} `), 'die gehaltene Taste überspringt nichts');
    assert.equal(await nav(), i < n ? 'weiter' : 'fertig', `nach der Handlung in Schritt ${i}`);
    await p.keyboard.press('Enter');
  }
  assert.equal(await p.locator('#intro').isVisible(), false);
  assert.equal(await p.evaluate(() => document.activeElement?.matches('#sec-experimente > summary')), true, 'fertig: Fokus auf „Experimente“');
  // mit Beobachtung geht er wie bisher dorthin
  await p.locator('#experimente [data-ablauf]').first().click();
  await p.locator('#experimente [data-antwort]').first().click();
  await p.locator('#experimente [data-tun]').click();
  assert.equal(await p.evaluate(() => document.activeElement?.className), 'ablauf-beobachtung');
  await p.close();
});

test('Umschalter der Tafeln: der Fokus geht auf den Knopf der neuen Tafel (#185)', async () => {
  const p = await b.newPage({ viewport: { width: 390, height: 800 } });
  await gemeinsam(p);
  await p.goto(`${basis}vorlagen/app/index.html#g=p2`);
  await p.waitForSelector('#info *', { state: 'attached' });
  const stand = () => p.evaluate(() => {
    const a = /** @type {HTMLElement} */ (document.activeElement);
    return { tafel: document.body.dataset.fig, fokus: a.closest('.figswitch') ? a.dataset.fig : a.id || a.tagName, sichtbar: a.getClientRects().length > 0, gedrueckt: a.getAttribute('aria-pressed') };
  });
  for (const [von, nach] of [['a', 'b'], ['b', 'a']]) {
    for (const taste of ['Enter', 'Space']) {
      await p.evaluate((f) => { document.querySelectorAll('.figswitch button').forEach((k) => { if (k instanceof HTMLElement && k.dataset.fig === f) k.click(); }); }, von);
      await p.locator(`.figswitch button[data-fig="${nach}"]:visible`).focus();
      await p.keyboard.press(taste);
      assert.deepEqual(await stand(), { tafel: nach, fokus: nach, sichtbar: true, gedrueckt: 'true' }, `${von} nach ${nach} mit ${taste}`);
    }
  }
  // Wählt die App die Tafel selbst, bleibt der Fokus, wo er ist
  await p.focus('#help-open');
  await p.evaluate(async (u) => { (await import(u)).tafelZeigen('b'); }, `${basis}vorlagen/app/lib/common/js/seite.js`);
  assert.deepEqual(await stand(), { tafel: 'b', fokus: 'help-open', sichtbar: true, gedrueckt: null });
  await p.close();
});

test('Quiz: „Quiz starten“ ist gesperrt, bis das Skript geladen ist (#187)', async () => {
  const p = await b.newPage();
  await gemeinsam(p);
  /** @type {() => void} */
  let weiter = () => {};
  const warten = new Promise((/** @type {(wert?: undefined) => void} */ ok) => { weiter = ok; });
  await p.route('**/vorlagen/app/js/quiz-kapitel.js', async (r) => { await warten; await r.continue(); });
  await p.goto(`${basis}vorlagen/app/quiz.html?entwurf`, { waitUntil: 'commit' });
  await p.waitForSelector('#los');
  await p.locator('#los').click({ force: true });
  await p.locator('input[name="anzahl"]').first().press('Enter'); // Eingabetaste im Formular schickt es auch nicht ab
  await p.waitForTimeout(200);
  assert.equal(new URL(p.url()).search, '?entwurf', 'das Formular wird nicht abgeschickt');
  assert.equal(await p.locator('#los').isDisabled(), true);
  weiter();
  await p.waitForSelector('#los:enabled');
  await p.locator('#los').click();
  assert.equal(await p.locator('#frage').isVisible(), true, 'danach startet das Quiz mit dem ersten Klick');
  await p.close();
});

test('Quiz: auch nach dem Neuladen in Firefox gesperrt, bis das Skript geladen ist (#187)', async (t) => {
  // Firefox merkt sich beim Neuladen den Zustand gesperrter Knöpfe, ausser mit autocomplete="off"
  const f = await firefox.launch().catch((e) => { t.skip(`Firefox startet nicht: ${String(e).split('\n')[0]}`); return null; });
  if (!f) return;
  try {
    const p = await f.newPage();
    await gemeinsam(p);
    await p.goto(`${basis}vorlagen/app/quiz.html?entwurf`);
    await p.waitForSelector('#los:enabled');
    /** @type {() => void} */
    let weiter = () => {};
    const warten = new Promise((/** @type {(wert?: undefined) => void} */ ok) => { weiter = ok; });
    await p.route('**/vorlagen/app/js/quiz-kapitel.js', async (r) => { await warten; await r.continue(); });
    // wie der Knopf „Neu laden“ (page.reload von Playwright stellt den Zustand nicht wieder her)
    await p.evaluate(() => { setTimeout(() => location.reload(), 50); });
    await p.waitForTimeout(1000);
    assert.equal(await p.locator('#los').isDisabled(), true);
    weiter();
    await p.waitForSelector('#los:enabled');
  } finally {
    await f.close();
  }
});
