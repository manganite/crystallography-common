// Gehaltene Eingabetaste im Browser (js/seite.js, eingabetasteBegrenzen; Leitfaden Abschn. 5.4): Geht der Fokus während
// des Haltens weiter, löst die Wiederholung das neue Element nicht aus. Lokal: node --test tests/browser/*.test.mjs.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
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
