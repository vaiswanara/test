# వెర్షన్ & గిట్ చరిత్ర (`VERSION_LOG.md`)

> ఈ ఫైల్‌లో మన ప్రాజెక్ట్‌కు సంబంధించిన అన్ని **సేవ్ పాయింట్లు, డ్రాఫ్ట్ కలయికలు, మైల్‌స్టోన్‌లు, మరియు వెనక్కి వెళ్ళిన మార్పులు** ఎవరైనా సులభంగా అర్థం చేసుకునేలా సరళమైన తెలుగులో నమోదు చేయబడతాయి — **తాజా వివరాలు ఎప్పుడూ పైభాగంలో ఉంటాయి**.

### చర్యల సంక్షిప్త వివరణ (Quick Guide)
- **SAVE (`commit`)**: సరిగ్గా పనిచేస్తున్న మార్పులను ఒక కొత్త "సేవ్ పాయింట్" లాగా భద్రపరచడం.
- **COMBINE (`merge`)**: పరీక్షించి ఓకే చేసిన డ్రాఫ్ట్ కాపీ (`feature/...` లేదా `fix/...`) ని ప్రధాన కాపీ (`main`) లో కలపడం.
- **MILESTONE (`tag`)**: అంతా బాగుందని నిర్ధారించుకున్న తర్వాత ఒక స్థిరమైన వెర్షన్ నంబర్ (`v1.0.0` లాంటిది) ఇవ్వడం.
- **UNDO FILE (`restore`)**: ఇంకా సేవ్ చేయని ఫైల్ మార్పులను రద్దు చేసి, చివరి సేవ్ పాయింట్ స్థితికి తీసుకురావడం.
- **SAFE UNDO (`revert`)**: పాత చరిత్రను చెరిపివేయకుండా, మునుపటి సేవ్ పాయింట్‌ను రద్దు చేస్తూ కొత్త సేవ్ పాయింట్ సృష్టించడం.
- **ROLLBACK (`reset`)**: ప్రాజెక్ట్‌ను పాత సేవ్ పాయింట్ వద్దకు వెనక్కి తీసుకెళ్ళడం (యజమాని అనుమతితో మాత్రమే).

---

## 2026-12-21

### 12:12 IST — MILESTONE (`tag`): `v1.1.0` వెర్షన్ ట్యాగ్ & వెర్షన్ ఫైళ్ల సమన్వయం
- **బ్రాంచ్ / ఐడీ:** `main` (`v1.1.0`)
- **ఏం జరిగింది & ఎందుకు:** యజమాని అనుమతితో `package.json`, `apps/web/package.json`, మరియు `apps/web/app-version.json` లను `1.1.0` కు సమన్వయం చేసి సేవ్ చేశాము, మరియు `v1.1.0` స్థిరమైన వెర్షన్ ట్యాగ్‌ను సృష్టించి `main` + `v1.1.0` లను GitHub (`origin`) కు Push చేశాము.

### 12:07 IST — COMBINE (`merge`): `fix/whatsnew-mobile-overflow` ను `main` లోకి కలపడం
- **బ్రాంచ్ / ఐడీ:** `main` (`878f3c0`, `fix/whatsnew-mobile-overflow` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** మొబైల్ What's New మోడల్‌లో అడ్డంగా text overflow అయ్యే సమస్య సరిదిద్దును యజమాని ఆమోదించిన తర్వాత `main` లోకి Merge చేశాము (`fix/ios-print-preview` అంతకుముందే `main` లోకి merge అయింది).

### 12:05 IST — SAVE (`commit`): `Fix horizontal text overflow in What's New modal on mobile`
- **బ్రాంచ్ / ఐడీ:** `fix/whatsnew-mobile-overflow`
- **ఏం జరిగింది & ఎందుకు:** మొబైల్‌లో What's New మోడల్‌లోని `Improved` వంటి కార్డులలో పొడవైన పదాలు/ఫైల్ పేర్ల వల్ల CSS grid వెడల్పు దాటి అడ్డంగా scroll/overflow అవుతున్న సమస్యను `minmax(0, 1fr)`, `overflow-x: hidden`, మరియు `overflow-wrap: anywhere` తో సరిచేసి సేవ్ చేశాము.

### 11:57 IST — COMBINE (`merge`): `fix/ios-print-preview` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`e5b15df`, `fix/ios-print-preview` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** iOS Safari Print Preview లో text-size inflation వల్ల Panchanga, Dasha, Ashtakavarga, Footer పంక్తులు ఒకదానిపై ఒకటి పడే సమస్యను సరిచేసి, యజమాని ఆమోదంతో `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 11:49 IST — SAVE (`commit`): `Prevent iOS Safari text-size inflation and overlap in print preview`
- **బ్రాంచ్ / ఐడీ:** `fix/ios-print-preview`
- **ఏం జరిగింది & ఎందుకు:** iOS Safari లో Print Preview లోపల Panchanga, Dasha/Ashtakavarga శీర్షికలు, Footer text ను బ్రౌజర్ ఆటోమేటిక్‌గా పెద్దవి చేసి ఒకదానిపై ఒకటి పడేలా చేస్తోంది; `.print-page` పై `-webkit-text-size-adjust: 100%` మరియు Panchanga box పై `height: auto`, `line-height: 1.5` చేర్చి సేవ్ చేశాము.

### 10:46 IST — COMBINE (`merge`): `fix/print-crop` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`c464301`, `fix/print-crop` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** Native A4 Print (`@media print`) లో ఎడమ/కుడి అంచులు crop అయ్యే సమస్యను సరిచేసి, యజమాని ఆమోదించిన తర్వాత `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 10:42 IST — SAVE (`commit`): `Fix left/right edge cropping in native A4 print (@media print)`
- **బ్రాంచ్ / ఐడీ:** `fix/print-crop`
- **ఏం జరిగింది & ఎందుకు:** బ్రౌజర్ Print (`@media print`) లో `.print-doc-container` పై ఉన్న `min-width: 210mm` మరియు `.print-preview-viewport` padding వల్ల `190mm` A4 printable area దాటి ఇరువైపులా అంచులు కట్ అవుతున్నాయి; వాటిని `min-width: 0` మరియు `100%` కు మార్చి సేవ్ చేశాము.

### 10:37 IST — COMBINE (`merge`): `perf/pwa-precache` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`b8bf47e`, `perf/pwa-precache` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** PWA precache ను కేవలం App Shell + `JatakaPage` + `DailyPanchangaPage` కు పరిమితం చేయడం మరియు 100-entry runtime cache limit మార్పులను యజమాని పరీక్షించి ఆమోదించిన తర్వాత `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 10:30 IST — SAVE (`commit`): `Trim PWA precache to App Shell + core pages and add 100-entry runtime cache limit`
- **బ్రాంచ్ / ఐడీ:** `perf/pwa-precache`
- **ఏం జరిగింది & ఎందుకు:** `sw.js` precache నుండి `jsPDF`, `html2canvas`, `chakra.webp`, `lessons.json`, ఇతర lazy chunks ను తీసేసి కేవలం App Shell, `DailyPanchangaPage`, `JatakaPage`, మరియు core engine మాత్రమే precache అయ్యేలా మార్చాము; runtime cache కు 100 entries limit పెట్టి `serviceWorker.test.mjs` అప్‌డేట్ చేసి సేవ్ చేశాము.

### 10:24 IST — COMBINE (`merge`): `feature/url-navigation` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`78242c5`, `feature/url-navigation` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** URL query sync (`?page=`, `?tab=sandhya`), `popstate` (Back/Forward), మరియు dynamic `document.title` మార్పులను యజమాని పరీక్షించి ఆమోదించిన తర్వాత `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 10:22 IST — SAVE (`commit`): `Sync URL ?page= and ?tab=sandhya with pushState, popstate, and document.title`
- **బ్రాంచ్ / ఐడీ:** `feature/url-navigation`
- **ఏం జరిగింది & ఎందుకు:** `handleSelectPage` లో ఇతర query params చెడిపోకుండా `?page=` అప్‌డేట్ చేయడం, `popstate` ద్వారా Browser Back/Forward పనిచేసేలా చేయడం, `?page=panchanga&tab=sandhya` సపోర్ట్, మరియు `document.title` అప్‌డేట్ చేసి tests తో పరీక్షించి సేవ్ చేశాము.

### 10:17 IST — COMBINE (`merge`): `fix/tests-ci` ను `main` లోకి కలపడం
- **బ్రాంచ్ / ఐడీ:** `main` (`29205ef`, `fix/tests-ci` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** `esbuild` devDependency, అన్ని 22 web tests (`183/183`) ను `test` script & CI లో చేర్చడం, 4 పాత test assertions సరిదిద్దు, మరియు publish jobs తొలగింపులను యజమాని ఆమోదించిన తర్వాత `main` లోకి Merge చేశాము.

### 10:15 IST — SAVE (`commit`): `Sync package-lock.json for esbuild devDependency`
- **బ్రాంచ్ / ఐడీ:** `fix/tests-ci`
- **ఏం జరిగింది & ఎందుకు:** `apps/web/package.json` లో చేర్చిన `esbuild` devDependency తో `package-lock.json` సరిపోయేలా `npm install` నడిపి (`npm ci` కోసం) సేవ్ చేశాము.

### 10:12 IST — SAVE (`commit`): `Run all 22 web tests in test script and CI, add esbuild devDep, and remove publish jobs`
- **బ్రాంచ్ / ఐడీ:** `fix/tests-ci`
- **ఏం జరిగింది & ఎందుకు:** `esbuild` ను `devDependencies` లో చేర్చాము, పాతబడిన 4 tests (`customRuleParser`, `panchangaLessons`, `planetPlacementSearch`, `topicStrength`) ను సరిచేశాము, మొత్తం 22 tests ను `test` script & CI లో నడిపేలా మార్చాము, మరియు `ci.yml` నుండి `publish-crates`, `publish-jsr`, `publish-npm` jobs ను తొలగించి సేవ్ చేశాము.

### 10:00 IST — COMBINE (`merge`): `fix/ayanamsa-modes` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`e6939c4`, `fix/ayanamsa-modes` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** మొత్తం 8 Ayanamsa modes సపోర్ట్, Nakshatra/Yoga end times alignment, Muhurta `settings.ayanamsha`, మరియు Panchanga Details శీర్షికలో Location & Ayanamsha ప్రదర్శనలను యజమాని ఆమోదించిన తర్వాత `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 09:58 IST — SAVE (`commit`): `Display Location and Ayanamsha in Panchanga Details header`
- **బ్రాంచ్ / ఐడీ:** `fix/ayanamsa-modes`
- **ఏం జరిగింది & ఎందుకు:** Daily Panchanga లోని `Panchanga Details` శీర్షిక పక్కన చిన్న సాధారణ అక్షరాలతో ప్రస్తుత City మరియు Ayanamsha పేరు (`city.name · ayanamshaLabel`) కనిపించేలా చేసి సేవ్ చేశాము.

### 09:53 IST — SAVE (`commit`): `Compute Nakshatra and Yoga end times with selected Ayanamsha in panchangam.ts`
- **బ్రాంచ్ / ఐడీ:** `fix/ayanamsa-modes`
- **ఏం జరిగింది & ఎందుకు:** `panchangam.ts` alignment లో Nakshatra మరియు Yoga పేర్లతో పాటు `engine.nakshatra_end_time` మరియు `engine.yoga_end_time` ద్వారా ఆయా Ayanamsa లకు తగిన end times కూడా లెక్కించేలా చేసి, Yukteshwar end times Lahiri కంటే వేరుగా ఉన్నాయని test తో నిర్ధారించి సేవ్ చేశాము.

### 09:46 IST — SAVE (`commit`): `Support all 8 Ayanamsha modes in panchang/graha_yuddha and Muhurta modules`
- **బ్రాంచ్ / ఐడీ:** `fix/ayanamsa-modes`
- **ఏం జరిగింది & ఎందుకు:** `panchang.rs`, `graha_yuddha.rs` లలో `AyanamshaMode::from_i32` వాడి 8 modes (`0, 1, 2, 3, 5, 7, 8, 27`) సపోర్ట్ చేర్చాము, `panchangam.ts` లో prebuilt WASM కోసం alignment రక్షణ పెట్టాము, Muhurta modules లో `settings.ayanamsha` వాడేలా మార్చాము, మరియు Yukteshwar/Lahiri పరీక్షలు రాశాము.

### 09:40 IST — COMBINE (`merge`): `fix/local-sunrise-selection` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`ecb7495`, `fix/local-sunrise-selection` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** స్థానిక తేదీ ఆధారిత Sunrise/Sunset, Vaara, Hora, మరియు Daily Muhurats ఎంపిక సరిదిద్దులను యజమాని పరీక్షించి ఆమోదించిన తర్వాత `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 09:28 IST — SAVE (`commit`): `Align sunrise, sunset, Vaara, Hora, and daily muhurats to local calendar date`
- **బ్రాంచ్ / ఐడీ:** `fix/local-sunrise-selection`
- **ఏం జరిగింది & ఎందుకు:** `nityaKarma.ts` లోని `resolveLocalSolarEvent` పద్ధతిని shared helper (`localSolar.ts`) గా చేసి Daily Panchanga, Astro Clock, Hora, మరియు Muhurtha Scan లలో వాడాము. దీనివల్ల Singapore, Delhi (వేసవి), ఈశాన్య భారతదేశం వంటి ప్రాంతాల్లోనూ స్థానిక తేదీకి సరిపోయే sunrise/sunset తో పాటు Vaara, Rahu Kalam, Yamaganda, Gulika సరిగ్గా వస్తాయి (Bengaluru/Hyderabad ఫలితాలు ఏమీ మారవు).

### 09:09 IST — COMBINE (`merge`): `fix/security-and-data-protection` ను `main` లోకి కలపడం
- **బ్రాంచ్ / ఐడీ:** `main` (`9046180`, `fix/security-and-data-protection` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** భద్రత, `_headers`, CORS, Google Drive sync, Master Backup & Restore, మరియు profiles/cities validation మార్పులను యజమాని పరీక్షించి ఆమోదించిన తర్వాత `main` లోకి Merge చేశాము.

### 09:02 IST — SAVE (`commit`): `Surface exact Google Drive API error reason and message on 403/failures`
- **బ్రాంచ్ / ఐడీ:** `fix/security-and-data-protection`
- **ఏం జరిగింది & ఎందుకు:** Google Drive API నుండి `403` (లేదా ఇతర HTTP errors) వచ్చినప్పుడు ఖచ్చితమైన కారణం (`reason` మరియు `message`) UI లో కనిపించేలా `formatDriveHttpError()` చేర్చాము; అలాగే `insufficientPermissions` అయితే token క్లియర్ అయ్యేలా చేసి unit test తో పరీక్షించాము.

### 08:52 IST — SAVE (`commit`): `Persist Google Drive token and expiry in localStorage with 401 cleanup and tests`
- **బ్రాంచ్ / ఐడీ:** `fix/security-and-data-protection`
- **ఏం జరిగింది & ఎందుకు:** Google Drive token మరియు expiry ని మళ్లీ `localStorage` లో సేవ్ చేసి, గడువు లోపు యాప్ తెరిస్తే పాపప్ లేకుండా auto-sync అయ్యేలా, గడువు దాటితే `needs-reauth` చూపించి saved email hint తో reconnect అయ్యేలా, మరియు `401`/Disconnect వద్ద token క్లియర్ అయ్యేలా మార్చి unit tests తో పరీక్షించి సేవ్ చేశాము.

### 08:06 IST — SAVE (`commit`): `Fix CSP worker-src & bundled PDF worker, ejataka.pages.dev CORS domain, and full-key restore rollback`
- **బ్రాంచ్ / ఐడీ:** `fix/security-and-data-protection`
- **ఏం జరిగింది & ఎందుకు:** CSP లో `worker-src 'self' blob:` మరియు `PdfViewerModal.jsx` లో bundled worker వాడేలా మార్చాము, `fetch-profile.js` లో `ejataka.pages.dev` డొమైన్‌కు CORS సరిచేశాము, అలాగే Master Restore rollback లో అన్ని `localStorage` keys తో పాటు IndexedDB mirror కూడా సరిగ్గా పునరుద్ధరించబడేలా చేసి సేవ్ చేశాము.

### 07:55 IST — SAVE (`commit`): `Harden security headers, Drive token storage, backup/restore, and profile/city validation`
- **బ్రాంచ్ / ఐడీ:** `fix/security-and-data-protection`
- **ఏం జరిగింది & ఎందుకు:** `sandesh.php` తొలగింపు, `epata-admin.html` మరియు `.vs/` ను Git tracking నుండి వేరు చేయడం, `.gitignore` లో `*.key`/`*.pem`/backups చేర్చడం, Cloudflare `_headers` (CSP, HSTS, security headers), `fetch-profile.js` CORS పరిమితి, Google Drive token ను కేవలం RAM లోనే ఉంచడం, `masterBackup.ts` లో custom cities/categories & atomic restore validation, మరియు profiles/cities validation + unknown city warning లను జోడించి సేవ్ చేశాము.

## 2026-12-20

### 23:14 IST — COMBINE (`merge`): `fix/remove-daily-panchanga-time-input` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`fix/remove-daily-panchanga-time-input` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** Daily Panchanga నుండి Time బాక్స్ తొలగింపు మరియు Sankalpa ఆటో-సమయం అప్‌డేట్‌ను యజమాని ఆమోదించిన తర్వాత `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 23:08 IST — SAVE (`commit`): `Remove Time input from Daily Panchanga controls and auto-refresh Sankalpa time`
- **బ్రాంచ్ / ఐడీ:** `fix/remove-daily-panchanga-time-input`
- **ఏం జరిగింది & ఎందుకు:** Daily Panchanga లో సూర్యోదయ విలువలతో గందరగోళం కలగకుండా పైభాగంలోని Time బాక్స్‌ను తొలగించాము. అలాగే Sankalpa బటన్ నొక్కిన ప్రతిసారీ ప్రస్తుత సమయాన్ని ఆటోమేటిక్‌గా తీసుకుని Real-time సంకల్పం చూపించేలా మార్చి సేవ్ చేశాము.

### 22:46 IST — COMBINE (`merge`): `fix/sankalpa-realtime-panchanga` ను `main` లోకి కలపడం & GitHub Push
- **బ్రాంచ్ / ఐడీ:** `main` (`fix/sankalpa-realtime-panchanga` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** యజమాని Real-time Sankalpa పంచాంగం, సూర్యోదయ ఆధారిత వైదిక వారం, ఒకే రోజు మారే తదుపరి అంగాలు, మరియు మొబైల్/డెస్క్‌టాప్ Daily Panchanga UI మార్పులను పరీక్షించి ఆమోదించిన తర్వాత `main` లోకి Merge చేసి GitHub (`origin`) కు Push చేశాము.

### 22:45 IST — SAVE (`commit`): `Fix CSS specificity for desktop 2x2 Strength matrix`
- **బ్రాంచ్ / ఐడీ:** `fix/sankalpa-realtime-panchanga`
- **ఏం జరిగింది & ఎందుకు:** డెస్క్‌టాప్ వ్యూలో Strength కార్డులు ఒకే వరుసలో రాకుండా, పక్కపక్కనే 2x2 Matrix లో కనిపించేలా CSS specificity ని సరిచేసి సేవ్ చేశాము.

### 22:40 IST — SAVE (`commit`): `Increase Daily Panchanga text size uniformly (+20%) and add 2x2 desktop matrix`
- **బ్రాంచ్ / ఐడీ:** `fix/sankalpa-realtime-panchanga`
- **ఏం జరిగింది & ఎందుకు:** Daily Panchanga పేజీ అంతటా (సెక్షన్ హెడర్లు తప్ప) ఫాంట్ సైజును ఒకే విధంగా 20% (`1.06rem`) పెంచాము, మరియు డెస్క్‌టాప్ వ్యూలో Strength మరియు Inauspicious Times విభాగాలను 2x2 Matrix కార్డులుగా అమర్చి సేవ్ చేశాము.

### 22:36 IST — SAVE (`commit`): `Add mobile single-column and desktop matrix card views to Daily Panchanga`
- **బ్రాంచ్ / ఐడీ:** `fix/sankalpa-realtime-panchanga`
- **ఏం జరిగింది & ఎందుకు:** Daily Panchanga లో నక్షత్ర పాదం (`- 2`) తీసివేసి, మొబైల్‌లో శుభ్రమైన సింగిల్-కాలమ్ (లేబుల్ పైన, విలువలు క్రింద; Vaara/Sunrise/Sunset ఒకే లైన్‌లో) మరియు డెస్క్‌టాప్‌లో ప్రతి పంచాంగ అంశాన్ని అందమైన Matrix కార్డులుగా చూపించేలా మార్పులు చేసి సేవ్ చేశాము. Strength లో `Next stable ...` తేదీ కూడా ఒకే లైన్‌లో వచ్చేలా చేశాము.

### 22:30 IST — SAVE (`commit`): `Polish Daily Panchanga single-row controls and uniform layout`
- **బ్రాంచ్ / ఐడీ:** `fix/sankalpa-realtime-panchanga`
- **ఏం జరిగింది & ఎందుకు:** Daily Panchanga లో Date మరియు Time ఫీల్డ్స్, బటన్లు అన్నీ ఒకే వరుసలో (Center alignment తో) అందంగా కనిపించేలా చేశాము. అలాగే Panchanga Details లో అనవసర ఖాళీలను తగ్గించి, ప్రతి అంగం + ముగింపు సమయం ఒకే లైన్‌లో, వరుసల మధ్య సన్నని విభజన రేఖతో (separator) ప్రొఫెషనల్‌గా కనిపించేలా CSS ను మెరుగుపరిచాము.

### 22:22 IST — SAVE (`commit`): `Show same-day follow-up Tithi, Nakshatra, Yoga, Karana with end times in Daily Panchanga`
- **బ్రాంచ్ / ఐడీ:** `fix/sankalpa-realtime-panchanga`
- **ఏం జరిగింది & ఎందుకు:** Daily Panchanga లోని Panchanga Details విభాగంలో సూర్యోదయ తిథి, నక్షత్రం, యోగం, కరణం అదే రోజు మారితే, వాటి తరువాతి అంగాలను (ముగింపు సమయాలతో సహా) అదే వరుస alignment తో క్రింది లైన్‌లో చూపించేలా `computeSameDayTransitions` మరియు UI మార్పులను జతచేశాము.

### 22:15 IST — SAVE (`commit`): `Fix real-time Sankalpa Panchanga, Sunrise-based Vedic Vaara, and Daily Panchanga time display`
- **బ్రాంచ్ / ఐడీ:** `fix/sankalpa-realtime-panchanga`
- **ఏం జరిగింది & ఎందుకు:** Sankalpa Popup లో తిథి, పక్షం మరియు యోగం సూర్యోదయ సమయం కాకుండా ప్రస్తుత/ఎంచుకున్న సమయం (Real-time) ప్రకారం చూపించేలా సవరించాము. అలాగే వారం (Vaara) అర్ధరాత్రి 12 గంటలకు కాకుండా సూర్యోదయం ఆధారంగా మారేలా `computeVedicWeekday` చేర్చాము, మరియు Daily Panchanga లో తేదీతో పాటు సమయం (`time`) చూపించి మార్చుకునే వీలు కల్పించాము.

### 09:20 IST — COMBINE (`merge`): `feature/backup-script` ను `main` లోకి కలపడం
- **బ్రాంచ్ / ఐడీ:** `main` (`feature/backup-script` నుండి మెర్జ్)
- **ఏం జరిగింది & ఎందుకు:** యజమాని `backup.bat` (ఒకే క్లిక్ స్థానిక బ్యాకప్ మరియు కస్టమ్ ఫోల్డర్ ఎంపిక) ను పరీక్షించి ఆమోదించిన తర్వాత, `feature/backup-script` బ్రాంచ్‌ను సురక్షితంగా ప్రధాన `main` బ్రాంచ్‌లో కలిపాము.

### 09:17 IST — SAVE (`commit`): `Allow custom backup folder prompt in backup.bat`
- **బ్రాంచ్ / ఐడీ:** `feature/backup-script`
- **ఏం జరిగింది & ఎందుకు:** `backup.bat` రన్ చేసినప్పుడే కావాలంటే వేరే బ్యాకప్ ఫోల్డర్ పాత్ ఇచ్చేలా (లేదా Enter నొక్కితే డిఫాల్ట్ ఫోల్డర్‌లోనే సేవ్ అయ్యేలా) మార్పు చేసి సేవ్ చేశాము.

### 09:10 IST — SAVE (`commit`): `Add backup.bat for one-click local project backups`
- **బ్రాంచ్ / ఐడీ:** `feature/backup-script`
- **ఏం జరిగింది & ఎందుకు:** `.git` చరిత్రతో సహా పూర్తి ప్రాజెక్ట్‌ను ఒకే క్లిక్‌తో సురక్షితంగా బ్యాకప్ తీసుకోవడానికి `backup.bat` ఫైల్‌ను కొత్త బ్రాంచ్ `feature/backup-script` లో సృష్టించాము. అనవసరమైన పెద్ద cache ఫోల్డర్లను (`node_modules`, `target`, `dist`, `.vite`) వదిలేసి, మిగతా అన్ని ఫైళ్లను తేదీ-సమయంతో `e-Jataka-Backups` ఫోల్డర్‌లో సేవ్ చేసేలా రూపొందించాము.

### 09:04 IST — SAVE (`commit`): `Refine local-first AI agent and Git governance rules`
- **బ్రాంచ్ / ఐడీ:** `main`
- **ఏం జరిగింది & ఎందుకు:** `AGENTS.md` లో Main Branch రక్షణ, జ్యోతిషశాస్త్ర ప్రామాణికత పరిరక్షణ, Local-First విధానం, Version/Tag సమన్వయం, Backup & Data రక్షణ, Testing & QA నియమాలు, `VERSION_LOG.md` లో పునరావృత కమిట్‌ల నివారణ మరియు 9-పాయింట్ల తెలుగు నివేదిక నియమాలను చేర్చి స్థానికంగా సేవ్ చేశాము.

### 08:52 IST — SAVE (`commit`): `AGENTS.md` మరియు `VERSION_LOG.md` తెలుగు లిపిలోకి మార్పు
- **బ్రాంచ్ / ఐడీ:** `main`
- **ఏం జరిగింది & ఎందుకు:** ప్రాజెక్ట్ యజమానికి సులభంగా అర్థం కావడానికి `VERSION_LOG.md` ను పూర్తిగా తెలుగు లిపిలోకి మార్చాము. అలాగే ఏ AI ఏజెంట్ అయినా (Copilot, Codex, Antigravity మొదలైనవి) యజమానితో తెలుగు లిపిలోనే మాట్లాడాలని `AGENTS.md` లో నియమం చేర్చాము (`CHANGELOG.md` మరియు యాప్ కోడ్ మాత్రం ఇంగ్లీష్‌లోనే ఉంటాయి).

### 08:46 IST — SAVE (`commit`): `VERSION_LOG.md` ఏర్పాటు
- **బ్రాంచ్ / ఐడీ:** `main` (`6b53402`)
- **ఏం జరిగింది & ఎందుకు:** ప్రతి సేవ్ పాయింట్, మెర్జ్, ట్యాగ్ మరియు అన్‌డూ చర్యను సులభమైన భాషలో నమోదు చేయడానికి `VERSION_LOG.md` ఫైల్‌ను సృష్టించి, `AGENTS.md` లో Rule G ని చేర్చాము.

### 08:41 IST — MILESTONE (`tag`): `v1.0.0`
- **బ్రాంచ్ / ఐడీ:** `main` (`ecf6e24`)
- **ఏం జరిగింది & ఎందుకు:** పాత `v4.0` ట్యాగ్‌ను తొలగించి, `v1.0.0` తో శుభ్రమైన వెర్షనింగ్‌ను ప్రారంభించాము. `main` బ్రాంచ్ మరియు `v1.0.0` ట్యాగ్‌ను GitHub (`origin`) కు బ్యాకప్ (push) చేశాము.

### 08:38 IST — SAVE (`commit`): `AGENTS.md` ఏర్పాటు మరియు అనవసర ఫైళ్ళ తొలగింపు
- **బ్రాంచ్ / ఐడీ:** `main` (`ecf6e24`)
- **ఏం జరిగింది & ఎందుకు:** AI ఏజెంట్లు Git ను సురక్షితంగా వాడటానికి `AGENTS.md` ఫైల్‌ను సృష్టించాము, `CHANGELOG.md` ను అప్‌డేట్ చేశాము, మరియు అనవసరంగా ఉన్న `44d9a4b` ఫైల్‌ను తొలగించి ఫోల్డర్‌ను శుభ్రం చేశాము.
