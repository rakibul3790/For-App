// English / Bangla strings with instant switching.
const EN = {
  title: 'ORBIT VOYAGER', subtitle: 'Explore the Solar System',
  newLaunch: 'New Launch', continue: 'Continue', explorerLog: 'Explorer Log', settings: 'Settings', language: 'Language',
  graphics: 'Graphics', low: 'Low', medium: 'Medium', high: 'High', sound: 'Sound', music: 'Music', on: 'On', off: 'Off',
  fuel: 'Fuel', realistic: 'Realistic', unlimited: 'Unlimited', flag: 'Flag', flagBD: 'Bangladesh', flagOV: 'Orbit Voyager', close: 'Close',
  altitude: 'ALT', speed: 'SPD', vspeed: 'V/S', apoapsis: 'AP', periapsis: 'PE', orbit: 'ORB', surface: 'SRF', time: 'T+', gforce: 'G',
  deltaV: 'Δv', throttle: 'THR', stage: 'STAGE', warp: 'WARP', body: 'SOI', eta: 'ETA', inclination: 'INC', heat: 'HEAT',
  act_launch: 'LAUNCH', act_boosters: 'Boosters', act_core: 'Stage 1', act_les: 'Escape tower', act_fairing: 'Adapter', act_upper: 'Stage 2', act_lander: 'Lander', act_chutes: 'Parachute',
  autopilot: 'Autopilot', ap_launchOrbit: 'Launch to orbit', ap_launchOrbitD: 'Countdown, gravity turn and circular orbit',
  ap_takeoff: 'Take off to orbit', ap_takeoffD: 'Lift off and reach low orbit',
  ap_circ: 'Circularize', ap_circD: 'Make the orbit circular at the next apsis', ap_goto: 'Travel to…', ap_gotoD: 'Plan and fly a transfer to another world',
  ap_land: 'Land here', ap_landD: 'Deorbit and land with the lander', ap_home: 'Return to Earth', ap_homeD: 'Fly home and land with the capsule',
  ap_cancel: 'Cancel autopilot', ap_off: 'Manual control',
  ap_ascent: 'Ascending to orbit', ap_depart: 'Departure burn', ap_cruise: 'Cruising', ap_capture: 'Orbit insertion', ap_landmsg: 'Landing',
  ap_planned: 'Trajectory to {to} planned · Δv {dv} m/s', ap_orbit_reached: 'Orbit reached!', ap_arrived: 'Arrived in orbit', ap_landed: 'Touchdown!',
  ap_no_fuel: 'Out of fuel!', ap_fail: 'No trajectory found', ap_need_orbit: 'Need a stable orbit first', ap_cant_land: 'Cannot land on a gas giant', ap_done: 'Done',
  pickTarget: 'Choose destination', travelTime: 'Travel', needDv: 'Needs about', available: 'Available', days: 'd', hours: 'h',
  liftoff: 'LIFTOFF!', soiIn: 'Entering {body}', soiOut: 'Leaving {body}', crash: 'Vehicle destroyed', landedOn: 'Landed on {body}', splash: 'Splashdown!',
  sep: 'Separation: {part}', chutesOut: 'Parachutes deployed', maxq: 'Max-Q',
  eva: 'EVA', board: 'Board', plantFlag: 'Plant flag', sample: 'Collect sample', jump: 'Jump', flagPlanted: 'Flag planted on {body}!', sampleGot: 'Sample collected ({n})',
  map: 'Map', camera: 'Camera', cam_chase: 'Chase', cam_free: 'Orbit', cam_onboard: 'Onboard', focus: 'Focus', setTarget: 'Fly here',
  paused: 'Paused', resume: 'Resume', revert: 'Revert to launch', mainMenu: 'Main menu',
  visited: 'Visited', orbited: 'Orbit', landed: 'Landed', flags: 'Flags', samples: 'Samples', notYet: 'Not yet',
  sas_hold: 'Hold', sas_pro: 'Prograde', sas_retro: 'Retrograde', sas_up: 'Radial out', sas_down: 'Radial in', sas_off: 'Free',
  tipLook: 'Drag to look around · pinch to zoom', tipLaunch: 'Press LAUNCH or use Autopilot', loading: 'Preparing launch site…',
  failed: 'Mission failed', tryAgain: 'Try again', cut: 'Cut', full: 'Full',
  sun: 'Sun', mercury: 'Mercury', venus: 'Venus', earth: 'Earth', moon: 'Moon', mars: 'Mars', jupiter: 'Jupiter', europa: 'Europa', saturn: 'Saturn', titan: 'Titan', uranus: 'Uranus', neptune: 'Neptune',
  km: 'km', m: 'm', ms: 'm/s', Mm: 'Mm', Gm: 'Gm', t: 't',
  orbitAround: 'Orbiting {body}', landedAt: 'On {body}', flyingAt: 'Flying over {body}',
  record: 'Recording length', secs: 'sec',
};

const BN = {
  title: 'অরবিট ভয়েজার', subtitle: 'সৌরজগৎ ঘুরে দেখো',
  newLaunch: 'নতুন উৎক্ষেপণ', continue: 'চালিয়ে যাও', explorerLog: 'অভিযান লগ', settings: 'সেটিংস', language: 'ভাষা',
  graphics: 'গ্রাফিক্স', low: 'কম', medium: 'মাঝারি', high: 'উচ্চ', sound: 'সাউন্ড', music: 'মিউজিক', on: 'চালু', off: 'বন্ধ',
  fuel: 'জ্বালানি', realistic: 'বাস্তবসম্মত', unlimited: 'অসীম', flag: 'পতাকা', flagBD: 'বাংলাদেশ', flagOV: 'অরবিট ভয়েজার', close: 'বন্ধ করো',
  altitude: 'উচ্চতা', speed: 'গতি', vspeed: 'উল্লম্ব', apoapsis: 'সর্বোচ্চ', periapsis: 'সর্বনিম্ন', orbit: 'কক্ষপথ', surface: 'ভূমি', time: 'সময়', gforce: 'G',
  deltaV: 'Δv', throttle: 'থ্রটল', stage: 'স্টেজ', warp: 'সময় দ্রুত', body: 'অবস্থান', eta: 'বাকি', inclination: 'ঢাল', heat: 'তাপ',
  act_launch: 'উৎক্ষেপণ', act_boosters: 'বুস্টার', act_core: 'স্টেজ ১', act_les: 'এস্কেপ টাওয়ার', act_fairing: 'অ্যাডাপ্টার', act_upper: 'স্টেজ ২', act_lander: 'ল্যান্ডার', act_chutes: 'প্যারাস্যুট',
  autopilot: 'অটোপাইলট', ap_launchOrbit: 'কক্ষপথে উৎক্ষেপণ', ap_launchOrbitD: 'কাউন্টডাউন, বাঁক নেওয়া ও বৃত্তাকার কক্ষপথ',
  ap_takeoff: 'উড়ে কক্ষপথে যাও', ap_takeoffD: 'ভূমি ছেড়ে নিচু কক্ষপথে পৌঁছাও',
  ap_circ: 'কক্ষপথ গোল করো', ap_circD: 'পরের সর্বোচ্চ/সর্বনিম্ন বিন্দুতে কক্ষপথ বৃত্তাকার করো', ap_goto: 'অন্য গ্রহে যাও…', ap_gotoD: 'যাত্রাপথ হিসাব করে অন্য গ্রহে উড়ে যাও',
  ap_land: 'এখানে নামো', ap_landD: 'কক্ষপথ ছেড়ে ল্যান্ডার দিয়ে অবতরণ', ap_home: 'পৃথিবীতে ফেরো', ap_homeD: 'বাড়ি ফিরে ক্যাপসুল দিয়ে নামো',
  ap_cancel: 'অটোপাইলট বন্ধ', ap_off: 'নিজে চালাও',
  ap_ascent: 'কক্ষপথের দিকে উঠছে', ap_depart: 'যাত্রা শুরুর ইঞ্জিন চলছে', ap_cruise: 'মহাকাশে যাত্রা চলছে', ap_capture: 'কক্ষপথে প্রবেশ', ap_landmsg: 'অবতরণ চলছে',
  ap_planned: '{to}-এর পথ তৈরি · Δv {dv} মি/সে', ap_orbit_reached: 'কক্ষপথে পৌঁছেছে!', ap_arrived: 'গন্তব্যের কক্ষপথে পৌঁছেছে', ap_landed: 'নিরাপদে অবতরণ!',
  ap_no_fuel: 'জ্বালানি শেষ!', ap_fail: 'কোনো পথ পাওয়া যায়নি', ap_need_orbit: 'আগে স্থির কক্ষপথ দরকার', ap_cant_land: 'গ্যাসীয় গ্রহে নামা যায় না', ap_done: 'সম্পন্ন',
  pickTarget: 'গন্তব্য বেছে নাও', travelTime: 'যাত্রা', needDv: 'প্রয়োজন প্রায়', available: 'আছে', days: 'দিন', hours: 'ঘ',
  liftoff: 'উৎক্ষেপণ!', soiIn: '{body}-এর মহাকর্ষে প্রবেশ', soiOut: '{body} ছেড়ে যাচ্ছে', crash: 'যান ধ্বংস হয়েছে', landedOn: '{body}-এ অবতরণ', splash: 'সাগরে অবতরণ!',
  sep: 'বিচ্ছিন্ন: {part}', chutesOut: 'প্যারাস্যুট খুলেছে', maxq: 'সর্বোচ্চ চাপ',
  eva: 'বাইরে যাও', board: 'যানে ওঠো', plantFlag: 'পতাকা গাড়ো', sample: 'নমুনা নাও', jump: 'লাফ', flagPlanted: '{body}-এ পতাকা গাড়া হলো!', sampleGot: 'নমুনা সংগ্রহ ({n})',
  map: 'ম্যাপ', camera: 'ক্যামেরা', cam_chase: 'পেছন থেকে', cam_free: 'চারপাশ', cam_onboard: 'যানের গায়ে', focus: 'ফোকাস', setTarget: 'এখানে যাও',
  paused: 'বিরতি', resume: 'চালিয়ে যাও', revert: 'আবার উৎক্ষেপণ', mainMenu: 'মূল মেনু',
  visited: 'গিয়েছি', orbited: 'কক্ষপথ', landed: 'অবতরণ', flags: 'পতাকা', samples: 'নমুনা', notYet: 'এখনো না',
  sas_hold: 'স্থির', sas_pro: 'সামনে', sas_retro: 'পেছনে', sas_up: 'উপরে', sas_down: 'নিচে', sas_off: 'মুক্ত',
  tipLook: 'আঙুল টেনে চারপাশ দেখো · দুই আঙুলে জুম', tipLaunch: 'উৎক্ষেপণ চাপো অথবা অটোপাইলট ব্যবহার করো', loading: 'উৎক্ষেপণ কেন্দ্র প্রস্তুত হচ্ছে…',
  failed: 'অভিযান ব্যর্থ', tryAgain: 'আবার চেষ্টা', cut: 'বন্ধ', full: 'পূর্ণ',
  sun: 'সূর্য', mercury: 'বুধ', venus: 'শুক্র', earth: 'পৃথিবী', moon: 'চাঁদ', mars: 'মঙ্গল', jupiter: 'বৃহস্পতি', europa: 'ইউরোপা', saturn: 'শনি', titan: 'টাইটান', uranus: 'ইউরেনাস', neptune: 'নেপচুন',
  km: 'কিমি', m: 'মি', ms: 'মি/সে', Mm: 'মেগামি', Gm: 'গিগামি', t: 'টন',
  orbitAround: '{body}-এর কক্ষপথে', landedAt: '{body}-এর মাটিতে', flyingAt: '{body}-এর উপর দিয়ে',
  record: 'রেকর্ড দৈর্ঘ্য', secs: 'সেকেন্ড',
};

const DICT = { en: EN, bn: BN };
let lang = 'en';
try { lang = localStorage.getItem('ov_lang') || 'en'; } catch (e) { /* storage unavailable */ }
const listeners = [];

export function getLang() { return lang; }
export function setLang(l) {
  lang = l;
  try { localStorage.setItem('ov_lang', l); } catch (e) { /* ignore */ }
  document.documentElement.lang = l;
  document.body.classList.toggle('bn', l === 'bn');
  for (const f of listeners) f(l);
}
export function onLang(f) { listeners.push(f); }

const BD = '০১২৩৪৫৬৭৮৯';
export function digits(s) { return lang === 'bn' ? String(s).replace(/[0-9]/g, (d) => BD[d]) : String(s); }

export function t(key, vars) {
  let s = (DICT[lang] && DICT[lang][key]) || EN[key] || key;
  if (vars) for (const k in vars) {
    let v = vars[k];
    if (k === 'body' || k === 'to' || k === 'part') v = t(v);
    s = s.replace(`{${k}}`, typeof v === 'number' ? digits(v) : v);
  }
  return s;
}

// apply translations to elements with data-i18n
export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
}
