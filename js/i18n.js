// 16 言語の文言。日本語・英語はこのファイル、ほかは js/lang/<コード>.js
// 言語は ?lang=<コード> → 保存した設定 → 端末の言語 の順で決める（どれにも当たらなければ英語）
import es from './lang/es.js?v=202612290904';
import pt from './lang/pt.js?v=202612290904';
import de from './lang/de.js?v=202612290904';
import fr from './lang/fr.js?v=202612290904';
import it from './lang/it.js?v=202612290904';
import ko from './lang/ko.js?v=202612290904';
import zh from './lang/zh.js?v=202612290904';
import id from './lang/id.js?v=202612290904';
import ru from './lang/ru.js?v=202612290904';
import vi from './lang/vi.js?v=202612290904';
import tr from './lang/tr.js?v=202612290904';
import th from './lang/th.js?v=202612290904';
import ar from './lang/ar.js?v=202612290904';
import my from './lang/my.js?v=202612290904';

// 言語の選択画面に並べる順と、その言語での名前
export const LANGS = [
  ['ja', '日本語'], ['en', 'English'], ['es', 'Español'], ['pt', 'Português'], ['de', 'Deutsch'],
  ['fr', 'Français'], ['it', 'Italiano'], ['ko', '한국어'], ['zh', '繁體中文'], ['id', 'Bahasa Indonesia'],
  ['ru', 'Русский'], ['vi', 'Tiếng Việt'], ['tr', 'Türkçe'], ['th', 'ไทย'], ['ar', 'العربية'], ['my', 'မြန်မာ'],
];
const CODES = LANGS.map((l) => l[0]);
// 漢字・かな・ハングルなど、単語の間に空白を入れない言語
export const CJK = ['ja', 'zh', 'ko'];

const DICT = {
  ja: {
    pageTitle: '空飛ぶ仏像',
    pageDesc: 'お金を吸い込め！仏の力で天まで昇れ！ 仏像が賽銭・小判・硬貨を吸い込み、そのエネルギーで天へ昇っていく3Dブラウザゲーム',
    catch: 'お金を吸い込め！<br>仏の力で天まで昇れ！',
    logo1: '空飛ぶ', logo2: '仏像',
    start: 'スタート', loading: '読み込み中 {p}%', finishing: '仕上げ中 {p}%',
    howBtn: '遊び方',
    soundOn: '♪ 音あり', soundOff: '× 音なし',
    bestTitle: '最高到達 {m}m',
    hudMax: '最高高度', hudBest: '👑 ベスト', hudAlt: '高度', hudRise: '上昇',
    pause: '一時停止',
    howTitle: '遊び方',
    howRules: [
      '<i>↔</i><span><b>左右に動かす</b></span>',
      '<i>🪙</i><span><b>硬貨を吸って昇る</b></span>',
      '<i>🐦</i><span>落ちてもカラスを<b>踏めば大ジャンプ</b>（3連続で大仏に）</span>',
      '<i>⬇</i><span><b>下に落ちたらアウト</b></span>',
    ],
    lgZeni: '<b>銅銭</b>　↑',
    lgKoban: '<b>小判</b>　↑↑',
    lgGori: '<b>御利益コイン</b>　↑↑↑',
    lgCrow: '<b>八咫烏</b>　踏むと大仏に変身',
    evo: '',
    storm: '<b>賽銭の嵐</b>で大仏に変身！',
    close: '閉じる',
    resAlt: '到達高度', resMoney: '獲得した賽銭',
    storeGet: 'ANDROID アプリ版', storeName: 'Google Play で入手', // @web-only
    templeBtn: 'お寺', templeTitle: 'お寺', walletLbl: 'お寺の財布', donate: '寄進する', built: '建立済み', inOrder: '順に建立', skinTitle: '仏像を選ぶ',
    bName: ['山門', '灯籠の参道', '本堂', '鐘楼', '五重塔', '大仏殿'],
    bEff: ['吸引範囲アップ・達磨を解放', 'お守り＋1（カラスに1回耐える）', '300mからスタート・白衣観音を解放', '硬貨の浮力アップ', '800mからスタート・吸引範囲アップ・不動明王を解放', 'お寺に入る賽銭1.5倍'],
    skins: ['仏像（進化する）', '達磨', '白衣観音', '不動明王'],
    toTemple: 'お寺へ +¥{a}（財布 ¥{w}）',
    share: '📷 記録をシェア', shareText: '空飛ぶ仏像で {m}m まで昇った！ 称号：{r}',
    again: 'もう一度遊ぶ', toTitle: 'タイトルに戻る', resume: '再開',
    fell: '墜落…', crowHit: 'カラスに激突…',
    newBest: '最高到達高度 更新！', rankLabel: '称号：{r}',
    reached: '到達：{s}', bestLine: '最高到達 <b>{m}m</b>',
    stage: '第{n}天 {name}',
    stages: ['地上の寺院', '山頂', '雲海', '天空', '極楽浄土'],
    forms: ['木造仏', '黒漆の仏像', '光背の仏像', '鎌倉の大仏', '黄金の大仏'],
    giant: '巨大大仏',
    ranks: ['煩悩まみれ', '修行僧', '天部', '明王', '菩薩', '如来'],
    privacy: 'プライバシーポリシー', privacyUrl: 'https://techgym.jp/privacy-policy/', adSettings: '広告の設定',
    reviveNote: '墜落した高さから、もう一度昇れます（1回だけ）', reviveWatch: '▶ 広告を見て復活する', reviveNext: 'つぎへ（{s}）', reviveLoading: '広告を読み込み中…', reviveFail: '広告を読み込めませんでした', revived: '復活 {n}回',
    noglTitle: 'WebGLが使えません', noglText: 'このゲームは3D表示（WebGL）に対応したブラウザで遊べます。',
  },
  en: {
    pageTitle: 'Flying Buddha',
    pageDesc: 'Suck up the coins and rise to heaven with the power of the Buddha! A 3D browser game where a flying Buddha statue absorbs offerings to climb ever higher.',
    catch: 'Suck up the coins!<br>Ride Buddha power to heaven!',
    logo1: 'FLYING', logo2: 'BUDDHA',
    start: 'START', loading: 'Loading {p}%', finishing: 'Finishing {p}%',
    howBtn: 'How to play',
    soundOn: '♪ Sound on', soundOff: '× Sound off',
    bestTitle: 'Best altitude {m}m',
    hudMax: 'Max', hudBest: '👑 Best', hudAlt: 'Alt.', hudRise: '↑',
    pause: 'Paused',
    howTitle: 'How to play',
    howRules: [
      '<i>↔</i><span><b>Move left / right</b></span>',
      '<i>🪙</i><span><b>Suck up coins to climb</b></span>',
      '<i>🐦</i><span>Falling? <b>Stomp a crow to bounce</b> (3 in a row = giant Buddha)</span>',
      '<i>⬇</i><span><b>Fall off the bottom = out</b></span>',
    ],
    lgZeni: '<b>Copper coin</b>　↑',
    lgKoban: '<b>Koban</b>　↑↑',
    lgGori: '<b>Blessing coin</b>　↑↑↑',
    lgCrow: '<b>Golden crow</b>　stomp to become a giant Buddha',
    evo: '',
    storm: 'A <b>coin storm</b> turns you into a giant Buddha!',
    close: 'Close',
    resAlt: 'Altitude reached', resMoney: 'Offerings collected',
    storeGet: 'ANDROID APP', storeName: 'Get it on Google Play', // @web-only
    templeBtn: 'Temple', templeTitle: 'Your Temple', walletLbl: 'Temple funds', donate: 'Donate', built: 'Built', inOrder: 'Build in order', skinTitle: 'Choose your statue',
    bName: ['Sanmon Gate', 'Lantern Path', 'Main Hall', 'Bell Tower', 'Five-story Pagoda', 'Great Buddha Hall'],
    bEff: ['Wider suction · unlocks Daruma', '+1 charm (survive one crow hit)', 'Start at 300m · unlocks White-robed Kannon', 'Stronger coin lift', 'Start at 800m · wider suction · unlocks Fudō Myōō', 'Offerings to the temple ×1.5'],
    skins: ['Buddha (evolves)', 'Daruma', 'White-robed Kannon', 'Fudō Myōō'],
    toTemple: 'To the temple +¥{a} (funds ¥{w})',
    share: '📷 Share my record', shareText: 'I climbed to {m}m in Flying Buddha! Title: {r}',
    again: 'Play again', toTitle: 'Back to title', resume: 'Resume',
    fell: 'You fell…', crowHit: 'Hit by a crow…',
    newBest: 'New best altitude!', rankLabel: 'Title: {r}',
    reached: 'Reached: {s}', bestLine: 'Best altitude <b>{m}m</b>',
    stage: 'Heaven {n} · {name}',
    stages: ['Temple Grounds', 'Mountain Peak', 'Sea of Clouds', 'High Heavens', 'Pure Land'],
    forms: ['Wooden Buddha', 'Black Lacquer Buddha', 'Grand Halo Buddha', 'Great Buddha of Kamakura', 'Golden Great Buddha'],
    giant: 'Giant Great Buddha',
    ranks: ['Worldly Soul', 'Novice Monk', 'Deva', 'Wisdom King', 'Bodhisattva', 'Tathāgata'],
    privacy: 'Privacy Policy', privacyUrl: 'https://techgym.jp/privacy-policy-en/', adSettings: 'Ad settings',
    reviveNote: 'Climb again from where you fell (once per game)', reviveWatch: '▶ Watch an ad to revive', reviveNext: 'Skip ({s})', reviveLoading: 'Loading ad…', reviveFail: 'The ad could not be loaded', revived: 'Revived {n}×',
    noglTitle: 'WebGL is not available', noglText: 'This game needs a browser that supports 3D graphics (WebGL).',
  },
  es, pt, de, fr, it, ko, zh, id, ru, vi, tr, th, ar, my,
};

// 端末の言語コード（ja-JP, pt-BR, zh-Hant-TW, in など）をこのゲームの言語に合わせる
function pick(code) {
  if (!code) return null;
  const c = code.toLowerCase().replace('_', '-');
  if (c === 'in' || c.startsWith('in-')) return 'id'; // 古い Android のインドネシア語
  const base = c.split('-')[0];
  return CODES.includes(base) ? base : null;
}
function detect() {
  const q = pick(new URLSearchParams(location.search).get('lang'));
  if (q) return q;
  try { const s = pick(localStorage.getItem('flyingBuddha3d.lang')); if (s) return s; } catch (e) { /* ignore */ }
  for (const l of navigator.languages || [navigator.language]) { const p = pick(l); if (p) return p; }
  return 'en';
}

export let lang = detect();

// 文字列を取り出す（{name} を差し込む）
export function t(key, vars = {}) {
  let v = DICT[lang][key];
  if (v == null) v = DICT[lang === 'ja' ? 'ja' : 'en'][key]; // 訳がなければ英語（日本語は日本語）
  if (v == null) v = DICT.ja[key];
  if (typeof v !== 'string') return v;
  return v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));
}

export function setLang(l) {
  if (!CODES.includes(l)) return;
  lang = l;
  try { localStorage.setItem('flyingBuddha3d.lang', l); } catch (e) { /* ignore */ }
  applyStatic();
}

// HTML の固定の文字を差し替える（data-i18n / data-i18n-html）
export function applyStatic() {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; // アラビア語は右から左
  document.title = t('pageTitle');
  const desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = t('pageDesc');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  const pl = document.getElementById('privacyLink'); if (pl) pl.href = lang === 'ja' ? DICT.ja.privacyUrl : DICT.en.privacyUrl;
  const lb = document.getElementById('langBtn'); if (lb) lb.textContent = '🌐 ' + LANGS.find((l) => l[0] === lang)[1];
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  const rules = document.getElementById('rules');
  if (rules) rules.innerHTML = t('howRules').map((r) => `<li>${r}</li>`).join('');
  for (const c of CODES) document.body.classList.toggle('lang-' + c, c === lang);
  document.body.classList.toggle('lang-latin', !CJK.includes(lang) && !['th', 'ar', 'my'].includes(lang)); // ロゴを横長の字幅で組む言語
}
