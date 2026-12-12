// ==UserScript==
// @name         qxSig v7.33.0 COMPLET - SNIPER -DZ 3D/4K UHD + ALIEN + SPIDER + FORMES + TIR DE SNIPER (son + balle) + Toutes les cases + Synchro période + Horloge Quotex + Martingale x2 + Surveillance prix + Mobile (démo)
// @namespace    qxsig
// @version      7.33.0
// @description  SNIPER -DZ v7.2.1 : PAIRE AUTO (meilleur pourcentage), thèmes ALIEN et SPIDER, formes du panneau (carré, hexa, coupé, arrondi, griffes) ; tir de sniper (son + balle) ; toutes les cases du panneau ; horodatage Quotex, surveillance des prix, martingale x2, Telegram, auto-exec CALL/PUT (démo uniquement)
// @match        https://quotex.com/*
// @match        https://*.quotex.com/*
// @match        https://qxbroker.com/*
// @match        https://*.qxbroker.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

/*
  qxSig v7.2.1 [SNIPER -DZ + ALIEN + SPIDER + FORMES + TIR + TOUTES LES CASES] - Violentmonkey / Tampermonkey
  Commandes (console) : __qxSig.setTelegram('BOT_TOKEN','CHAT_ID')  __qxSig.tgTest()  __qxSig.tgToggle(true/false)
    --- v7.33.0 : PANNEAU « PREMIER SIGNAL » : cadre déplaçable (✕ pour fermer, bouton 1ER SIGNAL dans les commandes) qui garde le tout premier signal généré de la session — heure, paire, direction CALL/PUT, TF / exp, prix d'entrée, confiance, nombre de stratégies, mode (exécuté / suivi visuel / manuel) et RÉSULTAT WIN / LOSS / ÉGALITÉ calculé à l'expiration (prix de sortie) : __qxSig.firstPanel(true/false)  firstInfo()  firstReset() ---
    --- v7.32.0 : FIABILITÉ RENFORCÉE : exécution forcée OFF par défaut (les filtres tendance / fiabilité calibrée / confiance / jauge de risque s'appliquent de nouveau) ; confirmation plus stricte (4 stratégies d'accord, écart ≥ 3, ≥ 3 familles, tendance stricte score ≥ 50, confiance ≥ 65/100, fiabilité calibrée ≥ 55 %, flux ≥ 58 %) ; PAUSE AUTOMATIQUE après 3 pertes consécutives (5 min) : __qxSig.setForce(true) pour revenir à l'ancien mode  precInfo()  setPrec(true, 3, 300)  setStrict(3|4|5) ---
    --- v7.31.0 : TF 5 SECONDES + EXPIRATION 5 SECONDES (boutons 5S dans les barres TF et EXP, TF 5 s => exp 5 s en auto, synchro terminal 00:05) + 8 NOUVELLES STRATÉGIES ULTRA-COURTES S71-S78 (RSI(2) 20/80, stochastique rapide, Bollinger 5/2,5, pullback EMA20, cassure de compression, 1re inversion après pic, RSI(7) 85/15, momentum 3 bougies, filtre ATR) + AFFICHAGE ADAPTÉ (barres TF/EXP qui s'ajustent à la largeur, mobile/tactile) : __qxSig.setTF(5)  setExp('5s')  syncExp('5s')  fastInfo() ---
    --- v7.30.0 : FLUX ACHETEURS / VENDEURS : chaque bougie (fermées + en formation) est lue tick par tick (nombre de hausses / baisses + amplitude) avec repli sur la forme OHLC ; pourcentage et nombre d'acheteurs/vendeurs affichés dans le panneau ; ALGO FIABLE : un signal est refusé si le flux est opposé (même en exécution forcée), la confiance intègre le flux et un contrôle sur l'historique de la paire indique si le flux prédit réellement la bougie suivante : __qxSig.flowNow()  flowInfo()  setFlowGate(true/false)  setFlowN(8)  setFlowMin(55) ---
    --- v7.27.0 : AUCUN ORDRE CONTRE LA TENDANCE (même en exécution forcée) : un signal à l'opposé de la tendance (bougies fermées, bougie en formation ou tendance supérieure) est refusé ; tendance non évaluable ou peu claire = toujours exécuté en mode forcé : __qxSig.setCt(true) pour ré-autoriser la contre-tendance ---
    --- v7.26.0 : DÉTECTION AUTOMATIQUE DE TOUS LES BOUTONS DU TERMINAL : ACHAT (CALL), VENTE (PUT), EXP (durée), TF (période), PAIRE, MISE, HORLOGE — inspection au démarrage puis toutes les 2 min, contre-vérifications rapides (5-8 s) tant qu'un élément manque, redétection des sélecteurs périmés, tableau complet avec la commande de réparation pour chaque élément manquant : __qxSig.detectAll() ---
    --- v7.25.0 : ADAPTÉ À L'INTERFACE QUOTEX (captures) : TF = bouton déclencheur « 5m » qui ouvre la grille 5s…1d (la période en cours est grisée) ; EXP = panneau « Temps » 00:01:00 avec boutons − / + et préréglages 00:05…04:00:00 cliqués directement ; lecture du TF du terminal par le déclencheur : __qxSig.panelInfo() ---
    --- v7.24.0 : LE PANNEAU COMMANDE LE TERMINAL : le TF et l'EXP choisis dans le panneau sont appliqués au terminal Quotex (clic automatique sur le bouton de période du graphique et sur la durée), puis réimposés toutes les 3 s si vous les changez dans Quotex (3 essais max par valeur) ; le suivi inverse (terminal → panneau) est coupé par défaut : __qxSig.panelInfo()  setPanelMaster(true/false)  applyTF(300)  [TF « auto » = le terminal commande le TF] ---
    --- v7.23.0 : SUIVI AUTOMATIQUE DU TERMINAL : la période EXP suit la durée affichée dans Quotex (1 s de latence), le TF suit le graphique, l'inspection de la plateforme passe à 2 min (30 min avant), ré-inspection immédiate si le bouton ou la durée est introuvable ou si un clic échoue ; les sélecteurs périmés sont redétectés : __qxSig.followInfo()  setFollow(true/false)  inspectNow() ---
    --- v7.22.0 : EXÉCUTION FORCÉE (S.force = ON par défaut) : tout consensus confirmé (votes + écart + familles) est exécuté tel quel : plus de filtre de tendance, de fiabilité calibrée, de score de confiance ni de jauge de risque (ils restent affichés à titre indicatif) ; démo uniquement, une seule transaction à la fois : __qxSig.setForce(true/false)  forceInfo() ---
    --- v7.21.0 : CONTRE-TENDANCE À ÉGALITÉ : même seuil que les autres ordres (50/100), plus aucun point supplémentaire exigé ; pour tout exécuter sans filtre de confiance : __qxSig.setDeepMin(0) ou deepToggle(false) ---
    --- v7.20.0 : 10 NOUVELLES STRATÉGIES DE CONFLUENCE (S61-S70 : pullback EMA+RSI, cassure Donchian+ADX, rebond RSI + bougie, MACD+EMA50, Supertrend, squeeze Bollinger, rejet de mèche, stochastique filtré, ADX/DI, confluence 4 indicateurs) ; elles pèsent dans le score de confiance ; EXÉCUTION IMMÉDIATE dès la confirmation (attente du pic OFF par défaut) : __qxSig.strongInfo()  setDeepBest(true/false) ---
    --- v7.19.0 : EXÉCUTION dès 50 % de fiabilité (consensus ≥ 50 %, confiance ≥ 50/100) + ORDRES CONTRE-TENDANCE AUTORISÉS (exigent +15 points de confiance, soit 65/100, avec bonus si le prix est étiré = retour à la moyenne) : __qxSig.setCt(true/false)  setCtExtra(15)  setDeepMin(50)  setCalGate(0.5) ---
    --- v7.18.0 : ANALYSE PROFONDE + SCORE DE CONFIANCE 0-100 : chaque signal est noté (votes, familles, tendance + tendance supérieure, fiabilité calibrée, régime ADX, indicateurs, étirement, série de pertes) ; l'EXEC auto ne part que si score ≥ seuil (70 par défaut, en direct : le signal attend d'atteindre le seuil dans la bougie) : __qxSig.deepNow()  deepInfo()  deepToggle(true/false)  setDeepMin(70)  setDeepBest(true/false) ---
    --- v7.17.0 : ACTUALISATION AUTO toutes les 15 MIN (stratégies + calibrage) + RÉSULTAT WIN / LOSS / TIE envoyé au panneau latéral SIGNAUX, affiché en grand puis il DISPARAÎT tout seul : __qxSig.setResultMs(6000)  resultToggle(true/false)  resultTest('WIN'|'LOSS')  setRefresh(900) ---
    --- v7.16.0 : INSPECTEUR DE PLATEFORME toutes les 30 min (boutons CALL/PUT, mise, durée, horloge, paire, démo/réel, inventaire de tous les boutons) + comparaison avec l'inspection précédente + auto-correction des sélecteurs + pause de l'EXEC auto si le terminal est incohérent + INTERCEPTION PASSIVE de tous les clics de boutons : __qxSig.inspectNow()  inspectInfo()  inspectChanges()  inspectToggle(true/false)  setInspectEvery(1800)  inspGuard(true/false)  inspHeal(true/false)  inspTg(true/false)  btnLog(30)  btnStats()  interceptToggle(true/false) ---
    --- v7.15.0 : ACTIVATION DIRECTE de la 1ère / meilleure paire : lecture de la liste « choisissez la paire de devises » (nom | variation | 1+ min | 5+ min), clic sur le NOM de la ligne (jamais l'étoile), plusieurs cibles + vérification ; désactiver : __qxSig.bpNoDirect = true ---
    --- v7.14.0 : PAIRE AUTO CORRIGÉE + FORCÉE : bouton ⚡ FORCER (panneau SIGNAUX) = __qxSig.forceBest() ; lignes de la liste détectées même si le menu est dans le bouton ou si nom+% sont dans le même élément ; transactions périmées ne bloquent plus ; plus de blocage « page non démo » ; clic forcé accepté si la liste se referme (recontrôle 25 s) ; nouvel essai toutes les 30 s ; scan bloqué libéré après 45 s ---
    --- v7.13.0 : BOUTON « CLIC AUTO PAIRE : ON/OFF » dans le panneau SIGNAUX parallèle : active / désactive le clic automatique qui sélectionne la PREMIÈRE paire du meilleur gain (état mémorisé, statut en direct) : __qxSig.bestPayToggle(true/false) ---
    --- v7.12.0 : ZÉRO CONTRE-TENDANCE + UNE SEULE TRANSACTION À LA FOIS : (1) barrière de tendance juste avant l'ordre (bougies fermées ET bougie en formation, tendance supérieure, tendance non évaluable = blocage) ; (2) verrou global : aucun nouvel ordre tant qu'une transaction est en cours d'envoi, ouverte ou en attente de résultat (pas de doublon, toutes paires confondues) : __qxSig.setNoCounter(true/false)  setOneAtATime(true/false)  busyInfo()  releaseLock() ---
    --- v7.11.0 : EXPIRATION 15 SECONDES ajoutée (bouton 15S dans la barre EXP) : __qxSig.setExp('15s')  syncExp('15s')  setStratExp(id,'15s') ---
    --- v7.10.0 : EXÉCUTION IMMÉDIATE : dès qu'un signal est CONFIRMÉ (même chaîne de filtres), l'ordre part tout de suite, sans attendre l'ouverture « 00 pile » : __qxSig.setInstant(true/false)  setInstantHold(0)  setInstantMinSec(0)  instantInfo() ---
    --- v7.9.0 : PAIRE AUTO : si la liste n'est pas lue ou si le clic échoue → clic FORCÉ sur la PREMIÈRE paire de la liste (secours) ; apprentissage guidé du bouton si introuvable : __qxSig.firstPair()  bestPayNow() ---
    --- v7.8.0 : PAIRE AUTO corrigée : gains inspectés toutes les 2 min (setBestPayEvery(120)), nouvelle tentative après 30 s en cas d'erreur, état réel dans le HUD (✔ / erreur / compte à rebours), plus de clic inutile si la meilleure paire est déjà affichée : __qxSig.bestPayInfo() ---
    --- v7.7.0 : bouton ⟳ RESTART dans le panneau latéral SIGNAUX/INFO : __qxSig.restart()  (restart(true) = remise à zéro totale : ticks, historique, transactions) ---
    --- v7.6.0 : FICHIER COMPLET (v6.9.6 intégralement contenue dans cette version) + BILAN D'ANALYSE COMPLET : __qxSig.fullAnalysis() ---
    --- v7.5.0 : SUIVI LIVE DE LA BOUGIE DU TERMINAL : stratégies + indicateurs recalculés à chaque mouvement du prix : __qxSig.liveInfo()  liveToggle(true/false)  setLiveMs(250) ---
    --- v7.4.7 : SIGNAUX CONFIRMÉS = DANS LE SENS DE LA TENDANCE (score EMA/pente/ADX/MACD + tendance supérieure x5) : __qxSig.trendNow()  setTrendMode('strict'|'souple')  setTrendMin(40)  setTrendExt(3) ---
    --- v7.4.6 : CALIBRAGE de la paire corrigé (calibrage par paire, tolérant aux erreurs, raison affichée) : __qxSig.calDiag()  calNow()  ---
    --- v7.4.5 : REPÉRAGE DE LA PAIRE corrigé : __qxSig.pairInfo() (diagnostic)  pairAlias('XAUUSD','Gold')
    --- v7.4.4 : SIGNAUX CALL(UP)/PUT en surbrillance volumineuse dans le panneau latéral + à chaque confirmation une FLÈCHE se trace, le mot s'écrit, puis le signal part au milieu du panneau en grand : __qxSig.sig2Test('CALL'|'PUT')  setSig2BigMs(6000) ---
    --- v7.4.3 : le panneau latéral reste COMPLET (hauteur = contenu entier) même quand le panneau principal est réduit ; il ne se réduit plus avec lui ---
    --- v7.4.2 : la case INFO rejoint le panneau SIGNAUX parallèle (même écriture cybernétique, tout en haut du panneau) ---
    --- v7.4.1 : panneau SIGNAUX 100 % transparent par défaut : __qxSig.setSig2Opacity(0)  (0 = transparent total … 1 = opaque ; ex. 0.35) ---
    --- v7.4.0 : PANNEAU SIGNAUX PARALLÈLE (glisse hors de derrière le panneau principal, écriture cybernétique) : __qxSig.sig2(true/false)  sig2Toggle()  — bouton « SIGNAUX ⇢ PANNEAU » dans la barre VUE ---
    --- v7.3.0 : CONFIRMATION RENFORCÉE : minimum 3 stratégies d'accord + écart ≥ 2 contre l'avis opposé + ≥ 2 familles différentes + filtre de tendance (ADX / EMA / RSI / MACD) + fiabilité calibrée ≥ 55 % ---
    __qxSig.setMinVotes(3)  setMinMargin(2)  setMinFamilies(2)  trendGuardToggle(true/false)  confInfo()
    --- v7.2.1 : S55-S60 (arbre de décision, portes logiques, attention, LSTM simplifié, Bollinger+MM, volatilité VIX) + JAUGE DE RISQUE : setRiskGauge(85) bloque l'EXEC auto au-delà de 85 % ---
    --- v7.1.0 : S47-S54 (bots Momentum, Mean Reversion, Breakout, Scalping, Swing, Arbitrage stat., News, Options Flow) + setRiskGuard(true,5) ---
    --- v7.2.1 : PAIRE AUTO = 1ère paire au pourcentage (payout) le plus élevé, clic forcé ---
    __qxSig.bestPayToggle(true/false)  bestPayNow()  bestPayScan() (lecture sans clic)  bestPayInfo()  pickPair('EUR/USD')  setBestPayEvery(60)  setBestPayMin(85)  setBestPayKind('all'|'otc'|'real')  setBestPayCol(0|1|'auto')  learnAssetBtn()  setAssetBtnSelector(css)  learnPairRow()  forgetPairRow()
    --- v7.2.1 : MISE À JOUR AUTO DES STRATÉGIES toutes les 10 min + CALIBRAGE (backtest, coupe les stratégies perdantes) ---
    __qxSig.calNow()  calInfo()  calToggle(true/false)  setCalMinWr(0.5)  setCalGate(0.55)
    --- v7.2.1 : thèmes ALIEN / SPIDER + formes du panneau ---
    __qxSig.setTheme('algo'|'alien'|'spider'|'sniper'|'k4'|'dz'|'fire'|'cia')   __qxSig.toggleTheme()
    __qxSig.setShape('auto'|'rect'|'hex'|'cut'|'round'|'spike')   __qxSig.toggleShape()
    --- v6.9.6 : TIR DE SNIPER à la place de la voix ---
    __qxSig.shotToggle(true/false)  shotTest('CALL'|'PUT')  setShotVolume(0.9)  shotFxToggle(true/false)   (voiceToggle(true) pour revenir à la voix)
    --- v6.9.6 : toutes les cases affichées ---
    __qxSig.showAll()  fitNow()   (le panneau s'adapte à l'écran, défilement tactile si besoin)
    __qxSig.voiceToggle(true/false)  __qxSig.voiceTest()  __qxSig.toggleCollapse()  __qxSig.cycleOpacity()
    __qxSig.setLayout('auto'|'phone'|'tablet'|'desktop')   (mise en page)
    __qxSig.setAnim(true|false)
    __qxSig.stop()  setTF(300)  autoTF()  setAsset('EURUSD_otc')  setExp('5s'|'15s'|'30s'|'1m'|'5m'|'auto')  run()
    __qxSig.setRefresh(600)  __qxSig.setRefresh(600,false)  __qxSig.refreshNow()
    __qxSig.setOpacity(0.78)  __qxSig.center()  __qxSig.clickThrough(true|false)
    __qxSig.setAutoTrade(true|false)  __qxSig.detectButtons()  __qxSig.learn('CALL'|'PUT')  __qxSig.testClick('CALL'|'PUT')  __qxSig.setButtons(selCall, selPut)
    __qxSig.only([2,9,46])  __qxSig.only()  __qxSig.cfg.cooldown = 3  __qxSig.setMinVotes(3)   (minimum imposé : 3)
    --- ordre des cases ---
    __qxSig.sigFlip()  moveCase('sig','up'|'down')  setOrder(['sig','mon','info','ctrl'])  resetOrder()
    --- durée du terminal Quotex = période de l'alerte ---
    __qxSig.setExpSync(true|false)  setExpStrict(true|false)  syncExp('5s'|'15s'|'30s'|'1m'|'5m')  detectExp()  learnExp()  setExpSelector('css')  expInfo()
    --- cases masquables ---
    __qxSig.hide("info"|"ctrl"|"mon"|"sig")  showAll()  hideAll()  spikeVoice = true|false
    --- horloge / mise / prix ---
    __qxSig.clockInfo()  clockSync(true|false)  setClockSelector('css')  clockTrim(ms)
    __qxSig.setMartingale(true|false)  setBaseStake(10)  setMgMax(5)  mgReset()  detectStake()  learnStake()  setStakeSelector('css')
    __qxSig.priceWatch = true|false   spikeK = 3.2   spikeVoice = true|false
*/
(() => {
  if (window.__qxSig) { console.log('[qxSig] déjà actif (faites __qxSig.stop() avant de recoller)'); return; }

  const VALID_TF = [5, 10, 15, 30, 60, 120, 180, 300, 600, 900, 1800, 3600, 7200, 14400, 86400];
  const OPACITY_STEPS = [0.78, 0.50, 0.28, 0.90];
  const IS_TOUCH = (() => { try { return (window.matchMedia && matchMedia('(pointer:coarse)').matches) || (navigator.maxTouchPoints || 0) > 0; } catch (_) { return false; } })();
  const S = window.__qxSig = {
    TF: 60, tfAuto: true, expMode: 'auto', MAXTICKS: 150000, MAXC: 1500,
    opacity: 0.78, blurPx: 4, isClickThrough: true, collapsed: false, _manualPos: false,
    layout: 'auto', _mode: 'desktop', isTouch: IS_TOUCH, theme: 'algo', anim: true,
    voiceEnabled: false, shotEnabled: true, shotFx: true, shotVolume: 0.9,
    voiceRate: 1.03, voicePitch: 0.96, voiceVolume: 1.0,
    _expOverrides: {},
    instantExec: true, instantHoldMs: 0, instantMinSec: 0, _instFired: {}, _instPend: null,
    autoTrade: false, callSelector: null, putSelector: null, _trades: [], _tradeSent: {},
    tgEnabled: true, tgToken: '', tgChatId: '', tgProxyUrl: 'https://ais-dev-ybxsmoba7oqi7gceluf5m4-258496288695.europe-west1.run.app', tgSendIndividual: false, _tgSent: {},
    _srvOffsetMs: 0, _lastLiveTs: 0, _srvSynced: false,
    autoRefresh: true, refreshEverySec: 900, _lastRefreshMs: 0, _nextRefreshMs: 0,
    cfg: { minVotes: 4, minMargin: 3, minFamilies: 3, trendGuard: true, trendMode: 'strict', trendMinScore: 50, trendExt: 3, trendHtf: true, noCounter: true, oneAtATime: true, cooldown: 3,
      stoOS: 20, stoOB: 80, obMinPips: 5, obSlopePips: 3, tunnelLvl: 15, atrMin: 0.002,
      stP: 10, stM: 3, adxMin: 20, rsi2Lo: 10, rsi2Hi: 90, donN: 20, donAdx: 25,
      pbRsi: 45, pbZone: 0.5, bmcLook: 20, bmcEma: 200, bmcBuf: 10, bmcSL: 20, bmcRR: 2 },
    ticks: {}, hist: {}, needSort: {}, active: null, lock: null, _only: null,
    raw: [], last: null, cool: {}, _proc: {}, _confCache: {}, _gotOpenTick: {},
  };
  const C = S.cfg;

  // ================================================================ alerte vocale (Web Speech API) — conservée en option (voiceToggle(true))
  let _pendingGreeting = false;
  function speakAlert(text, force = false) {
    if (!force && !S.voiceEnabled) return false;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('[qxSig] Synthèse vocale non supportée par ce navigateur');
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || ''));
      u.lang = 'fr-FR';
      u.rate = S.voiceRate;
      u.pitch = S.voicePitch;
      u.volume = S.voiceVolume;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const frVoice = voices.find(v => /^fr(-|_|$)/i.test(v.lang));
      if (frVoice) u.voice = frVoice;
      u.onerror = () => {
        if (String(text) === 'Bienvenue trader' && S.voiceEnabled) _pendingGreeting = true;
      };
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      console.warn('[qxSig] Erreur lecture vocale :', e);
      return false;
    }
  }

  function formatSpokenAsset(asset) {
    return String(asset || '').replace(/_otc$/i, ' O T C').replace(/_/g, ' ');
  }

  function formatSpokenExp(exp) {
    if (exp === '5m') return '5 minutes';
    if (exp === '1m') return '1 minute';
    if (exp === '30s') return '30 secondes';
    if (exp === '5s') return '5 secondes';
    if (exp === '15s') return '15 secondes';
    return String(exp || '');
  }

  // ================================================================ TIR DE SNIPER : son synthétisé + balle visible (remplace la voix)
  let _actx = null, _bfx = null;
  function getActx() {
    if (_actx) return _actx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try { _actx = new AC(); } catch (_) { _actx = null; }
    return _actx;
  }
  function noiseBuf(ctx, dur) {
    const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function playSniperShot() {
    if (!S.shotEnabled) return false;
    const ctx = getActx(); if (!ctx) return false;
    try {
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime + 0.02;
      const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
      const master = ctx.createGain(); master.gain.value = Math.min(1, Math.max(0, S.shotVolume)); master.connect(comp);
      const env = (g, t0, peak, dur) => { g.gain.setValueAtTime(peak, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur); };
      // 1) claquement sec (onde de choc)
      const cr = ctx.createBufferSource(); cr.buffer = noiseBuf(ctx, 0.2);
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
      const cg = ctx.createGain(); env(cg, t, 1.4, 0.08);
      cr.connect(hp); hp.connect(cg); cg.connect(master); cr.start(t); cr.stop(t + 0.2);
      // 2) souffle de la détonation
      const bl = ctx.createBufferSource(); bl.buffer = noiseBuf(ctx, 1.2);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(6000, t); lp.frequency.exponentialRampToValueAtTime(200, t + 0.6);
      const bg = ctx.createGain(); env(bg, t, 1.3, 0.9);
      bl.connect(lp); lp.connect(bg); bg.connect(master); bl.start(t); bl.stop(t + 1.2);
      // 3) coup de grave
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(36, t + 0.4);
      const og = ctx.createGain(); env(og, t, 1.6, 0.55);
      o.connect(og); og.connect(master); o.start(t); o.stop(t + 0.6);
      // 4) écho lointain
      const dl = ctx.createDelay(1); dl.delayTime.value = 0.21;
      const fb = ctx.createGain(); fb.gain.value = 0.38;
      const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 1400;
      const eg = ctx.createGain(); eg.gain.value = 0.45;
      bg.connect(dl); dl.connect(dlp); dlp.connect(fb); fb.connect(dl); dlp.connect(eg); eg.connect(master);
      // 5) culasse (rechargement)
      const click = (at, f) => {
        const s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx, 0.05);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 3;
        const g = ctx.createGain(); env(g, at, 0.7, 0.04);
        s.connect(bp); bp.connect(g); g.connect(master); s.start(at); s.stop(at + 0.05);
      };
      click(t + 0.85, 2400); click(t + 1.02, 1500);
      return true;
    } catch (e) { console.warn('[qxSig] son du tir :', e); return false; }
  }
  function fireBulletFx(dir) {
    try {
      if (!S.shotFx || typeof box === 'undefined' || !box) return;
      if (!_bfx || !_bfx.isConnected) {
        _bfx = document.createElement('div'); _bfx.id = 'qx-bfx';
        _bfx.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;overflow:hidden;pointer-events:none;z-index:2147483646';
        document.body.appendChild(_bfx);
      }
      const col = dir === 'PUT' ? '#ff1f3d' : '#00ff8c';
      const W = window.innerWidth, H = window.innerHeight, r = box.getBoundingClientRect();
      const tx = r.left + r.width / 2, ty = r.top + Math.min(r.height / 2, 140);
      const sx = tx > W / 2 ? -10 : W + 10, sy = H + 10;                       // tireur : coin bas opposé
      const dx = tx - sx, dy = ty - sy, len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
      const HIT = 150;                                                          // ms de vol de la balle
      const mk = css => { const e = document.createElement('div'); e.style.cssText = 'position:absolute;pointer-events:none;' + css; _bfx.appendChild(e); return e; };
      const go = (e, kf, opt) => { const a = e.animate(kf, Object.assign({ fill: 'forwards', easing: 'linear' }, opt)); a.onfinish = () => e.remove(); };
      // flash de bouche
      go(mk(`left:${sx - 70}px;top:${sy - 70}px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,#fff 0,${col} 35%,transparent 70%)`),
        [{ opacity: 1, transform: 'scale(0.4)' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 200 });
      // traînée lumineuse
      go(mk(`left:${sx}px;top:${sy - 1.5}px;width:${len}px;height:3px;transform-origin:0 50%;background:linear-gradient(90deg,transparent 0,${col} 70%,#fff 100%);box-shadow:0 0 10px ${col}`),
        [{ transform: `rotate(${ang}deg) scaleX(0)`, opacity: 1 }, { transform: `rotate(${ang}deg) scaleX(1)`, opacity: 1, offset: 0.3 }, { transform: `rotate(${ang}deg) scaleX(1)`, opacity: 0 }], { duration: 520 });
      // la balle
      go(mk(`left:${sx - 13}px;top:${sy - 3}px;width:26px;height:6px;border-radius:3px;background:linear-gradient(90deg,#8a6a2a,#ffe9a0 60%,#fff);box-shadow:0 0 12px #fff,0 0 20px ${col}`),
        [{ transform: `translate(0px,0px) rotate(${ang}deg)`, opacity: 1 }, { transform: `translate(${dx}px,${dy}px) rotate(${ang}deg)`, opacity: 1, offset: 0.95 }, { transform: `translate(${dx}px,${dy}px) rotate(${ang}deg)`, opacity: 0 }], { duration: HIT });
      // flash plein écran à l'impact
      go(mk(`left:0;top:0;width:100%;height:100%;opacity:0;background:radial-gradient(circle at ${tx}px ${ty}px,rgba(255,255,255,0.9),${col}66 35%,transparent 70%)`),
        [{ opacity: 0 }, { opacity: 0.9, offset: 0.12 }, { opacity: 0 }], { duration: 380, delay: HIT });
      // onde de choc + trou d'impact
      go(mk(`left:${tx - 10}px;top:${ty - 10}px;width:20px;height:20px;border-radius:50%;border:3px solid ${col};opacity:0;box-shadow:0 0 14px ${col}`),
        [{ opacity: 1, transform: 'scale(0.3)' }, { opacity: 0, transform: 'scale(7)' }], { duration: 480, delay: HIT });
      go(mk(`left:${tx - 4}px;top:${ty - 4}px;width:8px;height:8px;border-radius:50%;opacity:0;background:#000;box-shadow:0 0 0 2px ${col},0 0 10px ${col}`),
        [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 1300, delay: HIT });
    } catch (e) { console.warn('[qxSig] effet balle :', e); }
  }
  function fireSniper(dir) { playSniperShot(); fireBulletFx(dir === 'PUT' ? 'PUT' : 'CALL'); }

  function announceConsensus(asset, cs) {
    if (!cs || (cs.v !== 'CALL' && cs.v !== 'PUT')) return;
    if (S.shotEnabled) { fireSniper(cs.v); return; }                       // tir de sniper à la place de la voix
    speakAlert(`Alerte sniper. Consensus ${cs.v} sur ${formatSpokenAsset(asset)}. Expiration ${formatSpokenExp(cs.exp)}.`, false);
  }

  // ================================================================ indicateurs (tableaux)
  const nan = n => new Array(n).fill(NaN);
  const fin = Number.isFinite;
  const roll = (a, n, f) => { const o = nan(a.length); for (let i = n - 1; i < a.length; i++) { let ok = true; for (let j = i - n + 1; j <= i; j++) if (!fin(a[j])) { ok = false; break; } if (ok) o[i] = f(a, i); } return o; };
  const SMA = (a, n) => roll(a, n, (a, i) => { let s = 0; for (let j = i - n + 1; j <= i; j++) s += a[j]; return s / n; });
  const LWMA = (a, n) => roll(a, n, (a, i) => { let s = 0; for (let j = 0; j < n; j++) s += a[i - n + 1 + j] * (j + 1); return s / (n * (n + 1) / 2); });
  const EMA = (a, n) => { const k = 2 / (n + 1), o = nan(a.length); let p = NaN, c = 0; for (let i = 0; i < a.length; i++) { if (!fin(a[i])) continue; p = fin(p) ? a[i] * k + p * (1 - k) : a[i]; if (++c >= n) o[i] = p; } return o; };
  const SMMA = (a, n) => { const o = nan(a.length); let p = NaN; for (let i = n - 1; i < a.length; i++) { if (i === n - 1) { let s = 0; for (let j = 0; j < n; j++) s += a[j]; p = s / n; } else p = (p * (n - 1) + a[i]) / n; o[i] = p; } return o; };
  const wild = (a, n) => { const o = nan(a.length); let p = NaN; for (let i = 0; i < a.length; i++) { if (!fin(a[i])) continue; p = fin(p) ? p + (a[i] - p) / n : a[i]; if (i >= n - 1) o[i] = p; } return o; };
  const RSI = (c, n) => { const u = nan(c.length), d = nan(c.length); for (let i = 1; i < c.length; i++) { const x = c[i] - c[i - 1]; u[i] = Math.max(x, 0); d[i] = Math.max(-x, 0); } const U = wild(u, n), Dn = wild(d, n); return c.map((_, i) => !fin(U[i]) ? NaN : Dn[i] === 0 ? 100 : 100 - 100 / (1 + U[i] / Dn[i])); };
  const SAR = (h, l, st, mx) => {
    const n = h.length, o = nan(n); if (n < 2) return o; let bull = true, ep = h[0], af = st, s = l[0]; o[0] = s;
    for (let i = 1; i < n; i++) {
      s = s + af * (ep - s);
      if (bull) { s = Math.min(s, l[i - 1], i > 1 ? l[i - 2] : l[i - 1]); if (l[i] < s) { bull = false; s = ep; ep = l[i]; af = st; } else if (h[i] > ep) { ep = h[i]; af = Math.min(af + st, mx); } }
      else { s = Math.max(s, h[i - 1], i > 1 ? h[i - 2] : h[i - 1]); if (h[i] > s) { bull = true; s = ep; ep = h[i]; af = st; } else if (l[i] < ep) { ep = l[i]; af = Math.min(af + st, mx); } }
      o[i] = s;
    }
    return o;
  };

  // contexte : indicateurs calculés une seule fois par série de bougies (mémoïsation)
  function mkCtx(cs, pip) {
    const D = { n: cs.length, pip, _: {} };
    D.o = cs.map(x => x.o); D.h = cs.map(x => x.h); D.l = cs.map(x => x.l); D.c = cs.map(x => x.c);
    D.tp = cs.map(x => (x.h + x.l + x.c) / 3);
    const m = (k, f) => D._[k] || (D._[k] = f());
    D.src = s => D[s];
    D.sma = (n, s = 'c') => m('sma' + n + s, () => SMA(D[s], n));
    D.ema = (n, s = 'c') => m('ema' + n + s, () => EMA(D[s], n));
    D.lwma = (n, s = 'c') => m('lw' + n + s, () => LWMA(D[s], n));
    D.smma = (n, s = 'c') => m('sm' + n + s, () => SMMA(D[s], n));
    D.smaOn = (key, a, n) => m('so' + key + n, () => SMA(a, n));
    D.rsi = n => m('rsi' + n, () => RSI(D.c, n));
    D.mom = n => m('mom' + n, () => D.c.map((x, i) => i < n ? NaN : 100 * x / D.c[i - n]));
    D.atr = n => m('atr' + n, () => { const tr = D.c.map((_, i) => i === 0 ? D.h[0] - D.l[0] : Math.max(D.h[i] - D.l[i], Math.abs(D.h[i] - D.c[i - 1]), Math.abs(D.l[i] - D.c[i - 1]))); return SMA(tr, n); });
    D.adx = n => m('adx' + n, () => {
      const N = D.n, pdm = nan(N), mdm = nan(N), tr = nan(N);
      for (let i = 1; i < N; i++) { const up = D.h[i] - D.h[i - 1], dn = D.l[i - 1] - D.l[i]; pdm[i] = up > dn && up > 0 ? up : 0; mdm[i] = dn > up && dn > 0 ? dn : 0; tr[i] = Math.max(D.h[i] - D.l[i], Math.abs(D.h[i] - D.c[i - 1]), Math.abs(D.l[i] - D.c[i - 1])); }
      const A = wild(tr, n), P = wild(pdm, n), M = wild(mdm, n);
      const pdi = A.map((a, i) => 100 * P[i] / a), mdi = A.map((a, i) => 100 * M[i] / a);
      const dx = pdi.map((p, i) => 100 * Math.abs(p - mdi[i]) / (p + mdi[i]));
      return { adx: wild(dx, n).map((x, i) => i < 2 * n - 2 ? NaN : x), pdi, mdi };
    });
    D.macd = (f, s, g) => m('macd' + f + s + g, () => { const e1 = D.ema(f), e2 = D.ema(s), main = e1.map((x, i) => x - e2[i]); return { m: main, s: SMA(main, g) }; });
    D.sto = (kp, dp, sl, method, cc) => m('sto' + [kp, dp, sl, method, cc], () => {
      const H = cc ? D.c : D.h, L = cc ? D.c : D.l, N = D.n, num = nan(N), den = nan(N);
      for (let i = kp - 1; i < N; i++) { let hh = -Infinity, ll = Infinity; for (let j = i - kp + 1; j <= i; j++) { hh = Math.max(hh, H[j]); ll = Math.min(ll, L[j]); } num[i] = D.c[i] - ll; den[i] = hh - ll; }
      const sn = SMA(num, sl), sd = SMA(den, sl), K = sn.map((x, i) => sd[i] === 0 ? NaN : 100 * x / sd[i]);
      return { k: K, d: method === 'lwma' ? LWMA(K, dp) : SMA(K, dp) };
    });
    D.bb = (n, dev) => m('bb' + n + dev, () => { const mid = D.sma(n), sd = roll(D.c, n, (a, i) => { let s = 0; for (let j = i - n + 1; j <= i; j++) s += (a[j] - mid[i]) ** 2; return Math.sqrt(s / n); }); return { mid, lo: mid.map((x, i) => x - dev * sd[i]), up: mid.map((x, i) => x + dev * sd[i]) }; });
    D.cci = n => m('cci' + n, () => { const sm = SMA(D.tp, n); return roll(D.tp, n, (a, i) => { let md = 0; for (let j = i - n + 1; j <= i; j++) md += Math.abs(a[j] - sm[i]); md /= n; return md === 0 ? 0 : (a[i] - sm[i]) / (0.015 * md); }); });
    D.wpr = n => m('wpr' + n, () => roll(D.c, n, (a, i) => { let hh = -Infinity, ll = Infinity; for (let j = i - n + 1; j <= i; j++) { hh = Math.max(hh, D.h[j]); ll = Math.min(ll, D.l[j]); } return hh === ll ? NaN : -100 * (hh - a[i]) / (hh - ll); }));
    D.std = n => m('std' + n, () => roll(D.c, n, (a, i) => { let s = 0, mu = 0; for (let j = i - n + 1; j <= i; j++) mu += a[j]; mu /= n; for (let j = i - n + 1; j <= i; j++) s += (a[j] - mu) ** 2; return Math.sqrt(s / n); }));
    D.rvi = n => m('rvi' + n, () => {
      const N = D.n, nu = nan(N), de = nan(N), f = (x, y, i) => ((x[i] - y[i]) + 2 * (x[i - 1] - y[i - 1]) + 2 * (x[i - 2] - y[i - 2]) + (x[i - 3] - y[i - 3])) / 6;
      for (let i = 3; i < N; i++) { nu[i] = f(D.c, D.o, i); de[i] = f(D.h, D.l, i); }
      const a = SMA(nu, n), b = SMA(de, n), v = a.map((x, i) => x / b[i]);
      const s = v.map((_, i) => i < 3 ? NaN : (v[i] + 2 * v[i - 1] + 2 * v[i - 2] + v[i - 3]) / 6);
      return { v, s };
    });
    D.sar = (st, mx) => m('sar' + st + mx, () => SAR(D.h, D.l, st, mx));
    D.ha = () => m('ha', () => { const N = D.n, hc = nan(N), ho = nan(N); for (let i = 0; i < N; i++) { hc[i] = (D.o[i] + D.h[i] + D.l[i] + D.c[i]) / 4; ho[i] = i === 0 ? (D.o[0] + D.c[0]) / 2 : (ho[i - 1] + hc[i - 1]) / 2; } return hc.map((x, i) => x > ho[i] ? 1 : x < ho[i] ? -1 : 0); });
    D.st = (p, mult) => m('st' + p + mult, () => {
      const atr = D.atr(p), N = D.n, dir = nan(N); let fub = 0, flb = 0, d = 1, started = false;
      for (let i = 0; i < N; i++) {
        if (!fin(atr[i])) continue; const hl2 = (D.h[i] + D.l[i]) / 2, ub = hl2 + mult * atr[i], lb = hl2 - mult * atr[i];
        if (!started) { fub = ub; flb = lb; d = D.c[i] >= hl2 ? 1 : -1; started = true; dir[i] = d; continue; }
        const pc = D.c[i - 1], nub = (ub < fub || pc > fub) ? ub : fub, nlb = (lb > flb || pc < flb) ? lb : flb; fub = nub; flb = nlb;
        if (d < 0 && D.c[i] > fub) d = 1; else if (d > 0 && D.c[i] < flb) d = -1; dir[i] = d;
      }
      return dir;
    });
    return D;
  }
  const bad = (...v) => v.some(x => !fin(x));
  const minOf = (a, i, k0, k1) => { let r = Infinity; for (let k = k0; k <= k1; k++) r = Math.min(r, a[i - k]); return r; };
  const maxOf = (a, i, k0, k1) => { let r = -Infinity; for (let k = k0; k <= k1; k++) r = Math.max(r, a[i - k]); return r; };
  const anyK = (k0, k1, f) => { for (let k = k0; k <= k1; k++) if (f(k)) return true; return false; };

  // ================================================================ stratégies : état +1/-1/0 à l'indice i
  const STR = {
    2: ['Sidus (EMA/WMA)', (D, i) => {
      const e18 = D.ema(18), e28 = D.ema(28), w5 = D.lwma(5), w8 = D.lwma(8);
      if (bad(e18[i], e28[i], e18[i - 1], e28[i - 1], w5[i], w8[i], w5[i - 1], w8[i - 1])) return 0;
      const hi0 = Math.max(e18[i], e28[i]), lo0 = Math.min(e18[i], e28[i]), hi1 = Math.max(e18[i - 1], e28[i - 1]), lo1 = Math.min(e18[i - 1], e28[i - 1]);
      const upN = w5[i] > hi0 && w8[i] > hi0, upP = w5[i - 1] > hi1 && w8[i - 1] > hi1, dnN = w5[i] < lo0 && w8[i] < lo0, dnP = w5[i - 1] < lo1 && w8[i - 1] < lo1;
      return upN && !upP ? 1 : dnN && !dnP ? -1 : 0;
    }],
    3: ['Puria (MA + EMA5 + MACD)', (D, i) => {
      const e = D.ema(5), a = D.lwma(75, 'l'), b = D.lwma(85, 'l'), m = D.macd(15, 26, 1).m;
      if (bad(e[i], e[i - 1], a[i], a[i - 1], b[i], b[i - 1], m[i], m[i - 1], m[i - 2])) return 0;
      const hi0 = Math.max(a[i], b[i]), lo0 = Math.min(a[i], b[i]), hi1 = Math.max(a[i - 1], b[i - 1]), lo1 = Math.min(a[i - 1], b[i - 1]);
      if (e[i] > hi0 && e[i - 1] <= hi1 && (m[i] > 0 || m[i - 1] > 0 || m[i - 2] > 0)) return 1;
      if (e[i] < lo0 && e[i - 1] >= lo1 && (m[i] < 0 || m[i - 1] < 0 || m[i - 2] < 0)) return -1; return 0;
    }],
    5: ["Momentum de l'aîné", (D, i) => {
      const e = D.ema(19), mo = D.mom(18), c = D.c; if (bad(e[i], mo[i], mo[i - 1])) return 0;
      return c[i] > e[i] && mo[i] > 100 && mo[i - 1] <= 100 ? 1 : c[i] < e[i] && mo[i] < 100 && mo[i - 1] >= 100 ? -1 : 0;
    }],
    6: ['Saint Graal (EMA20 + ADX)', (D, i) => {
      const e = D.ema(20), ax = D.adx(14).adx, c = D.c; if (bad(e[i], e[i - 3], ax[i], e[i - 3])) return 0;
      const below = anyK(1, 3, k => c[i - k] < e[i - k]), above = anyK(1, 3, k => c[i - k] > e[i - k]);
      return ax[i] > 30 && e[i] > e[i - 3] && c[i] > e[i] && below ? 1 : ax[i] > 30 && e[i] < e[i - 3] && c[i] < e[i] && above ? -1 : 0;
    }],
    8: ['Outside Bar', (D, i) => {
      const e = D.ema(9), pip = D.pip, h = D.h, l = D.l, c = D.c; if (bad(e[i], e[i - 5])) return 0;
      if (!(h[i] > h[i - 1] && l[i] < l[i - 1])) return 0;
      if (c[i] > h[i - 1] && l[i] > e[i] && (l[i] - e[i]) >= C.obMinPips * pip && (e[i] - e[i - 5]) >= C.obSlopePips * pip) return 1;
      if (c[i] < l[i - 1] && h[i] < e[i] && (e[i] - h[i]) >= C.obMinPips * pip && (e[i - 5] - e[i]) >= C.obSlopePips * pip) return -1; return 0;
    }],
    9: ['Stochastique + Bollinger', (D, i) => {
      const s = D.sto(5, 3, 3, 'sma', false), b = D.bb(20, 2), k = s.k, d = s.d, c = D.c; if (bad(k[i], k[i - 1], d[i], d[i - 1])) return 0;
      const cu = k[i] > d[i] && k[i - 1] <= d[i - 1], cd = k[i] < d[i] && k[i - 1] >= d[i - 1]; if (!cu && !cd) return 0;
      const tl = anyK(0, 2, j => D.l[i - j] <= b.lo[i - j]), tu = anyK(0, 2, j => D.h[i - j] >= b.up[i - j]);
      if (cu && Math.min(k[i - 1], d[i - 1]) <= C.stoOS && tl && c[i] > c[i - 1]) return 1;
      if (cd && Math.max(k[i - 1], d[i - 1]) >= C.stoOB && tu && c[i] < c[i - 1]) return -1; return 0;
    }],
    10: ['Kit universel (BB + RSI + ADX)', (D, i) => {
      const b = D.bb(20, 2), r = D.rsi(7), ax = D.adx(14).adx, c = D.c; if (bad(r[i], r[i - 1], r[i - 2], ax[i], b.lo[i], b.lo[i - 2])) return 0;
      const rmin = minOf(r, i, 0, 2), rmax = maxOf(r, i, 0, 2), tl = anyK(0, 2, j => D.l[i - j] <= b.lo[i - j]), tu = anyK(0, 2, j => D.h[i - j] >= b.up[i - j]);
      if (tl && c[i] > c[i - 1] && rmin <= 30 && r[i] > r[i - 1] && ax[i] <= 32) return 1;
      if (tu && c[i] < c[i - 1] && rmax >= 70 && r[i] < r[i - 1] && ax[i] <= 32) return -1; return 0;
    }],
    12: ['Parabolic SAR + MACD', (D, i) => {
      const mc = D.macd(12, 26, 9), sr = D.sar(0.02, 0.2), c = D.c, m = mc.m, g = mc.s; if (bad(m[i], g[i], m[i - 1], g[i - 1], sr[i])) return 0;
      const cu = m[i] > g[i] && m[i - 1] <= g[i - 1], cd = m[i] < g[i] && m[i - 1] >= g[i - 1]; if (!cu && !cd) return 0;
      const wa = anyK(1, 3, k => sr[i - k] > c[i - k]), wb = anyK(1, 3, k => sr[i - k] < c[i - k]);
      return cu && sr[i] < c[i] && wa ? 1 : cd && sr[i] > c[i] && wb ? -1 : 0;
    }],
    13: ['Scalp des bandes de Bollinger', (D, i) => {
      const b = D.bb(50, 3), r = D.rsi(8), s = D.sto(14, 3, 3, 'sma', false).k; if (bad(r[i], r[i - 1], s[i], s[i - 1], b.lo[i])) return 0;
      const rmin = minOf(r, i, 0, 2), rmax = maxOf(r, i, 0, 2), kmin = minOf(s, i, 0, 2), kmax = maxOf(s, i, 0, 2);
      const tl = anyK(0, 2, j => D.l[i - j] <= b.lo[i - j]), tu = anyK(0, 2, j => D.h[i - j] >= b.up[i - j]);
      if (tl && r[i] > r[i - 1] && rmin <= 30 && s[i] > s[i - 1] && kmin <= C.stoOS) return 1;
      if (tu && r[i] < r[i - 1] && rmax >= 70 && s[i] < s[i - 1] && kmax >= C.stoOB) return -1; return 0;
    }],
    14: ['Forex intelligent', (D, i) => {
      const k = D.sto(12, 12, 5, 'lwma', false).k, a = D.lwma(5, 'tp'), b = D.lwma(36, 'tp'); if (bad(a[i], a[i - 1], b[i], b[i - 1], k[i], k[i - 1], k[i - 4])) return 0;
      const kmin = minOf(k, i, 0, 4), kmax = maxOf(k, i, 0, 4);
      if (a[i] > b[i] && a[i - 1] <= b[i - 1] && k[i] > k[i - 1] && kmin < 40) return 1;
      if (a[i] < b[i] && a[i - 1] >= b[i - 1] && k[i] < k[i - 1] && kmax > 60) return -1; return 0;
    }],
    15: ['Système TDI', (D, i) => {
      const r = D.rsi(14), g = D.smaOn('rsi14', r, 2), rd = D.smaOn('rsi14', r, 7), k = D.sto(14, 3, 3, 'sma', true).k; if (bad(g[i], g[i - 1], rd[i], rd[i - 1], k[i])) return 0;
      if (k[i] > 50 && g[i] > rd[i] && g[i - 1] <= rd[i - 1]) return 1;
      if (k[i] < 50 && g[i] < rd[i] && g[i - 1] >= rd[i - 1]) return -1; return 0;
    }],
    17: ['Deux stochastiques', (D, i) => {
      const f = D.sto(5, 3, 3, 'sma', false), l = D.sto(21, 9, 9, 'sma', false); if (bad(l.k[i], l.d[i], l.k[i - 1], l.d[i - 1])) return 0;
      const su = l.k[i] > l.d[i] && l.k[i - 1] <= l.d[i - 1], sd = l.k[i] < l.d[i] && l.k[i - 1] >= l.d[i - 1]; if (!su && !sd) return 0;
      const fu = anyK(0, 5, k => f.k[i - k] > f.d[i - k] && f.k[i - k - 1] <= f.d[i - k - 1] && f.k[i - k - 1] <= 30);
      const fd = anyK(0, 5, k => f.k[i - k] < f.d[i - k] && f.k[i - k - 1] >= f.d[i - k - 1] && f.k[i - k - 1] >= 70);
      return su && fu ? 1 : sd && fd ? -1 : 0;
    }],
    18: ['CDMA', (D, i) => {
      const ss = D.smma(30), g = D.macd(25, 50, 9).s, fm = D.macd(6, 12, 1).m, c = D.c; if (bad(ss[i], g[i], g[i - 1], fm[i])) return 0;
      return g[i] > 0 && g[i - 1] <= 0 && fm[i] > 0 && c[i] > ss[i] ? 1 : g[i] < 0 && g[i - 1] >= 0 && fm[i] < 0 && c[i] < ss[i] ? -1 : 0;
    }],
    20: ['EMA + RVI', (D, i) => {
      const a = D.ema(18), b = D.ema(28), rv = D.rvi(100); if (bad(a[i], a[i - 1], b[i], b[i - 1], rv.v[i], rv.s[i])) return 0;
      return a[i] > b[i] && a[i - 1] <= b[i - 1] && rv.v[i] > rv.s[i] ? 1 : a[i] < b[i] && a[i - 1] >= b[i - 1] && rv.v[i] < rv.s[i] ? -1 : 0;
    }],
    21: ['Tunnel SMA233', (D, i) => {
      const hh = D.sma(233, 'h'), ll = D.sma(233, 'l'), lv = C.tunnelLvl * D.pip, c = D.c; if (bad(hh[i], hh[i - 1], ll[i], ll[i - 1])) return 0;
      return c[i] > hh[i] + lv && c[i - 1] <= hh[i - 1] + lv ? 1 : c[i] < ll[i] - lv && c[i - 1] >= ll[i - 1] - lv ? -1 : 0;
    }],
    22: ['Deux groupes de SMA', (D, i) => {
      const fp = [3, 5, 8, 10, 12, 15], sp = [30, 35, 40, 45, 50, 60];
      const f0 = fp.map(p => D.sma(p)[i]), f1 = fp.map(p => D.sma(p)[i - 1]), l0 = sp.map(p => D.sma(p)[i]), l1 = sp.map(p => D.sma(p)[i - 1]);
      if (bad(...f0, ...f1, ...l0, ...l1)) return 0;
      let up = true, dn = true, ri = true, fa = true;
      for (let k = 0; k < 5; k++) { if (!(f0[k] > f0[k + 1])) up = false; if (!(f0[k] < f0[k + 1])) dn = false; if (!(l0[k] > l0[k + 1])) up = false; if (!(l0[k] < l0[k + 1])) dn = false; }
      for (let k = 0; k < 6; k++) { if (!(f0[k] > f1[k]) || !(l0[k] > l1[k])) ri = false; if (!(f0[k] < f1[k]) || !(l0[k] < l1[k])) fa = false; }
      return up && ri ? 1 : dn && fa ? -1 : 0;
    }],
    24: ['Croisements du yen (EMA8/SMA21/ADX)', (D, i) => {
      const e = D.ema(8), uh = D.sma(21, 'h'), ul = D.sma(21, 'l'), A = D.adx(14), c = D.c; if (bad(e[i], e[i - 1], uh[i], uh[i - 1], ul[i], ul[i - 1], A.adx[i], A.adx[i - 1])) return 0;
      const du = anyK(0, 2, k => A.pdi[i - k] > A.mdi[i - k] && A.pdi[i - k - 1] <= A.mdi[i - k - 1]), dd = anyK(0, 2, k => A.mdi[i - k] > A.pdi[i - k] && A.mdi[i - k - 1] <= A.pdi[i - k - 1]);
      if (e[i] > uh[i] && e[i - 1] <= uh[i - 1] && c[i] > uh[i] && A.adx[i] > 15 && A.adx[i] > A.adx[i - 1] && du) return 1;
      if (e[i] < ul[i] && e[i - 1] >= ul[i - 1] && c[i] < ul[i] && A.adx[i] > 15 && A.adx[i] > A.adx[i - 1] && dd) return -1; return 0;
    }],
    25: ['Trois oscillateurs de Nial Fuller', (D, i) => {
      const r8 = D.rsi(8), r14 = D.rsi(14), r19 = D.rsi(19), s = D.sma(9), c = D.c; if (bad(r8[i], r14[i], r19[i], s[i])) return 0;
      return r8[i] > r14[i] && r14[i] > r19[i] && c[i] > s[i] ? 1 : r8[i] < r14[i] && r14[i] < r19[i] && c[i] < s[i] ? -1 : 0;
    }],
    27: ['4UJ (SMA48 + ATR)', (D, i) => {
      const s = D.sma(48), a = D.atr(7), m = D.smaOn('atr7', a, 30), c = D.c; if (bad(s[i], a[i], a[i - 1], m[i], m[i - 1])) return 0;
      return c[i] > s[i] && a[i] > m[i] && a[i - 1] <= m[i - 1] ? 1 : c[i] < s[i] && a[i] > m[i] && a[i - 1] <= m[i - 1] ? -1 : 0;
    }],
    28: ['CSBB (CCI + Stoch + BullsBears)', (D, i) => {
      const cc = D.cci(120), k = D.sto(10, 3, 6, 'sma', false).k, e = D.ema(13); if (bad(cc[i], k[i], k[i - 1], e[i])) return 0;
      const bu = D.h[i] - e[i], be = D.l[i] - e[i];
      return cc[i] > 100 && k[i] > k[i - 1] && k[i] < 80 && bu > 0 ? 1 : cc[i] < -100 && k[i] < k[i - 1] && k[i] > 20 && be < 0 ? -1 : 0;
    }],
    30: ['TCA (SSMA90 + CCI + WPR + ATR)', (D, i) => {
      const ss = D.smma(90), cc = D.cci(12), w = D.wpr(11), a = D.atr(14), c = D.c; if (bad(ss[i], cc[i], cc[i - 1], w[i], a[i], w[i - 3], cc[i - 4])) return 0;
      const wmin = Math.min(0, minOf(w, i, 0, 3)), wmax = Math.max(-100, maxOf(w, i, 0, 3)), cmin = minOf(cc, i, 1, 4), cmax = maxOf(cc, i, 1, 4);
      return c[i] > ss[i] && a[i] > C.atrMin && wmin <= -85 && cc[i] > cc[i - 1] && cmin < -100 ? 1 : c[i] < ss[i] && a[i] > C.atrMin && wmax >= -15 && cc[i] < cc[i - 1] && cmax > 100 ? -1 : 0;
    }],
    31: ['3 EMA + Stochastique', (D, i) => {
      const e4 = D.ema(4), e13 = D.ema(13), e50 = D.ema(50), s = D.sto(12, 9, 5, 'sma', true); if (bad(e4[i], e13[i], e13[i - 1], e50[i], e50[i - 1], s.k[i], s.d[i], s.k[i - 8])) return 0;
      const kmin = minOf(s.k, i, 0, 8), kmax = maxOf(s.k, i, 0, 8);
      return e13[i] > e50[i] && e13[i - 1] <= e50[i - 1] && e4[i] > e50[i] && s.k[i] > s.d[i] && kmin <= 30 ? 1 : e13[i] < e50[i] && e13[i - 1] >= e50[i - 1] && e4[i] < e50[i] && s.k[i] < s.d[i] && kmax >= 70 ? -1 : 0;
    }],
    33: ['Double MACD', (D, i) => {
      const s = D.sma(60), a = D.macd(30, 60, 30).m, b = D.macd(6, 12, 5).m, c = D.c; if (bad(s[i], a[i], b[i])) return 0;
      return c[i] > s[i] && a[i] > 0 && b[i] > 0 ? 1 : c[i] < s[i] && a[i] < 0 && b[i] < 0 ? -1 : 0;
    }],
    34: ['2x2 (SSMA150 + RSI3 + Stoch + HA)', (D, i) => {
      const ss = D.smma(150), r = D.rsi(3), s = D.sto(6, 3, 3, 'sma', false), ha = D.ha(), c = D.c; if (bad(ss[i], s.k[i], s.d[i], s.k[i - 1], s.d[i - 1], r[i - 4])) return 0;
      const cu = s.k[i] > s.d[i] && s.k[i - 1] <= s.d[i - 1] && s.k[i - 1] < 30, cd = s.k[i] < s.d[i] && s.k[i - 1] >= s.d[i - 1] && s.k[i - 1] > 70; if (!cu && !cd) return 0;
      const ru = anyK(0, 3, k => r[i - k] > 20 && r[i - k - 1] <= 20), rd = anyK(0, 3, k => r[i - k] < 80 && r[i - k - 1] >= 80);
      return cu && ru && c[i] > ss[i] && ha[i] > 0 ? 1 : cd && rd && c[i] < ss[i] && ha[i] < 0 ? -1 : 0;
    }],
    35: ['Sardar (RVI + RSI + StdDev)', (D, i) => {
      const v = D.rvi(10).v, r = D.rsi(14), d = D.std(20); if (bad(v[i], v[i - 1], r[i], r[i - 1], d[i], d[i - 1])) return 0;
      return v[i] > 0 && v[i - 1] <= 0 && r[i] > r[i - 1] && d[i] > d[i - 1] ? 1 : v[i] < 0 && v[i - 1] >= 0 && r[i] < r[i - 1] && d[i] > d[i - 1] ? -1 : 0;
    }],
    36: ['Ranger (SAR + Stochastique)', (D, i) => {
      const sr = D.sar(0.04, 0.1), s = D.sto(5, 5, 5, 'sma', false), c = D.c; if (bad(sr[i], s.k[i], s.d[i], s.k[i - 1], s.d[i - 1])) return 0;
      return s.k[i] > s.d[i] && s.k[i - 1] <= s.d[i - 1] && Math.min(s.k[i - 1], s.d[i - 1]) <= 25 && sr[i] < c[i] ? 1 : s.k[i] < s.d[i] && s.k[i - 1] >= s.d[i - 1] && Math.max(s.k[i - 1], s.d[i - 1]) >= 75 && sr[i] > c[i] ? -1 : 0;
    }],
    39: ['Enveloppes + MACD', (D, i) => {
      const s = D.sma(21), m = D.macd(12, 26, 9).m, c = D.c, o = D.o, dv = 0.0007; if (bad(s[i], s[i - 1], s[i - 2], m[i])) return 0;
      const u = j => s[j] * (1 + dv), l = j => s[j] * (1 - dv);
      return c[i - 1] > u(i - 1) && c[i - 2] <= u(i - 2) && Math.min(o[i], c[i]) > u(i) && m[i] > 0 ? 1 : c[i - 1] < l(i - 1) && c[i - 2] >= l(i - 2) && Math.max(o[i], c[i]) < l(i) && m[i] < 0 ? -1 : 0;
    }],
    41: ['Supertrend + ADX + EMA200', (D, i) => {
      const A = D.adx(14), e = D.ema(200), st = D.st(C.stP, C.stM), c = D.c; if (bad(A.adx[i], A.pdi[i], A.mdi[i], e[i], st[i])) return 0;
      return st[i] > 0 && A.adx[i] >= C.adxMin && A.pdi[i] > A.mdi[i] && c[i] > e[i] ? 1 : st[i] < 0 && A.adx[i] >= C.adxMin && A.mdi[i] > A.pdi[i] && c[i] < e[i] ? -1 : 0;
    }],
    42: ['Squeeze TTM (Bollinger dans Keltner)', (D, i) => {
      const b = D.bb(20, 2), mid = D.sma(20), a = D.atr(20), n = 20;
      const on = j => b.up[j] < mid[j] + 1.5 * a[j] && b.lo[j] > mid[j] - 1.5 * a[j];
      if (i < 2 * n - 2 || bad(b.up[i], b.up[i - 1], mid[i], mid[i - 1], a[i], a[i - 1])) return 0;
      if (!(on(i - 1) && !on(i))) return 0;
      let sx = 0, sy = 0, sxy = 0, sxx = 0;
      for (let j = 0; j < n; j++) { const q = i - (n - 1 - j); let hh = -Infinity, ll = Infinity, sm = 0; for (let t = 0; t < n; t++) { hh = Math.max(hh, D.h[q - t]); ll = Math.min(ll, D.l[q - t]); sm += D.c[q - t]; } const y = D.c[q] - ((hh + ll) / 2 + sm / n) / 2; sx += j; sy += y; sxy += j * y; sxx += j * j; }
      const den = n * sxx - sx * sx, bb = (n * sxy - sx * sy) / den, aa = (sy - bb * sx) / n, mom = aa + bb * (n - 1);
      return mom > 0 ? 1 : mom < 0 ? -1 : 0;
    }],
    43: ['RSI(2) de Connors + SMA200', (D, i) => {
      const r = D.rsi(2), m200 = D.sma(200), m5 = D.sma(5), c = D.c; if (bad(r[i], m200[i], m5[i])) return 0;
      return c[i] > m200[i] && c[i] < m5[i] && r[i] < C.rsi2Lo ? 1 : c[i] < m200[i] && c[i] > m5[i] && r[i] > C.rsi2Hi ? -1 : 0;
    }],
    44: ['Cassure du canal Donchian + ADX', (D, i) => {
      const n = Math.max(5, C.donN), ax = D.adx(14).adx; if (bad(ax[i]) || i < n + 1) return 0;
      const hh = maxOf(D.h, i, 1, n), ll = minOf(D.l, i, 1, n);
      return D.c[i] > hh && ax[i] >= C.donAdx ? 1 : D.c[i] < ll && ax[i] >= C.donAdx ? -1 : 0;
    }],
    45: ['Repli en tendance (EMA + RSI + ATR)', (D, i) => {
      const e21 = D.ema(21), e50 = D.ema(50), e200 = D.ema(200), r = D.rsi(14), a = D.atr(14), c = D.c, h = D.h, l = D.l;
      if (i < 21 || bad(e50[i], e50[i - 5], e200[i], e21[i], r[i], r[i - 1], a[i], r[i - 4], e21[i - 4])) return 0;
      const lo1 = minOf(l, i, 1, 10), hi1 = maxOf(h, i, 1, 10), lo2 = minOf(l, i, 11, 20), hi2 = maxOf(h, i, 11, 20);
      const tu = anyK(0, 4, k => l[i - k] <= e21[i - k] + C.pbZone * a[i]), td = anyK(0, 4, k => h[i - k] >= e21[i - k] - C.pbZone * a[i]);
      const rmin = minOf(r, i, 0, 4), rmax = maxOf(r, i, 0, 4);
      if (e50[i] > e200[i] && e50[i] > e50[i - 5] && c[i] > e50[i] && lo1 > lo2 && tu && rmin <= C.pbRsi && r[i] > r[i - 1] && r[i] < 70 && c[i] > e21[i] && c[i] > h[i - 1]) return 1;
      if (e50[i] < e200[i] && e50[i] < e50[i - 5] && c[i] < e50[i] && hi1 < hi2 && td && rmax >= 100 - C.pbRsi && r[i] < r[i - 1] && r[i] > 30 && c[i] < e21[i] && c[i] < l[i - 1]) return -1; return 0;
    }],
    46: ['BMC : cassure de structure + EMA200', (D, i) => {
      const n = Math.max(5, C.bmcLook), e = D.ema(C.bmcEma), c = D.c, pt = D.pip * 10; if (i < n + 1 || bad(e[i])) return 0;
      const hi = maxOf(D.h, i, 1, n), lo = minOf(D.l, i, 1, n);
      if (c[i] > e[i] && c[i] > hi + C.bmcBuf * pt) { const sl = lo - C.bmcSL * pt, d = c[i] - sl; if (d <= 0) return 0; D.note = { 46: `SL ${sl.toFixed(5)} | TP ${(c[i] + d * C.bmcRR).toFixed(5)}` }; return 1; }
      if (c[i] < e[i] && c[i] < lo - C.bmcBuf * pt) { const sl = hi + C.bmcSL * pt, d = sl - c[i]; if (d <= 0) return 0; D.note = { 46: `SL ${sl.toFixed(5)} | TP ${(c[i] - d * C.bmcRR).toFixed(5)}` }; return -1; }
      return 0;
    }],
    // ===== v7.2.1 : 8 stratégies inspirées des bots de l'image (BOT 01 à BOT 08) =====
    47: ['BOT 01 Momentum (MACD + EMA50 + RSI)', (D, i) => {
      const mc = D.macd(12, 26, 9), e = D.ema(50), r = D.rsi(14), c = D.c;
      const h0 = mc.m[i] - mc.s[i], h1 = mc.m[i - 1] - mc.s[i - 1]; if (bad(h0, h1, e[i], r[i])) return 0;
      return h0 > 0 && h1 <= 0 && c[i] > e[i] && r[i] > 50 ? 1 : h0 < 0 && h1 >= 0 && c[i] < e[i] && r[i] < 50 ? -1 : 0;
    }],
    48: ['BOT 02 Mean Reversion (z-score SMA20)', (D, i) => {
      const m = D.sma(20), sd = D.std(20), c = D.c; if (bad(m[i], sd[i]) || sd[i] === 0) return 0;
      const z = (c[i] - m[i]) / sd[i], z1 = (c[i - 1] - m[i - 1]) / sd[i - 1];
      return z1 < -2 && c[i] > c[i - 1] ? 1 : z1 > 2 && c[i] < c[i - 1] ? -1 : 0;
    }],
    49: ['BOT 03 Breakout (consolidation + ATR)', (D, i) => {
      const n = 10, a = D.atr(14); if (i < n + 2 || bad(a[i])) return 0;
      const hh = maxOf(D.h, i, 1, n), ll = minOf(D.l, i, 1, n); if (!((hh - ll) < 3 * a[i])) return 0;
      return D.c[i] > hh ? 1 : D.c[i] < ll ? -1 : 0;
    }],
    50: ['BOT 04 Scalping (EMA5/13 + RSI7)', (D, i) => {
      const a = D.ema(5), b = D.ema(13), r = D.rsi(7); if (bad(a[i], a[i - 1], b[i], b[i - 1], r[i])) return 0;
      return a[i] > b[i] && a[i - 1] <= b[i - 1] && r[i] > 55 ? 1 : a[i] < b[i] && a[i - 1] >= b[i - 1] && r[i] < 45 ? -1 : 0;
    }],
    51: ['BOT 05 Swing (EMA21/50/200)', (D, i) => {
      const e21 = D.ema(21), e50 = D.ema(50), e200 = D.ema(200), c = D.c; if (bad(e21[i], e21[i - 1], e50[i], e200[i])) return 0;
      return e50[i] > e200[i] && e21[i] > e50[i] && c[i] > e21[i] && c[i - 1] <= e21[i - 1] ? 1 : e50[i] < e200[i] && e21[i] < e50[i] && c[i] < e21[i] && c[i - 1] >= e21[i - 1] ? -1 : 0;
    }],
    52: ['BOT 06 Arbitrage stat. (z-score EMA9-EMA50)', (D, i) => {
      const f = D.ema(9), sl = D.ema(50), n = 50; if (i < n + 1 || bad(f[i], sl[i], f[i - n], sl[i - n])) return 0;
      let mu = 0, v = 0; for (let j = i - n + 1; j <= i; j++) mu += f[j] - sl[j]; mu /= n;
      for (let j = i - n + 1; j <= i; j++) v += (f[j] - sl[j] - mu) ** 2; const sd = Math.sqrt(v / n); if (!(sd > 0)) return 0;
      const z = (f[i] - sl[i] - mu) / sd;
      return z < -2 && D.c[i] > D.c[i - 1] ? 1 : z > 2 && D.c[i] < D.c[i - 1] ? -1 : 0;
    }],
    53: ['BOT 07 News Trading (explosion de volatilité)', (D, i) => {
      const a = D.atr(14); if (bad(a[i - 1]) || i < 16) return 0;
      const rg = D.h[i] - D.l[i], body = Math.abs(D.c[i] - D.o[i]); if (!(rg > 2.5 * a[i - 1]) || body < 0.6 * rg) return 0;
      return D.c[i] > D.o[i] ? 1 : D.c[i] < D.o[i] ? -1 : 0;
    }],
    54: ['BOT 08 Options Flow (pression CLV 8 bougies)', (D, i) => {
      const m = D.sma(20), n = 8; if (i < n + 2 || bad(m[i])) return 0;
      const clv = j => { const r = D.h[j] - D.l[j]; return r > 0 ? ((D.c[j] - D.l[j]) - (D.h[j] - D.c[j])) / r : 0; };
      let s0 = 0, s1 = 0; for (let k = 0; k < n; k++) { s0 += clv(i - k); s1 += clv(i - 1 - k); }
      return s0 > 3 && s1 <= 3 && D.c[i] > m[i] ? 1 : s0 < -3 && s1 >= -3 && D.c[i] < m[i] ? -1 : 0;
    }],
    // ===== v7.2.1 : stratégies déduites de l'image « Complex Strategy Simulation / Market Order Flow Architecture » =====
    55: ['Arbre de décision (tendance / range)', (D, i) => {
      const A = D.adx(14), e = D.ema(50), r = D.rsi(14), mc = D.macd(12, 26, 9), c = D.c, ax = A.adx[i], h = mc.m[i] - mc.s[i];
      if (bad(ax, e[i], e[i - 3], r[i], r[i - 1], h)) return 0;
      if (ax >= 22) return e[i] > e[i - 3] && c[i] > e[i] && h > 0 && r[i] > 50 && r[i] < 70 ? 1 : e[i] < e[i - 3] && c[i] < e[i] && h < 0 && r[i] < 50 && r[i] > 30 ? -1 : 0;
      return r[i - 1] < 30 && r[i] > r[i - 1] ? 1 : r[i - 1] > 70 && r[i] < r[i - 1] ? -1 : 0;
    }],
    56: ['Portes logiques (ET : 3 entrées sur 4 alignées)', (D, i) => {
      const e20 = D.ema(20), e50 = D.ema(50), r = D.rsi(14), mc = D.macd(12, 26, 9), k = D.sto(5, 3, 3, 'sma', false).k, c = D.c;
      if (bad(e20[i], e50[i], r[i], mc.m[i], mc.s[i], k[i])) return 0;
      const v = [c[i] > e20[i] && e20[i] > e50[i] ? 1 : c[i] < e20[i] && e20[i] < e50[i] ? -1 : 0, r[i] > 55 ? 1 : r[i] < 45 ? -1 : 0, mc.m[i] > mc.s[i] ? 1 : -1, k[i] > 55 ? 1 : k[i] < 45 ? -1 : 0];
      const up = v.filter(x => x === 1).length, dn = v.filter(x => x === -1).length;
      return up >= 3 && dn === 0 ? 1 : dn >= 3 && up === 0 ? -1 : 0;
    }],
    57: ["Mécanisme d'attention (momentum pondéré)", (D, i) => {
      const n = 10, a = D.atr(14); if (i < n + 2 || bad(a[i], a[i - 1])) return 0;
      const sc = k => { let ws = 0, sw = 0; for (let j = 0; j < n; j++) { const q = k - j, w = Math.exp((D.h[q] - D.l[q]) / a[k]); ws += w * (D.c[q] - D.c[q - 1]); sw += w; } return ws / sw / a[k]; };
      const s0 = sc(i), s1 = sc(i - 1);
      return s0 > 0.25 && s1 <= 0.25 ? 1 : s0 < -0.25 && s1 >= -0.25 ? -1 : 0;
    }],
    58: ['LSTM simplifié (mémoire à portes, non entraîné)', (D, i) => {
      const n = 40, a = D.atr(14); if (i < n + 2 || bad(a[i], a[i - 1])) return 0;
      const hs = k => { let cell = 0, h = 0; for (let j = k - n + 1; j <= k; j++) { const x = Math.tanh((D.c[j] - D.c[j - 1]) / a[k] * 1.5); cell = 0.85 * cell + 0.3 * x; h = Math.tanh(cell); } return h; };
      const h0 = hs(i), h1 = hs(i - 1);
      return h0 > 0.25 && h1 <= 0.25 ? 1 : h0 < -0.25 && h1 >= -0.25 ? -1 : 0;
    }],
    59: ['Bollinger + MM tendanciel (rebond dans la bande)', (D, i) => {
      const b = D.bb(20, 2), e = D.ema(50), c = D.c; if (bad(b.lo[i], b.lo[i - 1], b.up[i], b.up[i - 1], e[i], e[i - 5])) return 0;
      return e[i] > e[i - 5] && c[i - 1] < b.lo[i - 1] && c[i] > b.lo[i] && c[i] > c[i - 1] ? 1 : e[i] < e[i - 5] && c[i - 1] > b.up[i - 1] && c[i] < b.up[i] && c[i] < c[i - 1] ? -1 : 0;
    }],
    60: ['Régime de volatilité (indice VIX : expansion)', (D, i) => {
      const a = D.atr(14), base = D.smaOn('atr14', a, 50), e = D.ema(20); if (bad(a[i], a[i - 1], base[i], base[i - 1], e[i])) return 0;
      if (!(a[i - 1] / base[i - 1] < 1 && a[i] / base[i] >= 1)) return 0;
      return D.c[i] > e[i] && D.c[i] > D.o[i] ? 1 : D.c[i] < e[i] && D.c[i] < D.o[i] ? -1 : 0;
    }],
  };
  // ================================================================ v7.20.0 : 10 stratégies de confluence (S61-S70)
  const STRONG_IDS = [61, 62, 63, 64, 65, 66, 67, 68, 69, 70];
  Object.assign(STR, {
    61: ['Pullback EMA20 en tendance (EMA20/50 + RSI)', (D, i) => {
      const e20 = D.ema(20), e50 = D.ema(50), r = D.rsi(14), c = D.c; if (bad(e20[i], e20[i - 1], e50[i], e50[i - 5], r[i])) return 0;
      if (e20[i] > e50[i] && e50[i] > e50[i - 5] && c[i - 1] <= e20[i - 1] && c[i] > e20[i] && r[i] > 45 && r[i] < 70) return 1;
      if (e20[i] < e50[i] && e50[i] < e50[i - 5] && c[i - 1] >= e20[i - 1] && c[i] < e20[i] && r[i] < 55 && r[i] > 30) return -1;
      return 0;
    }],
    62: ['Cassure Donchian 20 confirmée par ADX/DI', (D, i) => {
      if (i < 25) return 0; const ax = D.adx(14); if (bad(ax.adx[i], ax.pdi[i], ax.mdi[i])) return 0;
      let hh = -Infinity, ll = Infinity; for (let j = i - 20; j < i; j++) { hh = Math.max(hh, D.h[j]); ll = Math.min(ll, D.l[j]); }
      if (D.c[i] > hh && ax.adx[i] > 20 && ax.pdi[i] > ax.mdi[i]) return 1;
      if (D.c[i] < ll && ax.adx[i] > 20 && ax.mdi[i] > ax.pdi[i]) return -1;
      return 0;
    }],
    63: ['RSI rebond survente/surachat + bougie de retournement', (D, i) => {
      const r = D.rsi(14), c = D.c, o = D.o, e = D.ema(100); if (bad(r[i], r[i - 1], e[i])) return 0;
      if (r[i - 1] < 30 && r[i] > r[i - 1] && c[i] > o[i] && c[i] > c[i - 1]) return 1;
      if (r[i - 1] > 70 && r[i] < r[i - 1] && c[i] < o[i] && c[i] < c[i - 1]) return -1;
      return 0;
    }],
    64: ['MACD histogramme croise 0 + filtre EMA50', (D, i) => {
      const m = D.macd(12, 26, 9), e = D.ema(50); if (bad(m.m[i], m.s[i], m.m[i - 1], m.s[i - 1], e[i])) return 0;
      const h = m.m[i] - m.s[i], hp = m.m[i - 1] - m.s[i - 1];
      return hp <= 0 && h > 0 && D.c[i] > e[i] ? 1 : hp >= 0 && h < 0 && D.c[i] < e[i] ? -1 : 0;
    }],
    65: ['Supertrend (ATR 10 x3) retournement', (D, i) => {
      if (!D._.st103) {
        const a = D.atr(10), N = D.n, ub = nan(N), lb = nan(N), dr = nan(N);
        for (let k = 0; k < N; k++) {
          if (!fin(a[k])) continue; const hl = (D.h[k] + D.l[k]) / 2, bu = hl + 3 * a[k], bl = hl - 3 * a[k];
          if (!fin(ub[k - 1])) { ub[k] = bu; lb[k] = bl; dr[k] = 1; continue; }
          ub[k] = (bu < ub[k - 1] || D.c[k - 1] > ub[k - 1]) ? bu : ub[k - 1];
          lb[k] = (bl > lb[k - 1] || D.c[k - 1] < lb[k - 1]) ? bl : lb[k - 1];
          dr[k] = dr[k - 1] === 1 ? (D.c[k] < lb[k] ? -1 : 1) : (D.c[k] > ub[k] ? 1 : -1);
        }
        D._.st103 = dr;
      }
      const dr = D._.st103; if (bad(dr[i], dr[i - 1])) return 0;
      return dr[i] !== dr[i - 1] ? dr[i] : 0;
    }],
    66: ['Squeeze Bollinger : sortie de volatilité comprimée', (D, i) => {
      const b = D.bb(20, 2); if (bad(b.up[i], b.lo[i], b.mid[i], b.up[i - 1], b.lo[i - 1], b.mid[i - 1])) return 0;
      let sum = 0, n = 0; for (let j = i - 50; j < i; j++) { if (j < 0 || bad(b.up[j], b.lo[j], b.mid[j])) continue; sum += (b.up[j] - b.lo[j]) / b.mid[j]; n++; }
      if (n < 30) return 0; const bwp = (b.up[i - 1] - b.lo[i - 1]) / b.mid[i - 1];
      if (bwp > 0.75 * (sum / n)) return 0;
      return D.c[i] > b.up[i] ? 1 : D.c[i] < b.lo[i] ? -1 : 0;
    }],
    67: ['Rejet de liquidité (pin bar + tendance EMA50)', (D, i) => {
      const e = D.ema(50), o = D.o[i], c = D.c[i], h = D.h[i], l = D.l[i]; if (bad(e[i], e[i - 5])) return 0;
      const body = Math.abs(c - o) || 1e-9, uw = h - Math.max(o, c), lw = Math.min(o, c) - l, rg = h - l || 1e-9;
      if (lw >= 2 * body && lw >= 2 * uw && (c - l) / rg > 0.66 && e[i] > e[i - 5]) return 1;
      if (uw >= 2 * body && uw >= 2 * lw && (h - c) / rg > 0.66 && e[i] < e[i - 5]) return -1;
      return 0;
    }],
    68: ['Stochastique croisement en zone + filtre EMA50', (D, i) => {
      const st = D.sto(14, 3, 3, 'sma', false), e = D.ema(50); if (bad(st.k[i], st.d[i], st.k[i - 1], st.d[i - 1], e[i])) return 0;
      if (st.k[i - 1] <= st.d[i - 1] && st.k[i] > st.d[i] && st.k[i] < 30 && D.c[i] > e[i]) return 1;
      if (st.k[i - 1] >= st.d[i - 1] && st.k[i] < st.d[i] && st.k[i] > 70 && D.c[i] < e[i]) return -1;
      return 0;
    }],
    69: ['ADX/DI : naissance de tendance (ADX franchit 22)', (D, i) => {
      const ax = D.adx(14), e = D.ema(20); if (bad(ax.adx[i], ax.adx[i - 1], ax.pdi[i], ax.mdi[i], e[i])) return 0;
      if (!(ax.adx[i - 1] < 22 && ax.adx[i] >= 22)) return 0;
      return ax.pdi[i] > ax.mdi[i] && D.c[i] > e[i] ? 1 : ax.mdi[i] > ax.pdi[i] && D.c[i] < e[i] ? -1 : 0;
    }],
    70: ['Confluence 4 indicateurs (tendance EMA + MACD + RSI + ADX)', (D, i) => {
      const e20 = D.ema(20), e50 = D.ema(50), m = D.macd(12, 26, 9), r = D.rsi(14), ax = D.adx(14);
      if (bad(e20[i], e50[i], m.m[i], m.s[i], m.m[i - 1], m.s[i - 1], r[i], ax.adx[i], ax.pdi[i], ax.mdi[i])) return 0;
      const h = m.m[i] - m.s[i], hp = m.m[i - 1] - m.s[i - 1];
      if (e20[i] > e50[i] && D.c[i] > e20[i] && h > 0 && h >= hp && r[i] > 50 && r[i] < 72 && ax.adx[i] > 20 && ax.pdi[i] > ax.mdi[i]) return 1;
      if (e20[i] < e50[i] && D.c[i] < e20[i] && h < 0 && h <= hp && r[i] < 50 && r[i] > 28 && ax.adx[i] > 20 && ax.mdi[i] > ax.pdi[i]) return -1;
      return 0;
    }]
  });

  // ================================================================ v7.31.0 : 8 stratégies ultra-courtes (S71-S78) — TF 5 s / exp 5 s, valables aussi sur TF plus longs
  const FAST_IDS = [71, 72, 73, 74, 75, 76, 77, 78];
  // filtre de volatilité : ATR(14) >= 90 % de sa moyenne sur 50 bougies (pas de trade en marché plat)
  const volOk5 = (D, i) => { const a = D.atr(14); if (i < 20 || bad(a[i])) return false; let s = 0, n = 0; for (let j = Math.max(0, i - 49); j <= i; j++) if (fin(a[j])) { s += a[j]; n++; } return n >= 15 && a[i] >= 0.9 * (s / n); };
  Object.assign(STR, {
    71: ['RSI(2) extrême 20/80 + bougie de retournement (ultra-court)', (D, i) => {
      const r = D.rsi(2); if (i < 20 || bad(r[i], r[i - 1]) || !volOk5(D, i)) return 0;
      if (r[i - 1] < 20 && r[i] > r[i - 1] && D.c[i] > D.o[i]) return 1;
      if (r[i - 1] > 80 && r[i] < r[i - 1] && D.c[i] < D.o[i]) return -1;
      return 0;
    }],
    72: ['Stochastique rapide (3,3) croisement en zone 20/80', (D, i) => {
      const st = D.sto(3, 3, 1, 'sma', false); if (i < 20 || bad(st.k[i], st.d[i], st.k[i - 1], st.d[i - 1])) return 0;
      if (st.k[i - 1] <= st.d[i - 1] && st.k[i] > st.d[i] && Math.min(st.k[i - 1], st.d[i - 1]) < 25 && D.c[i] >= D.o[i]) return 1;
      if (st.k[i - 1] >= st.d[i - 1] && st.k[i] < st.d[i] && Math.max(st.k[i - 1], st.d[i - 1]) > 75 && D.c[i] <= D.o[i]) return -1;
      return 0;
    }],
    73: ['Bollinger (5 ; 2,5) rejet de mèche au bord de la bande', (D, i) => {
      const b = D.bb(5, 2.5); if (i < 20 || bad(b.up[i], b.lo[i]) || !volOk5(D, i)) return 0;
      const o = D.o[i], c = D.c[i], h = D.h[i], l = D.l[i], rg = h - l; if (!(rg > 0)) return 0;
      const lw = Math.min(o, c) - l, uw = h - Math.max(o, c);
      if (l <= b.lo[i] && c > b.lo[i] && lw >= 0.4 * rg) return 1;
      if (h >= b.up[i] && c < b.up[i] && uw >= 0.4 * rg) return -1;
      return 0;
    }],
    74: ['Pullback EMA20 en micro-tendance (touche + rebond)', (D, i) => {
      const e = D.ema(20); if (i < 25 || bad(e[i], e[i - 1], e[i - 3])) return 0;
      const c = D.c, o = D.o, l = D.l, h = D.h;
      if (c[i - 1] > e[i - 1] && c[i - 2] > e[i - 2] && c[i - 3] > e[i - 3] && e[i] > e[i - 3] && l[i] <= e[i] && c[i] > e[i] && c[i] > o[i]) return 1;
      if (c[i - 1] < e[i - 1] && c[i - 2] < e[i - 2] && c[i - 3] < e[i - 3] && e[i] < e[i - 3] && h[i] >= e[i] && c[i] < e[i] && c[i] < o[i]) return -1;
      return 0;
    }],
    75: ['Cassure après compression (range serré puis expansion)', (D, i) => {
      const a = D.atr(14); if (i < 25 || bad(a[i - 1])) return 0;
      let hh = -Infinity, ll = Infinity; for (let j = i - 8; j < i; j++) { hh = Math.max(hh, D.h[j]); ll = Math.min(ll, D.l[j]); }
      if (hh - ll > 2.2 * a[i - 1]) return 0;
      const body = Math.abs(D.c[i] - D.o[i]); if (body < 0.6 * a[i - 1]) return 0;
      if (D.c[i] > hh && D.c[i] > D.o[i]) return 1;
      if (D.c[i] < ll && D.c[i] < D.o[i]) return -1;
      return 0;
    }],
    76: ['Première inversion après pic de volatilité (retour à la moyenne)', (D, i) => {
      const a = D.atr(14); if (i < 25 || bad(a[i - 2])) return 0;
      const rg = D.h[i - 1] - D.l[i - 1]; if (rg < 2.2 * a[i - 2]) return 0;
      const mid = (D.o[i - 1] + D.c[i - 1]) / 2;
      if (D.c[i - 1] > D.o[i - 1] && D.c[i] < D.o[i] && D.c[i] < mid) return -1;
      if (D.c[i - 1] < D.o[i - 1] && D.c[i] > D.o[i] && D.c[i] > mid) return 1;
      return 0;
    }],
    77: ['RSI(7) extrême 85/15 + retournement confirmé', (D, i) => {
      const r = D.rsi(7); if (i < 20 || bad(r[i], r[i - 1], r[i - 2], r[i - 3])) return 0;
      const lo = Math.min(r[i - 1], r[i - 2], r[i - 3]), hi = Math.max(r[i - 1], r[i - 2], r[i - 3]);
      if (lo <= 15 && r[i] > r[i - 1] && D.c[i] > D.o[i] && D.c[i] > D.c[i - 1]) return 1;
      if (hi >= 85 && r[i] < r[i - 1] && D.c[i] < D.o[i] && D.c[i] < D.c[i - 1]) return -1;
      return 0;
    }],
    78: ['Momentum 3 bougies + ATR au-dessus de la moyenne', (D, i) => {
      const e = D.ema(20), r = D.rsi(14); if (i < 55 || bad(e[i], e[i - 3], r[i]) || !volOk5(D, i)) return 0;
      const c = D.c, o = D.o;
      if (c[i] > c[i - 1] && c[i - 1] > c[i - 2] && c[i - 2] > c[i - 3] && c[i] > o[i] && c[i - 1] > o[i - 1] && c[i - 2] > o[i - 2] && e[i] > e[i - 3] && r[i] < 80) return 1;
      if (c[i] < c[i - 1] && c[i - 1] < c[i - 2] && c[i - 2] < c[i - 3] && c[i] < o[i] && c[i - 1] < o[i - 1] && c[i - 2] < o[i - 2] && e[i] < e[i - 3] && r[i] > 20) return -1;
      return 0;
    }]
  });
  const IDS = Object.keys(STR).map(Number);
  S.fastInfo = () => { const st = (S.last && S.last.prov && S.last.prov.state) || {}; const t = {}; for (const id of FAST_IDS) t['S' + id + ' ' + STR[id][0]] = { etat: st[id] === 1 ? 'CALL' : st[id] === -1 ? 'PUT' : '-', exp: stratExp(id) }; console.table(t); return t; };

  // pip estimé (JPY ~ 0,01 ; sinon 0,0001)
  const pipOf = p => p > 20 ? 0.01 : 0.0001;

  // cache synchronisé des indicateurs : évite tout recalcul redondant entre ticks, stratégies et vues
  let _ctxCache = { sig: '', D: null };
  function getSyncedCtx(cs) {
    const n = cs.length, last = cs[n - 1], prev = cs[n - 2];
    const sig = `${n}|${last.t}|${last.o}|${last.h}|${last.l}|${last.c}|${prev ? prev.c : 0}`;
    if (_ctxCache.sig === sig && _ctxCache.D) return _ctxCache.D;
    const D = mkCtx(cs, pipOf(last.c));
    _ctxCache = { sig, D };
    return D;
  }

  // télémétrie en direct des indicateurs clés synchronisée avec les stratégies
  function computeIndTelemetry(D) {
    const i = D.n - 1;
    if (i < 2) return null;
    const rsi14 = D.rsi(14)[i], adxObj = D.adx(14), adx14 = adxObj.adx[i], pdi = adxObj.pdi[i], mdi = adxObj.mdi[i];
    const ema20 = D.ema(20)[i], ema50 = D.ema(50)[i], c = D.c[i];
    const sto = D.sto(5, 3, 3, 'sma', false), sk = sto.k[i];
    const macd = D.macd(12, 26, 9), mh = macd.m[i] - macd.s[i];
    const emaBias = fin(ema20) && fin(ema50) ? (c > ema20 && ema20 > ema50 ? 1 : c < ema20 && ema20 < ema50 ? -1 : 0) : 0;
    const rsiBias = fin(rsi14) ? (rsi14 > 55 ? 1 : rsi14 < 45 ? -1 : 0) : 0;
    const adxBias = fin(adx14) && adx14 >= 20 ? (pdi > mdi ? 1 : mdi > pdi ? -1 : 0) : 0;
    const macdBias = fin(mh) ? (mh > 0 ? 1 : mh < 0 ? -1 : 0) : 0;
    const score = emaBias + rsiBias + adxBias + macdBias;
    return {
      rsi: fin(rsi14) ? rsi14.toFixed(1) : '--',
      adx: fin(adx14) ? adx14.toFixed(1) : '--',
      sto: fin(sk) ? sk.toFixed(0) : '--',
      emaBias, rsiBias, adxBias, macdBias, score,
      regime: fin(adx14) ? (adx14 >= 25 ? 'TENDANCE FORTE' : adx14 >= 18 ? 'TENDANCE MOD.' : 'RANGE / PLAT') : 'CALIBRAGE'
    };
  }

  // évalue toutes les stratégies actives en synchronisation directe avec les indicateurs
  function evalAll(cs) {
    const D = getSyncedCtx(cs), i = D.n - 1, out = { sig: {}, state: {}, note: {}, ind: computeIndTelemetry(D) };
    D.note = {};
    for (const id of IDS) {
      if (S._only && !S._only.includes(id)) continue;
      let s1 = 0, s0 = 0;
      try {
        s1 = STR[id][1](D, i) || 0;
        const note1 = D.note ? D.note[id] : undefined;
        s0 = STR[id][1](D, i - 1) || 0;
        if (note1 !== undefined) { D.note = D.note || {}; D.note[id] = note1; }
        else if (D.note) delete D.note[id];
      } catch (e) { s1 = 0; s0 = 0; }
      out.state[id] = s1;
      out.sig[id] = s1 !== 0 && s1 !== s0 ? s1 : 0;
      if (D.note && D.note[id]) out.note[id] = D.note[id];
    }
    return out;
  }
  const EXP = {2:'5m',3:'5m',5:'5m',6:'5m',8:'30s',9:'1m',10:'1m',12:'5m',13:'30s',14:'5m',15:'1m',17:'5m',18:'5m',20:'5m',21:'5m',22:'5m',24:'5m',25:'1m',27:'5m',28:'5m',30:'5m',31:'5m',33:'5m',34:'5m',35:'30s',36:'30s',39:'1m',41:'5m',42:'5m',43:'30s',44:'5m',45:'5m',46:'5m',47:'5m',48:'1m',49:'5m',50:'30s',51:'5m',52:'1m',53:'30s',54:'1m',55:'5m',56:'1m',57:'1m',58:'5m',59:'1m',60:'5m'};
  Object.assign(EXP, {71:'1m',72:'1m',73:'1m',74:'1m',75:'1m',76:'1m',77:'1m',78:'1m'});
  Object.assign(EXP, {61:'5m',62:'5m',63:'1m',64:'5m',65:'5m',66:'1m',67:'1m',68:'1m',69:'5m',70:'5m'});
  const stratExp = id => S.expMode !== 'auto' ? S.expMode : S.TF >= 180 ? '5m' : S.TF <= 5 ? '5s' : S.TF <= 10 ? '15s' : S.TF <= 15 ? '30s' : S.TF < 60 ? '1m' : (S._expOverrides[id] || EXP[id] || '1m');
  const tradePeriod = (sigs, dir) => {
    if (S.expMode === '5s' || S.expMode === '15s' || S.expMode === '30s' || S.expMode === '1m' || S.expMode === '5m') return S.expMode;
    if (S.TF >= 180) return '5m';
    if (S.TF <= 5) return '5s';
    if (S.TF <= 10) return '15s';
    if (S.TF <= 15) return '30s';
    if (S.TF < 60) return '1m';
    const tgt = dir === 'CALL' ? 1 : dir === 'PUT' ? -1 : 0;
    let s15 = 0, s30 = 0, m1 = 0, m5 = 0;
    for (const id in sigs) {
      const v = sigs[id];
      if (!v || (tgt !== 0 && v !== tgt)) continue;
      const p = S._expOverrides[id] || EXP[id] || '1m';
      if (p === '5m') m5++; else if (p === '30s') s30++; else if (p === '15s') s15++; else m1++;
    }
    if (s15 > m1 && s15 > s30 && s15 >= m5) return '15s';
    if (s30 > m1 && s30 >= m5) return '30s';
    return m5 > m1 ? '5m' : '1m';
  };
  // v7.3.0 : confirmation renforcée — familles de stratégies (déduites du nom) pour exiger des signaux indépendants
  const FAM_RX = [['smc', /ict|smc|order block|fvg|liquidit|bos|choch/i], ['ia', /lstm|arbre|porte|attention|neural|bot /i], ['vol', /atr|volatil|vix|squeeze/i], ['break', /breakout|cassure|donchian|canal|envelopp|bollinger|pivot|fibo|opening/i], ['osc', /rsi|stoch|cci|williams|mfi|momentum|oscill|rebond|reversion|mean/i], ['trend', /ema|sma|wma|\bmm\b|moyenne|sidus|supertrend|ichimoku|adx|tendanc|macd|parabolic|sar|hma|alligator|trend/i]];
  const famOf = id => { const nm = (STR[id] && STR[id][0]) || ''; for (const [f, rx] of FAM_RX) if (rx.test(nm)) return f; return 'autre'; };
  const consensus = sigs => {
    let b = 0, s = 0; const fb = {}, fs = {};
    for (const id in sigs) { const d = sigs[id]; if (d === 1) { b++; fb[famOf(+id)] = 1; } else if (d === -1) { s++; fs[famOf(+id)] = 1; } }
    const need = Math.max(3, Math.floor(C.minVotes) || 3), mg = Math.max(1, Math.floor(C.minMargin) || 1), nf = Math.max(1, Math.floor(C.minFamilies) || 1);
    const okB = b >= need && b - s >= mg && Object.keys(fb).length >= nf, okS = s >= need && s - b >= mg && Object.keys(fs).length >= nf;
    const v = okB ? 'CALL' : okS ? 'PUT' : 'aucun';
    return { b, s, v, need, fam: v === 'CALL' ? Object.keys(fb).length : v === 'PUT' ? Object.keys(fs).length : 0, exp: tradePeriod(sigs, v), sig: sigs };
  };
  // v7.4.7 : TENDANCE précise — score -100…+100 (EMA20/50 + pente EMA50 + ADX/DI + MACD + tendance supérieure ×5 ou ×3)
  const trendName = d => d === 1 ? 'HAUSSE' : d === -1 ? 'BAISSE' : 'LATÉRALE';
  function trendOf(closed) {
    const D = getSyncedCtx(closed), i = D.n - 1;
    if (i < 56) return { ok: false, dir: 0, score: 0, why: D.n + '/57 bougies' };
    const c = D.c[i], e20 = D.ema(20)[i], e50 = D.ema(50)[i], e50b = D.ema(50)[i - 5], atr = D.atr(14)[i];
    const ax = D.adx(14), adx = ax.adx[i], pdi = ax.pdi[i], mdi = ax.mdi[i], mc = D.macd(12, 26, 9), mh = mc.m[i] - mc.s[i], mhp = mc.m[i - 1] - mc.s[i - 1];
    const P = {}; let sc = 0, mx = 0;
    if (fin(e20) && fin(e50)) { P.ema = c > e20 && e20 > e50 ? 25 : c < e20 && e20 < e50 ? -25 : c > e50 ? 8 : c < e50 ? -8 : 0; sc += P.ema; mx += 25; }
    if (fin(e50) && fin(e50b) && fin(atr) && atr > 0) { const sl = (e50 - e50b) / atr; P.pente = sl > 0.3 ? 15 : sl < -0.3 ? -15 : 0; sc += P.pente; mx += 15; }
    if (fin(adx) && fin(pdi) && fin(mdi)) { P.adx = adx >= 20 ? (pdi > mdi ? 20 : mdi > pdi ? -20 : 0) : 0; sc += P.adx; mx += 20; }
    if (fin(mh) && fin(mhp)) { P.macd = mh > 0 ? (mh >= mhp ? 15 : 8) : mh < 0 ? (mh <= mhp ? -15 : -8) : 0; sc += P.macd; mx += 15; }
    let htf = 0;
    if (C.trendHtf) {
      const h = aggregate(closed, S.TF * (S.TF <= 60 ? 5 : 3));
      if (h.length >= 56) {
        const H = mkCtx(h, pipOf(c)), j = H.n - 1, hc = H.c[j], h20 = H.ema(20)[j], h50 = H.ema(50)[j];
        if (fin(h20) && fin(h50)) { P.htf = hc > h20 && h20 > h50 ? 25 : hc < h20 && h20 < h50 ? -25 : hc > h50 ? 8 : hc < h50 ? -8 : 0; sc += P.htf; mx += 25; htf = P.htf >= 25 ? 1 : P.htf <= -25 ? -1 : 0; }
      }
    }
    const score = mx ? Math.round(sc * 100 / mx) : 0, dir = score >= C.trendMinScore ? 1 : score <= -C.trendMinScore ? -1 : 0;
    return { ok: true, dir, score, htf, ext: fin(atr) && atr > 0 && fin(e20) ? (c - e20) / atr : NaN, adx, P };
  }

  // ================================================================ v7.30.0 : FLUX ACHETEURS / VENDEURS
  // Quotex ne fournit pas de volume réel : acheteurs/vendeurs sont ESTIMÉS à partir des ticks de prix (hausse = pression acheteuse, baisse = pression vendeuse)
  // et, faute de ticks, de la forme de la bougie OHLC. Résultat = estimation, pas le carnet d'ordres.
  Object.assign(S, { flowGate: true, flowN: 8, flowMin: 58, flowMinTicks: 12, _flowC: null, _flowBt: {} });
  const flowOhlc = c => { const r = c.h - c.l; if (!(r > 0)) return 0.5; return Math.max(0, Math.min(1, ((c.c - c.l) + (c.h - c.o)) / (2 * r))); };
  function flowTickSplit(tk, t0, t1) {   // ticks [ts,prix] triés ; bornes [t0,t1[ par recherche dichotomique
    let lo = 0, hi = tk.length; while (lo < hi) { const m = (lo + hi) >> 1; if (tk[m][0] < t0) lo = m + 1; else hi = m; }
    let up = 0, dn = 0, fl = 0, uv = 0, dv = 0, prev = null;
    for (let i = lo; i < tk.length && tk[i][0] < t1; i++) { const p = tk[i][1]; if (prev !== null) { const d = p - prev; if (d > 0) { up++; uv += d; } else if (d < 0) { dn++; dv -= d; } else fl++; } prev = p; }
    return { up, dn, fl, uv, dv };
  }
  function flowCandle(c, tk, TF) {   // pourcentage acheteurs pour UNE bougie : ticks si assez nombreux (60 % comptage + 40 % amplitude), sinon forme OHLC
    const s = tk && tk.length ? flowTickSplit(tk, c.t, c.t + TF) : { up: 0, dn: 0, fl: 0, uv: 0, dv: 0 }, mv = s.up + s.dn;
    const o = flowOhlc(c);
    if (mv >= S.flowMinTicks) {
      const pc = s.up / mv, pv = (s.uv + s.dv) > 0 ? s.uv / (s.uv + s.dv) : 0.5, pb = 0.6 * pc + 0.4 * pv;
      return { t: c.t, buy: s.up, sell: s.dn, flat: s.fl, pb, src: 'ticks', n: mv, ohlc: o };
    }
    return { t: c.t, buy: 0, sell: 0, flat: 0, pb: o, src: 'ohlc', n: mv, ohlc: o };
  }
  function flowOf(asset, closed) {
    try {
      const TF = S.TF; if (!asset || !closed || closed.length < 3) return { ok: false, why: 'pas assez de bougies' };
      const tk = getTicks(asset), lastTick = tk.length ? tk[tk.length - 1][0] : 0, lastC = closed[closed.length - 1];
      const ck = asset + '|' + TF + '|' + lastC.t + '|' + tk.length + '|' + lastTick + '|' + S.flowN;
      if (S._flowC && S._flowC.k === ck) return S._flowC.v;
      const N = Math.max(3, Math.min(30, S.flowN | 0 || 8)), rec = closed.slice(-N).map(c => flowCandle(c, tk, TF));
      // bougie en formation (ticks du bucket courant, si plus récent que la dernière fermée)
      const curT = Math.floor(lastTick / TF) * TF; let cur = null;
      if (tk.length && curT > lastC.t) {
        const f = S._form && S._form.t === curT ? S._form : null;
        const oc = f ? { t: curT, o: f.o, h: f.h, l: f.l, c: f.c } : { t: curT, o: tk[0][1], h: tk[0][1], l: tk[0][1], c: tk[0][1] };
        cur = flowCandle(oc, tk, TF);
      }
      // moyenne pondérée des bougies récentes (les plus récentes pèsent plus : poids 1…N)
      let sw = 0, sp = 0, B = 0, V = 0; rec.forEach((x, i) => { const w = i + 1; sw += w; sp += w * x.pb; B += x.buy; V += x.sell; });
      const pRec = sw ? sp / sw : 0.5;
      const wc = cur ? Math.min(1, cur.n / 20) * 0.4 : 0;   // poids de la bougie en formation : 0 à 40 % selon le nombre de ticks reçus
      const pb = cur ? (1 - wc) * pRec + wc * cur.pb : pRec;
      // delta cumulé des 3 dernières bougies fermées vs variation de prix = divergence
      const l3 = rec.slice(-3), d3 = l3.reduce((a, x) => a + (x.pb - 0.5), 0), mv3 = closed[closed.length - 1].c - closed[Math.max(0, closed.length - 4)].c;
      const div = (mv3 > 0 && d3 < -0.15) ? -1 : (mv3 < 0 && d3 > 0.15) ? 1 : 0;   // -1 = hausse sans acheteurs (baissière), +1 = baisse sans vendeurs (haussière)
      const nT = rec.filter(x => x.src === 'ticks').length, edge = Math.max(50, Math.min(80, S.flowMin)) / 100;
      const dir = pb >= edge ? 1 : pb <= 1 - edge ? -1 : 0;
      const v = {
        ok: true, N, pctB: Math.round(pb * 1000) / 10, pctS: Math.round((1 - pb) * 1000) / 10, dir, div,
        nbBuy: B + (cur ? cur.buy : 0), nbSell: V + (cur ? cur.sell : 0), srcTicks: nT, srcOhlc: rec.length - nT,
        cur: cur ? { pctB: Math.round(cur.pb * 1000) / 10, pctS: Math.round((1 - cur.pb) * 1000) / 10, buy: cur.buy, sell: cur.sell, ticks: cur.n, src: cur.src } : null,
        recent: Math.round(pRec * 1000) / 10, bars: rec.map(x => ({ t: x.t, pctB: Math.round(x.pb * 100), buy: x.buy, sell: x.sell, src: x.src })), edge: Math.round(edge * 100)
      };
      S._flowC = { k: ck, v }; return v;
    } catch (e) { return { ok: false, why: 'erreur ' + (e && e.message) }; }
  }
  // contrôle sur l'historique : le flux (forme OHLC, seule donnée disponible sur toutes les bougies) prédit-il la bougie SUIVANTE sur cette paire / ce TF ?
  function flowBacktest(asset, closed) {
    try {
      if (!closed || closed.length < 60) return null;
      const k = asset + '|' + S.TF + '|' + closed[closed.length - 1].t; if (S._flowBt.k === k) return S._flowBt.v;
      const N = Math.max(3, S.flowN | 0 || 8), start = Math.max(N, closed.length - 400); let n = 0, w = 0;
      for (let i = start; i < closed.length - 1; i++) {
        let sw = 0, sp = 0; for (let j = 0; j < N; j++) { const x = closed[i - N + 1 + j]; if (!x) continue; sw += j + 1; sp += (j + 1) * flowOhlc(x); }
        const pb = sw ? sp / sw : 0.5; if (pb < S.flowMin / 100 && pb > 1 - S.flowMin / 100) continue;
        const nx = closed[i + 1]; if (nx.c === nx.o) continue; n++; if ((pb >= 0.5) === (nx.c > nx.o)) w++;
      }
      const v = n >= 25 ? { n, wr: w / n } : null; S._flowBt = { k, v }; return v;
    } catch (_) { return null; }
  }
  // veto : un signal à l'opposé du flux acheteurs/vendeurs est refusé (appliqué aussi en exécution forcée)
  function flowVeto(cs, closed, quiet) {
    if (!S.flowGate || cs.v === 'aucun') return;
    const a = S.lock || S.active, fl = flowOf(a, closed); cs.flow = fl;
    if (!fl.ok) return;   // flux non évaluable : on ne bloque pas (données insuffisantes)
    const dir = cs.v === 'CALL' ? 1 : -1, mine = dir === 1 ? fl.pctB : fl.pctS, why = [];
    if (fl.dir === -dir) why.push('flux opposé : ' + (dir === 1 ? 'vendeurs ' + fl.pctS : 'acheteurs ' + fl.pctB) + ' %');
    if (fl.cur && fl.cur.ticks >= 25 && ((dir === 1 ? fl.cur.pctB : fl.cur.pctS) < 40)) why.push('bougie en formation contraire (' + (dir === 1 ? 'vendeurs ' + fl.cur.pctS : 'acheteurs ' + fl.cur.pctB) + ' %)');
    if (fl.div === -dir) why.push('divergence : prix et flux en désaccord');
    cs.flowPct = mine;
    if (why.length) { cs.rejected = why.join(' ; '); if (!quiet) console.log('[qxSig] CONSENSUS ' + cs.v + ' rejeté (flux) : ' + cs.rejected); cs.v = 'aucun'; }
  }
  S.flowNow = () => {
    const a = S.lock || S.active; if (!a) { console.log('[qxSig] flux : aucune paire'); return null; }
    const all = candlesFor(a, S.TF).slice(-S.MAXC), curOpen = Math.floor((srvNowMs() / 1000) / S.TF) * S.TF, closed = all.length && all[all.length - 1].t >= curOpen ? all.slice(0, -1) : all;
    const fl = flowOf(a, closed); if (!fl.ok) { console.log('[qxSig] flux : ' + fl.why); return fl; }
    const bt = flowBacktest(a, closed);
    console.log('[qxSig] FLUX ' + a + ' TF' + S.TF + 's — ACHETEURS ' + fl.pctB + ' % (' + fl.nbBuy + ' hausses) | VENDEURS ' + fl.pctS + ' % (' + fl.nbSell + ' baisses) sur ' + fl.N + ' bougies' + (fl.cur ? ' | bougie en cours : A ' + fl.cur.pctB + ' % / V ' + fl.cur.pctS + ' % (' + fl.cur.ticks + ' ticks)' : '') + (bt ? ' | contrôle historique : ' + Math.round(bt.wr * 100) + ' % sur ' + bt.n + ' cas' : ''));
    console.table(fl.bars.map(b => ({ bougie: new Date(b.t * 1000).toLocaleTimeString(), 'acheteurs %': b.pctB, hausses: b.buy, baisses: b.sell, source: b.src })));
    return Object.assign({ backtest: bt }, fl);
  };
  S.flowInfo = () => { const r = { filtreFlux: S.flowGate, bougiesLues: S.flowN, seuilDominance: S.flowMin + ' %', ticksMiniParBougie: S.flowMinTicks }; console.table(r); return r; };
  S.setFlowGate = on => { S.flowGate = on !== false; S._flowC = null; console.log('[qxSig] filtre flux acheteurs/vendeurs =', S.flowGate ? 'ON' : 'OFF'); };
  S.setFlowN = n => { S.flowN = Math.max(3, Math.min(30, Math.round(Number(n)) || 8)); S._flowC = null; S._flowBt = {}; console.log('[qxSig] bougies lues pour le flux =', S.flowN); };
  S.setFlowMin = p => { S.flowMin = Math.max(50, Math.min(80, Math.round(Number(p)) || 55)); S._flowC = null; console.log('[qxSig] dominance requise =', S.flowMin, '%'); };
  // filtre de tendance : le signal confirmé doit aller DANS LE SENS de la tendance (mode strict : pas de tendance claire = pas de signal)
  function reinforce(cs, ind, closed, quiet) {
    try { flowVeto(cs, closed, quiet); } catch (_) {}
    if (cs.v === 'aucun' || !C.trendGuard || !ind) return;
    const dir = cs.v === 'CALL' ? 1 : -1, n = dir === 1 ? cs.b : cs.s, why = [], strict = C.trendMode === 'strict';
    if (ind.regime === 'RANGE / PLAT' && n < cs.need + 1) why.push('marché plat (ADX faible) : ' + (cs.need + 1) + ' stratégies requises, ' + n + ' reçues');
    if (ind.score * dir <= -3) { if (S.ctOn) cs.counter = true; else why.push('tendance de fond opposée (score ' + ind.score + ')'); }
    let t = null; try { t = closed ? trendOf(closed) : null; } catch (_) { t = null; }
    cs.trend = t;
    if (C.noCounter && !(t && t.ok)) why.push('tendance non évaluable' + (t && t.why ? ' (' + t.why + ')' : '') + ' : pas d\'ordre sans tendance connue');
    if (t && t.ok) {
      if (t.dir === -dir) { if (S.ctOn) cs.counter = true; else why.push('contre la tendance ' + trendName(t.dir) + ' (score ' + t.score + ')'); }
      else if (t.dir === 0) { if (strict) why.push('pas de tendance claire (score ' + t.score + ', il faut ±' + C.trendMinScore + ')'); else if (n < cs.need + 1) why.push('tendance latérale : ' + (cs.need + 1) + ' stratégies requises, ' + n + ' reçues'); }
      if (t.htf === -dir) { if (S.ctOn) cs.counter = true; else why.push('tendance supérieure ' + trendName(t.htf) + ' opposée'); }
      if (fin(t.ext) && t.ext * dir > C.trendExt) why.push('prix trop étendu (' + Math.abs(t.ext).toFixed(1) + ' ATR de l\'EMA20) : attendre un repli dans le sens de la tendance');
    }
    const hardCt = !S.ctOn && why.some(w => /contre la tendance|tendance de fond oppos|tendance supérieure/.test(w));
    if (why.length && S.force && !hardCt) { cs.softWarn = why.join(' ; '); return; }
    if (why.length) { cs.rejected = why.join(' ; '); if (!quiet) console.log('[qxSig] CONSENSUS ' + cs.v + ' rejeté : ' + cs.rejected); cs.v = 'aucun'; }
  }

  // ================================================================ horloge serveur & déclenchement à 00 pile
  const srvNowMs = () => Date.now() + S._srvOffsetMs;
  const bucketNow = () => Math.floor((srvNowMs() / 1000) / S.TF);
  let lastBucket = bucketNow(), provT = 0, openTimeout = null;

  function calibrateClock(ts) {
    if (S._qxClockOK) { if (ts % 1 === 0) S._lastLiveTs = ts; return; }   // l'horloge affichée par Quotex a la priorité
    const now = Date.now();
    if (ts % 1 !== 0) {
      const off = ts * 1000 - now;
      if (Math.abs(off) < 120000) { S._srvOffsetMs = Math.round(off); S._srvSynced = true; }
      return;
    }
    if (S._lastLiveTs > 0 && ts === S._lastLiveTs + 1) {
      const off = ts * 1000 - now;
      if (Math.abs(off) < 120000) { S._srvOffsetMs = Math.round(off); S._srvSynced = true; }
    }
    S._lastLiveTs = ts;
  }

  function scheduleNextOpen() {
    clearTimeout(openTimeout);
    const tfMs = S.TF * 1000;
    const nowMs = srvNowMs();
    const nextOpenMs = (Math.floor(nowMs / tfMs) + 1) * tfMs;
    const delay = Math.max(5, nextOpenMs - nowMs);
    openTimeout = setTimeout(() => {
      const b = bucketNow();
      if (b > lastBucket) {
        lastBucket = b;
        provT = Date.now();
        run(true, '00 pile');
      }
      scheduleNextOpen();
    }, delay);
  }

  // ================================================================ HORLOGE QUOTEX : lecture de l'heure affichée par la plateforme, seconde par seconde
  const DAY_MS = 86400000;
  const CLK_RE = /^(\d{1,2}):(\d{2}):(\d{2})(?:\s*(?:UTC|GMT)\s*([+\-\u2212]\s*\d{1,2})(?::?(\d{2}))?)?$/i;
  const wrapDay = x => (((x % DAY_MS) + DAY_MS * 1.5) % DAY_MS) - DAY_MS / 2;
  const pad2 = n => String(n).padStart(2, '0');
  Object.assign(S, { clkSync: true, clkTrimMs: 0, clkSel: null, _qxClockOK: false, _qxTzMs: null, _qxClockTxt: '', _clkEl: null, _clkBad: new WeakSet(), _clkSamples: [], _clkPrevSod: null, _clkGood: 0, _clkLastTxt: '', _clkFindAt: 0, _clkSampleAt: 0, _clkMO: null, _clkRaw: 0 });

  const parseClk = tx => {
    const m = String(tx || '').trim().match(CLK_RE); if (!m) return null;
    const h = +m[1], mi = +m[2], s = +m[3]; if (h > 23 || mi > 59 || s > 59) return null;
    let tz = null;
    if (m[4]) { const sg = /^[-\u2212]/.test(m[4]) ? -1 : 1; const hh = parseInt(m[4].replace(/[^\d]/g, ''), 10); tz = sg * (hh * 3600000 + (m[5] ? +m[5] * 60000 : 0)); }
    return { sod: (h * 3600 + mi * 60 + s) * 1000, tz };
  };
  const tzNowMs = () => (S._qxTzMs !== null ? S._qxTzMs : -new Date().getTimezoneOffset() * 60000);
  const fmtQx = (ms, withMs) => { const d = new Date(ms + tzNowMs()); return pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()) + ':' + pad2(d.getUTCSeconds()) + (withMs ? '.' + String(d.getUTCMilliseconds()).padStart(3, '0') : ''); };
  const tzLabel = () => { const t = Math.round(tzNowMs() / 60000), a = Math.abs(t); return 'UTC' + (t < 0 ? '\u2212' : '+') + Math.floor(a / 60) + (a % 60 ? ':' + pad2(a % 60) : ''); };

  function findClockEl() {
    if (S.clkSel) { try { const e = document.querySelector(S.clkSel); if (e && parseClk(e.textContent)) return e; } catch (_) {} }
    const list = document.querySelectorAll('div,span,p,time,b,strong,small,li');
    for (const el of list) {
      if (el.childElementCount > 1 || S._clkBad.has(el) || (el.closest && el.closest('#qx-box,#qx-sig2'))) continue;
      const tx = (el.textContent || '').trim();
      if (tx.length < 7 || tx.length > 26 || !parseClk(tx)) continue;
      const r = el.getBoundingClientRect(); if (r.width < 6 || r.height < 6) continue;
      return el;
    }
    return null;
  }
  function attachClockMO(el) {
    try { if (S._clkMO) S._clkMO.disconnect(); S._clkMO = new MutationObserver(() => clockTick()); S._clkMO.observe(el, { characterData: true, childList: true, subtree: true }); } catch (_) {}
  }
  // à chaque changement de seconde affiché par Quotex, l'heure réelle vaut exactement HH:MM:SS.000 => on en déduit le décalage
  function clockTick() {
    if (!S.clkSync) return;
    const t0 = Date.now();
    if (!S._clkEl || !S._clkEl.isConnected) {
      if (t0 - S._clkFindAt < 1500) return;
      S._clkFindAt = t0;
      S._clkEl = findClockEl(); S._clkPrevSod = null; S._clkGood = 0; S._clkLastTxt = '';
      if (!S._clkEl) { if (S._qxClockOK && t0 - S._clkSampleAt > 15000) S._qxClockOK = false; return; }
      attachClockMO(S._clkEl);
    }
    const tx = (S._clkEl.textContent || '').trim();
    if (tx === S._clkLastTxt) return;
    S._clkLastTxt = tx;
    const p = parseClk(tx);
    if (!p) { S._clkBad.add(S._clkEl); S._clkEl = null; return; }
    if (S._clkPrevSod !== null) {
      const step = (((p.sod - S._clkPrevSod) % DAY_MS) + DAY_MS) % DAY_MS;
      if (step === 1000) S._clkGood++;
      else if (S._clkGood < 3) { S._clkBad.add(S._clkEl); S._clkEl = null; return; }   // pas une vraie horloge (compte à rebours, etc.)
      else { S._clkPrevSod = p.sod; return; }                                        // seconde sautée (onglet en arrière-plan)
    }
    S._clkPrevSod = p.sod;
    if (S._clkGood < 3) return;                                                       // validation : 3 secondes consécutives
    const utcMod = t0 % DAY_MS;
    let diff, tz;
    if (p.tz !== null) { tz = p.tz; diff = wrapDay(p.sod - tz - utcMod); }
    else { const d0 = wrapDay(p.sod - utcMod); tz = Math.round(d0 / 900000) * 900000; diff = d0 - tz; }
    if (Math.abs(diff) > 300000) return;
    const sm = S._clkSamples; sm.push(diff); if (sm.length > 9) sm.shift();
    const med = Math.round([...sm].sort((a, b) => a - b)[sm.length >> 1]);
    const prev = S._srvOffsetMs;
    S._clkRaw = med; S._qxTzMs = tz; S._qxClockOK = true; S._srvSynced = true; S._clkSampleAt = t0; S._qxClockTxt = tx;
    S._srvOffsetMs = med + (S.clkTrimMs || 0);
    if (Math.abs(S._srvOffsetMs - prev) > 40) scheduleNextOpen();
  }
  function paintClock() {
    const e = document.getElementById('qx-clk'); if (!e) return;
    const ok = S._qxClockOK;
    const s = '\u23F1 ' + fmtQx(srvNowMs()) + ' \u00B7 ' + tzLabel() + (ok ? ' \u00B7 SYNC QUOTEX' : S._srvSynced ? ' \u00B7 SYNC FLUX' : ' \u00B7 HORLOGE LOCALE');
    if (e._s !== s) { e._s = s; e.textContent = s; e.style.color = ok ? '#7dffb8' : S._srvSynced ? '#fbbf24' : '#94a3b8'; }
  }

  // ---- paire ACTIVE (v7.0.5) : le flux contient des ticks d'historique et d'autres actifs ; « dernier tick reçu » faisait sauter la paire.
  //      Règle : 1) la paire lue à l'écran (en-tête du terminal) 2) sinon l'actif au flux vif dominant (avec hystérésis)
  S._lv = {}; S.pairSrc = '-'; S._pairDom = null;
  const pairDecay = (r, now) => r.n * Math.pow(0.5, (now - r.t) / 4000);
  function pairNoteTick(asset) {
    const now = Date.now(), r = S._lv[asset] || (S._lv[asset] = { n: 0, t: now });
    r.n = pairDecay(r, now) + 1; r.t = now;
    let best = null, bn = 0;
    for (const k in S._lv) { const n = pairDecay(S._lv[k], now); if (n > bn) { bn = n; best = k; } }
    const d = S._pairDom, dl = d && S._lv[d.id];
    // l'écran fait foi seulement si cette paire reçoit réellement des ticks (évite les onglets / listes qui affichent d'autres paires)
    if (d && d.id && now - d.at < 20000 && S.ticks[d.id] && dl && pairDecay(dl, now) >= bn * 0.3) { if (S.active !== d.id) { S.active = d.id; S.pairSrc = 'écran'; } return; }
    if (!best) return;
    if (!S.active || !S._lv[S.active]) { S.active = best; S.pairSrc = 'flux'; return; }
    if (best !== S.active && bn > pairDecay(S._lv[S.active], now) * 1.5 + 1) { S.active = best; S.pairSrc = 'flux'; }
  }
  // ---- v7.5.0 : SUIVI LIVE DE LA BOUGIE — chaque mouvement de prix met à jour la bougie en formation, TOUS les indicateurs et TOUTES les stratégies (analyse profonde en continu)
  Object.assign(S, { liveOn: true, liveMs: 250, liveRenderMs: 1000, _liveAt: 0, _liveCost: 0, _liveRenderAt: 0, _liveN: 0, _form: null, _liveErr: 0 });
  function formTick(asset, ts, p) {   // bougie en formation, alignée sur celle du terminal (ouverture de l'historique plateforme si on a rejoint en cours de bougie)
    const tb = Math.floor(ts / S.TF), k = asset + '|' + S.TF + '|' + tb, f = S._form;
    if (!f || f.k !== k) {
      let seed = null; try { const cs = candlesFor(asset, S.TF), L = cs[cs.length - 1]; if (L && L.t === tb * S.TF) seed = L; } catch (_) {}
      S._form = { k, t: tb * S.TF, o: seed ? seed.o : p, h: seed ? Math.max(seed.h, p) : p, l: seed ? Math.min(seed.l, p) : p, c: p, n: 1, up: 0, dn: 0, last: p };
      return;
    }
    if (p > f.h) f.h = p; if (p < f.l) f.l = p;
    if (p > f.last) f.up++; else if (p < f.last) f.dn++;
    f.last = p; f.c = p; f.n++;
  }
  function liveRender() {   // repeint le panneau sans casser la saisie ni le défilement
    const ae = document.activeElement, b = document.getElementById('qx-b');
    if (ae && ae.closest && ae.closest('#qx-box,#qx-sig2') && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
    const sc = []; if (b) b.querySelectorAll('*').forEach((e, i) => { if (e.scrollTop > 0) sc.push([i, e.scrollTop]); });
    const top = b ? b.scrollTop : 0;
    render();
    if (b) { b.scrollTop = top; if (sc.length) { const all = b.querySelectorAll('*'); sc.forEach(([i, v]) => { if (all[i]) all[i].scrollTop = v; }); } }
  }
  // ---- v7.10.0 : EXÉCUTION IMMÉDIATE — même chaîne de confirmation que run() (consensus -> fiabilité -> filtre de tendance), mais évaluée EN DIRECT sur la bougie en formation
  function instantCheck(a, all, prov) {
    if (!S.instantExec || !prov || !prov.sig) return;
    const last = all[all.length - 1]; if (!last) return;
    const nowS = srvNowMs() / 1000, curOpen = Math.floor(nowS / S.TF) * S.TF;
    if (last.t < curOpen) return;                                   // pas de bougie en formation
    const formT = last.t, key = a + '|' + S.TF, fk = key + '|' + formT;
    if (S._instFired[fk]) return;                                   // une seule transaction par bougie
    if (nowS - formT < S.instantMinSec) return;
    const closed = all.slice(0, -1); if (closed.length < 2) return;
    const cs = consensus(prov.sig);
    if (cs.v === 'aucun') { S._instPend = null; return; }
    cs.q = calQuality(key, prov.sig, cs.v);
    reinforce(cs, prov.ind, closed, true);
    if (!S.force && S.calGate > 0 && cs.v !== 'aucun' && cs.q != null && cs.q < S.calGate) cs.v = 'aucun';
    if (cs.v === 'aucun') { S._instPend = null; return; }
    // v7.18.0 : analyse profonde — on n'envoie que si la confiance atteint le seuil ; sinon on réévalue à chaque mouvement du prix
    cs.deep = deepScore(cs, prov.ind, closed, a); S._deepLast = cs.deep;
    if (!deepGateOk(cs.deep)) { S._instPend = null; deepLog(a, cs.v, cs.deep); return; }
    if (S.deepOn && S.deepBest) {   // laisse monter le score : on tire quand il cesse de progresser ou après 6 s dans la bougie
      const bk = fk + '|' + cs.v, pb = S._deepBest[bk] || (S._deepBest[bk] = { max: 0, at: Date.now(), since: Date.now() });
      if (cs.deep.score > pb.max) { pb.max = cs.deep.score; pb.at = Date.now(); }
      if (Date.now() - pb.at < 1500 && Date.now() - pb.since < 6000 && cs.deep.score < 90) return;
      const bks = Object.keys(S._deepBest); if (bks.length > 100) bks.slice(0, 50).forEach(k => delete S._deepBest[k]);
    }
    // anti-scintillement (0 ms par défaut = exécution immédiate)
    const nowMs = Date.now();
    if (!S._instPend || S._instPend.fk !== fk || S._instPend.dir !== cs.v) S._instPend = { fk, dir: cs.v, since: nowMs };
    if (nowMs - S._instPend.since < S.instantHoldMs) return;
    S._instFired[fk] = true; S._instPend = null;
    const ks = Object.keys(S._instFired); if (ks.length > 400) ks.slice(0, 200).forEach(k => delete S._instFired[k]);
    const price = last.c;
    console.log(`%c[qxSig] SIGNAL CONFIRMÉ EN DIRECT (${fmtQx(srvNowMs(), true)}, +${Math.round((nowS - formT) * 10) / 10}s après l'ouverture) : ${cs.v} ${a} (${cs.b} CALL / ${cs.s} PUT)${cs.q != null ? ' | fiabilité ' + Math.round(cs.q * 100) + ' %' : ''} → EXÉCUTION IMMÉDIATE`+(cs.deep?' | CONFIANCE '+cs.deep.score+'/100':''), 'font-weight:bold;font-size:14px;color:#34d399');
    announceConsensus(a, cs); try { sig2Signal(a, cs); } catch (_) {}
    applyConfirmedTrade(a, S.TF, cs, price, formT, true, false);
    const fr = {}; for (const id in prov.sig) if (prov.sig[id]) fr[id] = 1;
    notifyTelegram(a, S.TF, cs, prov.sig, prov.note || {}, price, formT, fr);
  }
  function liveStep() {   // recalcul complet à chaque mouvement (cadence adaptative : jamais plus de ~30 % du temps CPU)
    if (!S.liveOn) return;
    const t0 = performance.now(); if (t0 - S._liveAt < Math.max(S.liveMs, S._liveCost * 3)) return;
    const a = S.lock || S.active; if (!a || !S.last || S.last.wait || S.last.asset !== a || S.last.TF !== S.TF) return;
    S._liveAt = t0;
    try {
      const all = candlesFor(a, S.TF).slice(-S.MAXC); if (all.length < 3) return;
      S.last.prov = calPrune(a + '|' + S.TF, evalAll(all)); S.last.price = all[all.length - 1].c; S.last.time = new Date(); S._liveN++;
      instantCheck(a, all, S.last.prov);
      if (t0 - S._liveRenderAt >= S.liveRenderMs) { S._liveRenderAt = t0; liveRender(); }
    } catch (e) { if (!S._liveErr++) console.warn('[qxSig] suivi live :', e); }
    S._liveCost = performance.now() - t0;
  }
  function addTick(asset, ts, price, isLive) {
    const a = S.ticks[asset] || (S.ticks[asset] = []);
    if (isLive) pairNoteTick(asset); else if (!S.active) S.active = asset;
    if (a.length && ts < a[a.length - 1][0]) S.needSort[asset] = true;
    a.push([ts, price]); if (a.length > S.MAXTICKS) a.splice(0, a.length - S.MAXTICKS);
    if (isLive && asset === (S.lock || S.active) && Math.abs(ts - Date.now() / 1000) < 120) {
      calibrateClock(ts);
      formTick(asset, ts, price);
      const tb = Math.floor(ts / S.TF);
      if (tb > lastBucket) {
        lastBucket = tb; provT = Date.now();
        scheduleNextOpen();
        run(true, 'ouverture 00');
      } else if (!S._gotOpenTick[asset + '|' + tb]) {
        S._gotOpenTick[asset + '|' + tb] = true;
        refreshProv(); S._liveAt = performance.now();
      } else liveStep();
    }
  }
  function getTicks(asset) { const a = S.ticks[asset] || []; if (S.needSort[asset]) { a.sort((x, y) => x[0] - y[0]); S.needSort[asset] = false; } return a; }
  function build(ticks, TF) {
    const out = []; let cur = null;
    for (const [t, p] of ticks) { const b = Math.floor(t / TF) * TF; if (!cur || cur.t !== b) { if (cur) out.push(cur); cur = { t: b, o: p, h: p, l: p, c: p }; } else { if (p > cur.h) cur.h = p; if (p < cur.l) cur.l = p; cur.c = p; } }
    if (cur) out.push(cur); return out;
  }

  // ---- historique de bougies envoyé par la plateforme + agrégation + fusion avec les ticks live
  const NEED = {2:30,3:90,5:20,6:35,8:10,9:25,10:25,12:35,13:55,14:40,15:45,17:45,18:60,20:105,21:235,22:62,24:35,25:25,27:40,28:125,30:95,31:55,33:65,34:155,35:30,36:10,39:30,41:205,42:40,43:205,44:30,45:205,46:205,47:60,48:30,49:25,50:20,51:210,52:105,53:20,54:30,55:60,56:60,57:30,58:50,59:60,60:70,61:60,62:60,63:110,64:60,65:30,66:80,67:60,68:60,69:45,70:60};
  function addHist(asset, period, rows) {
    const ok = rows.filter(r => Array.isArray(r) && r.length >= 5 && typeof r[0] === 'number' && r[0] > 1e9 && r.slice(1, 5).every(v => typeof v === 'number'));
    if (ok.length < 2) return false;
    const T = r => r[0] > 1e12 ? Math.round(r[0] / 1000) : Math.floor(r[0]);
    if (!VALID_TF.includes(period)) { const d = []; for (let i = 1; i < Math.min(ok.length, 20); i++) d.push(T(ok[i]) - T(ok[i - 1])); d.sort((a, b) => a - b); period = d[Math.floor(d.length / 2)]; }
    if (!VALID_TF.includes(period)) return false;
    const key = asset + '|' + period, map = new Map((S.hist[key] || []).map(c => [c.t, c]));
    for (const r of ok) {
      const v = r.slice(1, 5), hi = Math.max(...v), lo = Math.min(...v); let o, c;
      if (r[2] === hi && r[3] === lo) { o = r[1]; c = r[4]; }
      else { o = r[1]; c = r[2]; }
      map.set(Math.floor(T(r) / period) * period, { t: Math.floor(T(r) / period) * period, o, h: hi, l: lo, c });
    }
    S.hist[key] = [...map.values()].sort((a, b) => a.t - b.t);
    S._dirty = true; return true;
  }
  function aggregate(cs, TF) {
    const out = []; let cur = null;
    for (const x of cs) { const b = Math.floor(x.t / TF) * TF; if (!cur || cur.t !== b) { if (cur) out.push(cur); cur = { t: b, o: x.o, h: x.h, l: x.l, c: x.c }; } else { cur.h = Math.max(cur.h, x.h); cur.l = Math.min(cur.l, x.l); cur.c = x.c; } }
    if (cur) out.push(cur); return out;
  }
  function candlesFor(asset, TF) {
    const tc = build(getTicks(asset), TF);
    let h = S.hist[asset + '|' + TF];
    if (!h || !h.length) {
      const ps = Object.keys(S.hist).filter(k => k.startsWith(asset + '|')).map(k => +k.split('|')[1]).filter(q => q < TF && TF % q === 0).sort((x, y) => y - x);
      if (ps.length) h = aggregate(S.hist[asset + '|' + ps[0]], TF);
    }
    if (!h || !h.length) return tc;
    const out = h.slice(), last = out[out.length - 1];
    for (const c of tc) {
      if (c.t === last.t) { last.h = Math.max(last.h, c.h); last.l = Math.min(last.l, c.l); last.c = c.c; }
      else if (c.t > last.t) out.push(c);
    }
    return out;
  }
  let schedT = null;
  const sched = () => { clearTimeout(schedT); schedT = setTimeout(() => { S._dirty = false; run(false, 'historique'); }, 450); };

  // ================================================================ envoi des signaux confirmés vers Telegram (@momotrad_bot)
  const escHtml = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  async function sendTelegramText(htmlText, proxyPayload) {
    if (!S.tgEnabled) return;
    if (S.tgToken && S.tgChatId) {
      const safeTok = encodeURIComponent(S.tgToken).replace(/%3A/gi, ':');
      const base = `https://api.telegram.org/bot${safeTok}/sendMessage`;
      try {
        const res = await fetch(base, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: S.tgChatId, text: htmlText, parse_mode: 'HTML', disable_web_page_preview: true })
        });
        if (!res.ok) console.warn('[qxSig] Telegram HTTP', res.status);
        else console.log('[qxSig] signal envoyé à @momotrad_bot');
      } catch (e) {
        try {
          const plain = htmlText.replace(/<[^>]+>/g, '');
          const img = new Image();
          img.src = `${base}?chat_id=${encodeURIComponent(S.tgChatId)}&text=${encodeURIComponent(plain)}`;
        } catch (_) {}
      }
      return;
    }
    if (S.tgProxyUrl && proxyPayload) {
      try {
        const res = await fetch(`${S.tgProxyUrl}/api/telegram/send`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(proxyPayload)
        });
        if (!res.ok) console.warn('[qxSig] relais Telegram HTTP', res.status, '— configurez __qxSig.setTelegram(TOKEN, CHAT_ID)');
        else console.log('[qxSig] signal relayé vers @momotrad_bot');
      } catch (e) { console.warn('[qxSig] proxy Telegram inaccessible — utilisez __qxSig.setTelegram(TOKEN, CHAT_ID)', e); }
    } else {
      console.warn('[qxSig] Telegram non configuré : exécutez __qxSig.setTelegram(TOKEN, CHAT_ID)');
    }
  }

  function notifyTelegram(asset, TF, cs, sig, note, price, lastT, fresh) {
    if (!S.tgEnabled || !fresh) return;
    const activeIds = Object.keys(sig).map(Number).filter(id => sig[id] !== 0);
    if (!activeIds.length) return;
    const hasConsensus = cs.v === 'CALL' || cs.v === 'PUT';
    if (!hasConsensus && !S.tgSendIndividual) return;
    const sentKey = `${asset}|${TF}|${lastT}|${cs.v}|${activeIds.join(',')}`;
    if (S._tgSent[sentKey]) return;
    S._tgSent[sentKey] = true;

    const dir = hasConsensus ? cs.v : (sig[activeIds[0]] === 1 ? 'CALL' : 'PUT');
    const exp = hasConsensus ? cs.exp : stratExp(activeIds[0]);
    const tfLbl = TF >= 60 ? Math.round(TF / 60) + 'm' : TF + 's';
    const arrow = dir === 'CALL' ? '🟢 CALL (HAUSSE)' : '🔴 PUT (BAISSE)';
    const timeStr = fmtMs(new Date());
    const sigItems = activeIds.slice(0, 10).map(id => ({
      id, name: STR[id][0], dir: sig[id] === 1 ? 'CALL' : 'PUT', exp: stratExp(id), note: note[id] || ''
    }));
    const lines = [
      `<b>🇩🇿 SNIPER -DZ // ${arrow}</b> · <b>${escHtml(asset)}</b>`,
      `Période transaction : <b>${exp}</b> | TF graphique : ${escHtml(tfLbl)}`,
      `Consensus : ${cs.b}↑ / ${cs.s}↓ | Prix : ${escHtml(price)}`,
      ...(cs.trend && cs.trend.ok ? [`Tendance : <b>${trendName(cs.trend.dir)}</b> (score ${cs.trend.score})${cs.trend.htf ? ' · supérieure ' + trendName(cs.trend.htf) : ''}`] : []),
      `Ouverture 00 pile : ${escHtml(timeStr)}`,
      '',
      '<b>Stratégies confirmées :</b>',
      ...sigItems.map(s => `• S${s.id} ${escHtml(s.name)} → ${s.dir} [${s.exp}]${s.note ? ' (' + escHtml(s.note) + ')' : ''}`)
    ];
    sendTelegramText(lines.join('\n'), {
      type: 'signal', asset, tf: TF, direction: dir, period: exp,
      calls: cs.b, puts: cs.s, price, time: timeStr, signals: sigItems
    });
  }

  // ================================================================ détection des boutons CALL (buy) / PUT (sell)
  S._btnCache = {}; S._lastClick = {}; S.demoOnly = true;
  const BTN_TXT = {
    CALL: /^(call|up|buy|higher|rise|long|haut|hausse|achat|acheter|monter|hausser)$/i,
    PUT: /^(put|down|sell|lower|fall|short|bas|baisse|vente|vendre|descendre|baisser)$/i
  };
  const BTN_TOK = {
    CALL: new Set(['call', 'up', 'buy', 'higher', 'rise', 'long', 'green', 'success', 'positive', 'bull']),
    PUT: new Set(['put', 'down', 'sell', 'lower', 'fall', 'short', 'red', 'danger', 'negative', 'bear'])
  };
  const OPP = d => d === 'CALL' ? 'PUT' : 'CALL';
  const normTxt = s => String(s || '').replace(/\s+/g, ' ').trim();
  const tokensOf = el => { const c = el && el.className; const s = c && c.baseVal !== undefined ? c.baseVal : c; return String(s || '').toLowerCase().split(/[\s_-]+/).filter(Boolean); };
  const attr = (el, n) => (el.getAttribute && el.getAttribute(n)) || '';
  const isVisible = el => { if (!el || !el.isConnected) return false; const r = el.getBoundingClientRect(); if (r.width < 12 || r.height < 12) return false; const cs = getComputedStyle(el); return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05; };
  const isDisabledEl = el => { for (let e = el, k = 0; e && k < 3; e = e.parentElement, k++) { if (e.disabled || attr(e, 'aria-disabled') === 'true' || tokensOf(e).includes('disabled')) return true; } return false; };
  const parseRGB = s => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const colorKind = el => { for (let e = el, k = 0; e && k < 3; e = e.parentElement, k++) { const c = parseRGB(getComputedStyle(e).backgroundColor); if (c && c.a > 0.3) { if (c.g > c.r + 35 && c.g > c.b + 15) return 'CALL'; if (c.r > c.g + 45 && c.r > c.b + 35) return 'PUT'; return null; } } return null; };
  const describeEl = el => { const t = tokensOf(el).slice(0, 3).join('.'); return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${t ? ' .' + t : ''} ${normTxt(el.innerText || el.textContent).slice(0, 16)}`; };

  function scoreBtn(el, dir) {
    const o = OPP(dir); let sc = 0;
    const tx = normTxt(el.innerText || el.textContent);
    if (BTN_TXT[dir].test(tx)) sc += 50;
    else if (BTN_TXT[o].test(tx)) sc -= 100;
    else if (tx.length <= 24) {
      const w = tx.toLowerCase().split(/[^a-zà-ÿ]+/).filter(Boolean);
      if (w.some(x => BTN_TXT[dir].test(x))) sc += 25;
      if (w.some(x => BTN_TXT[o].test(x))) sc -= 40;
    }
    const hint = [attr(el, 'aria-label'), el.title, attr(el, 'data-testid'), attr(el, 'data-test'), attr(el, 'data-action'), attr(el, 'data-direction'), attr(el, 'data-type'), attr(el, 'name'), el.id, attr(el, 'value')].join(' ').toLowerCase().split(/[^a-zà-ÿ]+/).filter(Boolean);
    if (hint.some(x => BTN_TOK[dir].has(x) || BTN_TXT[dir].test(x))) sc += 40;
    if (hint.some(x => BTN_TOK[o].has(x) || BTN_TXT[o].test(x))) sc -= 60;
    let ctx = false;
    for (let e = el, k = 0; e && k < 4; e = e.parentElement, k++) {
      const tk = tokensOf(e), w = k === 0 ? 25 : 10;
      if (tk.some(t => BTN_TOK[dir].has(t))) sc += w;
      if (tk.some(t => BTN_TOK[o].has(t))) sc -= w;
    }
    for (let e = el, k = 0; e && k < 7; e = e.parentElement, k++) if (tokensOf(e).some(t => ['deal', 'trade', 'trading', 'order', 'invest', 'sidebar'].includes(t))) { ctx = true; break; }
    if (ctx) sc += 12;
    const ck = colorKind(el); if (ck === dir) sc += 30; else if (ck === o) sc -= 60;
    const r = el.getBoundingClientRect(), area = r.width * r.height;
    // sur mobile/tablette les boutons de trade ne sont pas forcément à droite : on accepte aussi le bas de l'écran
    if (r.left > innerWidth * 0.5 || r.top > innerHeight * 0.6) sc += 8;
    if (area >= 1500 && area <= 90000) sc += 8; else if (area > 200000) sc -= 50;
    if (el.tagName === 'BUTTON' || attr(el, 'role') === 'button') sc += 8;
    return sc;
  }

  function scanButtons() {
    const pool = Array.from(document.querySelectorAll('button,[role=button],a,[class*=btn],[class*=button],[class*=deal]'))
      .filter(el => !el.closest('#qx-box,#qx-sig2') && isVisible(el) && normTxt(el.innerText || el.textContent).length <= 30 && !el.querySelector('button,[role=button]'));
    const all = {};
    for (const d of ['CALL', 'PUT']) all[d] = pool.map(el => ({ el, sc: scoreBtn(el, d), dis: isDisabledEl(el) })).filter(x => x.sc >= 40).sort((a, b) => b.sc - a.sc);
    let c = all.CALL[0], p = all.PUT[0];
    if (c && p && c.el === p.el) { if (c.sc >= p.sc) p = all.PUT.find(x => x.el !== c.el); else c = all.CALL.find(x => x.el !== p.el); }
    return { CALL: c || null, PUT: p || null, all };
  }

  function findTradeButton(dir, fresh) {
    const cs = dir === 'CALL' ? S.callSelector : S.putSelector;
    if (cs) { try { const el = document.querySelector(cs); if (el && isVisible(el)) return { el, via: 'sélecteur appris' }; } catch (_) {} }
    const ca = S._btnCache[dir];
    if (!fresh && ca && isVisible(ca.el) && Date.now() - ca.t < 5000) return { el: ca.el, via: 'cache' };
    const x = scanButtons()[dir];
    if (x) { S._btnCache[dir] = { el: x.el, t: Date.now() }; return { el: x.el, via: 'auto (score ' + x.sc + ')' }; }
    return null;
  }

  function fireClick(el) {
    const r = el.getBoundingClientRect(), x = Math.round(r.left + r.width / 2), y = Math.round(r.top + r.height / 2);
    const base = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, buttons: 1 };
    const fire = (T, t, extra) => el.dispatchEvent(new T(t, Object.assign({}, base, extra)));
    try { if (window.PointerEvent) fire(PointerEvent, 'pointerdown', { pointerId: 1, pointerType: 'mouse', isPrimary: true }); } catch (_) {}
    fire(MouseEvent, 'mousedown');
    try { if (window.PointerEvent) fire(PointerEvent, 'pointerup', { pointerId: 1, pointerType: 'mouse', isPrimary: true, buttons: 0 }); } catch (_) {}
    fire(MouseEvent, 'mouseup', { buttons: 0 });
    fire(MouseEvent, 'click', { buttons: 0 });
  }

  function clickTrade(dir) {
    if (S.demoOnly && !/demo/i.test(location.href)) return { ok: false, info: 'bloqué : page non démo (S.demoOnly = false pour lever)' };
    const now = Date.now();
    if (S._lastClick[dir] && now - S._lastClick[dir] < 3000) return { ok: false, info: 'anti-double-clic (3 s)' };
    const f = findTradeButton(dir) || findTradeButton(dir, true);
    if (!f) return { ok: false, info: 'bouton ' + dir + ' introuvable' };
    if (isDisabledEl(f.el)) return { ok: false, info: 'bouton ' + dir + ' désactivé' };
    fireClick(f.el); S._lastClick[dir] = now;
    return { ok: true, info: describeEl(f.el) + ' via ' + f.via };
  }

  function cssPath(el) {
    const esc = s => (window.CSS && CSS.escape) ? CSS.escape(s) : s;
    if (el.id && document.querySelectorAll('#' + esc(el.id)).length === 1) return '#' + esc(el.id);
    const parts = []; let e = el;
    for (let k = 0; e && e.nodeType === 1 && e !== document.body && k < 5; k++, e = e.parentElement) {
      let p = e.tagName.toLowerCase();
      const cls = Array.from(e.classList || []).filter(c => !/\d{3,}|^(active|hover|focus|selected|disabled)$/i.test(c)).slice(0, 2);
      if (cls.length) p += '.' + cls.map(esc).join('.');
      const sib = e.parentElement ? Array.from(e.parentElement.children).filter(x => x.tagName === e.tagName) : [];
      if (sib.length > 1) p += ':nth-of-type(' + (sib.indexOf(e) + 1) + ')';
      parts.unshift(p);
      const sel = parts.join(' > ');
      try { if (document.querySelectorAll(sel).length === 1) return sel; } catch (_) {}
    }
    return parts.join(' > ');
  }

  // ================================================================ MISE & MARTINGALE (x2 après une perte) — DÉMO uniquement
  Object.assign(S, { martingale: true, mgFactor: 2, mgMax: 3, baseStake: null, _baseAuto: null, mgStep: 0, stakeSelector: null, _stakeEl: null, _lastSetStake: null, _peekAt: 0, _stakeLearnOff: null });
  const parseNum = s => {
    const m = String(s == null ? '' : s).match(/\d[\d\s.,]*/); if (!m) return null;
    let t = m[0].replace(/\s/g, '');
    if (/,\d{1,2}$/.test(t) && t.indexOf('.') < 0) t = t.replace(',', '.'); else t = t.replace(/,/g, '');
    const n = parseFloat(t); return Number.isFinite(n) ? n : null;
  };
  const fmtStake = n => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2));
  const baseStake = () => (S.baseStake != null ? S.baseStake : S._baseAuto);
  const nextStake = () => { const b = baseStake(); return b == null ? null : Math.round(b * Math.pow(S.mgFactor, S.mgStep) * 100) / 100; };

  function scoreStakeInput(el) {
    const v = String(el.value == null ? '' : el.value).trim();
    if (!v || v.indexOf('%') >= 0 || v.indexOf(':') >= 0) return -99;
    if (!/^[^\d-]{0,4}\d[\d\s.,]*[^\d]{0,4}$/.test(v)) return -99;
    const ty = (el.type || 'text').toLowerCase(); if (!/^(text|number|tel)$/.test(ty)) return -99;
    let sc = 0, inv = false, neg = false;
    const hint = [attr(el, 'name'), el.id, attr(el, 'placeholder'), attr(el, 'aria-label'), attr(el, 'data-testid')].join(' ').toLowerCase();
    if (/amount|invest|stake|montant|mise|sum|size/.test(hint)) sc += 40;
    for (let e = el, k = 0; e && k < 4; e = e.parentElement, k++) {
      const tx = (e.textContent || '').trim().toLowerCase();
      if (tx.length >= 3 && tx.length < 90) {
        if (/invest|amount|montant|mise|stake/.test(tx)) inv = true;
        if (/time|dur[ée]e|duration|expir|minute|second|payout|profit|gain/.test(tx)) neg = true;
      }
      if (tokensOf(e).some(t => ['invest', 'amount', 'stake'].includes(t))) inv = true;
    }
    if (inv) sc += 35; else if (neg) sc -= 40;
    for (let e = el, k = 0; e && k < 8; e = e.parentElement, k++) if (tokensOf(e).some(t => ['deal', 'trade', 'trading', 'sidebar', 'invest', 'investment'].includes(t))) { sc += 10; break; }
    return sc;
  }
  function findStakeInput() {
    if (S.stakeSelector) { try { const e = document.querySelector(S.stakeSelector); if (e) return e; } catch (_) {} }
    if (S._stakeEl && S._stakeEl.isConnected && isVisible(S._stakeEl)) return S._stakeEl;
    let best = null, bs = 0;
    document.querySelectorAll('input').forEach(el => {
      if ((el.closest && el.closest('#qx-box,#qx-sig2')) || el.disabled || !isVisible(el)) return;
      const sc = scoreStakeInput(el); if (sc > bs) { bs = sc; best = el; }
    });
    if (best && bs >= 30) { S._stakeEl = best; return best; }
    return null;
  }
  function setInputValue(el, str) {
    const proto = (typeof HTMLTextAreaElement !== 'undefined' && el instanceof HTMLTextAreaElement) ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const d = Object.getOwnPropertyDescriptor(proto, 'value');
    try { el.focus(); } catch (_) {}
    if (d && d.set) d.set.call(el, str); else el.value = str;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    try { el.blur(); } catch (_) {}
  }
  // règle la mise Quotex sur la mise de l'étape courante (base x 2^étape)
  function applyStake() {
    if (S.demoOnly && !/demo/i.test(location.href)) return { ok: false, info: 'bloqué : page non démo' };
    const el = findStakeInput();
    if (!el) return { ok: false, info: 'champ de mise introuvable (S.detectStake() / S.learnStake())' };
    const curN = parseNum(el.value);
    if (S.mgStep === 0 && S.baseStake == null && curN != null && curN > 0 && curN !== S._lastSetStake) S._baseAuto = curN;
    const amt = nextStake();
    if (amt == null) return { ok: false, info: 'mise de base inconnue (S.setBaseStake(10))' };
    const m = String(el.value).match(/^([^\d-]*)(\d[\d\s.,]*)(.*)$/);
    const str = (m ? m[1] : '') + fmtStake(amt) + (m ? m[3] : '');
    let changed = false;
    if (curN !== amt) { setInputValue(el, str); changed = true; }
    S._lastSetStake = amt;
    return { ok: true, info: 'mise ' + fmtStake(amt), amt, str, changed };
  }
  function mgOnResult(t) {
    if (!S.martingale) return;
    if (t.status === 'loss') {
      if (S.mgStep >= S.mgMax) { console.log('[qxSig] MARTINGALE : plafond de ' + S.mgMax + ' étapes atteint → retour à la mise de base'); S.mgStep = 0; }
      else S.mgStep++;
    } else if (t.status === 'win') S.mgStep = 0;
    const nx = nextStake();
    console.log('%c[qxSig] MARTINGALE : ' + t.status.toUpperCase() + ' → prochaine mise ' + (nx == null ? '?' : fmtStake(nx)) + ' (étape ' + S.mgStep + '/' + S.mgMax + ')', 'font-weight:bold');
    updateCtrl();
  }

  // ================================================================ SYNCHRO PÉRIODE : durée du terminal Quotex = période de l'alerte (changement automatique) — DÉMO uniquement
  Object.assign(S, { expSync: true, expStrict: true, expPreSync: true, expSelector: null, _expEl: null, _expLearnOff: null, _expState: null, _expLastSynced: null });
  const EXP_SEC = { '5s': 5, '15s': 15, '30s': 30, '1m': 60, '5m': 300 };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // texte -> secondes : "00:05:00", "05:00", "5 min", "5m", "M5", "300 s" (loose = accepte un libellé autour, ex. « Durée 5 min »)
  function parseDur(txt, loose) {
    let t = normTxt(txt).toLowerCase();
    if (!t) return null;
    if (loose) { const f = t.match(/\d{1,2}:\d{2}:\d{2}|\d{1,2}:\d{2}|\d{1,4}\s*(?:minutes?|mins?|min|мин|seconds?|secondes?|secs?|sec|m|s)\b|\bm\s?\d{1,3}\b/); if (!f) return null; t = f[0]; }
    if (t.length > 24) return null;
    let m = t.match(/^(\d{1,2}):(\d{2}):(\d{2})$/); if (m) return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]);
    m = t.match(/^(\d{1,2}):(\d{2})$/); if (m) return (+m[1]) * 60 + (+m[2]);
    m = t.match(/^(\d{1,3})\s*(?:minutes?|mins?|min|мин|m)$/); if (m) return (+m[1]) * 60;
    m = t.match(/^m\s?(\d{1,3})$/); if (m) return (+m[1]) * 60;
    m = t.match(/^(\d{1,4})\s*(?:seconds?|secondes?|secs?|sec|s)$/); if (m) return +m[1];
    return null;
  }
  // secondes -> texte dans le MÊME format que la valeur actuelle du terminal
  function fmtDur(sec, like) {
    const p = n => String(n).padStart(2, '0'), h = Math.floor(sec / 3600), mi = Math.floor((sec % 3600) / 60), s = sec % 60;
    if (/^\d{1,2}:\d{2}:\d{2}$/.test(like)) return p(h) + ':' + p(mi) + ':' + p(s);
    if (/^\d{1,2}:\d{2}$/.test(like)) return p(Math.floor(sec / 60)) + ':' + p(s);
    if (sec < 60) return sec + ' s';
    return Math.round(sec / 60) + ' min';
  }
  const readExpTxt = el => normTxt(!el ? '' : (el.tagName === 'INPUT' ? el.value : el.textContent));
  const expSecOf = el => parseDur(readExpTxt(el), !!S.expSelector);
  const isLeafMatch = (o, f) => !(o.children && o.children.length && Array.from(o.children).some(ch => f(readExpTxt(ch))));

  function scoreExpEl(el, stakeEl) {
    const txt = readExpTxt(el);
    if (txt.length > 24 || parseDur(txt, false) == null) return -99;
    let lab = false, hist = false;
    for (let e = el, k = 0; e && k < 5; e = e.parentElement, k++) {
      const tx = normTxt(e.textContent).toLowerCase();
      if (tx.length < 90 && /(^|[^a-z])(time|timer|duration|expir\w*)([^a-z]|$)|dur[ée]e|temps|время|минут/.test(tx)) lab = true;
      const tk = tokensOf(e);
      if (tk.some(t => ['time', 'timer', 'duration', 'expiration', 'expiry'].includes(t))) lab = true;
      if (tk.some(t => ['history', 'closed', 'table'].includes(t))) hist = true;
    }
    if (!lab) return -99;
    let sc = 35 + (txt.indexOf(':') >= 0 ? 12 : 0) - (hist ? 30 : 0);
    const r = el.getBoundingClientRect();
    if (r.left > innerWidth * 0.5 || r.top > innerHeight * 0.6) sc += 8;
    for (let e = el, k = 0; e && k < 8; e = e.parentElement, k++) if (tokensOf(e).some(t => ['deal', 'trade', 'trading', 'sidebar', 'control', 'controls'].includes(t))) { sc += 10; break; }
    { const stp = findExpSteppers(el); if (stp) { const pr = stp.plus.getBoundingClientRect(); if (Math.abs((pr.top + pr.height / 2) - (r.top + r.height / 2)) < 25) sc += 30; } }   // l'affichage est sur la même ligne que − / + (les préréglages non)
    if (stakeEl) { const q = stakeEl.getBoundingClientRect(); if (Math.hypot(q.left - r.left, q.top - r.top) < 500) sc += 15; }
    return sc;
  }
  function findExpControl() {
    if (S.expSelector) { try { const e = document.querySelector(S.expSelector); if (e) return e; } catch (_) {} }
    if (S._expEl && S._expEl.isConnected && isVisible(S._expEl) && parseDur(readExpTxt(S._expEl), false) != null) return S._expEl;
    const stakeEl = (() => { try { return findStakeInput(); } catch (_) { return null; } })();
    let best = null, bs = 0;
    document.querySelectorAll('input,button,div,span,p,a,li,label').forEach(el => {
      if ((el.closest && el.closest('#qx-box,#qx-sig2')) || !isVisible(el)) return;
      const tx = readExpTxt(el); if (!tx || tx.length > 24 || parseDur(tx, false) == null) return;
      if (!isLeafMatch(el, t => parseDur(t, false) != null)) return;
      const sc = scoreExpEl(el, stakeEl); if (sc > bs) { bs = sc; best = el; }
    });
    if (best && bs >= 40) { S._expEl = best; return best; }
    return null;
  }
  // option de la liste déroulante dont la durée = cible (la plus proche du contrôle)
  function findExpOption(el, target) {
    const rEl = el.getBoundingClientRect(); let best = null, bd = 1e9;
    document.querySelectorAll('li,div,span,button,a,p,[role=option],[role=menuitem],[role=button]').forEach(o => {
      if (o === el || o.contains(el) || (o.closest && o.closest('#qx-box,#qx-sig2')) || !isVisible(o)) return;
      const tx = readExpTxt(o); if (!tx || tx.length > 24 || parseDur(tx, false) !== target) return;
      if (!isLeafMatch(o, t => parseDur(t, false) === target)) return;
      const r = o.getBoundingClientRect(), d = Math.hypot(r.left - rEl.left, r.top - rEl.top);
      if (d < bd && d < 700) { bd = d; best = o; }
    });
    return best;
  }
  // boutons + / − voisins du contrôle de durée
  function findExpSteppers(el) {
    const isPlus = b => { const t = normTxt(b.textContent); return t === '+' || t === '＋' || tokensOf(b).some(x => ['plus', 'increase', 'inc', 'incr'].includes(x)); };
    const isMinus = b => { const t = normTxt(b.textContent); return t === '-' || t === '−' || t === '–' || t === '—' || tokensOf(b).some(x => ['minus', 'decrease', 'dec', 'decr'].includes(x)); };
    for (let e = el.parentElement, k = 0; e && k < 4; e = e.parentElement, k++) {
      const all = Array.from(e.querySelectorAll('button,[role=button],div,span,a,svg')).filter(b => b !== el && !b.contains(el) && !(b.closest && b.closest('#qx-box,#qx-sig2')) && isVisible(b));
      const plus = all.find(isPlus), minus = all.find(isMinus);
      if (plus && minus) return { plus, minus };
    }
    return null;
  }
  const closeExpPopup = () => { try { ['keydown', 'keyup'].forEach(t => document.dispatchEvent(new KeyboardEvent(t, { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true }))); } catch (_) {} };

  async function _applyExpiry(period) {
    const target = EXP_SEC[period];
    const rec = (ok, info, extra) => {
      S._expState = Object.assign({ period, ok, info, at: Date.now() }, extra || {});
      if (ok) console.log('%c[qxSig] TERMINAL QUOTEX : ' + info, 'font-weight:bold;color:#38bdf8');
      else console.log('%c[qxSig] TERMINAL QUOTEX : ' + info, 'font-weight:bold;color:#f87171');
      try { if (typeof updateMon === 'function') updateMon(true); } catch (_) {}
      return Object.assign({ ok, info }, extra || {});
    };
    if (!target) return rec(false, 'période inconnue : ' + period);
    if (S.demoOnly && !/demo/i.test(location.href)) return rec(false, 'bloqué : page non démo');
    let el = findExpControl();
    if (!el) return rec(false, 'contrôle de durée introuvable → S.detectExp() / S.learnExp() puis cliquez sur la case « Durée / Temps »');
    const cur = () => { el = findExpControl() || el; return expSecOf(el); };
    const ok = via => rec(true, 'durée du terminal = alerte ' + period + ' (' + readExpTxt(el) + ') via ' + via, { terminalSec: target, terminal: readExpTxt(el), changed: true });
    if (cur() === target) return rec(true, 'durée du terminal déjà sur ' + period + ' (' + readExpTxt(el) + ')', { terminalSec: target, terminal: readExpTxt(el), changed: false });
    const check = async ms => { await wait(ms); return cur() === target; };
    // 1) champ de saisie
    if (el.tagName === 'INPUT') {
      try { setInputValue(el, fmtDur(target, readExpTxt(el))); el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true })); } catch (_) {}
      if (await check(160)) return ok('saisie');
    }
    // 1b) préréglages déjà visibles (00:05 … 04:00:00) : clic direct, sans toucher à l'affichage
    { const op0 = findExpOption(el, target); if (op0) { fireClick(op0); if (await check(250)) return ok('préréglage'); } }
    // 2) liste déroulante : ouvrir puis choisir l'option
    fireClick(el); await wait(180);
    let opt = findExpOption(el, target);
    if (!opt) { await wait(220); opt = findExpOption(el, target); }
    if (opt) { fireClick(opt); if (await check(200)) return ok('liste'); }
    closeExpPopup(); await wait(80);
    // 3) boutons + / −
    const st = findExpSteppers(el);
    if (st) {
      let last = cur(), stuck = 0;
      for (let i = 0; i < 16; i++) {
        const c = cur(); if (c === target) return ok('boutons +/−');
        fireClick(c == null || c < target ? st.plus : st.minus); await wait(100);
        const n = cur(); if (n === last) { if (++stuck >= 2) break; } else stuck = 0; last = n;
      }
      if (cur() === target) return ok('boutons +/−');
    }
    const lu = cur();
    return rec(false, 'durée du terminal NON réglée sur ' + period + ' (lu : ' + readExpTxt(el) + ') → S.learnExp()', { terminalSec: lu, terminal: readExpTxt(el), changed: false });
  }
  let _expRun = null;
  function applyExpiry(period) {
    if (_expRun) return _expRun.then(() => applyExpiry(period));
    _expRun = _applyExpiry(period).catch(e => ({ ok: false, info: 'erreur synchro période : ' + (e && e.message) })).then(r => { _expRun = null; return r; });
    return _expRun;
  }
  // période connue d'avance (sans attendre l'alerte) : bouton 1M/5M fixé, ou TF >= 3 min -> 5m, TF < 1 min -> 1m
  const fixedExpPeriod = () => (S.expMode === '5s' || S.expMode === '15s' || S.expMode === '30s' || S.expMode === '1m' || S.expMode === '5m') ? S.expMode : S.TF >= 180 ? '5m' : S.TF <= 5 ? '5s' : S.TF <= 10 ? '15s' : S.TF <= 15 ? '30s' : S.TF < 60 ? '1m' : null;
  const expTimer = setInterval(() => {
    if (!S.expSync || !S.expPreSync || (!S.autoTrade && !S.panelMaster)) { S._expLastSynced = null; return; }
    const p = fixedExpPeriod(); if (!p || p === S._expLastSynced) return;
    S._expLastSynced = p; applyExpiry(p);
  }, 1500);

  function settleTrades(asset, price) {
    try { firstSigSettle(asset, price); } catch (_) {}
    const now = srvNowMs();
    let changed = false;
    for (const t of S._trades) {
      if (t.status === 'open' && t.asset === asset && now >= t.expiresAtMs) {
        t.closePrice = price;
        if (price === t.entryPrice) t.status = 'tie';
        else if ((t.direction === 'CALL' && price > t.entryPrice) || (t.direction === 'PUT' && price < t.entryPrice)) t.status = 'win';
        else t.status = 'loss';
        t.closeTimeMs = now;
        changed = true;
        if (t.counted !== false) mgOnResult(t);
        if (t.counted !== false && S.riskGuard) {
          S._consLoss = t.status === 'loss' ? (S._consLoss || 0) + 1 : t.status === 'win' ? 0 : (S._consLoss || 0);
          if (S.autoTrade && S._consLoss >= S.riskMaxLoss) { S.autoTrade = false; console.log('%c[qxSig] GARDE-FOU RISQUE : ' + S._consLoss + ' pertes consécutives → EXEC auto coupé (setAutoTrade(true) pour reprendre)', 'font-weight:bold;color:#f87171'); S._consLoss = 0; }
        }
        console.log(`[qxSig] CLÔTURE ${t.direction} ${t.asset} [${t.period}] = ${t.status.toUpperCase()} (entrée ${t.entryPrice} / sortie ${price})`);
        try { if (S.sig2Result) S.sig2Result(t); } catch (_) {}
      }
    }
    return changed;
  }

  // ---- v7.2.1 : jauge de risque dynamique (0-100 %) = volatilité (50 %) + pertes consécutives (30 %) + étape de martingale (20 %)
  Object.assign(S, { riskGaugeBlock: 0, _rgAt: 0, _rgVal: null });
  function riskGauge() {
    const now = Date.now(); if (now - S._rgAt < 3000) return S._rgVal;
    S._rgAt = now; S._rgVal = null;
    try {
      const a = S.lock || S.active; if (!a) return null;
      const cs = candlesFor(a, S.TF).slice(-70); if (cs.length < 60) return null;
      const tr = cs.map((x, k) => k === 0 ? x.h - x.l : Math.max(x.h - x.l, Math.abs(x.h - cs[k - 1].c), Math.abs(x.l - cs[k - 1].c)));
      const mean = (arr, n) => arr.slice(-n).reduce((p, q) => p + q, 0) / n, base = mean(tr, 50); if (!(base > 0)) return null;
      const vol = Math.max(0, Math.min(1, (mean(tr, 14) / base - 0.6) / 1.4));
      const ls = Math.min(1, (S._consLoss || 0) / Math.max(1, S.riskMaxLoss || 5)), mg = S.martingale ? Math.min(1, S.mgStep / Math.max(1, S.mgMax)) : 0;
      S._rgVal = Math.round(100 * (0.5 * vol + 0.3 * ls + 0.2 * mg));
    } catch (_) {}
    return S._rgVal;
  }
  S.riskGauge = riskGauge;
  S.setRiskGauge = n => { S.riskGaugeBlock = Math.max(0, Math.min(100, Number(n) || 0)); console.log('[qxSig] jauge de risque : ' + (S.riskGaugeBlock ? 'EXEC auto bloquée au-delà de ' + S.riskGaugeBlock + ' %' : 'affichage seul')); };
  // ================================================================ v7.12.0 : BARRIÈRE CONTRE-TENDANCE + VERROU « UNE TRANSACTION À LA FOIS »
  Object.assign(S, { _busyUntil: 0, _busyTrade: null, _execN: 0, _execAt: 0, _lastBlockLog: '' });
  const blockLog = msg => { const k = msg + '|' + Math.floor(Date.now() / 3000); if (S._lastBlockLog === k) return; S._lastBlockLog = k; console.log('%c[qxSig] ORDRE BLOQUÉ : ' + msg, 'font-weight:bold;color:#fb923c'); };
  // transaction en cours ? (envoi en cours, ordre ouvert jusqu'à l'expiration, ou résultat pas encore enregistré)
  function busyInfo() {
    const now = srvNowMs();
    if (S._execN > 0 && Date.now() - S._execAt < 20000) return { busy: true, why: 'un ordre est en cours d\'envoi', leftSec: null };
    if (now < S._busyUntil) return { busy: true, why: 'une transaction est en cours', leftSec: Math.ceil((S._busyUntil - now) / 1000) };
    const bt = S._busyTrade;
    if (bt && bt.status === 'open' && now < S._busyUntil + 12000) return { busy: true, why: 'résultat de la transaction précédente pas encore enregistré', leftSec: 0 };
    return { busy: false };
  }
  // barrière de tendance exécutée AU MOMENT de l'ordre (dernier filtre, indépendant du consensus)
  function trendGate(asset, TF, dir) {
    if (!C.noCounter) return { ok: true };
    const d = dir === 'CALL' ? 1 : -1, strict = C.trendMode === 'strict';
    let all = []; try { all = candlesFor(asset, TF).slice(-S.MAXC); } catch (_) { all = []; }
    if (all.length < 58) return { ok: false, why: 'tendance non évaluable (' + all.length + '/58 bougies)' };
    const curOpen = Math.floor(srvNowMs() / 1000 / TF) * TF, hasForm = all[all.length - 1].t >= curOpen;
    const closed = hasForm ? all.slice(0, -1) : all;
    let tc, tl;
    try { tc = trendOf(closed); tl = hasForm ? trendOf(all) : tc; } catch (e) { return { ok: false, why: 'erreur calcul tendance : ' + (e && e.message) }; }
    if (!tc || !tc.ok) return { ok: false, why: 'tendance non évaluable' + (tc && tc.why ? ' (' + tc.why + ')' : '') };
    if (tc.dir === -d) return { ok: false, counter: true, why: dir + ' CONTRE la tendance ' + trendName(tc.dir) + ' (score ' + tc.score + ')' };
    if (strict && tc.dir !== d) return { ok: false, why: dir + ' sans tendance claire dans son sens (score ' + tc.score + ', il faut ' + (d > 0 ? '+' : '-') + C.trendMinScore + ')' };
    if (tc.htf === -d) return { ok: false, counter: true, why: dir + ' contre la tendance supérieure ' + trendName(tc.htf) };
    if (tl && tl.ok) {
      if (tl.dir === -d) return { ok: false, counter: true, why: dir + ' : la bougie en formation s\'est retournée CONTRE ' + (d > 0 ? 'la hausse' : 'la baisse') + ' (score live ' + tl.score + ')' };
      if (tl.score * d < 0) return { ok: false, counter: true, why: dir + ' : score de tendance live du côté opposé (' + tl.score + ')' };
      if (tl.htf === -d) return { ok: false, counter: true, why: dir + ' : tendance supérieure live opposée' };
    }
    return { ok: true, trend: tc };
  }
  S.busyInfo = () => { const b = busyInfo(); console.log('[qxSig] verrou transaction :', b.busy ? 'OCCUPÉ — ' + b.why + (b.leftSec ? ' (encore ' + b.leftSec + ' s)' : '') : 'LIBRE', '| une seule à la fois =', C.oneAtATime ? 'ON' : 'OFF', '| barrière contre-tendance =', C.noCounter ? 'ON' : 'OFF'); return b; };
  S.releaseLock = () => { S._busyUntil = 0; S._busyTrade = null; S._execN = 0; console.log('[qxSig] verrou de transaction libéré à la main'); };
  S.setOneAtATime = on => { C.oneAtATime = on === undefined ? !C.oneAtATime : !!on; console.log('[qxSig] une seule transaction à la fois =', C.oneAtATime ? 'ON' : 'OFF'); };
  S.setNoCounter = on => { C.noCounter = on === undefined ? !C.noCounter : !!on; console.log('[qxSig] barrière contre-tendance =', C.noCounter ? 'ON (aucun ordre contre la tendance)' : 'OFF'); };

  // ================================================================ v7.18.0 : ANALYSE PROFONDE — score de confiance 0-100 (démo uniquement)
  Object.assign(S, { force: false, ctOn: false, ctExtra: 0, deepOn: true, deepMin: 65, deepBest: false, _deepLast: null, _deepBest: {}, _deepLog: '' });
  function deepScore(cs, ind, closed, asset) {
    if (!cs || (cs.v !== 'CALL' && cs.v !== 'PUT')) return { score: 0, parts: {}, why: ['pas de signal'] };
    const dir = cs.v === 'CALL' ? 1 : -1, n = dir === 1 ? cs.b : cs.s, opp = dir === 1 ? cs.s : cs.b;
    const P = {}, why = [], clamp = (x, a, b) => Math.max(a, Math.min(b, x)); let counter = !!cs.counter;
    // 1) force du consensus (20) : votes au-delà du minimum + écart avec le camp opposé
    P.votes = Math.round(clamp(((n - cs.need) / 4) * 12 + ((n - opp - 1) / 4) * 8, 0, 20));
    // 2) diversité des familles de stratégies (10)
    P.familles = Math.round(clamp(((cs.fam || 1) - 1) / 3 * 10, 0, 10));
    // 3) tendance (28) : score de tendance dans le sens + tendance supérieure alignée
    let t = cs.trend; if (!t && closed) { try { t = trendOf(closed); } catch (_) { t = null; } }
    if (t && t.ok) {
      P.tendance = Math.round(clamp(t.score * dir / 100, 0, 1) * 20);
      P.htf = t.htf === dir ? 8 : t.htf === 0 ? 3 : 0;
      if (t.score * dir < 0 || t.dir === -dir) counter = true;
      if (counter && fin(t.ext) && t.ext * dir < -1.5) { P.retour = Math.round(clamp((-t.ext * dir - 1.5) * 6, 0, 10)); why.push('retour à la moyenne'); }
      if (fin(t.ext) && t.ext * dir > 1.5) { P.etirement = -Math.round(clamp((t.ext * dir - 1.5) * 6, 0, 10)); why.push('prix étiré'); }
    } else { P.tendance = 0; P.htf = 0; why.push('tendance non évaluable'); }
    // 4) fiabilité calibrée de la paire (20) : taux de réussite historique des stratégies actives
    if (cs.q != null) P.fiabilite = Math.round(clamp((cs.q - 0.5) / 0.3, 0, 1) * 20); else { P.fiabilite = 6; why.push('calibrage absent'); }
    // 5) régime de marché ADX (12)
    const rg = ind && ind.regime; P.regime = rg === 'TENDANCE FORTE' ? 12 : rg === 'TENDANCE MOD.' ? 7 : 0;
    if (rg === 'RANGE / PLAT') why.push('marché plat');
    // 6) score des indicateurs synchronisés (10)
    P.indicateurs = ind && fin(ind.score) ? Math.round(clamp(ind.score * dir, 0, 4) * 2.5) : 0;
    // 6b) stratégies de confluence fortes (S61-S70) votant dans le même sens (max 10)
    { let ns = 0; if (cs.sig) for (const id of STRONG_IDS) if (cs.sig[id] === dir) ns++; P.fortes = Math.min(10, ns * 3); }
    // 6c) v7.30.0 : flux acheteurs/vendeurs (-12…+15) ; réduit de moitié si le contrôle historique de la paire montre que le flux ne prédit pas
    { let fl = cs.flow; if (!fl && closed) { try { fl = flowOf(asset, closed); } catch (_) { fl = null; } }
      if (fl && fl.ok) { const mine = dir === 1 ? fl.pctB : fl.pctS; let f = clamp((mine - 50) / 25, -1, 1) * (mine >= 50 ? 15 : 12); if (fl.div === dir) f += 3; if (fl.div === -dir) f -= 6;
        let bt = null; try { bt = closed ? flowBacktest(asset, closed) : null; } catch (_) {} if (bt && bt.wr < 0.5) { f *= 0.5; why.push('flux peu fiable sur cette paire (' + Math.round(bt.wr * 100) + ' %)'); }
        P.flux = Math.round(f); } }
    // 7) prudence : pénalité après des pertes consécutives (max -10)
    if (S._consLoss > 0) { P.serie = -Math.min(10, S._consLoss * 4); why.push(S._consLoss + ' perte(s) d\'affilée'); }
    let score = 0; for (const k in P) score += P[k];
    score = Math.round(clamp(score, 0, 100));
    if (counter) why.push('CONTRE-TENDANCE : seuil relevé de ' + S.ctExtra);
    return { score, parts: P, why, dir: cs.v, asset, q: cs.q, t: Date.now(), counter, need: S.deepMin + (counter ? S.ctExtra : 0) };
  }
  function deepGateOk(dp) { return S.force || !S.deepOn || (dp && dp.score >= (dp.need != null ? dp.need : S.deepMin)); }
  const deepLog = (a, v, dp) => { const k = a + '|' + v + '|' + dp.score + '|' + Math.floor(Date.now() / 5000); if (S._deepLog === k) return; S._deepLog = k; console.log('%c[qxSig] ANALYSE PROFONDE : ' + v + ' ' + a + ' confiance ' + dp.score + '/100 < seuil ' + (dp.need != null ? dp.need : S.deepMin) + ' → en attente' + (dp.why.length ? ' (' + dp.why.join(' ; ') + ')' : ''), 'color:#fbbf24'); };
  S.deepNow = () => {
    const a = S.lock || S.active; if (!a || !S.last || S.last.wait || !S.last.prov) { console.log('[qxSig] analyse profonde : pas assez de données'); return null; }
    const key = a + '|' + S.TF, all = candlesFor(a, S.TF).slice(-S.MAXC), closed = all.slice(0, -1);
    const cs = consensus(S.last.prov.sig); cs.q = calQuality(key, S.last.prov.sig, cs.v); reinforce(cs, S.last.prov.ind, closed, true);
    const dp = cs.v === 'aucun' ? { score: 0, parts: {}, why: ['aucun consensus' + (cs.rejected ? ' : ' + cs.rejected : '')] } : deepScore(cs, S.last.prov.ind, closed, a);
    S._deepLast = dp; console.log('[qxSig] ANALYSE PROFONDE ' + a + ' TF' + S.TF + 's : ' + (cs.v === 'aucun' ? 'AUCUN SIGNAL' : cs.v + ' — confiance ' + dp.score + '/100 (seuil ' + (dp.need != null ? dp.need : S.deepMin) + (dp.counter ? ' CONTRE-TENDANCE' : '') + ' : ' + (deepGateOk(dp) ? 'OK, exécutable' : 'insuffisant') + ')'), dp.why.join(' ; ')); console.table(dp.parts); return dp;
  };
  S.setCt = on => { S.ctOn = on === undefined ? !S.ctOn : !!on; C.noCounter = !S.ctOn; C.trendMode = S.ctOn ? 'souple' : 'strict'; console.log('[qxSig] ordres contre-tendance =', S.ctOn ? 'AUTORISÉS (seuil +' + S.ctExtra + ')' : 'BLOQUÉS'); };
  S.setCtExtra = x => { S.ctExtra = Math.max(0, Math.min(50, Math.round(Number(x) || 0))); console.log('[qxSig] points de confiance en plus pour la contre-tendance =', S.ctExtra); };
  S.strongInfo = () => { const a = S.lock || S.active, st = (S.last && S.last.prov && S.last.prov.state) || {}; const t = {}; for (const id of STRONG_IDS) t['S' + id + ' ' + STR[id][0]] = { etat: st[id] === 1 ? 'CALL' : st[id] === -1 ? 'PUT' : '-', bougiesRequises: NEED[id], exp: stratExp(id) }; console.log('[qxSig] stratégies de confluence fortes sur', a); console.table(t); return t; };
  // v7.32.0 : GARDE-FOU DE PRÉCISION — pause automatique après N pertes consécutives (pas de revanche sur un marché défavorable)
  S.prec = { on: true, lossStop: 3, pauseSec: 300 };
  function precisionGate() {
    const P = S.prec; if (!P || !P.on) return { ok: true };
    const done = (S._trades || []).filter(t => t && (t.status === 'win' || t.status === 'loss' || t.status === 'tie')).sort((a, b) => (b.expiresAtMs || 0) - (a.expiresAtMs || 0));
    let streak = 0; for (const t of done) { if (t.status === 'loss') streak++; else break; }
    if (streak >= P.lossStop) {
      const left = Math.round(((done[0].expiresAtMs || 0) + P.pauseSec * 1000 - srvNowMs()) / 1000);
      if (left > 0) return { ok: false, streak, why: streak + ' pertes consécutives : pause de précision encore ' + left + ' s' };
    }
    return { ok: true, streak };
  }
  S.setPrec = (on, lossStop, pauseSec) => { S.prec.on = on === undefined ? !S.prec.on : !!on; if (lossStop > 0) S.prec.lossStop = Math.floor(lossStop); if (pauseSec >= 0) S.prec.pauseSec = Math.floor(pauseSec); console.log('[qxSig] garde-fou de précision =', S.prec); };
  S.precInfo = () => { const g = precisionGate(), info = { garde_fou: S.prec.on, pertes_consecutives: g.streak || 0, stop_apres: S.prec.lossStop, pause_s: S.prec.pauseSec, etat: g.ok ? 'OK' : g.why, execution_forcee: S.force, votesMin: Math.max(3, C.minVotes), ecartMin: C.minMargin, famillesMin: C.minFamilies, confianceMin: S.deepMin, fiabiliteMin: S.calGate, fluxMin: S.flowMin, tendance: C.trendMode + ' ≥ ' + C.trendMinScore }; console.table(info); return info; };
  S.setStrict = lvl => { lvl = Math.max(3, Math.min(6, Math.floor(lvl) || 4)); C.minVotes = lvl; C.minMargin = Math.max(2, lvl - 1); C.minFamilies = Math.min(4, Math.max(2, lvl - 1)); console.log('[qxSig] confirmation : ' + C.minVotes + ' stratégies, écart ≥ ' + C.minMargin + ', ≥ ' + C.minFamilies + ' familles'); };
  S.setForce = on => { S.force = on === undefined ? !S.force : !!on; console.log('[qxSig] EXÉCUTION FORCÉE =', S.force ? 'ON (tout consensus confirmé est exécuté ; démo uniquement)' : 'OFF (filtres tendance / fiabilité / confiance actifs)'); };
  S.forceInfo = () => { const info = { executionForcee: S.force, demoUniquement: S.demoOnly, unSeulOrdreALaFois: C.oneAtATime, execAuto: S.autoTrade, execImmediate: S.instantExec, votesMin: Math.max(3, C.minVotes), ecartMin: C.minMargin, famillesMin: C.minFamilies }; console.table(info); return info; };
  S.deepInfo = () => { const info = { actif: S.deepOn, seuilConfiance: S.deepMin, contreTendance: S.ctOn ? 'autorisée (+' + S.ctExtra + ')' : 'bloquée', meilleurSeulement: S.deepBest, dernierScore: S._deepLast ? S._deepLast.score : '-', execAuto: S.autoTrade }; console.table(info); return info; };
  S.deepToggle = on => { S.deepOn = on === undefined ? !S.deepOn : !!on; console.log('[qxSig] analyse profonde (filtre de confiance) =', S.deepOn ? 'ON (seuil ' + S.deepMin + '/100)' : 'OFF'); };
  S.setDeepMin = x => { S.deepMin = Math.max(0, Math.min(100, Math.round(Number(x) || 70))); console.log('[qxSig] seuil de confiance =', S.deepMin + '/100'); };
  S.setDeepBest = on => { S.deepBest = on === undefined ? !S.deepBest : !!on; console.log('[qxSig] meilleur signal seulement (retarde jusqu\'au pic de la bougie) =', S.deepBest ? 'ON' : 'OFF'); };

  // ================================================================ v7.23.0 : le terminal Quotex fait foi (EXP suit la durée affichée, TF suit le graphique)
  Object.assign(S, { followTerm: false, panelMaster: true, _pmTfTry: 0, _pmTfKey: '', _pmExpTry: 0, _pmExpKey: '', _tfApplyAt: 0, _pmBusy: false, _flwMiss: 0, _flwLast: null, _flwInspAt: 0, _expLastApplyAt: 0 });
  const _applyExpiry0 = applyExpiry;
  applyExpiry = function () { S._expLastApplyAt = Date.now(); return _applyExpiry0.apply(this, arguments); };
  const PER_OF_SEC = { 5: '5s', 15: '15s', 30: '30s', 60: '1m', 300: '5m' };
  const followTimer = setInterval(() => {
    if (!S.followTerm) return;
    try {
      if (Date.now() - S._expLastApplyAt < 3500) return;                 // le script est en train de régler la durée : on ne la relit pas
      if (S._busyTrade && S._busyUntil > srvNowMs()) return;             // transaction en cours : le terminal n'est pas relu
      const el = findExpControl();
      if (!el) {
        S._flwMiss++;
        if (S._flwMiss >= 5 && Date.now() - S._flwInspAt > 20000) { S._flwInspAt = Date.now(); S._flwMiss = 0; S._expEl = null; S._btnCache = {}; if (S.insp) inspectPlatform('durée du terminal introuvable : ré-inspection'); }
        return;
      }
      S._flwMiss = 0;
      const sec = expSecOf(el), per = PER_OF_SEC[sec];
      if (!per) { if (sec && S._flwLast !== 'x' + sec) { S._flwLast = 'x' + sec; console.log('[qxSig] durée du terminal ' + sec + ' s : hors périodes gérées (15 s, 30 s, 1 min, 5 min) — inchangé'); } return; }
      S._flwLast = per;
      if (S.expMode !== per) {
        S.expMode = per; S._expLastSynced = null;
        console.log('%c[qxSig] SUIVI TERMINAL : durée Quotex ' + readExpTxt(el) + ' → période EXP = ' + per + ' (TF ' + S.TF + ' s' + (S.tfAuto ? ', auto' : '') + ')', 'color:#38bdf8');
        try { updateCtrl(); updateHeader(); } catch (_) {}
      }
    } catch (_) {}
  }, 1000);
  S.setFollow = on => { S.followTerm = on === undefined ? !S.followTerm : !!on; if (S.followTerm) S.panelMaster = false; if (S.followTerm && !S.tfAuto) S.autoTF(); console.log('[qxSig] suivi automatique du terminal (EXP + TF) =', S.followTerm ? 'ON' : 'OFF'); };
  S.followInfo = () => {
    let lu = '-', per = '-'; try { const el = findExpControl(); if (el) { lu = readExpTxt(el); per = PER_OF_SEC[expSecOf(el)] || 'hors périodes gérées'; } } catch (_) {}
    const info = { suiviTerminal: S.followTerm, dureeLueDansQuotex: lu, periodeTerminal: per, periodeScript: S.expMode, TF: S.TF + ' s', tfAuto: S.tfAuto, inspectionToutesLes: Math.round(S.insp.everySec) + ' s', demoUniquement: S.demoOnly };
    console.table(info); return info;
  };

  // ================================================================ v7.24.0 : le panneau commande le terminal (TF + EXP)
  const _pmSleep = ms => new Promise(r => setTimeout(r, ms));
  S.tfAuto = false;   // le TF du panneau fait foi (le bouton « auto » du panneau redonne la main au terminal)
  function tfTriggerEl() { const c = tfCandsClickable(); if (!c.length) return null; if (c.length === 1) return c[0].el; return c.slice().sort((p, q) => p.el.getBoundingClientRect().left - q.el.getBoundingClientRect().left)[0].el; }
  function tfCandsClickable() {
    let expEl = null; try { expEl = findExpControl(); } catch (_) {}
    return candidates().filter(x => isVisible(x.el) && !/\s/.test(x.tx) && !(expEl && (expEl === x.el || expEl.contains(x.el) || x.el.contains(expEl))));
  }
  const tfMenuOpen = () => new Set(tfCandsClickable().map(x => x.s)).size >= 5;
  // TF affiché par le terminal : menu fermé = le seul bouton de période (« 5m ») ; menu ouvert = la valeur qui apparaît deux fois (déclencheur + entrée grisée)
  function readTerminalTF() {
    const c = tfCandsClickable(); if (!c.length) return null;
    const cnt = {}; c.forEach(x => { cnt[x.s] = (cnt[x.s] || 0) + 1; });
    const ks = Object.keys(cnt);
    if (ks.length === 1) return +ks[0];
    if (ks.length >= 5) { const d = ks.filter(k => cnt[k] >= 2); return d.length === 1 ? +d[0] : null; }
    return null;
  }
  async function applyTerminalTF(sec) {
    if (!sec) return { ok: false, info: 'TF invalide' };
    if (readTerminalTF() === sec) return { ok: true, same: true, info: 'terminal déjà sur ' + sec + ' s' };
    if (!tfMenuOpen()) {   // menu fermé : on clique le déclencheur (bouton qui affiche la période en cours)
      const c = tfCandsClickable(); if (!c.length) return { ok: false, info: 'bouton de période du terminal introuvable' };
      const trg = c.length === 1 ? c[0] : c.slice().sort((p, q) => p.el.getBoundingClientRect().left - q.el.getBoundingClientRect().left)[0];
      fireClick(trg.el); await _pmSleep(400);
    }
    if (!tfMenuOpen()) return { ok: false, info: 'le menu des périodes ne s\'ouvre pas' };
    const its = tfCandsClickable().filter(x => x.s === sec).sort((p, q) => q.el.getBoundingClientRect().left - p.el.getBoundingClientRect().left);   // les entrées de la grille sont à droite du déclencheur
    if (!its.length) return { ok: false, info: 'période ' + sec + ' s absente du menu du terminal' };
    fireClick(its[0].el); await _pmSleep(500);
    if (tfMenuOpen()) { closeExpPopup(); await _pmSleep(250); }
    const now = readTerminalTF(), ok = now === sec;
    return { ok, info: ok ? 'terminal réglé sur ' + sec + ' s' : 'terminal sur ' + (now || '?') + ' s au lieu de ' + sec + ' s' };
  }
  S.applyTF = async sec => { const r = await applyTerminalTF(sec || S.TF); console.log('[qxSig] TF terminal : ' + r.info); return r; };
  const pmTimer = setInterval(async () => {
    if (!S.panelMaster || S._pmBusy) return;
    if (S._busyTrade && S._busyUntil > srvNowMs()) return;   // pas de changement de période pendant une transaction
    S._pmBusy = true;
    try {
      // TF : le panneau commande (sauf si le bouton « auto » est choisi)
      if (!S.tfAuto) {
        const cur = readTerminalTF(), a = cur ? [cur] : [];
        if (a.length === 1 && a[0] !== S.TF) {
          if (S._pmTfKey !== String(S.TF)) { S._pmTfKey = String(S.TF); S._pmTfTry = 0; }
          if (S._pmTfTry < 3 && Date.now() - S._tfApplyAt > 4000) {
            S._pmTfTry++; S._tfApplyAt = Date.now();
            const r = await applyTerminalTF(S.TF);
            console.log('%c[qxSig] PANNEAU → TERMINAL : TF ' + S.TF + ' s (terminal sur ' + a[0] + ' s) : ' + r.info + ' [essai ' + S._pmTfTry + '/3]', 'color:#38bdf8');
          }
        } else if (a.length === 1) S._pmTfTry = 0;
      }
      // EXP : période fixe choisie dans le panneau → durée du terminal
      const p = fixedExpPeriod();
      if (p && S.expSync) {
        const el = findExpControl(), want = { '5s': 5, '15s': 15, '30s': 30, '1m': 60, '5m': 300 }[p];
        if (el && want) {
          if (S._pmExpKey !== p) { S._pmExpKey = p; S._pmExpTry = 0; }
          if (expSecOf(el) === want) S._pmExpTry = 0;
          else if (S._pmExpTry < 3 && Date.now() - S._expLastApplyAt > 4000) {
            S._pmExpTry++; console.log('%c[qxSig] PANNEAU → TERMINAL : EXP ' + p + ' (terminal sur ' + readExpTxt(el) + ') [essai ' + S._pmExpTry + '/3]', 'color:#38bdf8');
            applyExpiry(p);
          }
        }
      }
    } catch (_) {} finally { S._pmBusy = false; }
  }, 3000);
  S.setPanelMaster = on => {
    S.panelMaster = on === undefined ? !S.panelMaster : !!on;
    if (S.panelMaster) { S.followTerm = false; S.tfAuto = false; S._pmTfTry = 0; S._pmExpTry = 0; } else { S.followTerm = true; S.tfAuto = true; }
    try { updateCtrl(); updateHeader(); } catch (_) {}
    console.log('[qxSig] ' + (S.panelMaster ? 'LE PANNEAU COMMANDE le terminal (TF + EXP)' : 'LE TERMINAL COMMANDE le panneau (TF + EXP suivis automatiquement)'));
  };
  S.panelInfo = () => {
    let lu = '-'; try { const el = findExpControl(); if (el) lu = readExpTxt(el); } catch (_) {}
    const cur = readTerminalTF(), a = cur ? [cur] : [];
    const info = { maitre: S.panelMaster ? 'PANNEAU' : 'TERMINAL', TFpanneau: S.TF + ' s' + (S.tfAuto ? ' (auto : suit le terminal)' : ''), TFterminal: a.length ? a.join('/') + ' s' : 'non détecté', EXPpanneau: S.expMode, EXPterminal: lu, essaisTF: S._pmTfTry + '/3', essaisEXP: S._pmExpTry + '/3', demoUniquement: S.demoOnly };
    console.table(info); return info;
  };

  function applyConfirmedTrade(asset, TF, cs, price, lastT, fresh, isManual = false) {
    if (!isManual && (!fresh || (cs.v !== 'CALL' && cs.v !== 'PUT'))) return;
    const dir = cs.v;
    const key = `${asset}|${TF}|${lastT}|${dir}`;
    if (!isManual && S._tradeSent[key]) return;
    if (!isManual) S._tradeSent[key] = true;
    // v7.12.0 : 1) une seule transaction à la fois (aucun doublon, toutes paires confondues)
    if (C.oneAtATime) { const b = busyInfo(); if (b.busy) { blockLog(dir + ' ' + asset + ' ignoré : ' + b.why + (b.leftSec ? ' (encore ' + b.leftSec + ' s)' : '') + ' — pas de doublon'); try { if (typeof updateMon === 'function') updateMon(true); } catch (_) {} return; } }
    // v7.18.0 : 1b) confiance minimale (ordres automatiques)
    if (!isManual) { const pg = precisionGate(); if (!pg.ok) { blockLog(dir + ' ' + asset + ' : ' + pg.why); return; } }
    if (!isManual && S.deepOn && cs.deep && !deepGateOk(cs.deep)) { blockLog(dir + ' ' + asset + ' : confiance ' + cs.deep.score + '/100 < seuil ' + (cs.deep.need != null ? cs.deep.need : S.deepMin)); return; }
    // v7.12.0 : 2) jamais contre la tendance (ordres automatiques ; un clic manuel reste à votre responsabilité)
    if (!isManual) { const g = trendGate(asset, TF, dir); if (!g.ok && (!S.force || (g.counter && !S.ctOn))) { blockLog(g.why); return; } cs.trend = cs.trend || g.trend; }

    const period = cs.exp || tradePeriod({}, dir);
    const durMs = (period === '5m' ? 300 : period === '30s' ? 30 : period === '15s' ? 15 : period === '5s' ? 5 : 60) * 1000;
    const now = srvNowMs();
    let wantClick = S.autoTrade || isManual;
    if (wantClick && !isManual && !S.force && S.riskGaugeBlock > 0) { const rg = riskGauge(); if (rg != null && rg >= S.riskGaugeBlock) { wantClick = false; console.log('%c[qxSig] ORDRE NON PASSÉ : jauge de risque ' + rg + ' % ≥ ' + S.riskGaugeBlock + ' %', 'font-weight:bold;color:#f87171'); } }
    const activeTriggerIds = (S.last && S.last.conf && S.last.conf.sig)
      ? Object.keys(S.last.conf.sig).map(Number).filter(id => S.last.conf.sig[id] === (dir === 'CALL' ? 1 : -1))
      : [];
    const indSnap = (S.last && S.last.conf && S.last.conf.ind) ? Object.assign({}, S.last.conf.ind) : null;
    const t = {
      asset, direction: dir, period, entryPrice: price, entryTimeMs: now, expiresAtMs: now + durMs,
      status: 'open', clicked: false, counted: !wantClick, stake: S.martingale ? nextStake() : null, step: S.mgStep,
      source: isManual ? 'manuel' : 'auto', strats: activeTriggerIds, ind: indSnap, tf: TF
    };
    S._trades.unshift(t);
    if (!S.firstSig) { S.firstSig = { asset, direction: dir, tf: TF, period, entryPrice: price, entryTimeMs: now, expiresAtMs: now + durMs, conf: (cs.deep && cs.deep.score != null) ? cs.deep.score : null, nStrats: activeTriggerIds.length, mode: isManual ? 'manuel' : (wantClick ? 'exécuté' : 'suivi visuel'), res: null, closePrice: null, t }; try { firstPaint(); } catch (_) {} }
    if (S._trades.length > 100) S._trades.length = 100;
    if (wantClick) { S._execN++; S._execAt = Date.now(); t._exec = true; S._busyTrade = t; S._busyUntil = Math.max(S._busyUntil, now + durMs + 2500); }   // v7.12.0 : verrouillé dès la décision
    else if (!S.autoTrade && !isManual) { S._busyTrade = t; S._busyUntil = Math.max(S._busyUntil, now + durMs + 2500); }   // suivi visuel : pas de doublon non plus
    const _release = () => { if (t._exec) { t._exec = false; S._execN = Math.max(0, S._execN - 1); } };
    const stakeTxt = t.stake != null ? ' | mise ' + fmtStake(t.stake) + ' (étape ' + t.step + '/' + S.mgMax + ')' : '';
    // la durée du terminal Quotex bascule automatiquement sur la période de l'alerte (lancé tout de suite, en parallèle de la mise)
    const exP = S.expSync ? applyExpiry(period) : null;
    if (wantClick) {
      const st = S.martingale ? applyStake() : { ok: true, info: 'martingale OFF', changed: false };
      // sécurité : si la mise doublée ne peut pas être réglée, on ne passe PAS l'ordre avec une mauvaise mise
      const block = S.martingale && !st.ok && (S.mgStep > 0 || S._lastSetStake != null);
      if (block) {
        console.log('%c[qxSig] ORDRE NON PASSÉ : ' + st.info, 'font-weight:bold;color:#f87171');
        _release(); S._busyUntil = 0; S._busyTrade = null; t.status = 'void';
      } else {
        setTimeout(async () => { try {
          if (S.martingale && st.ok && st.amt != null) {
            const el = findStakeInput();
            if (el && parseNum(el.value) !== st.amt) setInputValue(el, st.str);   // 2e tentative
          }
          // sécurité : l'ordre n'est passé que si la durée du terminal == période de l'alerte
          const ex = exP ? await exP : { ok: true, info: 'synchro période OFF', skipped: true };
          if (!ex.ok && S.expStrict) {
            t.clickInfo = ex.info;
            console.log('%c[qxSig] ORDRE NON PASSÉ : ' + ex.info + ' (alerte ' + period + ') — S.setExpStrict(false) pour passer quand même', 'font-weight:bold;color:#f87171');
            if (typeof updateMon === 'function') updateMon(true);
            S._busyUntil = 0; S._busyTrade = null; t.status = 'void';
            return;
          }
          if (!ex.ok) {
            console.log('[qxSig] ⚠ durée du terminal non confirmée (' + ex.info + ') — ordre passé quand même (strict OFF)');
            if (ex.terminalSec === 5 || ex.terminalSec === 15 || ex.terminalSec === 30 || ex.terminalSec === 60 || ex.terminalSec === 300) { t.period = ex.terminalSec === 300 ? '5m' : ex.terminalSec === 30 ? '30s' : ex.terminalSec === 15 ? '15s' : ex.terminalSec === 5 ? '5s' : '1m'; t.expiresAtMs = t.entryTimeMs + ex.terminalSec * 1000; }
          }
          // dernier contrôle juste avant le clic : le verrou ne doit pas avoir été pris par un autre ordre, et la tendance ne doit pas s'être retournée pendant la synchro de durée
          if (!isManual) { const g2 = trendGate(asset, TF, dir); if (!g2.ok && (!S.force || (g2.counter && !S.ctOn))) { blockLog(g2.why + ' (contrôle juste avant le clic)'); t.clickInfo = g2.why; S._busyUntil = 0; S._busyTrade = null; t.status = 'void'; if (typeof updateMon === 'function') updateMon(true); return; } }
          const r = clickTrade(dir);
          t.clicked = r.ok; t.counted = r.ok; t.clickInfo = r.info;
          if (r.ok) { const n2 = srvNowMs(); S._busyUntil = Math.max(S._busyUntil, n2 + (t.expiresAtMs - t.entryTimeMs) + 2500); } else { S._busyUntil = 0; S._busyTrade = null; t.status = 'void'; }
          console.log('[qxSig] ' + (r.ok ? 'bouton Quotex cliqué : ' + r.info : 'clic non effectué : ' + r.info) + stakeTxt);
          if (!r.ok) setTimeout(() => { try { S._btnCache = {}; if (typeof inspectPlatform === 'function') inspectPlatform('échec du clic : redétection des boutons'); } catch (_) {} }, 300);
          if (typeof updateMon === 'function') updateMon(true);
        } catch (e) { console.warn('[qxSig] erreur pendant l\'envoi de l\'ordre :', e); S._busyUntil = 0; S._busyTrade = null; t.status = 'void'; } finally { _release(); } }, st.changed ? 180 : 0);
      }
    }
    console.log(`%c[qxSig] TRANSACTION CONFIRMÉE SUR GRAPHIQUE : ${dir} ${asset} [${period}] @ ${price} à ${fmtQx(now, true)}${stakeTxt}${wantClick ? '' : ' (suivi visuel)'}`, 'font-weight:bold');
  }

  // ================================================================ test synchronisé à 00 pile sur l'ouverture
  function run(onOpen = false, src = '') {
    const a = S.lock || S.active; if (!a) return;
    let all = candlesFor(a, S.TF); if (all.length > S.MAXC) all = all.slice(-S.MAXC);
    if (all.length < 3) { S.last = { asset: a, TF: S.TF, time: new Date(), n: all.length, wait: true, onOpen, src }; render(); return; }
    const curOpen = Math.floor((srvNowMs() / 1000) / S.TF) * S.TF;
    const hasOpen = all[all.length - 1].t >= curOpen;
    const closed = hasOpen ? all.slice(0, -1) : all;
    if (closed.length < 2) { S.last = { asset: a, TF: S.TF, time: new Date(), n: closed.length, wait: true, onOpen, src }; render(); return; }
    const lastT = closed[closed.length - 1].t, key = a + '|' + S.TF;
    const pk = lastT + '|' + closed.length;
    const curPrice = all[all.length - 1].c;
    settleTrades(a, curPrice);
    if (S._proc[key] !== pk) {
      const r = evalAll(closed); const sig = {};
      for (const id of IDS) {
        const d = r.sig[id] || 0; if (!d) continue; const ck = key + '|' + id, c0 = S.cool[ck];
        const same = c0 && c0.d === d && c0.t === lastT;
        if (!same && c0 && c0.d === d && (lastT - c0.t) < C.cooldown * S.TF) continue;
        S.cool[ck] = { d, t: lastT }; sig[id] = d; if (!same) (r.fresh || (r.fresh = {}))[id] = 1;
      }
      calApply(key, sig, r.fresh);
      S._proc[key] = pk; S._confCache[key] = { sig, state: r.state, note: r.note };
      const cs = consensus(sig); cs.q = calQuality(key, sig, cs.v); reinforce(cs, r.ind, closed);
      if (!S.force && S.calGate > 0 && cs.v !== 'aucun' && cs.q != null && cs.q < S.calGate) { console.log('[qxSig] CONSENSUS ' + cs.v + ' ignoré : fiabilité ' + Math.round(cs.q * 100) + ' % < seuil ' + Math.round(S.calGate * 100) + ' %'); cs.v = 'aucun'; }
      if (cs.v !== 'aucun') { cs.deep = deepScore(cs, r.ind, closed, a); S._deepLast = cs.deep; if (!deepGateOk(cs.deep)) { deepLog(a, cs.v, cs.deep); cs.v = 'aucun'; } }
      for (const id in sig) if (r.fresh && r.fresh[id]) console.log(`%c[qxSig] OUVERTURE 00 PILE ${a} TF${S.TF}s S${id} ${STR[id][0]} = ${sig[id] === 1 ? 'CALL' : 'PUT'} [Période ${stratExp(id)}]${r.note[id] ? ' | ' + r.note[id] : ''}`, 'font-weight:bold');
      const instDone = !!S._instFired[a + '|' + S.TF + '|' + lastT];   // v7.10.0 : déjà exécuté en direct sur cette bougie
      if (instDone && cs.v !== 'aucun') console.log('[qxSig] ' + cs.v + ' déjà exécuté en direct sur cette bougie — pas de doublon à l\'ouverture');
      if (!instDone && cs.v !== 'aucun' && r.fresh) {
        console.log(`%c[qxSig] CONSENSUS ${a} = ${cs.v} (${cs.b} CALL / ${cs.s} PUT) Période transaction : ${cs.exp}${cs.trend && cs.trend.ok ? ' | tendance ' + trendName(cs.trend.dir) + ' ' + cs.trend.score : ''}${cs.q != null ? ' | fiabilité ' + Math.round(cs.q * 100) + ' %' : ''}`, 'font-weight:bold;font-size:14px');
        announceConsensus(a, cs); try { sig2Signal(a, cs); } catch (_) {}
      }
      if (!instDone) {
        applyConfirmedTrade(a, S.TF, cs, curPrice, lastT, r.fresh, false);
        notifyTelegram(a, S.TF, cs, sig, r.note, curPrice, lastT, r.fresh);
      }
    }
    const conf = S._confCache[key] || { sig: {}, state: evalAll(closed).state, note: {} }, prov = calPrune(key, evalAll(all));
    S.last = { asset: a, TF: S.TF, time: new Date(), price: curPrice, n: closed.length, conf, prov, ready: IDS.filter(id => NEED[id] <= closed.length).length, onOpen, src };
    if (onOpen) flashBorder();
    render();
  }

  function refreshProv() {
    const a = S.lock || S.active; if (!a || !S.last || S.last.wait || S.last.asset !== a || S.last.TF !== S.TF) return;
    const all = candlesFor(a, S.TF).slice(-S.MAXC); if (all.length < 3) return;
    S.last.prov = calPrune(a + '|' + S.TF, evalAll(all)); S.last.price = all[all.length - 1].c; S.last.time = new Date(); render();
  }

  // ================================================================ mise à jour automatique des stratégies (toutes les 15 minutes) : ré-analyse + calibrage des stratégies
  function fullRefresh(src = 'auto 15 min') {
    const a = S.lock || S.active;
    S._lastRefreshMs = Date.now();
    S._nextRefreshMs = S._lastRefreshMs + S.refreshEverySec * 1000;
    if (!a) return;
    const key = a + '|' + S.TF;
    delete S._proc[key];
    delete S._confCache[key];
    run(false, src);
    try { calibrate(src); } catch (_) {}
    console.log('[qxSig] mise à jour des stratégies (' + src + ') à ' + fmtQx(srvNowMs(), true));
  }
  S._nextRefreshMs = Date.now() + S.refreshEverySec * 1000;
  const refreshTimer = setInterval(() => {
    if (S.autoRefresh && Date.now() >= S._nextRefreshMs) fullRefresh();
  }, 1000);
  const calTimer = setInterval(() => { try { if (!S.calOn || S._calBusy) return; const a = S.lock || S.active; if (!a) return; const key = a + '|' + S.TF; if (Date.now() < ((S._calNext || {})[key] || 0)) return; const c = S.cal[key]; if (!c) calibrate('initial'); else if ((S.hist[key] || []).length >= (c.hl || 0) + 30 && c.n < 200) calibrate('historique reçu'); } catch (_) {} }, 2000);

  scheduleNextOpen();
  const uiTimer = setInterval(() => {
    const b = bucketNow();
    if (b > lastBucket) { lastBucket = b; provT = Date.now(); scheduleNextOpen(); run(true, '00 pile'); }
    else { updateHeader(); if (Date.now() - provT > Math.max(5, S.TF / 6) * 1000) { provT = Date.now(); refreshProv(); } }
  }, 250);
  const clkTimer = setInterval(() => { clockTick(); paintClock(); }, 40);

  // ================================================================ surveillance graphique (DOM, TF et canvas)
  const toSec = txt => { const t = String(txt).trim().toLowerCase(); const m = t.match(/^(\d+)\s*(s|sec|m|min|h|d)$/) || t.match(/^([smhd])\s*(\d+)$/); if (!m) return null; let n, u; if (/\d/.test(m[1])) { n = +m[1]; u = m[2]; } else { u = m[1]; n = +m[2]; } const sec = n * ({ s: 1, sec: 1, m: 60, min: 60, h: 3600, d: 86400 }[u]); return VALID_TF.includes(sec) ? sec : null; };
  const isActive = el => { for (let e = el, k = 0; e && k < 4; e = e.parentElement, k++) { if (/active|selected|current|checked/i.test(e.className && e.className.toString())) return true; if (e.getAttribute && e.getAttribute('aria-selected') === 'true') return true; } return false; };
  function setTFauto(sec, src) { if (!S.tfAuto || !sec || sec === S.TF) return; S.TF = sec; lastBucket = bucketNow(); scheduleNextOpen(); console.log('[qxSig] bascule de timeframe détectée (' + src + ') : ' + sec + 's'); run(false, 'TF ' + sec + 's'); sched(); }
  const candidates = () => { const out = []; document.querySelectorAll('button,div,span,li,a,p').forEach(el => { if (el.children.length || (el.closest && el.closest('#qx-box,#qx-sig2'))) return; const tx = el.textContent.trim(); if (tx.length > 8) return; const s = toSec(tx); if (s) out.push({ el, s, tx, active: isActive(el) }); }); return out; };
  function detectDom() {
    if (!S.tfAuto) return;
    if (S.tfSelector) { const el = document.querySelector(S.tfSelector); if (el) { const s = toSec(el.textContent); if (s) setTFauto(s, 'sélecteur'); return; } }
    const set = [...new Set(candidates().filter(x => x.active).map(x => x.s))];
    if (set.length === 1) setTFauto(set[0], 'DOM');
    else { const cur = readTerminalTF(); if (cur) setTFauto(cur, 'bouton de période'); }
  }
  const domTimer = setInterval(detectDom, 1000);
  const onClick = ev => {
    if (_pendingGreeting && S.voiceEnabled) {
      _pendingGreeting = false;
      speakAlert('Bienvenue trader', true);
    }
    if (!S.tfAuto) return;
    for (let e = ev.target, k = 0; e && k < 4; e = e.parentElement, k++) { if (e.id === 'qx-box' || e.id === 'qx-sig2') return; const tx = (e.textContent || '').trim(); if (tx.length <= 8) { const s = toSec(tx); if (s) { setTFauto(s, 'clic'); break; } } }
    setTimeout(detectDom, 400);
  };
  if (document.addEventListener) document.addEventListener('click', onClick, true);

  // Android : la synthèse vocale et l'audio exigent un geste utilisateur => on "débloque" le son au premier toucher
  let _voiceUnlocked = false;
  const unlockVoice = () => {
    if (_voiceUnlocked) return;
    _voiceUnlocked = true;
    try { const ac = getActx(); if (ac && ac.state === 'suspended') ac.resume(); } catch (_) {}
    try {
      if ('speechSynthesis' in window) {
        if (_pendingGreeting && S.voiceEnabled) { _pendingGreeting = false; speakAlert('Bienvenue trader', true); }
        else { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; window.speechSynthesis.speak(u); }
      }
    } catch (_) {}
    document.removeEventListener('touchend', unlockVoice, true);
    document.removeEventListener('pointerdown', unlockVoice, true);
  };
  document.addEventListener('touchend', unlockVoice, true);
  document.addEventListener('pointerdown', unlockVoice, true);

  let mo = null, moPending = false;
  try { mo = new MutationObserver(() => { if (moPending) return; moPending = true; setTimeout(() => { moPending = false; detectDom(); }, 300); }); mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'aria-selected'] }); } catch (e) {}
  S.detectNow = () => { const c = candidates().map(x => ({ texte: x.tx, secondes: x.s, actif: x.active, classe: (x.el.className || '').toString().slice(0, 60) })); console.table(c); return c; };
  S.tfSelector = null;

  // ================================================================ lecture des messages WebSocket
  function extract(x, out, inHist) {
    if (Array.isArray(x)) { if (x.length >= 3 && typeof x[0] === 'string' && typeof x[1] === 'number' && x[1] > 1e9 && x[1] < 4e9 && typeof x[2] === 'number') out.push([x[0], x[1], x[2], !inHist]); else x.forEach(y => extract(y, out, inHist)); }
    else if (x && typeof x === 'object') {
      if (typeof x.asset === 'string' && Array.isArray(x.history)) x.history.forEach(r => { if (Array.isArray(r) && typeof r[0] === 'number' && r[0] > 1e9 && typeof r[1] === 'number') out.push([x.asset, r[0], r[1], false]); });
      if (typeof x.asset === 'string' && Array.isArray(x.candles)) addHist(x.asset, typeof x.period === 'number' ? x.period : 0, x.candles);
      if (typeof x.period === 'number') setTFauto(VALID_TF.includes(x.period) ? x.period : null, 'message');
      Object.values(x).forEach(y => extract(y, out, inHist || Array.isArray(x.history)));
    }
  }
  function handleText(txt) { if (S.raw.length < 30) S.raw.push(txt.slice(0, 300)); const i = txt.search(/[\[{]/); if (i < 0) return; let j; try { j = JSON.parse(txt.slice(i)); } catch (e) { return; } const out = []; extract(j, out, false); out.forEach(([a, t, p, live]) => { const fresh = !S.ticks[a]; addTick(a, t, p, live); if (fresh) S._dirty = true; }); if (S._dirty) sched(); }
  const handleData = d => { if (typeof d === 'string') handleText(d); else if (d instanceof ArrayBuffer) handleText(new TextDecoder().decode(d)); else if (typeof Blob !== 'undefined' && d instanceof Blob) d.text().then(handleText); };
  const seen = new WeakSet(), origSend = WebSocket.prototype.send, OrigWS = window.WebSocket;
  WebSocket.prototype.send = function (...a) {
    if (!seen.has(this)) { seen.add(this); this.addEventListener('message', ev => handleData(ev.data)); console.log('[qxSig] socket branché', this.url); }
    try { if (typeof a[0] === 'string') { const m = a[0].match(/period"?\s*:\s*(\d+)/); if (m) setTFauto(VALID_TF.includes(+m[1]) ? +m[1] : null, 'requête'); } } catch (e) {}
    return origSend.apply(this, a);
  };
  window.WebSocket = new Proxy(OrigWS, { construct(t, args) { const ws = new t(...args); seen.add(ws); ws.addEventListener('message', ev => handleData(ev.data)); return ws; } });

  // ================================================================ PANNEAU TACTIQUE STYLE SNIPER -DZ — ALGÉRIE
  // ---- Drapeau algérien vectoriel (vert | blanc, croissant + étoile rouges) : utilisé dans l'en-tête ET comme fond du thème "dz"
  const starPts = (cx, cy, R, r, rot) => {
    const p = [];
    for (let k = 0; k < 10; k++) { const a = rot + k * Math.PI / 5, rad = k % 2 ? r : R; p.push((cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy + rad * Math.sin(a)).toFixed(1)); }
    return p.join(' ');
  };
  const flagShapes = id =>
    `<rect width="450" height="600" fill="#006233"/><rect x="450" width="450" height="600" fill="#ffffff"/>` +
    `<mask id="${id}"><rect width="900" height="600" fill="#fff"/><circle cx="487" cy="300" r="118" fill="#000"/></mask>` +
    `<circle cx="450" cy="300" r="150" fill="#D21034" mask="url(#${id})"/>` +
    `<polygon points="${starPts(520, 300, 78, 31, 0)}" fill="#D21034"/>`;
  const DZ_FLAG_SVG = `<svg class="qx-flag3d" width="26" height="17" viewBox="0 0 900 600" style="border:1px solid rgba(255,255,255,0.35);border-radius:2px;box-shadow:0 0 8px rgba(0,98,51,0.65);flex-shrink:0" aria-label="Algérie">${flagShapes('qxm')}</svg>`;

  // fond "drapeau" pour le thème dz : image SVG (opacité liée au réglage de transparence) injectée via variable CSS
  const flagBgUrl = o => {
    const op = Math.min(0.95, Math.max(0.28, o * 1.05));
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 600' preserveAspectRatio='xMidYMid slice'><g opacity='${op.toFixed(2)}'>${flagShapes('m')}</g></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  };

  const styleTag = document.createElement('style');
  styleTag.id = 'qx-cia-style';
  styleTag.textContent = `
    #qx-box { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; box-sizing: border-box; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; -webkit-tap-highlight-color: transparent; }
    #qx-box *, #qx-box *::before, #qx-box *::after { box-sizing: border-box; }
    #qx-box::-webkit-scrollbar { width: 4px; }
    #qx-box::-webkit-scrollbar-track { background: rgba(4, 12, 10, 0.5); }
    #qx-box::-webkit-scrollbar-thumb { background: rgba(16, 185, 129, 0.45); border-radius: 2px; }
    #qx-top-bar { touch-action: none; -webkit-user-select: none; user-select: none; }
    .qx-cia-grid {
      background-image:
        linear-gradient(rgba(16, 185, 129, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(16, 185, 129, 0.05) 1px, transparent 1px);
      background-size: 14px 14px;
    }
    .qx-cia-btn {
      font-family: 'Consolas', 'Courier New', monospace;
      font-size: 10px;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      transition: all 0.15s ease;
      touch-action: manipulation;
      -webkit-user-select: none; user-select: none;
    }
    .qx-cia-btn:hover {
      filter: brightness(1.25);
      box-shadow: 0 0 6px rgba(16, 185, 129, 0.4);
    }
    .qx-cia-table { width: 100%; border-collapse: collapse; margin-top: 5px; font-size: 11px; }
    .qx-cia-table th {
      text-align: left;
      color: #6ee7b7;
      font-size: 9.5px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      border-bottom: 1px solid rgba(16, 185, 129, 0.3);
      padding: 2px 3px;
    }
    .qx-cia-table td {
      padding: 2.5px 3px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      word-break: break-word;
    }
    /* ---- écrans tactiles : cibles de toucher plus grandes ---- */
    @media (pointer: coarse) {
      #qx-box .qx-cia-btn { min-height: 32px !important; padding: 5px 9px !important; font-size: 11px !important; }
      #qx-ctrl { gap: 6px !important; }
      #qx-ctrl > div { gap: 5px !important; }
      #qx-top-bar { padding: 8px 10px !important; }
    }
    /* ---- petits écrans (téléphone) ---- */
    @media (max-width: 600px) {
      .qx-cia-table { font-size: 10.5px; }
      .qx-cia-table th { font-size: 9px; }
      #qx-box .qx-sub { display: none; }
    }
    /* ---- v7.31.0 : affichage adapté aux barres TF/EXP (5S ajouté) : retour à la ligne propre + boutons répartis sur la largeur ---- */
    #qx-ctrl > div { flex-wrap: wrap; row-gap: 4px; }
    #qx-ctrl > div > .qx-cia-btn { flex: 0 1 auto; white-space: nowrap; }
    #qx-ctrl .qx-cia-btn[data-qx-tf="5"], #qx-ctrl .qx-cia-btn[data-qx-exp="5s"] { letter-spacing: 0.5px; }
    @media (max-width: 600px), (pointer: coarse) {
      #qx-ctrl > div > .qx-cia-btn[data-qx-tf], #qx-ctrl > div > .qx-cia-btn[data-qx-exp] { flex: 1 1 calc(14% - 4px); min-width: 34px; text-align: center; padding-left: 3px !important; padding-right: 3px !important; }
    }

    /* =====================================================================
       THEME "FEU 3D" : fond de flammes animé + relief extrudé + boutons 3D
       ===================================================================== */
    @keyframes qxFire {
      0% {
        background-position: 0 0, 12% 92%, 38% 98%, 63% 88%, 86% 95%, 0% 100%, 26% 100%, 50% 100%, 74% 100%, 100% 100%, 0 0;
        background-size: 100% 100%, 5px 5px, 4px 4px, 5px 5px, 4px 4px, 34% 50%, 30% 62%, 38% 46%, 30% 58%, 34% 52%, 100% 100%;
      }
      25% {
        background-position: 0 0, 14% 68%, 36% 76%, 65% 62%, 84% 72%, 0% 100%, 26% 100%, 50% 100%, 74% 100%, 100% 100%, 0 0;
        background-size: 100% 100%, 5px 5px, 4px 4px, 5px 5px, 4px 4px, 31% 62%, 34% 50%, 35% 58%, 33% 47%, 37% 60%, 100% 100%;
      }
      50% {
        background-position: 0 0, 10% 44%, 40% 52%, 61% 36%, 88% 48%, 0% 100%, 26% 100%, 50% 100%, 74% 100%, 100% 100%, 0 0;
        background-size: 100% 100%, 5px 5px, 4px 4px, 5px 5px, 4px 4px, 37% 46%, 29% 66%, 40% 52%, 28% 60%, 32% 48%, 100% 100%;
      }
      75% {
        background-position: 0 0, 13% 22%, 37% 30%, 64% 14%, 85% 26%, 0% 100%, 26% 100%, 50% 100%, 74% 100%, 100% 100%, 0 0;
        background-size: 100% 100%, 5px 5px, 4px 4px, 5px 5px, 4px 4px, 31% 58%, 35% 52%, 34% 63%, 33% 50%, 35% 57%, 100% 100%;
      }
      100% {
        background-position: 0 0, 12% 4%, 39% 8%, 62% 2%, 87% 6%, 0% 100%, 26% 100%, 50% 100%, 74% 100%, 100% 100%, 0 0;
        background-size: 100% 100%, 5px 5px, 4px 4px, 5px 5px, 4px 4px, 34% 50%, 30% 62%, 38% 46%, 30% 58%, 34% 52%, 100% 100%;
      }
    }
    @keyframes qxGlow {
      0%, 100% { filter: drop-shadow(0 0 5px rgba(255, 90, 0, 0.55)); }
      35% { filter: drop-shadow(0 0 11px rgba(255, 140, 20, 0.85)); }
      60% { filter: drop-shadow(0 0 7px rgba(255, 70, 0, 0.65)); }
      80% { filter: drop-shadow(0 0 14px rgba(255, 170, 40, 0.9)); }
    }
    @keyframes qxFlick {
      0%, 100% { filter: drop-shadow(0 0 3px rgba(255, 120, 0, 0.95)) drop-shadow(0 2px 0 #3a0a00); }
      30% { filter: drop-shadow(0 0 7px rgba(255, 190, 60, 1)) drop-shadow(0 2px 0 #3a0a00); }
      55% { filter: drop-shadow(0 0 4px rgba(255, 90, 0, 0.9)) drop-shadow(0 2px 0 #3a0a00); }
      80% { filter: drop-shadow(0 0 9px rgba(255, 160, 30, 1)) drop-shadow(0 2px 0 #3a0a00); }
    }
    #qx-box.qx-fire {
      background-repeat: no-repeat;
      background-image:
        linear-gradient(180deg, rgba(8, 1, 0, 0.80) 0%, rgba(8, 1, 0, 0.38) 42%, rgba(8, 1, 0, 0) 72%),
        radial-gradient(circle, #ffe9a0 0, #ff9a1a 55%, transparent 72%),
        radial-gradient(circle, #ffe9a0 0, #ff9a1a 55%, transparent 72%),
        radial-gradient(circle, #ffe9a0 0, #ff9a1a 55%, transparent 72%),
        radial-gradient(circle, #ffe9a0 0, #ff9a1a 55%, transparent 72%),
        radial-gradient(ellipse at 50% 100%, rgba(255, 245, 160, 0.9) 0%, rgba(255, 170, 30, 0.8) 22%, rgba(255, 80, 0, 0.65) 48%, rgba(190, 20, 0, 0.30) 66%, rgba(0, 0, 0, 0) 78%),
        radial-gradient(ellipse at 50% 100%, rgba(255, 245, 160, 0.9) 0%, rgba(255, 170, 30, 0.8) 22%, rgba(255, 80, 0, 0.65) 48%, rgba(190, 20, 0, 0.30) 66%, rgba(0, 0, 0, 0) 78%),
        radial-gradient(ellipse at 50% 100%, rgba(255, 245, 160, 0.9) 0%, rgba(255, 170, 30, 0.8) 22%, rgba(255, 80, 0, 0.65) 48%, rgba(190, 20, 0, 0.30) 66%, rgba(0, 0, 0, 0) 78%),
        radial-gradient(ellipse at 50% 100%, rgba(255, 245, 160, 0.9) 0%, rgba(255, 170, 30, 0.8) 22%, rgba(255, 80, 0, 0.65) 48%, rgba(190, 20, 0, 0.30) 66%, rgba(0, 0, 0, 0) 78%),
        radial-gradient(ellipse at 50% 100%, rgba(255, 245, 160, 0.9) 0%, rgba(255, 170, 30, 0.8) 22%, rgba(255, 80, 0, 0.65) 48%, rgba(190, 20, 0, 0.30) 66%, rgba(0, 0, 0, 0) 78%),
        linear-gradient(0deg, rgba(255, 70, 0, 0.45) 0%, rgba(150, 15, 0, 0.25) 22%, rgba(40, 5, 0, 0) 55%);
      background-position: 0 0, 12% 92%, 38% 98%, 63% 88%, 86% 95%, 0% 100%, 26% 100%, 50% 100%, 74% 100%, 100% 100%, 0 0;
      background-size: 100% 100%, 5px 5px, 4px 4px, 5px 5px, 4px 4px, 34% 50%, 30% 62%, 38% 46%, 30% 58%, 34% 52%, 100% 100%;
      animation: qxFire 2.8s linear infinite, qxGlow 2.2s ease-in-out infinite;
      text-shadow: 0 1px 0 #2a0800, 0 2px 1px rgba(0, 0, 0, 0.9), 0 0 6px rgba(255, 110, 0, 0.30) !important;
    }
    #qx-box.qx-fire.qx-noanim, #qx-box.qx-fire.qx-noanim .qx-title { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      #qx-box.qx-fire, #qx-box.qx-fire .qx-title { animation: none !important; }
    }
    #qx-box.qx-fire::-webkit-scrollbar-thumb { background: rgba(255, 130, 30, 0.7); }
    #qx-box.qx-fire::-webkit-scrollbar-track { background: rgba(30, 6, 0, 0.6); }
    #qx-box.qx-fire #qx-top-bar {
      background: linear-gradient(180deg, rgba(255, 150, 40, 0.55) 0%, rgba(150, 30, 0, 0.85) 45%, rgba(40, 6, 0, 0.92) 100%) !important;
      border-bottom: 2px solid #ff8a1f !important;
      box-shadow: inset 0 1px 0 rgba(255, 235, 180, 0.55), 0 3px 8px rgba(0, 0, 0, 0.55);
    }
    #qx-box.qx-fire .qx-title {
      display: inline-block;
      color: transparent !important;
      background: linear-gradient(180deg, #fffbd0 0%, #ffd24a 38%, #ff7a18 72%, #e11d0a 100%);
      -webkit-background-clip: text; background-clip: text;
      text-shadow: none !important;
      letter-spacing: 1.4px;
      animation: qxFlick 1.3s ease-in-out infinite;
    }
    #qx-box.qx-fire .qx-cia-btn {
      border-radius: 5px !important;
      border: 1px solid rgba(255, 170, 70, 0.55) !important;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(0, 0, 0, 0.35) 100%), rgba(70, 14, 0, 0.9) !important;
      color: #ffd9a8 !important;
      text-shadow: 0 1px 0 #000 !important;
      box-shadow: 0 3px 0 #2a0700, 0 5px 8px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 225, 170, 0.5) !important;
      transform: translateY(0);
    }
    #qx-box.qx-fire .qx-cia-btn:active {
      transform: translateY(3px);
      box-shadow: 0 0 0 #2a0700, 0 1px 3px rgba(0, 0, 0, 0.7), inset 0 2px 6px rgba(0, 0, 0, 0.6) !important;
    }
    #qx-box.qx-fire .qx-cia-btn[style*="--qx-on:1"] {
      background: linear-gradient(180deg, #fff0a0 0%, #ffb020 30%, #ff5a00 68%, #b30d00 100%) !important;
      color: #2a0800 !important;
      text-shadow: 0 1px 0 rgba(255, 240, 180, 0.7) !important;
      border-color: #ffe08a !important;
      box-shadow: 0 3px 0 #5a1400, 0 0 12px rgba(255, 140, 0, 0.85), 0 5px 8px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.7) !important;
    }
    #qx-box.qx-fire #qx-h {
      background: rgba(35, 7, 0, 0.72) !important;
      border-left: 3px solid #ff7a18 !important;
      color: #ffd9a0 !important;
      border-radius: 3px;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 210, 150, 0.25);
    }
    #qx-box.qx-fire #qx-ctrl {
      background: rgba(60, 12, 0, 0.55) !important;
      border: 1px solid rgba(255, 150, 50, 0.45) !important;
      border-radius: 5px !important;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 210, 150, 0.25);
    }
    #qx-box.qx-fire .qx-card3d {
      transform: perspective(520px) rotateX(7deg);
      transform-origin: 50% 100%;
      background: linear-gradient(180deg, rgba(255, 140, 40, 0.18), rgba(0, 0, 0, 0.6)) !important;
      border-radius: 5px !important;
      box-shadow: 0 5px 0 rgba(0, 0, 0, 0.55), 0 9px 14px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 215, 160, 0.35);
    }
    #qx-box.qx-fire .qx-cia-table th { color: #ffc277; border-bottom-color: rgba(255, 140, 40, 0.5); }
    #qx-box.qx-fire .qx-cia-table td { background: rgba(0, 0, 0, 0.38); }
    #qx-box.qx-fire [style*="#6ee7b7"] { color: #ffb86b !important; }
    #qx-box.qx-fire [style*="#a7f3d0"] { color: #ffd9a0 !important; }
    #qx-box.qx-fire [style*="rgba(0,98,51,0.18)"] { background: rgba(120, 30, 0, 0.45) !important; }

    /* =====================================================================
       THEME "DRAPEAU ALGÉRIE 3D"
       ===================================================================== */
    @keyframes qxDzWave {
      from { background-position: 100% 0, 0 0, 0 0, center; }
      to   { background-position: 0% 0, 120px 0, 0 0, center; }
    }
    @keyframes qxDzGlow {
      0%, 100% { filter: drop-shadow(0 0 6px rgba(0, 196, 106, 0.70)); }
      33%      { filter: drop-shadow(0 0 11px rgba(255, 255, 255, 0.75)); }
      66%      { filter: drop-shadow(0 0 12px rgba(210, 16, 52, 0.80)); }
    }
    @keyframes qxDzFlag {
      0%, 100% { transform: perspective(170px) rotateY(-18deg) skewY(-3deg) scale(1); }
      50%      { transform: perspective(170px) rotateY(16deg) skewY(3deg) scale(1.04); }
    }
    @keyframes qxDzTitle {
      from { background-position: 0 0; }
      to   { background-position: 200px 0; }
    }
    @keyframes qxDzShine {
      0%   { left: -90px; opacity: 0; }
      12%  { opacity: 1; }
      55%  { left: calc(100% + 30px); opacity: 1; }
      100% { left: calc(100% + 30px); opacity: 0; }
    }
    @keyframes qxDzCard {
      0%, 100% { transform: perspective(520px) rotateX(7deg) translateY(0); }
      50%      { transform: perspective(520px) rotateX(4deg) translateY(-1.5px); }
    }
    #qx-box.qx-dz {
      background-image:
        linear-gradient(105deg, transparent 38%, rgba(255, 255, 255, 0.22) 48%, rgba(255, 255, 255, 0.04) 54%, transparent 64%),
        linear-gradient(100deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0.10) 25%, rgba(0, 0, 0, 0.20) 50%, rgba(255, 255, 255, 0.07) 75%, rgba(0, 0, 0, 0) 100%),
        linear-gradient(rgba(1, 10, 6, var(--qx-ov, 0.55)), rgba(1, 10, 6, var(--qx-ov, 0.55))),
        var(--qx-flag, none);
      background-repeat: no-repeat, repeat-x, no-repeat, no-repeat;
      background-size: 250% 100%, 120px 100%, 100% 100%, cover;
      background-position: 100% 0, 0 0, 0 0, center;
      animation: qxDzWave 5s linear infinite, qxDzGlow 3.2s ease-in-out infinite;
      text-shadow: 0 1px 0 #00160b, 0 2px 2px rgba(0, 0, 0, 0.95), 0 0 6px rgba(0, 196, 106, 0.28) !important;
    }
    #qx-box.qx-dz.qx-noanim,
    #qx-box.qx-dz.qx-noanim .qx-title,
    #qx-box.qx-dz.qx-noanim .qx-flag3d,
    #qx-box.qx-dz.qx-noanim .qx-card3d,
    #qx-box.qx-dz.qx-noanim #qx-top-bar::before,
    #qx-box.qx-dz.qx-noanim #qx-top-bar::after { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      #qx-box.qx-dz, #qx-box.qx-dz .qx-title, #qx-box.qx-dz .qx-flag3d, #qx-box.qx-dz .qx-card3d,
      #qx-box.qx-dz #qx-top-bar::before, #qx-box.qx-dz #qx-top-bar::after { animation: none !important; }
    }
    #qx-box.qx-dz::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #00c46a, #ffffff 50%, #D21034); }
    #qx-box.qx-dz::-webkit-scrollbar-track { background: rgba(0, 20, 11, 0.6); }
    #qx-box.qx-dz #qx-top-bar {
      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, rgba(0, 150, 78, 0.78) 0%, rgba(0, 80, 42, 0.92) 48%, rgba(95, 6, 24, 0.94) 100%) !important;
      border-bottom: 2px solid #ffffff !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 3px 8px rgba(0, 0, 0, 0.55);
    }
    #qx-box.qx-dz #qx-top-bar::before {
      content: '';
      position: absolute; top: 0; bottom: 0; left: -90px; width: 60px;
      background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.45), transparent);
      transform: skewX(-18deg);
      pointer-events: none;
      animation: qxDzShine 3.8s ease-in-out infinite;
    }
    #qx-box.qx-dz #qx-top-bar::after {
      content: '';
      position: absolute; left: 0; right: 0; bottom: 0; height: 3px;
      background: linear-gradient(90deg, #006233, #ffffff, #D21034, #ffffff, #006233);
      background-size: 200px 100%;
      pointer-events: none;
      animation: qxDzTitle 2.6s linear infinite;
    }
    #qx-box.qx-dz .qx-flag3d {
      width: 38px !important; height: 25px !important;
      transform-origin: 0 50%;
      border: 1px solid rgba(255, 255, 255, 0.85) !important;
      border-radius: 2px;
      box-shadow: 0 0 10px rgba(0, 196, 106, 0.85), 3px 4px 6px rgba(0, 0, 0, 0.7) !important;
      animation: qxDzFlag 2.6s ease-in-out infinite;
    }
    #qx-box.qx-dz .qx-title {
      display: inline-block;
      color: transparent !important;
      background: linear-gradient(90deg, #00d974, #ffffff, #ff4560, #ffffff, #00d974);
      background-size: 200px 100%;
      -webkit-background-clip: text; background-clip: text;
      text-shadow: none !important;
      letter-spacing: 1.4px;
      filter: drop-shadow(0 2px 0 #00160b) drop-shadow(0 0 5px rgba(255, 255, 255, 0.45));
      animation: qxDzTitle 4s linear infinite;
    }
    #qx-box.qx-dz .qx-cia-btn {
      border-radius: 5px !important;
      border: 1px solid rgba(255, 255, 255, 0.55) !important;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(0, 0, 0, 0.35) 100%), rgba(0, 62, 33, 0.92) !important;
      color: #eafff3 !important;
      text-shadow: 0 1px 0 #000 !important;
      box-shadow: 0 3px 0 #00170b, 0 5px 8px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.55) !important;
      transform: translateY(0);
    }
    #qx-box.qx-dz .qx-cia-btn:active {
      transform: translateY(3px);
      box-shadow: 0 0 0 #00170b, 0 1px 3px rgba(0, 0, 0, 0.7), inset 0 2px 6px rgba(0, 0, 0, 0.6) !important;
    }
    #qx-box.qx-dz .qx-cia-btn[style*="--qx-on:1"] {
      background: linear-gradient(180deg, #ffffff 0%, #d9f7e6 28%, #00b862 66%, #006233 100%) !important;
      color: #00200f !important;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.75) !important;
      border-color: #ffffff !important;
      box-shadow: 0 3px 0 #003b1d, 0 0 12px rgba(0, 220, 120, 0.9), 0 0 4px rgba(210, 16, 52, 0.7), 0 5px 8px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
    }
    #qx-box.qx-dz #qx-h {
      background: rgba(0, 24, 13, 0.72) !important;
      border-left: 3px solid #ffffff !important;
      border-right: 3px solid #D21034 !important;
      color: #d8ffe8 !important;
      border-radius: 3px;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25);
    }
    #qx-box.qx-dz #qx-ctrl {
      background: rgba(0, 40, 22, 0.58) !important;
      border: 1px solid rgba(255, 255, 255, 0.4) !important;
      border-radius: 5px !important;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
    #qx-box.qx-dz .qx-card3d {
      transform: perspective(520px) rotateX(7deg);
      transform-origin: 50% 100%;
      background: linear-gradient(180deg, rgba(0, 196, 106, 0.22), rgba(0, 0, 0, 0.62)) !important;
      border-radius: 5px !important;
      box-shadow: 0 5px 0 rgba(0, 0, 0, 0.55), 0 9px 14px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.38);
      animation: qxDzCard 3.4s ease-in-out infinite;
    }
    #qx-box.qx-dz .qx-cia-table th { color: #9bf5c7; border-bottom-color: rgba(255, 255, 255, 0.4); }
    #qx-box.qx-dz .qx-cia-table td { background: rgba(0, 0, 0, 0.42); }
    #qx-box.qx-dz [style*="rgba(0,98,51,0.18)"] { background: rgba(0, 70, 36, 0.55) !important; }

    /* =====================================================================
       HORLOGE QUOTEX + SURVEILLANCE DES PRIX (tous thèmes)
       ===================================================================== */
    #qx-body-wrap { position: relative; }
    .qx-clk { font-size: 10px; color: #7dffb8; letter-spacing: 0.8px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    #qx-mon { margin: 4px 0 6px; padding: 5px 7px; background: rgba(0, 0, 0, 0.42); border-left: 2px solid #34d399; border-radius: 3px; font-size: 10.5px; line-height: 1.45; }
    .qx-mon-h { display: flex; justify-content: space-between; gap: 6px; color: #6ee7b7; letter-spacing: 0.8px; font-size: 9.5px; text-transform: uppercase; }
    .qx-bar { position: relative; height: 5px; margin: 5px 0 4px; border-radius: 3px; background: linear-gradient(90deg, #f87171, #475569 50%, #34d399); }
    .qx-bar i { position: absolute; top: -3px; width: 3px; height: 11px; background: #fff; box-shadow: 0 0 6px #fff; transform: translateX(-50%); transition: left 0.25s ease; }
    .qx-mon-trades { margin-top: 3px; padding-top: 3px; border-top: 1px dashed rgba(255, 255, 255, 0.18); }
    .qx-mon-mg { margin-top: 3px; padding-top: 3px; border-top: 1px dashed rgba(255, 255, 255, 0.18); color: #cbd5e1; }
    @keyframes qxBlink { 50% { opacity: 0.3; } }
    .qx-alert { animation: qxBlink 0.8s steps(2) infinite; }
    #qx-lockmsg { display: none; position: absolute; left: 0; right: 0; top: 6px; z-index: 6; overflow: hidden; white-space: nowrap; text-align: center; pointer-events: none;
      font-family: 'Black Ops One', 'Impact', 'Arial Black', sans-serif; color: #fff; text-shadow: 0 0 10px var(--lk, #ff1f3d), 0 0 22px var(--lk, #ff1f3d), 2px 2px 0 rgba(0, 0, 0, 0.8); }
    #qx-lockmsg.show { display: block; animation: qxSnLock 2.4s ease-out 1 forwards; }
    @keyframes qxSnLock {
      0%   { opacity: 0; font-size: 30px; letter-spacing: 12px; }
      14%  { opacity: 1; font-size: 18px; letter-spacing: 3px; }
      72%  { opacity: 1; font-size: 18px; letter-spacing: 3px; }
      100% { opacity: 0; font-size: 18px; letter-spacing: 3px; }
    }
    .qx-scope { display: none; flex-shrink: 0; }

    /* =====================================================================
       THEME "SNIPER -DZ 3D"
       ===================================================================== */
    @property --qx-ang { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
    @keyframes qxSnRadar { to { --qx-ang: 360deg; } }
    @keyframes qxSnPos {
      from { background-position: 0 0%, 0 0, 0 0, 0 0, 0 0, 0 0, 0 0, 0 0, center; }
      to   { background-position: 0 100%, 0 68px, 0 0, 0 0, 0 0, 0 0, 0 0, 0 0, center; }
    }
    @keyframes qxSnGlow {
      0%, 100% { filter: drop-shadow(0 0 5px rgba(0, 255, 140, 0.60)); }
      50%      { filter: drop-shadow(0 0 12px rgba(255, 31, 61, 0.70)); }
    }
    @keyframes qxSnSpin { to { transform: rotate(360deg); } }
    @keyframes qxSnPulse {
      0%, 100% { text-shadow: 1px 1px 0 #00c46a, 2px 2px 0 #00964f, 3px 3px 0 #006233, 4px 4px 0 #003d1f, 5px 5px 7px rgba(0, 0, 0, 0.9), 0 0 14px rgba(0, 255, 140, 0.60); }
      50%      { text-shadow: 1px 1px 0 #ff3a52, 2px 2px 0 #b3142b, 3px 3px 0 #7a0c1d, 4px 4px 0 #470610, 5px 5px 7px rgba(0, 0, 0, 0.9), 0 0 18px rgba(255, 31, 61, 0.75); }
    }
    @keyframes qxSnGlA {
      0%, 84%, 100% { clip-path: inset(0 0 100% 0); transform: translate(0, 0); }
      86% { clip-path: inset(8% 0 58% 0); transform: translate(-3px, 0); }
      90% { clip-path: inset(58% 0 10% 0); transform: translate(3px, 0); }
      94% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
    }
    @keyframes qxSnGlB {
      0%, 85%, 100% { clip-path: inset(0 0 100% 0); transform: translate(0, 0); }
      87% { clip-path: inset(55% 0 12% 0); transform: translate(3px, 0); }
      91% { clip-path: inset(10% 0 62% 0); transform: translate(-3px, 0); }
      95% { clip-path: inset(40% 0 30% 0); transform: translate(2px, 0); }
    }
    @keyframes qxSnShotFx {
      0%   { filter: brightness(2.6) saturate(1.8) drop-shadow(0 0 30px rgba(255, 255, 255, 0.95)); }
      30%  { filter: brightness(1.6) drop-shadow(0 0 24px rgba(255, 31, 61, 0.90)); }
      100% { filter: brightness(1) drop-shadow(0 0 5px rgba(0, 255, 140, 0.60)); }
    }
    @keyframes qxSnShake {
      0%, 100% { transform: translate(0, 0); }
      10% { transform: translate(-3px, 1px); }
      20% { transform: translate(3px, -2px); }
      35% { transform: translate(-2px, 2px); }
      50% { transform: translate(2px, -1px); }
      70% { transform: translate(-1px, 0); }
    }
    #qx-box.qx-sniper {
      background-image:
        linear-gradient(180deg, rgba(255, 40, 60, 0) 0%, rgba(255, 40, 60, 0) 32%, rgba(255, 70, 90, 0.50) 50%, rgba(255, 40, 60, 0) 68%, rgba(255, 40, 60, 0) 100%),
        repeating-linear-gradient(0deg, rgba(0, 255, 140, 0.07) 0, rgba(0, 255, 140, 0.07) 1px, transparent 1px, transparent 4px),
        conic-gradient(from var(--qx-ang, 0deg) at 50% 50%, rgba(0, 255, 140, 0.30) 0deg, rgba(0, 255, 140, 0.09) 45deg, rgba(0, 255, 140, 0) 85deg, rgba(0, 255, 140, 0) 360deg),
        linear-gradient(90deg, transparent calc(50% - 0.5px), rgba(0, 255, 140, 0.32) calc(50% - 0.5px), rgba(0, 255, 140, 0.32) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
        linear-gradient(180deg, transparent calc(50% - 0.5px), rgba(0, 255, 140, 0.32) calc(50% - 0.5px), rgba(0, 255, 140, 0.32) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
        radial-gradient(circle at 50% 50%, transparent 0, transparent 46px, rgba(0, 255, 140, 0.30) 47px, transparent 49px, transparent 94px, rgba(255, 40, 60, 0.28) 95px, transparent 97px, transparent 150px, rgba(0, 255, 140, 0.18) 151px, transparent 153px),
        radial-gradient(ellipse at 50% 50%, rgba(0, 12, 6, 0) 30%, rgba(0, 0, 0, 0.62) 100%),
        linear-gradient(rgba(1, 10, 6, var(--qx-ov, 0.55)), rgba(1, 10, 6, var(--qx-ov, 0.55))),
        var(--qx-flag, none);
      background-repeat: no-repeat, repeat-y, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat;
      background-size: 100% 46px, 100% 4px, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, cover;
      background-position: 0 0%, 0 0, 0 0, 0 0, 0 0, 0 0, 0 0, 0 0, center;
      animation: qxSnPos 3.6s linear infinite, qxSnRadar 5.5s linear infinite, qxSnGlow 2.6s ease-in-out infinite;
      text-shadow: 0 1px 0 #00160b, 0 2px 2px rgba(0, 0, 0, 0.95), 0 0 6px rgba(0, 255, 140, 0.25) !important;
    }
    #qx-box.qx-sniper.qx-shot { animation: qxSnPos 3.6s linear infinite, qxSnRadar 5.5s linear infinite, qxSnShotFx 0.9s ease-out 1; }
    #qx-box.qx-sniper.qx-shot #qx-body-wrap { animation: qxSnShake 0.45s linear 1; }
    #qx-box.qx-sniper.qx-noanim,
    #qx-box.qx-sniper.qx-noanim .qx-title,
    #qx-box.qx-sniper.qx-noanim .qx-title::before,
    #qx-box.qx-sniper.qx-noanim .qx-title::after,
    #qx-box.qx-sniper.qx-noanim .qx-flag3d,
    #qx-box.qx-sniper.qx-noanim .qx-scope,
    #qx-box.qx-sniper.qx-noanim .qx-card3d,
    #qx-box.qx-sniper.qx-noanim #qx-body-wrap,
    #qx-box.qx-sniper.qx-noanim #qx-top-bar::before,
    #qx-box.qx-sniper.qx-noanim #qx-top-bar::after { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      #qx-box.qx-sniper, #qx-box.qx-sniper .qx-title, #qx-box.qx-sniper .qx-title::before, #qx-box.qx-sniper .qx-title::after,
      #qx-box.qx-sniper .qx-flag3d, #qx-box.qx-sniper .qx-scope, #qx-box.qx-sniper .qx-card3d, #qx-box.qx-sniper #qx-body-wrap,
      #qx-box.qx-sniper #qx-top-bar::before, #qx-box.qx-sniper #qx-top-bar::after { animation: none !important; }
    }
    #qx-box.qx-sniper::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #00ff8c, #ffffff 50%, #ff1f3d); }
    #qx-box.qx-sniper::-webkit-scrollbar-track { background: rgba(0, 18, 10, 0.7); }
    #qx-box.qx-sniper #qx-top-bar {
      position: relative; overflow: hidden; flex-wrap: wrap;
      background: linear-gradient(180deg, rgba(0, 70, 38, 0.92) 0%, rgba(2, 22, 13, 0.96) 55%, rgba(84, 4, 18, 0.95) 100%) !important;
      border-bottom: 2px solid #00ff8c !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 3px 10px rgba(0, 0, 0, 0.6);
    }
    #qx-box.qx-sniper #qx-top-bar::before {
      content: ''; position: absolute; top: 0; bottom: 0; left: -90px; width: 60px;
      background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.40), transparent);
      transform: skewX(-18deg); pointer-events: none;
      animation: qxDzShine 3.4s ease-in-out infinite;
    }
    #qx-box.qx-sniper #qx-top-bar::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 3px;
      background: linear-gradient(90deg, #006233, #ffffff, #ff1f3d, #ffffff, #006233);
      background-size: 200px 100%; pointer-events: none;
      animation: qxDzTitle 2.2s linear infinite;
    }
    #qx-box.qx-sniper .qx-flag3d {
      width: 32px !important; height: 21px !important; transform-origin: 0 50%;
      border: 1px solid rgba(255, 255, 255, 0.85) !important; border-radius: 2px;
      box-shadow: 0 0 10px rgba(0, 255, 140, 0.8), 3px 4px 6px rgba(0, 0, 0, 0.7) !important;
      animation: qxDzFlag 2.6s ease-in-out infinite;
    }
    #qx-box.qx-sniper .qx-scope { display: block; filter: drop-shadow(0 0 4px #00ff8c); animation: qxSnSpin 7s linear infinite; }
    @media (max-width: 600px) { #qx-box.qx-sniper .qx-scope { display: none; } }
    #qx-box.qx-sniper .qx-title {
      position: relative; display: inline-block;
      font-family: 'Black Ops One', 'Impact', 'Haettenschweiler', 'Arial Black', sans-serif !important;
      font-weight: 400; font-size: 16px; letter-spacing: 2.5px; color: #f4fff8 !important;
      animation: qxSnPulse 3.2s ease-in-out infinite;
      text-shadow: 1px 1px 0 #00c46a, 2px 2px 0 #00964f, 3px 3px 0 #006233, 4px 4px 0 #003d1f, 5px 5px 7px rgba(0, 0, 0, 0.9), 0 0 14px rgba(0, 255, 140, 0.60) !important;
    }
    #qx-box.qx-sniper .qx-title::before, #qx-box.qx-sniper .qx-title::after {
      content: attr(data-text); position: absolute; left: 0; top: 0; width: 100%; pointer-events: none;
      text-shadow: none !important; clip-path: inset(0 0 100% 0);
    }
    #qx-box.qx-sniper .qx-title::before { color: #ff1f3d; animation: qxSnGlA 3.2s steps(1) infinite; }
    #qx-box.qx-sniper .qx-title::after { color: #00e5ff; animation: qxSnGlB 3.2s steps(1) infinite; }
    #qx-box.qx-sniper .qx-sub { font-family: 'Orbitron', 'Consolas', monospace; letter-spacing: 1.2px; color: #7dffb8 !important; }
    #qx-box.qx-sniper .qx-clk { font-family: 'Orbitron', 'Consolas', monospace; font-weight: 700; text-shadow: 0 0 6px rgba(0, 255, 140, 0.7) !important; }
    #qx-box.qx-sniper .qx-cia-btn {
      font-family: 'Orbitron', 'Black Ops One', 'Consolas', monospace !important;
      font-weight: 700; letter-spacing: 0.8px; border-radius: 3px !important;
      border: 1px solid rgba(0, 255, 140, 0.6) !important;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(0, 0, 0, 0.45) 100%), rgba(0, 38, 20, 0.94) !important;
      color: #d8fff0 !important; text-shadow: 0 1px 0 #000 !important;
      box-shadow: 0 3px 0 #00140a, 0 5px 8px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.45) !important;
      transform: translateY(0);
    }
    #qx-box.qx-sniper .qx-cia-btn:active {
      transform: translateY(3px);
      box-shadow: 0 0 0 #00140a, 0 1px 3px rgba(0, 0, 0, 0.7), inset 0 2px 6px rgba(0, 0, 0, 0.6) !important;
    }
    #qx-box.qx-sniper .qx-cia-btn[style*="--qx-on:1"] {
      background: linear-gradient(180deg, #eafff5 0%, #00ff8c 45%, #00673a 100%) !important;
      color: #00170b !important; text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7) !important; border-color: #ffffff !important;
      box-shadow: 0 3px 0 #003b1d, 0 0 14px rgba(0, 255, 140, 0.95), 0 0 5px rgba(255, 31, 61, 0.75), 0 5px 8px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
    }
    #qx-box.qx-sniper #qx-h {
      background: rgba(0, 22, 12, 0.74) !important; color: #d8ffe8 !important; border-radius: 3px;
      border-left: 3px solid #00ff8c !important; border-right: 3px solid #ff1f3d !important;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
    #qx-box.qx-sniper #qx-ctrl {
      background: rgba(0, 36, 20, 0.60) !important; border: 1px solid rgba(0, 255, 140, 0.4) !important; border-radius: 5px !important;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }
    #qx-box.qx-sniper #qx-mon {
      background: rgba(0, 10, 6, 0.62); border-left: 3px solid #ff1f3d; border-right: 3px solid #00ff8c; border-radius: 3px;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18);
    }
    #qx-box.qx-sniper .qx-mon-h { font-family: 'Orbitron', 'Consolas', monospace; color: #7dffb8; }
    #qx-box.qx-sniper .qx-card3d {
      transform: perspective(520px) rotateX(7deg); transform-origin: 50% 100%;
      background: linear-gradient(180deg, rgba(0, 255, 140, 0.16), rgba(0, 0, 0, 0.66)) !important;
      border-radius: 4px !important; border-left: 3px solid #00ff8c !important;
      box-shadow: 0 5px 0 rgba(0, 0, 0, 0.55), 0 9px 14px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.35);
      animation: qxDzCard 3.4s ease-in-out infinite;
    }
    #qx-box.qx-sniper .qx-card3d > div:nth-child(2) { font-family: 'Black Ops One', 'Impact', 'Arial Black', sans-serif !important; letter-spacing: 1.5px; }
    #qx-box.qx-sniper .qx-cia-table th { color: #7dffb8; border-bottom-color: rgba(0, 255, 140, 0.5); font-family: 'Orbitron', 'Consolas', monospace; }
    #qx-box.qx-sniper .qx-cia-table td { background: rgba(0, 0, 0, 0.45); }
    #qx-box.qx-sniper [style*="rgba(0,98,51,0.18)"] { background: rgba(0, 60, 30, 0.58) !important; }

    /* =====================================================================
       THEME "SNIPER -DZ 4K UHD"
       ===================================================================== */
    @keyframes qxK4Card {
      0%, 100% { box-shadow: 0 1px 0 #00c46a, 0 2px 0 #007a42, 0 3px 0 rgba(0, 0, 0, 0.55), 0 6px 10px rgba(0, 0, 0, 0.5), 0 0 0 rgba(0, 255, 140, 0), inset 0 1px 0 rgba(255, 255, 255, 0.4); }
      50%      { box-shadow: 0 1px 0 #00c46a, 0 2px 0 #007a42, 0 3px 0 rgba(0, 0, 0, 0.55), 0 6px 10px rgba(0, 0, 0, 0.5), 0 0 10px rgba(0, 255, 140, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.4); }
    }
    #qx-box.qx-k4 {
      -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
      text-rendering: geometricPrecision; font-kerning: normal; font-variant-numeric: tabular-nums lining-nums;
      background-image:
        linear-gradient(180deg, rgba(255, 40, 60, 0) 0%, rgba(255, 40, 60, 0) 34%, rgba(255, 80, 100, 0.42) 50%, rgba(255, 40, 60, 0) 66%, rgba(255, 40, 60, 0) 100%),
        repeating-linear-gradient(0deg, rgba(0, 255, 140, 0.055) 0, rgba(0, 255, 140, 0.055) 1px, transparent 1px, transparent 2px),
        conic-gradient(from var(--qx-ang, 0deg) at 50% 50%, rgba(0, 255, 140, 0.28) 0deg, rgba(0, 255, 140, 0.08) 45deg, rgba(0, 255, 140, 0) 85deg, rgba(0, 255, 140, 0) 360deg),
        linear-gradient(90deg, transparent calc(50% - 0.5px), rgba(0, 255, 140, 0.38) calc(50% - 0.5px), rgba(0, 255, 140, 0.38) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
        linear-gradient(180deg, transparent calc(50% - 0.5px), rgba(0, 255, 140, 0.38) calc(50% - 0.5px), rgba(0, 255, 140, 0.38) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
        radial-gradient(circle at 50% 50%, transparent 0, transparent 46px, rgba(0, 255, 140, 0.34) 46.5px, transparent 48px, transparent 94px, rgba(255, 40, 60, 0.32) 94.5px, transparent 96px, transparent 150px, rgba(0, 255, 140, 0.22) 150.5px, transparent 152px),
        radial-gradient(ellipse at 50% 50%, rgba(0, 12, 6, 0) 35%, rgba(0, 0, 0, 0.55) 100%),
        linear-gradient(rgba(1, 10, 6, var(--qx-ov, 0.55)), rgba(1, 10, 6, var(--qx-ov, 0.55))),
        var(--qx-flag, none);
      background-size: 100% 46px, 100% 2px, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, cover;
      animation: qxSnPos 3.6s linear infinite, qxSnRadar 5.5s linear infinite;
    }
    #qx-box.qx-k4 *, #qx-box.qx-k4 *::before, #qx-box.qx-k4 *::after { text-rendering: geometricPrecision; }
    #qx-box.qx-k4 svg { shape-rendering: geometricPrecision; image-rendering: -webkit-optimize-contrast; }
    #qx-box.qx-k4 .qx-flag3d { image-rendering: -webkit-optimize-contrast; border-width: 1px !important; }
    #qx-box.qx-k4 .qx-title { font-size: 17px; letter-spacing: 3px; -webkit-text-stroke: 0.25px rgba(255, 255, 255, 0.55); }
    #qx-box.qx-k4 .qx-sub::after {
      content: ' ◆ 4K UHD'; color: #ffffff; font-weight: 900; letter-spacing: 1.6px;
      text-shadow: 0 0 6px rgba(0, 255, 140, 0.9), 0 0 2px #00ff8c;
    }
    #qx-box.qx-k4 .qx-clk { font-size: 12px; letter-spacing: 1px; }
    #qx-box.qx-k4 .qx-cia-btn {
      box-shadow: 0 2px 0 #00140a, 0 4px 6px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 0 0 1px rgba(0, 255, 140, 0.18) !important;
    }
    #qx-box.qx-k4 .qx-cia-btn[style*="--qx-on:1"] {
      box-shadow: 0 2px 0 #003b1d, 0 0 10px rgba(0, 255, 140, 0.9), 0 4px 6px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
    }
    #qx-box.qx-k4 .qx-cia-btn:active { transform: translateY(2px); box-shadow: 0 0 0 #00140a, inset 0 2px 5px rgba(0, 0, 0, 0.6) !important; }
    #qx-box.qx-k4 .qx-card3d { transform: none; animation: qxK4Card 3.4s ease-in-out infinite; }
    #qx-box.qx-k4 #qx-h, #qx-box.qx-k4 #qx-mon, #qx-box.qx-k4 #qx-ctrl {
      box-shadow: 0 2px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 0 0 1px rgba(0, 255, 140, 0.12);
    }
    #qx-box.qx-k4 .qx-cia-table th, #qx-box.qx-k4 .qx-cia-table td { border-width: 1px; }
    #qx-box.qx-k4 #qx-body-wrap::before {
      content: ''; position: absolute; inset: 2px; pointer-events: none; z-index: 2;
      background:
        linear-gradient(#00ff8c, #00ff8c) 0 0 / 14px 1px no-repeat, linear-gradient(#00ff8c, #00ff8c) 0 0 / 1px 14px no-repeat,
        linear-gradient(#00ff8c, #00ff8c) 100% 0 / 14px 1px no-repeat, linear-gradient(#00ff8c, #00ff8c) 100% 0 / 1px 14px no-repeat,
        linear-gradient(#ff1f3d, #ff1f3d) 0 100% / 14px 1px no-repeat, linear-gradient(#ff1f3d, #ff1f3d) 0 100% / 1px 14px no-repeat,
        linear-gradient(#ff1f3d, #ff1f3d) 100% 100% / 14px 1px no-repeat, linear-gradient(#ff1f3d, #ff1f3d) 100% 100% / 1px 14px no-repeat;
      filter: drop-shadow(0 0 2px rgba(0, 255, 140, 0.8));
    }
    @media (min-resolution: 2dppx), (-webkit-min-device-pixel-ratio: 2) {
      #qx-box.qx-k4 .qx-cia-btn { border-width: 0.5px !important; }
      #qx-box.qx-k4 #qx-ctrl, #qx-box.qx-k4 #qx-view { border-width: 0.5px !important; }
      #qx-box.qx-k4 #qx-body-wrap::before { background-size: 16px 0.5px, 0.5px 16px, 16px 0.5px, 0.5px 16px, 16px 0.5px, 0.5px 16px, 16px 0.5px, 0.5px 16px; }
      #qx-box.qx-k4 .qx-title { -webkit-text-stroke-width: 0.2px; }
    }
    #qx-box.qx-k4.qx-noanim .qx-card3d { animation: none !important; }
  `;
  document.head.appendChild(styleTag);

  // ============================================================ PATCH v7.2.1 — MODIF 1 : styles ALIEN + SPIDER + FORMES
  const styleTag2 = document.createElement('style');
  styleTag2.id = 'qx-cia-style2';
  styleTag2.textContent = `
    /* ---------- FORMES DU PANNEAU ---------- */
    #qx-box.qx-sh-hex   { clip-path: polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px); }
    #qx-box.qx-sh-cut   { clip-path: polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px)); }
    #qx-box.qx-sh-round { border-radius: 26px !important; }
    #qx-box.qx-sh-spike { clip-path: polygon(0 14px, 14px 0, 25% 9px, 50% 0, 75% 9px, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 75% calc(100% - 9px), 50% 100%, 25% calc(100% - 9px), 14px 100%, 0 calc(100% - 14px)); }
    #qx-box.qx-sh-hex #qx-top-bar, #qx-box.qx-sh-cut #qx-top-bar, #qx-box.qx-sh-spike #qx-top-bar { padding-top: 12px !important; }

    /* =====================================================================
       THEME "ALIEN" : radar de détection de mouvement + acide + maille biomécanique
       ===================================================================== */
    @keyframes qxAlPulse {
      0%, 100% { filter: drop-shadow(0 0 5px rgba(150, 255, 0, 0.55)); }
      45%      { filter: drop-shadow(0 0 13px rgba(150, 255, 0, 0.90)); }
      50%      { filter: drop-shadow(0 0 10px rgba(255, 40, 40, 0.80)); }
      55%      { filter: drop-shadow(0 0 13px rgba(150, 255, 0, 0.90)); }
    }
    @keyframes qxAlDrip { 0%, 100% { height: 3px; } 50% { height: 10px; } }
    @keyframes qxAlBlip { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
    @keyframes qxAlTitle {
      0%, 100% { text-shadow: 0 0 6px #9dff00, 0 0 14px rgba(157, 255, 0, 0.7), 2px 2px 0 #1c3300; }
      50%      { text-shadow: 0 0 10px #d6ff6a, 0 0 22px rgba(157, 255, 0, 0.95), 2px 2px 0 #1c3300; }
    }
    #qx-box.qx-alien {
      background-image:
        conic-gradient(from var(--qx-ang, 0deg) at 50% 50%, rgba(150, 255, 0, 0.40) 0deg, rgba(150, 255, 0, 0.10) 40deg, rgba(150, 255, 0, 0) 85deg, rgba(150, 255, 0, 0) 360deg),
        radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(150, 255, 0, 0.38) 41px, transparent 43px, transparent 84px, rgba(150, 255, 0, 0.28) 85px, transparent 87px, transparent 134px, rgba(255, 40, 40, 0.24) 135px, transparent 137px),
        linear-gradient(90deg, transparent calc(50% - 0.5px), rgba(150, 255, 0, 0.30) calc(50% - 0.5px), rgba(150, 255, 0, 0.30) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
        linear-gradient(180deg, transparent calc(50% - 0.5px), rgba(150, 255, 0, 0.30) calc(50% - 0.5px), rgba(150, 255, 0, 0.30) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
        repeating-linear-gradient(60deg, rgba(120, 255, 0, 0.07) 0, rgba(120, 255, 0, 0.07) 1px, transparent 1px, transparent 15px),
        repeating-linear-gradient(120deg, rgba(120, 255, 0, 0.07) 0, rgba(120, 255, 0, 0.07) 1px, transparent 1px, transparent 15px),
        radial-gradient(ellipse at 50% 50%, rgba(0, 10, 0, 0) 30%, rgba(0, 0, 0, 0.70) 100%),
        linear-gradient(rgba(1, 9, 2, 0.50), rgba(1, 9, 2, 0.50));
      background-repeat: no-repeat, no-repeat, no-repeat, no-repeat, repeat, repeat, no-repeat, no-repeat;
      background-size: 100% 100%, 100% 100%, 100% 100%, 100% 100%, auto, auto, 100% 100%, 100% 100%;
      animation: qxSnRadar 4.2s linear infinite, qxAlPulse 3.4s ease-in-out infinite;
      text-shadow: 0 1px 0 #061200, 0 2px 2px rgba(0, 0, 0, 0.95), 0 0 6px rgba(150, 255, 0, 0.25) !important;
    }
    #qx-box.qx-alien.qx-noanim, #qx-box.qx-alien.qx-noanim .qx-title, #qx-box.qx-alien.qx-noanim .qx-scope,
    #qx-box.qx-alien.qx-noanim #qx-top-bar::after, #qx-box.qx-alien.qx-noanim #qx-top-bar::before { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      #qx-box.qx-alien, #qx-box.qx-alien .qx-title, #qx-box.qx-alien .qx-scope,
      #qx-box.qx-alien #qx-top-bar::after, #qx-box.qx-alien #qx-top-bar::before { animation: none !important; }
    }
    #qx-box.qx-alien::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #9dff00, #2d5a00); }
    #qx-box.qx-alien::-webkit-scrollbar-track { background: rgba(4, 14, 0, 0.7); }
    #qx-box.qx-alien #qx-top-bar {
      position: relative; overflow: hidden; flex-wrap: wrap;
      background: linear-gradient(180deg, rgba(40, 80, 0, 0.92) 0%, rgba(4, 14, 0, 0.96) 60%, rgba(0, 0, 0, 0.97) 100%) !important;
      border-bottom: 2px solid #9dff00 !important;
      box-shadow: inset 0 1px 0 rgba(200, 255, 120, 0.45), 0 3px 10px rgba(0, 0, 0, 0.65);
    }
    /* bave acide qui goutte sous la barre */
    #qx-box.qx-alien #qx-top-bar::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; pointer-events: none;
      background:
        radial-gradient(ellipse 5px 100% at 6% 0, #b8ff2a 60%, transparent 62%) 0 0 / 70px 100% repeat-x,
        radial-gradient(ellipse 4px 100% at 7% 0, #7ed100 60%, transparent 62%) 35px 0 / 90px 100% repeat-x,
        linear-gradient(90deg, #4c9100, #b8ff2a, #4c9100);
      animation: qxAlDrip 2.6s ease-in-out infinite;
    }
    #qx-box.qx-alien .qx-flag3d { border: 1px solid rgba(200, 255, 120, 0.8) !important; box-shadow: 0 0 10px rgba(150, 255, 0, 0.8), 3px 4px 6px rgba(0, 0, 0, 0.7) !important; }
    #qx-box.qx-alien .qx-scope { display: block; filter: drop-shadow(0 0 5px #9dff00); animation: qxSnSpin 6s linear infinite; }
    #qx-box.qx-alien .qx-scope g { stroke: #9dff00; }
    @media (max-width: 600px) { #qx-box.qx-alien .qx-scope { display: none; } }
    #qx-box.qx-alien .qx-title {
      font-family: 'Black Ops One', 'Impact', 'Haettenschweiler', 'Arial Black', sans-serif !important;
      font-size: 16px; letter-spacing: 3px; color: #e4ff9a !important;
      animation: qxAlTitle 2.4s ease-in-out infinite;
    }
    #qx-box.qx-alien .qx-sub, #qx-box.qx-alien .qx-clk, #qx-box.qx-alien .qx-mon-h { font-family: 'Orbitron', 'Consolas', monospace; color: #b8ff2a !important; }
    #qx-box.qx-alien .qx-cia-btn {
      font-family: 'Orbitron', 'Consolas', monospace !important; font-weight: 700; border-radius: 2px !important;
      border: 1px solid rgba(150, 255, 0, 0.6) !important;
      background: linear-gradient(180deg, rgba(200, 255, 120, 0.14) 0%, rgba(0, 0, 0, 0.5) 100%), rgba(10, 30, 0, 0.95) !important;
      color: #ddffa0 !important; text-shadow: 0 1px 0 #000 !important;
      box-shadow: 0 3px 0 #0a1a00, 0 5px 8px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(200, 255, 120, 0.4) !important;
    }
    #qx-box.qx-alien .qx-cia-btn:active { transform: translateY(3px); box-shadow: 0 0 0 #0a1a00, inset 0 2px 6px rgba(0, 0, 0, 0.6) !important; }
    #qx-box.qx-alien .qx-cia-btn[style*="--qx-on:1"] {
      background: linear-gradient(180deg, #f0ffc0 0%, #9dff00 45%, #3a6b00 100%) !important;
      color: #0a1400 !important; text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) !important; border-color: #eaffb0 !important;
      box-shadow: 0 3px 0 #1f3a00, 0 0 14px rgba(150, 255, 0, 0.95), 0 5px 8px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.8) !important;
    }
    #qx-box.qx-alien #qx-h { background: rgba(6, 20, 0, 0.78) !important; color: #d4ff8a !important; border-left: 3px solid #9dff00 !important; border-right: 3px solid #ff2a2a !important; border-radius: 2px; }
    #qx-box.qx-alien #qx-ctrl { background: rgba(10, 34, 0, 0.62) !important; border: 1px solid rgba(150, 255, 0, 0.42) !important; border-radius: 3px !important; }
    #qx-box.qx-alien #qx-mon { background: rgba(4, 12, 0, 0.66); border-left: 3px solid #ff2a2a; border-right: 3px solid #9dff00; border-radius: 2px; }
    #qx-box.qx-alien #qx-mon::before { content: '● ● ●'; position: absolute; right: 14px; font-size: 7px; letter-spacing: 3px; color: #9dff00; animation: qxAlBlip 1.2s steps(2) infinite; }
    #qx-box.qx-alien #qx-mon { position: relative; }
    #qx-box.qx-alien .qx-card3d {
      transform: perspective(520px) rotateX(7deg); transform-origin: 50% 100%;
      background: linear-gradient(180deg, rgba(150, 255, 0, 0.16), rgba(0, 0, 0, 0.70)) !important;
      border-radius: 3px !important; border-left: 3px solid #9dff00 !important;
      box-shadow: 0 5px 0 rgba(0, 0, 0, 0.55), 0 9px 14px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(200, 255, 120, 0.35);
    }
    #qx-box.qx-alien .qx-cia-table th { color: #b8ff2a; border-bottom-color: rgba(150, 255, 0, 0.5); font-family: 'Orbitron', 'Consolas', monospace; }
    #qx-box.qx-alien .qx-cia-table td { background: rgba(0, 0, 0, 0.5); }
    #qx-box.qx-alien [style*="#6ee7b7"] { color: #b8ff2a !important; }
    #qx-box.qx-alien [style*="rgba(0,98,51,0.18)"] { background: rgba(30, 70, 0, 0.55) !important; }

    /* =====================================================================
       THEME "SPIDER" : toile d'araignée rouge/bleu + fils qui oscillent
       ===================================================================== */
    @keyframes qxSpSway {
      from { background-position: 0 0, 0 0, 0 0, 0 0, 0 0, 0 0; }
      to   { background-position: 7px 5px, 7px 5px, -6px -4px, -6px -4px, 0 0, 0 0; }
    }
    @keyframes qxSpGlow {
      0%, 100% { filter: drop-shadow(0 0 6px rgba(235, 25, 45, 0.70)); }
      50%      { filter: drop-shadow(0 0 12px rgba(40, 90, 255, 0.80)); }
    }
    @keyframes qxSpThread { 0%, 100% { height: 6px; } 50% { height: 22px; } }
    @keyframes qxSpTitle {
      0%, 100% { text-shadow: 2px 2px 0 #12307f, 4px 4px 0 #091a4d, 0 0 14px rgba(235, 25, 45, 0.80); }
      50%      { text-shadow: 2px 2px 0 #8c0f1e, 4px 4px 0 #4a0710, 0 0 16px rgba(60, 110, 255, 0.85); }
    }
    #qx-box.qx-spider {
      background-image:
        repeating-conic-gradient(from 90deg at 100% 0%, rgba(255, 255, 255, 0.20) 0deg, rgba(255, 255, 255, 0.20) 0.7deg, transparent 0.7deg, transparent 10deg),
        repeating-radial-gradient(circle at 100% 0%, transparent 0, transparent 24px, rgba(255, 255, 255, 0.17) 24px, rgba(255, 255, 255, 0.17) 25px),
        repeating-conic-gradient(from 0deg at 0% 100%, rgba(255, 255, 255, 0.14) 0deg, rgba(255, 255, 255, 0.14) 0.7deg, transparent 0.7deg, transparent 12deg),
        repeating-radial-gradient(circle at 0% 100%, transparent 0, transparent 28px, rgba(255, 255, 255, 0.12) 28px, rgba(255, 255, 255, 0.12) 29px),
        radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0) 35%, rgba(0, 0, 0, 0.60) 100%),
        linear-gradient(155deg, rgba(10, 22, 80, 0.72) 0%, rgba(14, 14, 40, 0.62) 50%, rgba(120, 8, 24, 0.72) 100%);
      background-repeat: no-repeat;
      animation: qxSpSway 4s ease-in-out infinite alternate, qxSpGlow 3.6s ease-in-out infinite;
      text-shadow: 0 1px 0 #050a22, 0 2px 2px rgba(0, 0, 0, 0.95) !important;
    }
    #qx-box.qx-spider.qx-noanim, #qx-box.qx-spider.qx-noanim .qx-title, #qx-box.qx-spider.qx-noanim .qx-flag3d,
    #qx-box.qx-spider.qx-noanim .qx-card3d, #qx-box.qx-spider.qx-noanim #qx-top-bar::after { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      #qx-box.qx-spider, #qx-box.qx-spider .qx-title, #qx-box.qx-spider .qx-flag3d,
      #qx-box.qx-spider .qx-card3d, #qx-box.qx-spider #qx-top-bar::after { animation: none !important; }
    }
    #qx-box.qx-spider::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #e8192c, #2b55ff); }
    #qx-box.qx-spider::-webkit-scrollbar-track { background: rgba(6, 8, 30, 0.7); }
    #qx-box.qx-spider #qx-top-bar {
      position: relative; overflow: hidden; flex-wrap: wrap;
      background: linear-gradient(100deg, rgba(200, 16, 36, 0.92) 0%, rgba(120, 8, 24, 0.94) 45%, rgba(18, 40, 140, 0.95) 100%) !important;
      border-bottom: 2px solid #ffffff !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 3px 10px rgba(0, 0, 0, 0.6);
    }
    /* fil de toile qui descend de la barre */
    #qx-box.qx-spider #qx-top-bar::after {
      content: ''; position: absolute; top: 0; right: 38px; width: 2px; height: 6px; pointer-events: none;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.35));
      box-shadow: 0 0 6px rgba(255, 255, 255, 0.8);
      animation: qxSpThread 3s ease-in-out infinite;
    }
    #qx-box.qx-spider .qx-flag3d { border: 1px solid rgba(255, 255, 255, 0.85) !important; box-shadow: 0 0 10px rgba(235, 25, 45, 0.8), 3px 4px 6px rgba(0, 0, 0, 0.7) !important; }
    #qx-box.qx-spider .qx-scope { display: block; filter: drop-shadow(0 0 4px #fff); animation: qxSnSpin 9s linear infinite; }
    #qx-box.qx-spider .qx-scope g { stroke: #ffffff; }
    @media (max-width: 600px) { #qx-box.qx-spider .qx-scope { display: none; } }
    #qx-box.qx-spider .qx-title {
      font-family: 'Black Ops One', 'Impact', 'Haettenschweiler', 'Arial Black', sans-serif !important;
      font-size: 16px; letter-spacing: 2.5px; color: #ffffff !important;
      animation: qxSpTitle 2.8s ease-in-out infinite;
    }
    #qx-box.qx-spider .qx-sub, #qx-box.qx-spider .qx-clk, #qx-box.qx-spider .qx-mon-h { font-family: 'Orbitron', 'Consolas', monospace; color: #ffd0d6 !important; }
    #qx-box.qx-spider .qx-cia-btn {
      font-family: 'Orbitron', 'Consolas', monospace !important; font-weight: 700; border-radius: 4px !important;
      border: 1px solid rgba(255, 255, 255, 0.55) !important;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.20) 0%, rgba(0, 0, 0, 0.45) 100%), rgba(24, 28, 110, 0.94) !important;
      color: #f0f4ff !important; text-shadow: 0 1px 0 #000 !important;
      box-shadow: 0 3px 0 #070a30, 0 5px 8px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.5) !important;
    }
    #qx-box.qx-spider .qx-cia-btn:active { transform: translateY(3px); box-shadow: 0 0 0 #070a30, inset 0 2px 6px rgba(0, 0, 0, 0.6) !important; }
    #qx-box.qx-spider .qx-cia-btn[style*="--qx-on:1"] {
      background: linear-gradient(180deg, #ffd6da 0%, #ee2a3e 40%, #8c0f1e 100%) !important;
      color: #ffffff !important; text-shadow: 0 1px 0 rgba(0, 0, 0, 0.7) !important; border-color: #ffffff !important;
      box-shadow: 0 3px 0 #4a0710, 0 0 14px rgba(235, 25, 45, 0.95), 0 0 6px rgba(60, 110, 255, 0.8), 0 5px 8px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.8) !important;
    }
    #qx-box.qx-spider #qx-h { background: rgba(8, 12, 50, 0.78) !important; color: #ffe0e4 !important; border-left: 3px solid #ee2a3e !important; border-right: 3px solid #3b66ff !important; border-radius: 3px; }
    #qx-box.qx-spider #qx-ctrl { background: rgba(14, 18, 70, 0.62) !important; border: 1px solid rgba(255, 255, 255, 0.38) !important; border-radius: 5px !important; }
    #qx-box.qx-spider #qx-mon { background: rgba(8, 10, 36, 0.66); border-left: 3px solid #ee2a3e; border-right: 3px solid #3b66ff; border-radius: 3px; }
    #qx-box.qx-spider .qx-card3d {
      transform: perspective(520px) rotateX(7deg); transform-origin: 50% 100%;
      background: linear-gradient(180deg, rgba(235, 25, 45, 0.20), rgba(8, 10, 40, 0.72)) !important;
      border-radius: 5px !important; border-left: 3px solid #ee2a3e !important; border-right: 3px solid #3b66ff !important;
      box-shadow: 0 5px 0 rgba(0, 0, 0, 0.55), 0 9px 14px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.35);
    }
    #qx-box.qx-spider .qx-cia-table th { color: #ffb3bc; border-bottom-color: rgba(255, 255, 255, 0.4); font-family: 'Orbitron', 'Consolas', monospace; }
    #qx-box.qx-spider .qx-cia-table td { background: rgba(0, 0, 10, 0.5); }
    #qx-box.qx-spider [style*="#6ee7b7"] { color: #ff9aa6 !important; }
    #qx-box.qx-spider [style*="#a7f3d0"] { color: #ffe0e4 !important; }
    #qx-box.qx-spider [style*="rgba(0,98,51,0.18)"] { background: rgba(60, 14, 40, 0.58) !important; }
  `;
  document.head.appendChild(styleTag2);

  // police "sniper" (pochoir militaire + HUD) : si le site la bloque (CSP), la pile de secours Impact / Arial Black prend le relais
  try { const fl = document.createElement('link'); fl.id = 'qx-sniper-font'; fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Orbitron:wght@500;700;900&display=swap'; document.head.appendChild(fl); } catch (_) {}

  // ---- mise en page adaptative (téléphone / tablette / bureau)
  const layoutMode = () => {
    if (S.layout && S.layout !== 'auto') return S.layout;
    const w = window.innerWidth;
    if (w < 600) return 'phone';
    if (w < 1100 && IS_TOUCH) return 'tablet';
    return 'desktop';
  };

  const box = document.createElement('div');
  box.id = 'qx-box';
  box.className = 'qx-cia-grid';
  box.style.cssText = [
    'position:fixed',
    'left:50%',
    'top:50%',
    'transform:translate(-50%,-50%)',
    'z-index:2147483647',
    `background-color:rgba(5, 14, 11, ${S.opacity})`,
    `backdrop-filter:blur(${S.blurPx}px)`,
    `-webkit-backdrop-filter:blur(${S.blurPx}px)`,
    'border:1px solid rgba(16, 185, 129, 0.42)',
    'border-top:2px solid #006233',
    'border-bottom:2px solid #D21034',
    'color:#e2e8f0',
    'text-shadow:0 1px 2px rgba(0,0,0,0.95)',
    'font:11.5px/1.45 "Consolas","Courier New",monospace',
    'padding:0',
    'border-radius:4px',
    'width:398px',
    'max-height:90vh',
    'overflow:auto',
    'box-shadow:0 0 24px rgba(0, 98, 51, 0.28), inset 0 0 18px rgba(0, 0, 0, 0.65)',
    'pointer-events:none',
    'transition:border-color 0.2s ease, box-shadow 0.2s ease'
  ].join(';');

  box.innerHTML = `
    <div id="qx-top-bar" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;background:linear-gradient(90deg, rgba(0,98,51,0.45) 0%, rgba(10,22,18,0.85) 65%, rgba(210,16,52,0.28) 100%);border-bottom:1px solid rgba(16,185,129,0.35);pointer-events:auto;cursor:grab;user-select:none;touch-action:none">
      <div style="display:flex;align-items:center;gap:8px;min-width:0">
        ${DZ_FLAG_SVG}
        <svg class="qx-scope" width="26" height="26" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="#00ff8c" stroke-width="1.6"><circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="7" stroke="#ff1f3d"/><path d="M20 1v10M20 29v10M1 20h10M29 20h10"/></g><circle cx="20" cy="20" r="1.8" fill="#ff1f3d"/></svg>
        <div style="min-width:0">
          <div style="font-weight:bold;font-size:11.5px;letter-spacing:1.1px;color:#ffffff;display:flex;align-items:center;gap:5px;white-space:nowrap">
            <span class="qx-title" data-text="SNIPER -DZ">SNIPER -DZ</span>
            <span style="font-size:9px;padding:0 4px;background:rgba(210,16,52,0.85);color:#fff;border-radius:2px;letter-spacing:0.6px">v7.29.0</span>
          </div>
          <div class="qx-sub" style="font-size:9px;color:#6ee7b7;letter-spacing:0.8px;white-space:nowrap">UNITÉ D'ANALYSE TACTIQUE · QUOTEX</div>
          <div id="qx-clk" class="qx-clk">⏱ --:--:--</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:5px;flex-shrink:0">
        <button type="button" class="qx-cia-btn" data-qx-alpha="1" title="Changer la transparence" style="cursor:pointer;border:1px solid rgba(56,189,248,0.5);background:rgba(15,23,42,0.75);color:#7dd3fc;border-radius:2px;padding:2px 6px">OPACITÉ:${Math.round(S.opacity * 100)}%</button>
        <button type="button" class="qx-cia-btn" data-qx-collapse="1" title="Réduire ou agrandir le panneau" style="cursor:pointer;border:1px solid rgba(52,211,153,0.55);background:rgba(0,98,51,0.5);color:#ffffff;border-radius:2px;padding:2px 6px;font-weight:bold">${S.collapsed ? 'AGRANDIR +' : 'RÉDUIRE −'}</button>
      </div>
    </div>

    <div id="qx-body-wrap" style="padding:7px 11px 9px;display:${S.collapsed ? 'none' : 'block'}">
      <div id="qx-lockmsg"></div>
      <div id="qx-view" style="pointer-events:auto;margin:0 0 5px;padding:4px 6px;display:flex;align-items:center;gap:4px;flex-wrap:wrap;font-size:10px;background:rgba(0,0,0,0.30);border:1px solid rgba(148,163,184,0.18);border-radius:3px"></div>
      <div id="qx-h" style="font-size:10.5px;color:#a7f3d0;background:rgba(0,0,0,0.38);padding:3px 6px;border-left:2px solid #10b981;margin-bottom:5px;letter-spacing:0.3px">INITIALISATION RADAR…</div>
      <div id="qx-ctrl" style="pointer-events:auto;margin:4px 0 6px;padding:5px 6px;background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.22);border-radius:3px;display:flex;flex-direction:column;gap:4px;font-size:10px"></div>
      <div id="qx-strat-box" style="display:none;pointer-events:auto;margin:4px 0 6px;padding:6px;background:rgba(2,18,13,0.92);border:1px solid rgba(56,189,248,0.45);border-left:3px solid #38bdf8;border-radius:3px;font-size:10px"></div>
      <div id="qx-mon"></div>
      <div id="qx-perf" style="pointer-events:auto;margin:4px 0 6px;padding:5px 7px;background:rgba(0,0,0,0.45);border-left:2px solid #38bdf8;border-radius:3px;font-size:10px;line-height:1.45"></div>
      <div id="qx-b"></div>
    </div>
  `;
  document.body.appendChild(box);

  // ================================================================ v7.28.0 : panneau RÉDUIT = fusil sniper qui tourne (toucher = agrandir, glisser = déplacer)
  const RIFLE_IMG = 'data:image/webp;base64,UklGRtZQAABXRUJQVlA4WAoAAAAQAAAABwIAEAEAQUxQSHEXAAABBn/4/y9yWv/fa2Z2s7vJxhOI4G7BoQ3u7tJCQ2mRysEP7taWUm/hoMEJTg2HWg5WwSF4FBLittlkbeSP7GtWZrI7k/f7/fk8JyImADzgtnMWOXViGJLd33tldOq1WPntXyWcUy/UrS5wOuL/+8+Np+ZVF+j/wDnnastvve865/FgWYcKr105iHCvydnOMcxxP5/I2q4Np6Qzwrf7/sTKm9+N4zu6doiiKMFaF0wrEB4ZEFJ7VNzc04muTXg/DgC6+UpgRM1ZVyu4ykphAd+Mk/sVRdk1o1sLjZOIYY8FRWq0Ea8N+nz/ifSCEoZzrbWoAACuvVNXJXmFL8/mXMgWZ/w6WOUUos7OEuEQwfW7Lvv4wNMsM+e+dPYPY/2lLZ8eW7I5F9tuzWke4cSY+DLOucpSyjW6GhHdP5yz53ayiWY4N2dSPnpdL10R/oOulrOuAjr/j1NOTCzlnGw7X8dpGv/g9sMXnDh1u9hg5gTJlv61pqNWqqq37G+aE9vM4T4USdgjFby2Ubtpm7ZdzS5hOCGzZb+NqUFKUUTt+FJOfIt2rlwxp3GNOgDQYsYK/IbrqcWcGNIvDw/zk6D8Fhs4EWbNJqXkxPEriqL8U2TCmxlOLG03u5HSU8xlTrQtVk68y7fUk5yoUdniJe45H6ikpuAtVs+M/qWh1BRxnPPQ8z/wkZh63/XU6HN1JaYpRZ4avOhBVhMwr9VXE4BtgdLSG5nVBeqdqi4Qdvj/KtCvMVYTIAZkVBOAhqfYagLqtwqqCUCtc7ZqAtQHLy1gcx2tyF8QMXWNcvBJmqIoxazzio7/wXgats/9JSeg1FCzbUdF6fTe1u0JKbmKYmAdYn5s9ZHV08gaSElPPLWBEDl4LMDyny8ovyQbAcoZew/G+68Vhcw/HpeZWJFgrjRGErhvRBTUHTlfUdb99RjgFW3+KNBHHI7HDJq/6aGFFYXSpVopjKe6biNFGbZ+WQNCJPaFIPDruOKbK9lWwTFKc0JSs6vSaQlUcz8tFkBqA1qP2vpbToWgmAfvapFE3/waKxqVqeBWkzb9mW1hhcI+nhKApPpGvzKiUjmw8aTPb6dm2oTApsTpkVRP9MzgxPC/sRQfANK3ebt+G3fdyMkzu1nKVC2S7APXlItCyafB/CpT+rDYUW9tP/egtMziNuU7ayLJXj34BieK5l8HEg7ZJUOi+s5ecCgpw8qwbmA52ZGS7sJ2looDVCwjnWOXCG3Yd/WG48kvAHJsrjCdaEEi6V7T5YxIlM13BQBQWl2drj0Bxm5LAICjdwuLLI4Zj7ehkJQfFC8Otj9iCdfgVcGhiqJE9Jr8wf4rz8tNimJh7bFlxzqSSAYyH6yL3JwMqzNoyQpF2Xo/BSCjPOf2mlYkkqp9wiPwzafOtj+0/oBZsx1cfF0cIP9D0s0AgKAURQls3lpRui4a2VRHIAla41+56YfL9p2y/0euwf7Ti0kGh60iYVob6K/oVTp/RfFBhNYH46MQLuBL+qqQJB00eVPlHUdPZ3NVp+365k3Kp8PnKspXE1p3nvm2ojSpHdNaiZvdWksCgUhKAQSkQjhJolbVWZjJVdW27DIOmPyUNEMhwI3zz1KgwHDz08mTYmu+s0IZF1x71oJ2SF8rUoWIwOiQ6DphpKRFdPkhm62yHGRprjJrzn55+LtMk/J8467ioi+bLP71WExo408vxCtXdnciEVBBrSZMrtwzVAn28w0KDSTBPzRYjXxDA0hQQhU/ggrSE4j0D/UlJBVqsZHzONlyYDlgjSaOzTqXyRp+TjhdyJiBM34/rCeM2PJrdmHlC58nxC+ZvyXhq37t1yZsbltz1oElETEbE2B5/1FbV9TT9/j44JzaLXt2qUnV7640oHTNerbQqHSKoqK0Oi1FanRalZSgDiBVK82ehwstr15Ato2zb6oAxlBq4yzPEks4w6H4V1zy5rNGDsoys20586ber+CyExJfPFvZISEtfV+7mb+8uDj6zU82KG8OXbNhVe9OyzZ8NKZRQ4D64XUbAoQE1AfeNUgviwwdPydIu8HiQTmd5QBY4IBlWM4+nZXLcgAscPD0NzMH+efzWc6WmcsAKJlWxpKebGbonCQAuHny7yR4cHD7rSTeCTGqbjPn9NE1fX/umGAqLNJ+hJ8SEllD7Y00+frx/UmdrjCen4tpGwAwVpZzNmtlOQCLmeV4J43olVgCRwbvKShLmtB1z1n7P62O23H2aH99u1HKiGaUb4C/yksgIhfncczDn0s5CTLl8DUbxz743cCB5b9g5uyzZXkWjt43+HSOkvll94Vbvuim9gaogKZ7sxlOis27bOCALcowcrY/+qm8gND5P5Rz0ixLA4e1XO6n9vRIbf1TFk4Ctp5r6OFRbVf9J5mThFM7eHjtz1hZrlpAXB4nFXt6PgtKJaOswSqPLuo8IxnZTrfx6KJ/YSUjyB7t0fmuK5OOcsd6dPBOoXRUMKux3UbBch/96pndhwcW8Y5rFO1gACEu+h5vAAyMDHJcR0h5PC1G3pmJl/hf/HziGw6/Hhbk+kC1s3Rx/+QBPD0U7/isLp0dbh/uY19NOIOq23ldqQTl4vL8PIf/2hvv+u/GdrbfKZrgpZv4iOGcXJKR5vDjPWvtz6tDOEG/Li2fkdoESuek2X8+T82r1T8M58a01f7LMSonBGzm5Fb69IzpXfUEpnMaJ0TDPJ0TgrfJLmAqKbyxtJ5aUOxvnSnHmp6VXyrn7RukrkT2fikIsF3sQTlUc688A8yDsVoEoF9rEgaYL3ZXOaKbVybPAH17tC+CoJ2cUM0XOlIOEK1vsvIMMH+N0QoJbJvCHCBb/UbLNKDcHIBifhEOPO7Nj2yTYOJkW+NCNDpLQEUzNXzINgfLOBlnERqfJyDmWA0+YXvLONkO7vbioRqTzcl4JTN4aNfb5LzyT7Q8PmFkHtW0QiEx1+vigjbJPTWO2oQEj1oRmI73OJkn+hIn6JIPfDBdUyQottyQ+/spgL8KDbwrWI+E2RqCqbfHJD2lfTZ7avMIgE7vz+b97d/3sC+ttH1GDBYKDR52tqcbtbNIcrJ+FoScqq/XADtszcf2tzzM4FnECoK5NaD+7wIrnKaxE5FgZqUm9mks6Ry+lEZrP7hTN54f7trP80yRuzD/jNONTxMY80NTolLf+5zkXPEffyRIbXAIz2Yb/0iEP/Nplyl3x/qhRUaBQdHngZUmF1ZlrJJsN93iXST1Q8InAmvVhmazLianlbuEeTBOi0QAno5UV3nmb2NaVo5d/S3vXU9eOZ5T4UkxP0SIgH117ZadFnzL83DKK7t5NjtK3pUxPkgUrNcH+BNVW/nlcSSqTPrqeYf3GuL4mG+eiRBbXupCg01I+bO0ogEAhE7Ps3a/IXYn7vux8r6JnXyROAD994ou7VaVVGGXe/ohdyVrrDOJDpv2xQwXLjyTywrnQksk9lRozcphFLIrBgDlGal5TBV2ohZyX5+pxeJC56QnfRCIXEjVnpWU7uBLozNs2ek882l77MspWtFzWByq+uRh7vRukXjQxfl5v4yLbe+PXKt0iHWw94o9TvxuRCzPuK177Ma/F4S8rcKrv+H/SGWFUfC2GxEtn4lH7pKJEzppkNsTfsFODFQhnj5BwfZ1yOv6p1ctfL21RtGDRo/FI6UN8jJnFVV1Bf9WISzR9oFnkhX/Fc/zmeVeS8vj5iqOTqxPYKDONdYj+bu5H17fbPQZxt7jVt4GObmgioOSaRqc/zcVHsn1uoivZkLijcp/fx7mbcD4vKoOzjfDwfslng9oatezG4Skp8KZWlyPoy8KLB4H+3stfl6sB8Cca47TNBz54X1xa/hAAMaPfKUyyJmEA4DoX8UteL/F/YqmIMms+L0qBP5VKFmQk/K9q+b7De7G3BngJQVtMnlXZJsdd0pdRVsqW1kOgLVZnkwL8JKiL3FVf+l8VRUCZGjLXSYXXf14jaIoX99LU5RHu1eP1CPpjL6xYHKDqgOAeK/YJeyrd/3UAKCP6agobcLUFJLQgDY8H1mVwLQiZ7EmY8HV04tDCOSVixwLzmEBwAGA3HGCmiwaJdvnf9AqUo+8dHGrOLUlqYBxpDQz/dRG5fOLJn70o6FCKj8US4jEpebImxe3gneDY6fu/jG1iG/q6n69GvmCX/tvD/PeObqGkNiiuaRIfKWXrHInIPAJqT1qCt/RYcguGRTGO0SFeFxk3YI28yy7f6ILIRKf+UpWVzshAfpvNLqCyUu1+/zE6lX4+Z1qUkgktoR4dQ3/ELN9oULQry9zjDXkKErKoS0AX7/Rzm6bSBVPikBu77zUT4b4IgC/Ggp4YxNfiFjFOr0QQnaY7bCmMkUxPDp/VlF+WjVKUQZGByiKvxqJovOYVwuDOg8ZuuzE9wujVN7XIqOIZfYjhUCNuZZU+dbWuQAwsFYkQIQfEldiutPg0Tudt6e/MrCQvaOXSkp61BEJUl+vYeX6AUisNQNPVDitLC05j+Eq0z/Vk5DonaHCEH31sNtm1mm8c9f5S0els9QeScBXNOeW7L3G0lFSDOGRaKYXuQfkT1BLRey1Osgz7ZjmJuwPDbyseaWiVb7R1zNRj8lxE8ie7ONd9X4gWllxyDMN+Jp2F2VPiHcVfUm0LjTwUAK3c257JMy7Ct5iEqmKzwM8E7LteVewWU8ZPv9t512Rb+WKVNZI0jMJ/qbUFeXfrijm82SwdwXtEkXqQgvkmUad51xZPL3pZYbHj7W9rOB4caI36D2xu73VSww8/upFeVdBO8Xp1SCVhxJxinXFyUg0LInFmY5Ge1VEyC5RYv5qiDxUv5UGVxwLR0GLi3CQOYHyphqPuypKpk80ngqMzXURtLjIg/4+2qs6VCFKGeMJjyX2H15mqxP0G2gcpMYSXlTYf0yidKUh8lhr7ONReHXfIyeoBr/kYVyi96IG3WZE6Y9ankuHKzwud2x+yQkQesiKg8sdvKhFRs7LGpOLq/g6MOqiM2DEcx6GNX6ylXZBCS4/jnBSzT1mHHuujvc0NdvLivyJwT0bhJxEjk7GQco0ndcU+Y3RuxrwkMMfinQWROy04diUSXpviZiQJyhbYV4x41FRy8pwykJfp6mGv8IB++RtrZcE44WVMfuNOT8+KDUClFvtWcqNACX7wj0Uqt55Gy61K+E0eC2dB9B7w6UQ5kod5BPRe94iRVl6/OkzRVEeHVq8SFHmdKQ8lEZfFnJY+mQt5Ly291ke2ZtaSiEpk9UIS4Q1rtwoBHmuZJf5O0o4HpeWLlI+euqUGpPW/MXg2MQpvWYsimsUHekraeSsDiEwHjARFV9qYnmAtdwIFbRjhCZ8XUa5leNx/dvEImNm4qXTy1oQ3o3PzCIhsZnzQjwmImp1Hsu5+peBnXtO+ziH5XiXGxiuMlv4qb93U/MHWkgAWQtCPaWIj/M41xtfpEGhkXM2e6+ldxN9iRM2m/IG5RkpH77iBJ//rp+UAZaf2lMeUe3zNuExtz5sREoYUHGyBekBqeMKOBFkcg82JCQMsH7k5wHpNrJiAGBaqpUymC/0HpBmVpk4MF/5Sxm5Y9We0AyDOLAn6koZyTHIA9ZtZMWB2RTovfS67yWtzDWLw6c672VeqeCYxPqeENXyrZ/MYlA6w8d7WWQUnPljjSdE1oxZViwCzF9NCQmjdB7pCQWseZ5Ni0DhQjXyXofuTnDm9bzCyuUsB1BxHfLy/zx0qaTofALAkbu0Q3c6Ep6QcosTw9L4xsiL1YWEOrNz3GRFUd756o8rinKgZ+dJ8HpY62++aB6qKDVH3rHxoM0mxXikBvKE+7x0Lzo12cw6Rqdsbkl6M64NqF0HIJxClYkgIBAA+Iz+bwr+9NoVysLXKU9IGZntPuVZVubBhOlnDI6lxoWSSFL0adgaX0tNKQqBPOGIeCuvhzs34c9V8GNSd29aMujjL4dpAjt/vElR9ufxYX6tjWTgIU84vsyuWv74t/P5GT8J9/el/PzVCFR6f0Vp+LOVR9kanRw0tYhX4VQNwo/L5Vc8HTlITcviUbpALQMFbqrglf4achuof44HcyFK/iF6P2L5ML81dqOAj4px8KQ3IftQk19YWB6Wj3V8xryoUEw2XMEUh8hmJ1hc+TK17AOR0+NLeLwYQfFpNncZrPqhgK1kzTj9mkPgM6EAR/8YLf8A0fclj5v1EV+CBFBFTL3xCuDF0S61VY5Bk3ssBvIn+chAA7Nw1pM1eNnXxw5RlEFNSeRM/dJsHHO8gfwT9XkZrmQu5QTX1v3RhoGMYfLPm5kc/k4v5Oaq94twZev0ss+UIhxzuIa7wdgsHPtPrNyjXWHAFc3Uul3zsywGDB/rZJ7oXxhc1iDk9toPi3HsndaEvNPsBof/Lcb9oONjHJiWaGUdaloejvnCXwBh2yw49lC0rOP/nRWXO1otAGpQKg7SR6nknFb3WAx7uyESYvAuM862P0rG8ZmYz2FNX+oEQQx9jIO0CaR8E/AtgytbQAgCon9gcZZDEfJNxAEO/7g/Eqbv0lIcpI8m5RpqTBqOORUpEIj5nYdlg1auCYm34EoWaITiN68Mx1xrQcg00ec5/LPBSKhEu2QcGOb6yjT9H/I4HCUYCD9mxcHvbeSZgO0mXNlCX+GQ49N55LxJyjIN7rC4Fz0I4UDUIQvOtDVclmn0iMOy99oiAVMTMnDwaJAcoxqTg7N94y8kiNpL44zLVTKM/+c0Lv9dlaDU43Jw9KUoGaZVIou73QwJu/UNFgMpsaTsQo3I5rCmHUEC8/+axpk3BMouQZusuJIZSOCqt3Jx8KAHKbdEHOPwKaOEBo1vsriKjcFyS8/bPE7XEVzglgoc3Oohs1CzinFlq/SCg773eBTPoOSVmidtuPRBhPAijjM42w+1ZRWi0z0O/0MDJHztnEIcZE4k5RTq3wYeX+lFAFpc5GHZqJNTtJ9YcCXTNGKgfa8Exz4b4yOjNExkcI9bEWJAtH6CA2ZzkHxC9X3JYa0HQpAohh6w4OBqB/lEv9GKK55NiAMxLJlH3luUbNL0DIe/0Q6JZPguM86yL1I2GfoCZz0ULhbkqGc4SB4pl1CT83GF0ymxgKijPIwr1TJJeIIN93IMEk3fBQYcc70pIY90/IvDn2kiHkSbaywGSv/lI4sQMwpxls8DxAN8l5XhmG2hskjwfgsucwApIkSbhzh42peUQxre57DMr02QmIYfs+IsXwbKIGT3NJxto6+okJMycHCuiQyiXWnBlS/0ERWofZTGZU9XyR8NfmJxD9sR4qKKy8PRFxrIHkTfdA5r/b4GEtnX/sFB7vtquUO/0ogrmUeJTeBHZhx9ro7cUfsHDn+nFxJbskMSi4GiGYEyx8hUHj9Gig74bTDi2FNN5Q1iehHOvDlYfIiut1kMnO3hI2sEbTXhcsaR4gP+n5fjjMcbyBrN/uHwv8cgMR6XiYO8mSoZg5qWh2O+CBClepvLcbbzkTKG/3cWXO5otSgR/TJx8Px1Ur5ocY/FPW+BRJkclMXDtEwjWxCvp3NY2+lIcdJML+RBf6KVLXQLjTjjcpU4ER2u0hjl6RQf2SJiP4d/3J8QJ9C9+RJjPhhNyBYDknHM6Ugk1iHLn3GGV+Vc2dXRaiRX6uaX4EoWakSLqJ1wdfGwdYdXdtYheZJQaVpfYnC5E5B463p28iP9w/QEkinD3l7/QymHv9pJxOROamKqjeHwef/2k+1C95o5nsUbognZzn9NLp8HLQkk2weMfcDnTgMk25Nv3zFXD6CWVnB8n75Oynbk0BReFUt8ZDuoe5WX7SONbEf1TKoeQLX52VQ9oNEhK1c9IPoQV00gYPP/NtDiQrUAyj98br4DllVynLrR4M93P2L42W71pWQ4v6UpNs5B+vowFZLfiTbxRs5B+soQDZLhybFncx2w3RisRbK8/7gkfvSNEWok008u4EVfHqRGcv3EHD62a4O1SLaPOWnB2W4O0SD5nhz6CkNfH6pCcn6XZxwAk3s+/rv+GiTrR3yWZ4RbM5oHBaqRvE9Evbdo4QAdkmoBAFZQOCA+OQAAEOMAnQEqCAIRAT5JIo1FoqGhEmnVlCgEhLK3efVpmXwj/E8rG168dfstBou5X9D/k/4tftH/jOg51qLY4MtY/gPsAuoFf60e5Hy/8N6ZnKPkpHNwquo/6Pnqvqf9j1wf4H/XerV0a/776HvON9NX+E9QD9a+ug9BnzovWb/wu/58Cr/dfx295Phj+I/Jvzn8eHpr9z/av/Be5DkP66NVz5j97/1P+I9Ev+l/h/Hn5Nf7XqI/mH84/yP5e/4f4wPt+4P3L/cf9j/M+wR7T/V/9v+Z3+R9ST/k9Hftj7An9C/r//S/uvt1/1vFP/K/9H2Bv6f/mP/X6sH/X/svR/9cf+T/W/AX/OP7r/yv8X+Ufzy+yT96PZF/ab/5l56MmVK5hJ0sZhlAl+0W9UFKz9qBMwsvN2LoEL1RajyvLgDVVBOu5AhbWtWr169evXr169evXjTFRpUeB7tO00+qff3fgW/lSdalro5h508DbNCcp7pPf1STWFqLXFqNBAUCPBJ1E7KujxsNcq/+89p7WTYEY3ufbgFcqa7jUxGpXD/S//8OJE/6FGl/3Dl1/s9r169crRn6idjyR+jnxypvlZpImlKNUYFgrdaVYWSDMhtsbU8u2+YHWYVkcYlOneLHy4VOE+MJn9KBp3pgzPbNm1buHLp29fP4MJWFKnVEnwlOBfdErhgp9vbjCI9zEZ1MRHnbtsYh2hhXoFM9/rYrnCR3CEn6bcSv6R4dkSSWGYg7GLJXl2AkwPL5QdvHI5QkTt6JzWAqxljpfvwZrUwEkjD0Ddob42zQ+syavXz+DCiQ791laNWLqUE7VBTq4pGPeIA1aE0b+UiAe5JAuoWT34Y9GKMS3lRfJKAN4R1f7gPSdjoVG8+qKbyb+qTzEVZFoJeWhTJAk4ORICJAtwLevqFfkhH1pzc9ZrCkz0Kk4HaLEjSvibidQctcaHxFhDUzcBcZzfQmTRZ9ZxkLRx/gCve7/QZ2WkrPT8VGA/NoYY8SfX6uQkz3+ldpmADddzxqkHRor7HkQ27yrxfHl+St2GNhl/3Y9MynLvdLRsmlDBQ29im3oaadmZ3dNC8FRh20PmXJ4VvVC2X7bCihAeeawplwvvfc3lryWnMLrM63yfOyXTxuuPl+DTlnsa/n0YDaqXKSOED1fzUrbvz+PCX/2ea8Tbjjjv2n1njJg9SNdUtyO5/bXYAvud8OBtZ9DZOvNxe7te/IibN3FjMvXhLFAfi73joMJ0JXu34r77o+zCmiHl2XPyJ6FzsTjBzLlY5p2Pe4tVVJwXGAifP7PVijZP5VODxwOotKaiZ9V0t9J1bh+2dz5jLir1OJvW89SrTD4XyGb1GuaQjVk1J1Q7/65RBThbnp7f+g5Ui5esfzUzK91NlBoiifYGS1Ksycac+dQNYXcYvD+wQ9Ac4W7tllN60eCTLnlyiZ2L4mXciBBg0eqK1EXebg9RhgW6VZ2oz3DExAa8AK1//aL4zq35esviisDYiSNb48USD08wy7c7N9nTKZpS/vzdrfbWTXNn7q+j353tYhaxWFvq8qv33RGe9h9IsjGbIJJJW95l27MlkU4UWy3UqFFndXw/7PfPuntW43Bb8KKhjoGwj/uvm5uvlLeQ9WGYitvCvvVFnV8Cji9vXziVbN7EFxIvaRx9XDR9gJ2s9LRUrne7Ld+KEfMld0hyn0qaeqyEjBQ2QFcwcKIzbU7mVOv8/yicqLODP/OhaO1VmTq+yP+My9ICj18/gwokSJEiRIkSHKQcmIQHhXtIhw1+lInv5xPPtMCYVolFHAdWVHXKbUQ6Vm/Hjx48eNh6LvhDm4Ym21Ia60YXKmKrag3EPoKqLv/AI3yPHjx48ePHjx48bI3p6vBM/auynjz09QISpsveZYkgfA8vUR3Qk8GTSpU6tWtV9ibAHtH/pQld5gYfMLUW4yRaHKV3mA5Txay7lUStIKFG0JJ1ShnWgBGEy9q4Nwii9Qs6fPoUaVKl17TgyMGCfRjiOYBcUf/AUiHEJHTBUpaiAWy7dZtW7hy6dvXz+DBzHTh7ciiOg6/rRb4qGCrcCT5RcpE/LzsLxcn2g4LQc8b0+NHjx48ePHjx48byIrknVKGdaAEYTL2VWpZRStAZ8uogcaT9AKPvWfC1qiCr6EUR0HX9aLfGkPbi7a9evXr169evXrkViY57qVNCeu58cWU19Iefdm4mD77C2PBNoUaVKnVq1q1evJ4s2bVu4cunb17LxEaOk7zQecSG04kSHLaHb81L8WK42gBGEy9q5J1ShnXRHf98/gwokSJEhzsZOhY6VPNKZAFyvMGFEiRIkSJEiRIkSJEiRE9eQzj1YMdi5/jwOJBRLXIyZDBFMJAUZ//x6hvX3O/BVHcWqxr/tEHi8bkLWJcBu/XwkzEmUP86XIfDXoaVApRuYqPf+wInQXZ7baJPiEAAD+tIH2+IMCGIIJc2iYDw46alX87jluf9RbXAp1w15UxzlQQTKSwKDy8OYAuo0eW8e3NOYyeJ7VufqkLrbza401XWZJJyv5hJM1eNRPmjKwWP2XubtXMVfoxg+WHZ2J1R0eqZa6dxO6Xjqdj0uaChb3zWSMNBxYkXfbBXduOoxhW2JM/zIf/nYY56U712U39VOjjq32Y3/kt6+nrobDlo1DBfAjP0jEwctivUqdKjCGrzezLJ8DA/Msbr8bGuYRp3gvkPaYmkKTH5xe6vnl+vQGA4MGfsNmyYcRrZXlEAGl/Zgr0GeWVOEU8jZ7EWvyqkbPYi2Ddh3dPWBHxNRpoJD3qFcAFrlD7PXqX3rXtWAwt/Ww5ePSsjKwbzrC9F5Tm7Z8yq2MhetgN+GKObUXI/TV64f80VwRsWF8wXzEQZmRnvj0BlSOAVv7u1T6900tqdNHRF2Lak30zmvCpX/higRxT1+lZ6CwO9ordwrVTCXiV02OfiXsUZkuWjif//cljUu+CB7iy3s2OtYk9s8fzfCypX0gaCkERoyARjDh2u0VPyN/SPFsbcQ2EZGgFfhqr0AU9y18UigaOStH8ddXupAR4iDf7E51Ct2RK/nnA+un75jZ7PCgnfEfp6DRdlHlKG+OiuJxVH273Vl4PfM4Lcs+mpLLLKwLOURVLE5kZOacLZpz0hdD5LJdY+hwX+0cHLCSXhHKDa0j/qbtpJ3YugWUI3/7cnnX1nuWND+CP6U6yfaDr1nq26uC98Jt/mfeny6yq5QmKHG1BRllM2FgU42E49iIbLWpRpyQW4A+43itsn6sUv2Gwsa8hn51b9pyGKRyBphzDSPjRlw7ryKvZ4/TLbvhgTKyJ87YpXgUiqgzV9i1srTklgLx3aww9z4KA3X6QLBd3Tl6ZUAnhzMNKPG9qdT9q8M7CwjaKjG9SlyYv6xlDFuKPVKCAxy8OtxSgfUcvjPrRAh+GtYEJDAGeVZvpOW5hZacrkjD/WpQ9WcnoKXi5N7Jpxf15QAHlKI07ya5JtFV1cmE4eNK3x9U+PhyFvp60UnpTYONZejxMhm8AGEcpepn4vVadS5XNJ1Ffcut5PqD/CLE9G+ZLWWY1aIXdJiulf7/Ir9onpv/M8C3Yugpk75wftOrUubClEE23FTGCMy96mgVz0k8KS6dn6BLfAkjhQfGdZiUFLf5zetjkOqudW0lGnUnh0Htr/FLvuWPeNtKppWz6NpPvX665mZ3XRGn+z33y23DDfBStEe0DavbyvZ0vuaozhvM372HPGFo4DuIZUs760oXm5Yy2vkLQV7qa8wTJ4eCXz1bQqYiwsFxD1GKcTZpZ36N+7gUQw5hqvrO14fOL97XdIYzvb9xNtMDe5FJC1raIuLTSXtZfBqHRwC5yoG4Pjmo80v2Qm/W48grjpOtn88imx8DZVVbtpoHT50tNr+PeF42fz76Xp/zBwdp9BLb/aACIyRQdvjCgoscQVl7dk1yh8RQJIQ6j6chLIpJ6Jhn9vkSeqtm5NPTcMnikqxfxoo32/Nb6GVqJqY4QSl/j05AelzwlkeFT0/Wa2Q9jqdNQSwsJjYcAVFL74saEDCvrN1NLwLQWoWDZ2Xv7WOV998htUjJkwPs4KwYTCrSz/zqT00Auo9LYinwB8gFqdZ2P3+mHLHGgXcoLb9LOCkgSc43uGyfe7tfO38wwjl2i3nQQEqVr+txTus11P1X/MFcMXyRMoCN3Lsjs5IIuKjiI8cd4VpObs1BS+ml0abFbRZYDAiTMct3rrZkSJWgBdW1tRRJsGYe2DOxXC6y2Rj0wSE4bCH9TbKwNzTd/aLsAjkTPb1/FJP251BMCgVxpCtMJz5R0KHiJzc+XKW7XnNWh4Nn0LZlmGd4mmxkZSy00PanoDrYvOkl6ck3GUDrjXr0jtuYPuwK+kHeMvmInTtwDgFXjtChzWEE4UdZGb/VdS/O/PxpIH0OvcMQmfDgysJ6PjoXWN5C3pINWgYYcg7HbhftJBR0Mu9GDr7Me1iw3wTNgoOo0N+BqhgAKiB1CPVErslDR8gi781pn9gSiFJqcM0PV/qgd1SZtn8yMl2YzraiIMfivKhkukWMhP9d3s80kBvDop8TXShYn37NqWQuOBI4AGC0SpWRyvFWiLJBCX7DkV17guy84MzyF7H/yfQhqpfjhGFJNbrJ+zBHd47iT/TgvL8Ov+OmE5tL3gJkZ4/AVsIdx3G/wzJL8XpLp1ua4dlKY/lZZKsDZlv7Jompuw/s5LbwtVGa0/oEcngLfUXywUbx/vj7X4oHdrhJ3yr16k5fVtuCRE06Khm/0ExDIsKd3HjIh8fWKB1C+dDe62BYgavBnhSzeUbXs3kyYVQnPaIIZWssVtfqz2nZPRHosCc4P89j22JjbDt+DsHPrNAf3BN+Zs2QCkSCR0OL40SHuXcg7TzQI33lzT8HHdF+dDebAm94htX0VV3NfKL3IKBVIOVGL5cqS/xhQp656aWtY14g9kCpdqWZRFqJDeMATQ9zGk4a/diQfhLT5ymGXmZ4+i7MJNpcusjK+bqrOO5yGG+Y0iMOd3heh0oFNPkitHsPGLPRtb67cmduP8o/5Rw+i/LQfrxbBVEv/sAu3kuZrZWFbgTrUIJDPQJz+Fu0E9y8j1/btl++MZGMZolj8k15Gabf4iSfdB39PcOiu0eiXDmOiKR0xWL8TCtFVBMJjNGSCI9hX8hItdsDhiw1mlbu/1Td0sDPxgvIR3EZmTi8idPFwIJwfAbeM5qRiHfksqdy6cobbPjWyjBWr7m+hnGRlia8ISCLMZs1Zal4nS/+4QAQDehtKWpqaHHKD5dNOjOd0HBOdRMrSlRhbD56fNR8Wi1v31ML0Uc1EQweRPH6ZQxGhuMd9giTNdyUv5ySzM5bevpzz+Sl4mwypJtGMJSfVl6CIGtLgHLop2YgWJ3cSLQbI9NwAVRSYPnIBmNBK5PJXAnXUGQ0R/xtrcuqqL7BaLsLDsIGXBP3CCd8Nyq7VIGZm1TKXnw+zPjpaIda2muppejlJzzBtmqSg2q5Louzl2eWMmS1kFsM5usbB1tfWQvkyNh7Y1xecwBe11IOXQ70ureL2+dOBdO2q8aNwur/BLiXDO+nuQW0MnycGToPi1MmXMUJ36UuurLH4T6rEl7djwOIwt3eSUiY6mGmtegdue5ti0Hgv94PdBSLhHcnjuIbevK0yTaGK8Wp3oxniirzNV+Qv01nv7w6KskCdOERxw/Q01b9rDaBpSpMA4ZueuLD1IUcCFyPZeuEtBuQN26nWvBFBNxCQaRGC6uzdniB1JexruCj/fVebWA8XGjEeBxGQwFUUGqdTZtxLhfMOfEB/L0frT4MVwAATwxOK7rqb/FKfat1PfxE4n/4Q3NtVTO5uTch8eVS/8yekdZ6qhY1h1jfpVAk8r+CRXHW1OBu8A+IhjLI6I8Wypebc+82HnE+P0W/VG9C21wcGRHohdSf/zx1SLzlFFA5DtllP62qfyq9jReU4CJezo1GDHa0ulDoXagrtzw5UO0j0R7p/RIPWMn6DpD84OzdgVdtlsC6TdI1cMyjp5W7H2PfLjZ3wjq0DRBZmDbgO2mz+9KC9hKMlzYqEaKPzTh+2PJ2ByXkX9pVr1BgFvG4v6U5FQ+q7qVWzyMy0f/drIIVWOfOexsLXLHTlT/+Lbg7eyWg3+K/5r/79MPn8sNcxPC749I+eBdPR+50i63QP1tiZCgeHhSPXSh/YG1uNpCQjx1daG+MNdEiV31kMNHkdF0eevTJJQXYnTWPSC7Rva0CDegJbTLkVysUSZLGHEYn/UN32rXIkpTlPU1T5X537wGcuVLp8vbL4yGOyaRNeSx+8eNXdkxVlfblvIf0Bvbo87u9SLk/X6rwY370KBrH4O1AlUnx90qzZna/sQs7hge7Hzq7KAWmWzWmnM3WfoVV43Lt1wJ6Bv+hdTIW0mSlIk4P/SzgKgQtz62v07br2vKkXVWVBLab4f2Vm8JgYVihwVShKK/NwZlLi08TWPz26uMgGv9lim4YUpovlPkvRHrex3npTipxmTNCi3wycSjg9syBATDAuXHyrvvmhbk5oudQl5aIgkXh2yJw+7qkBzZib40FlAwbtQyfpPoglFzauaHtAfWgUBc4OT9/0scEet/dco8dyDkoA2xUbxlQcD9te5V6Q67W7l2L3yug/8/YYYG6q7j3jQTENDSspLkLuwZ52sQ/rAqXsTqpUGgniEvzsQm1b4G3/9Yl1VCToDNBiNqZDT82U1wY65ugmJnF7jGvkc+6tCR9xZuUeq3FFoPmPmU/dXqGSyHxQFx9oRiUwBADl788h2k4a1L1ZVkr1h1Da/ZbmarAiAHxUAqGQyyx4h7JegneOAB5zq1m0z/kCT7lCLrherGd+lH+1zL9hRar/vg1BdSCETSthrLXqP1q2LfyxervvLn0WuNTOi2NGZQ9DK1PRsD6T0s8QtOaEfc9eOIb+z3sNJ3HUsq6X6OZBX2Uack2CslleqViPuVpo0u18uXBsITZZwylEkwKApJrH0ucErwCXIxc8aUVsyB1hQlsYAG/39SdIpn9kYE68YeFyIdH7if+NsA1wYErTPWrxHnzXp+ER2NK3Sb7WUf5EDrJOytj+rhNoQow9o4jh2jnOkJX0yOdX7ahMpf8D5XW3rD+bke7lFtobGEgk4XusYzRr4bR66fe7QQlNBBvOnE9SIDEhs7MOha3u3JOmq9eQu1lWEd1tCnn+PE4LmJ8EulWH+M1e/V4eb+VDXx32DMLO6cKRrANlpenDinLhDO59DjgKtVGDO5EtF9ug6IpJRinH68lAaCTKaa/V/Qu/Gpyy76O/fgEadnjd5/U55hnU7GExdqf4qx9NeIzd+62spoYgy+iGGIze9D5yOXJ6YEK1vUjpSQdUB1PUej+G2fZW/R/gXVIubDBPsA8ZuOBEb8K/Ql3rEBngWsuP2LtJ/GTr8I6ot14GuFg47L2AK+IwsjW3hfqD86/Fl8e3se8FSJoTRwC+8vBJcTIk8vD7leqoU3NdlGHHAWqlzoizMiGARvyUYnqVQO4rOfN817aLVlU2z9cn8pNyV8ome9bP8+g6Y8KZ8IUbs1pL8DZ1/Kzq//BJhhCthV9Xb5YkXKLgjhGGqttx+rKdc5f4PqLrW+l2SW2oEPmYZC0suIluVMTv0OpaX//ukNfdibGZX8KGbVESa0c7aZjhOkfDe8uU93sSDJGzToMusxg/e1QRUWxF49cHDOrkys4j1afrOV9AMIMlkGd/9NZI+24kIJtnAZ7gBUh6Wr+EWb1DjF8E69n7zEQgHoCiiiDllfVL3tWTGQVnd9UOVzShRlKLn5iJi+MxrtwvAGLi4lQz5+yRhuOyNaAlzj0d8DKb3JecXKaxpsSHjdOhI6TzdctItx2f6ubFzbPCF5fv/P58rGRI1/gZVAtk+mpS+j0eD1HKpcp2Qe5kEnmnUVB4swRU0Ml3ZxjVwJJijspV133qPY6VJVDp97dU/UomGU3c5TTsOrTi0lUK+wvy+mOuPpi0Wz9yBRhhPaJeFVdCmAMLiwgFz1I7IWxjpSNTKAQGNHHzznsuD1jgVEi5tlOjta9ROY5uZHIXjN1IzT7sr37WlXn6Meoxeb7QAbuEURkc0yVwUleZUw+kzx9F4M4UVZw12Jr3ezze76ukRn9GBCfS3GkOwvwXAnja9T0YDFU/ORjnBGa5XVhQZsB7aqwuuQuiGae4wXeeaQJbqE5BJxJjiO7lfdAh43UrkEMZzPPIldDJSpG1N9vneJpTOzKBoC6kj/LX5FpuIyvezqWLk4hfrnEz7+PAU5ln5SCAnmeTN5GyJaDPELZDm7p82mGrECBzgv8xHg3ugq+iJSW80Up492qXWmo+aesFPhlErykLG1z3m0uGuoV7roisavoMyay8dESfgZ/26wpr5sunsFfDbOQD6yWqn3YmmMDtG5st/0fNqujJThcMR5Y/w8HdPxd6jfR3s5lGIYrUdrgwgQk16wal8xkQnbjj+CGKz8NafB8lfj/gwT9ILlcEAzHlUsGR7/yJlC3Pm5U7JM0hqsyEueoPp4/7vrQ+5HyvuBJkejCPFkEea7juWP7qmbhcRaOZL4E7xS8uqCoTQfHc7OMEYAgS07enBc/0o4IWWJ1hmQX5TTBBybDgbXga5pWvKLV1AH7GwWfyC9KZPUnUDfeXWKdrjJv15hoo52vJt3ANz50rYN08arlC8SqRPl7PWluTn/nWqlo5ZXgbnUqrESfK85Ib3OoVCk4mYIcBYOSsBznRjShuy6vuRPgOMOIGB0KV7jpbyEFvV74vuS4/bLVnQJBvrQ+kkP7dGBRikx2yoE20TGiCiCOZ6tjFkBUfaPVq4BLpiuQF6oaSLhgNUhB4b/dUTrduQjogoFd1CXT+4N/dLlDJJKW2Vs78R2+1laHw5IvW2tfI0y+Z6Qqp+xbQ9l5I9/Qa3o1UaeYKv9yls51LDTNOP5MjU5MIa3uFvovKDQ23suVzOADCAH+hD7NHzaEsw3DH566286RulbNwcPamLvEFjtFWZm3505hkfg4d6XjDRZsUbSloM8VbF/y1WOK34fg1x1jHXf9Excnf4uEgqb1e/iOKkw8fqS0hp/0thYoKlEncthUBn5wyTIKxxKlfr0mWsE3y7wW3bitGARL/Up3ORaPxTqZMeekI4n72k+jENuIo9ExXtJN9fYlByjhbgOstziguqutsHIWXMhBnuvFeOhcRpY4IIRhmbMcHNQoucnE7RpNCO4gMBiqaO33Qq1ulPsM0JlXWilE0hJbu7mQPJ6f6PJKFWhExK//qw/ClXrvCVF96NU3Zb2Vikuof1Fcreluchq40+Lh5A2BgR5OWcRCjQPin4ShfYUhwwmYUPQ+BU+VK7F6LzV4a65N8ixjBN8jWbXfxBogBcqZqiH0yE3pNIEppFGBADLVZ5iewpjVXiK85fPtpy6zsZfrxtsoE+2iP/IjpQcDP9FFF95AXk/T6DbzAkXw4LL2AXGYTp9dnsiMvXKOsURunc5uMVaWvUIs38Vu2LHs1IjrobMN8Uy0hjNcn6ctUYU+C2zWQNXXmv02kt2dmYV5Eg0P8ESpVd1YkNkMTETXoFh0lRHB/PcFN2GmF7bNDjGjSwZv8R7uzPRFklZfn7Re7t7fjQxCCd81XlHVwCUjUnmdHrRkH9i1d1kLu0W/Us+HbcYe7EkitnougzH9Kw/Yzykwj+ZjUpy2I40XLucp/WWqG9QmCV3n5kQq1TnGkp4FQSsR2AX2PIPJ9oRajsO3RZYjJvNtiwJNg0MBsz5zUiBToycI+GClKEuA3+0wHAjnIpNUr/rXohjimoiG1Muf4TIVIvO9+QchOnqphsa2afswfCcR81kSWN/03EaOQLBwYAYK8vcYzUhpoKbIXh84+GxYTvFx+Aob46Q4uwf5J39et/wbm9CLyY9gh06viu93L1s3L4xhxlsgrREHjzIJ7tTMj7qxtRcyglK1qaearOW2uw9vrKVQA3RzfinXOYiWkQu3o0TPb/tCa8KfP9YyEwkAkgBJ+Gb58KVsVcs+yQDpCHJIyolliFSnlf2HhfppJwCCEEsLNyX6sVOBvrvxXngMLVN0+7f95TSOhHjxi8JkAumsXNV08BzoeErUSVXpRsBzxh0oPTlOB3A1mZaCSXtJnxCdl2vWIdzfXhnozwtxqdDpfq1so69LXKxmAXF3JSw6zKyuDiAtTM4WXkZPGlB8XPtcYhTQmKFdqvkD66EWuD1wbOAjoEPAasOC2t3FhWvGpwfqcBsCuowycr10XZqAKU7Zt4BbC1nfZHgZ7m+9mLiVR5zRKO8ZKpyDFCQY6JWC/NE6YH2w54gprOr3FzC6GZyde7w0hfFk7e22mAzg5DaN35mBY6dhtLx1Ly12JERlc7FguwfaOItce7mY598UQt8bBN8f9gGSBmbItvP2uZ1pSjV11TP72yr7JjXuFW3VwPhzy92NXi/bi9t9d2zovjDCjjmrMJ6BlwI2jkZKZ5k8EiTWslBgEMawr93Y0UVtE3dhCHaOqOTIL/aYcAxxw54s2c9TuE9GPO2aViE1/M35Qy1IZA6Hm0vathAlkOnAT3OjZ74C07OCz+ibfkdyylPdx+DRtL+i8eCLgM4MsPkPyIVgtouEZItcrE2zC9f8Z1CVMeFR8jQdhWkQ56jJXZbFJhfyZb3Gv29UtkW3u0O1hlOFIG0/ggHI3mpk0t8Crfz3kmQazZAeXt7r7bYrrgvwWRRZVGyUqS6BXAUfgPHCMIVP2X5S1wUkBa9AKaLKJ2aChT1fam+YNdDZucr8q1ZS3KRjEU/XBe9htbovvvhMujO5TVhK/4bA9p3JeY2/LyNC/O5iBglgAbnuNhxVRQLuQKr1TjsImXj14orakwosLguxMxVRE3EFqrGCLfw9xzo33B9zENjpmCAgca3r8nk4v7yT69y55wFEibf1ry2eekiTVYRwZzQR/XIr7lwfGXIV/J+jpCq8E8+BE+dr/5lPaE4kSOp/wNpUcy3untQcJs4she50evtD8pB8kw+2m/K3hcNIznjkehwmfvoUjjl8mEQz9uUI3zjwseRvbUKDyIPK5QK8jnA4AFFA+jMWZMeH+4rDMqYvBoy9XyfNaMLHwNHMrBazpsWYMt4YvkdEcAfqj2pX+XHYCPjF/Tr0yvA4UYW8dMthSN5W89DxuwA17MOUk5333bkyypPIgmYFGkDnvLNG1/UMajV8zXxuRRnFLO+wI/E1Cz/qltQbmGjZZ6x/4L6N6G8EQUMvyWMYsfnksE+YhxL17O2HhRtTSSg1YcxzyMi8BkB06FkPndE/pTWvnpgn8PoYL0dyCG2PgPYCLKLpyVhc/m0rxiIWe6y/NseTkga+qpvdN0eAc7rc+L6C015LXWJaAb7wz74WGkzZ1ALHjrfSbXql7Exri2youx7L3I2zxsPAdKCnEG2pwIL6mL3kM8D+0SNvVK/Qk5cBO9PCdv61L5oIHFtAk/DMhic9MuBVfqsWrfGYwxG+af2K5uF/jI3aagLPmsrRmV+RAntRTUZB5hL7VODrcOsewBsJGRJRhNP8g/LV4JvI8HuJfVQ7CnkvcdDINAw8j1wVIVslKPNdGf4y/DfGwxV2I1la/feGZvpEZCu/uhJmjkdHw7TduEwp5lWbxdkwbSI/8uAUDcuxFpKrtmbnvI+pj0S+yluVa79KRAsYtAEPhWVZKNO5w0QW33PBpz2p7Gx8+H889kxW+Gtju+SvtTFPSYuW9m37Z8Gqka3Vtl7ueMNoLLcdE5Vx3rRoFISGVIUprbF3qwWCIsmr8xSaUlr1J78xWcLrsPAPc5Wi3TEzpuOtIMZvnqxvDvY/viV4JuLE1w/7itmqHAVGvxvImGf2qOR+n9D16eV6BPcbg6s2FHunXnNBlAUz5QnptAB0mU3txfCa4b/zUevMm8gEkxwKo0frmtPWgM3OJGgh2OXwyc02pwN228vgRhQDjFfXBRAQGiW5qvvx/in9l+HkOOdvumNVAVkJL+tz0eJbg0ID+skGwsyWZzteKJ86U3Cxm2aZ2geviLcKVWNiqeqy6GUtih2YUnlU+2RTVvLl+dJBKvEruz26QK3JkXLRyetuPhbHMivbJ4xQ8jZiU4eXP7wWdrBhjtgK+BiOYm2NNIUMsDf7jHEvHm7byMFJJ1Oh6z4HFWieeJiOdWX9ibnWba1IaSffoYR7R0taByWE7YuzkUXWwV9njH4PSfjkj3LCTgrEVQm/+PwEo3gq5BzqBUi/FOrvAK+t34o9lXzrmEf+4n2w1TI8+P3X+YrvN/oY4pBqcvR0G/gUD8lOqheg8j3RSE3lxOhFKR0B1fjIDCWVWTI2pJ41F8CTAq5PCjvmgM4G+NkJy+ZqLD7XiTcgKM8W8SHD9aChQX4JPaZSe4vVpZnlouPGFH/vU26T5qCGMV8KDcBknSh2VMuRj3j60rYRiJqYAvte7yY1g5vM6TVeZxl9qmucTNdx/+lSOZJ8OUNZKE9MFmF7o48ThaHZbW4qwJFDL9sJa/SrIjIR4vDlCRWbJD7EEGDTHyzzJsOTDg4wmQi4b1l0JtsGJU32KnQOs6Km8h7fY/+IhLbL7bfRiQR5ejA2oMErhGMa7D9hk69aZmCNvI2UM3dywhrdGjYJMmERKzzYDpuTeBKE+JAzBk44vfW90+udR09kMjTOykJgQG7lNlex+cytNL0PPdZF3YqyylYvJGHEvu1Y4eZ1EdkG1Mr6FD4nYyZx8tBmUty+iUvNMbv/U9t5CqRfT2mnbeBoqSmGVkFmOIwfBUUGOMpcHnWpfEZLGVQSBiKDYe4QIdhk7Ll32sxl/IFasARnoyKJh/yFfrOpj4QEYimZPPoIyByHB0ZiYagfDoAJsM7MgxN0IvyLj4e6H0huY1R0NunwRF30KA9QXcuJ7JkIaA8G0C+ZrLZ/SZn5aHhz7HGEE2ILVtXSCiVtJeNZj/fHGJrHouZVQ2dwBq5kf3F9IMVkpGyyGdLysnSJY4OoY1xVFUcvjvnG1guYv8elxNzGZWEqycmp5Ijbj1rhCoMBNtZ16U88HWvilaYKyIJHbX1VWc3GHPko21de2up/uAp4MbmVAkZ5UDlafGTiSS0whZ3Ub8dFMsIcs9bYZWeirV4V1VuKCk7J0q93Cz0BMlbd+AiAxJNY85p3A0eESPK3Cy1hGgRMUexwtObc3ELrkIfjxslvBQO9g5yI9V/75F+cLXftoKB04sqeu+Xbce28jm6XUK2sd0HF/FQ8R8vgC1loEcJhF9eK1yIniRoHB9znDJVUUvJV9YjwBsq9LXCkzSf5dtsgLuPM+aBlwv3c838N1FSCD13SGa5vP8lgtUUVpa5tpTdgCDaiNpcTbS11nkL2liAh+HPYxscy7OwucLX5KKAllT+xi8O3pu3ZN2PKI32hWlEyXvh+FvwQZUgPylzwbcWPCfAeCCYtNnVJWNmZKPY8tR0AFeZ/EqLOkzUhgCtG6rTJwRYUMIC/iV0CN56u/GLgMDQ9dMw8ThmO4BsFIDbm2Fm6H8yB35AKNXv7ZR48xV9cpodJD6Ti+0NSzzTU8MfBqdXsgGEX72MEn1xblbwnZYl+VU0xi5X/Tqpderpcjo/cS25AmFnfTlmh/6NVCQXeqoziNNvJkRbnTApF6yuGTgav1d25pvTN9U/r7+4CwOgGOafaecrJVy7+PskvpJOZPjAUeqOQlVVJP/+p8tPuDiCSoHXUEL7brKy5t3DkzUsMTqRpmB2M06fyGvp0zXp4Q69Px424vfPnKczVkgSI8jVPRqi4dRSiTt6B78OxZBd+AlpWHXUptPpMeW5f0bGcVP7UiSDHvFqH2bujRra7Vzpbfoj3IZc1eGI+H+ICGh4QXcBDi3t1I+lqjdMWDQY/OR0m8CtULtmKC3QZACPdfXMXd3f391+3uWCW2fAzYYj7TrnI2XO4Fq2rnHzqyXNAPjd0c1X1uWjT2vKxXPINN02C0qKg/6Rdx171V8ExYqbI7GKuHq37wo2/KoBt5wSEcvHy1ojVnt4B98Pzsq+l/OIBqZfA3cttzvk2ZwC0B2aHIvRl7raTwZf3FbhSveGdljeX+Mrajxpjw3N7SjGZGtrarWtQ4vqDAK7wXBd/xJojr145koPGMe2HQY5xav5vwQ0Flh2TYBlEmK3DF7iAq49BrvtCRUKutSDdxWDR1fTp3xVnYuGOyRv8Z5d+pm21v4L0UujdS9wK5H5IZAK7Ymjt6Ur328zMvQINuDpfddn6VtxraeivUOittTGeEsRFEQoG9dh5SQlmHL7Xk5UpWZPf78Cz5ovdd5c9K6hKPIpmzo9EqCvsfiRMhBsMuFo5EbySaULHWTCTpXJWgad+NbGGuYgrPAitHpV7i2gvbFxPdPftEkeurz8P4X4fRjihniwu4IpHNmEDutjvCyqXnZp0nIOcNq3aHnRyPvEj8GLLMJqd3vLJYwVKKafHFQoQkrtVY6nury22WZw9I9tuDIPzWmXDJD5+SomnPdhvJJhCxp9quJj9cK5APZB/DzXHkHH8rFT3P1fXcfS+I292bBI0hxe5v/stgYSaXeqA8sgZSmdRaLfewVVk4K8VxC3JntwGX2R1boRC1jAoeJ49IR1ZITyuKWkbrQpXhG5P/74Y60FmeGy7zCJp8Q+94rdxzxpSqtIDcAAAAAAAJFvvMz7yGmrnVee1sCB2zCCctCmaY5e3lePceRJH5Hdwlf14jg5ajiVyaz0LqrmrwKi6rcMPVtsk3VEAIIpmtRqwAjft/wNdxNDkdOcCkyT/spjNdfWt4xVqef/6Hg0pubB9qDubQACQhR23gmnINGV2dBra1MJRNAVkmxYcKGNc30N3TxgjRdN1p+2YjNVcKwf1frqarFpqBXBZvc+ugIG0uwVgJcTXgBoBXXd9Hi5/JEgy9qj0p0plmYyJMNncm1H0/mYShwtO2tONW79RAux7t8ePXDjclRKNfFjAunxvDggR2u1MlbSNkdWt5F2YLmtFvnsbvasyInNEHNZA6XzYjiCYssGuO850b9qBRc+v8JcSksAUDTnMQyF+UIRv/YnvqykdqRIf8kzOoVtNUCQiw2GiPE3Ch75atq0y+4L5iYIXEw0M3fJoVSHoERgte311f6JNj/DZVgZK67LLe3cEcxVQ1Ej6WQdTw3mifiemZ3I7KvQaLtkuMNvAXJAf3EthP/hjBueWcH+YXrELlbMHKQZp2vxVSh7a2zU4Ny6LiQtkhAvsVsV1bpuB8nQYBMfmOs8CEdmiIf9p78/jCP4MSef/C3272ihsdBF0Vo4SfcaZ7dSIdBKmhuoznyxN1n04zJJcG+SMKYkB1/qF7mnAs2AWqV0UNQGRSpkFstRVi/9kvJvGnic1Kx/VxgYPgmAAX5/ijnYjL2OCLy4QJDEGtj/DTU44NdgoOnVIqzYKSlE11m3FBBRqKyuP+sVPBvyWaz/qjZpeqfK5rSMZ5j+zbFaeCb577Hm1aRJ2kqn4LcC2UAmO2wOWVoRZfWZhu4M2QMA34rsC9vINypDn7jKKz2iWqlarpUWAMOaNRqqxrolHvW9X5qM+ZE82doW2aldq6oa4BgaYALE4H8OfXm2IsXYS1KFIzptnK+eZa+vN6cnrWrSs2FZPLeWwdGyiO8v+/m7dZLNg/lMZQBHjXQEIIXc4LQyNexG9Op8Mz4rzsuYNxVX5JDaIqlqpZ/UqTbn3I/S4J5qX3OhQGXvhR0xKeG3Gc8B8OH14789KZ3mfUEt/YO5cfXoMvOWTtNoQAAQF9PhWuQjrTJjd7ZxZNufOMx7jhaYjh6aS13jD3l6iN7blTulz/h+4HJe/IP39WZWSFUyJBi8acLb+D/0fvx72xndGEtSjHKSz3IN/RAMjImi7BDGW4aJEzaiXGtbEDNOpBmAWMu/ziaUveAWmndsgfQl9o/NK5SHIi0BaNpV2DiMgSep72XOSo5OS74AhScTG7VkkbF/uc6SZ9FcD62oaOBbNuMQdzPJ0g1cDsuTnlCT56+y46ZKCGerOQJpR9h44vGbNvTPgCATMHPni+LrPQr7dybW7X3A/krcRLmS6hxYQUA+5O4I4+AeQ6yaoY2G07DNOvrYfw1QM/RJcKWR94HDr5TJ0jDAdLrNSXz1ofHFdlMT3TbM++cyLGONW/XqgnlZzIg94JRr0895ZzkZ/vbd0rmvNmVVrKmc7drNCoXQ3h3TR4tvqT3vcF8iOzH+ZowR7xg4TT35H5f2KaMvfSql7b11xzE5gXuKqsZnkIVLdTsjsW0kJJeskzZU6RmYOezxAq2oxsI5DyOf86bDd+u2YeQ+hBa2KQXKA+MV7NB//sTtP6sebEIPMgJ1KGcf+RkFp/zlpzfc05rfepvJRPsy99cLnE2/CVaiqSKkTX6Qtll1wzPYAmmjDqHZTxpQOqZ2GXby8JHye/eI9InltnJX3HHEkptaIq+R3eAa1XxrGrNgURQsKbOKyNH3+9eySYe7IV6UbFL4mVKmBdDzIG+p1z6sRoctxs+G0cnvV8pgv7zrRXj1DYQAxBo5Ow2h7hTbTlJLE5cLGDBtWX/BHBVy8rSOCJwqjKYi39coKKp4Dyyrcc6c4vg+2/fHo5fxzdiHYVJ/Ltm6l8cSkeu8Xkd08NP3EgfKnxMklaBmNREGGrzXXkOZVFTua3KMt5QRSsJ1NGhoLwGVbuKAQ1DnHaFVJtF0efJFLmm+a7KVyOB4AKKJ/VQNNEgEBWnt7ozIc0lTVr02yQ18wYlSKiCRhrGi9SxTtcFYfQmgApxyMbhEr9m+oAsITO1PrzvAaPPKcsvkjijDG9FMcdrRqdcD49JBf2/j42gw8GYMYkNcbOwYZCrBYoV3XVlxx19B8qborVWrYOgb3yR1ZhZobULdGAKA9+Mu5VVIY2eO4ELA3QXgB7FGIXDgq65pbftqj2J5eP+W6NYxWY0kmahDRtfvt+nGflOnFW2FZUkXKgWjniRuQe60azV42SgC9NHsv/US9j7/tkf1W/5ag6VgNCIRxQaW+CfeKeOC2jWWQAAHPADsrgtdjyTlSAVgc7Gabnvm2stB47VUoCCqgVb6FLc48bpqQXXmvTlVseptnpckSq8tuoEzym2a88PviWyq21Cr7SkM4OS9PzXjq9rs+kh6OKAgLTUmONo7qfgh7+dF7rt7YnnXFuKTQ0ho1fKOUHUZYMwA1B3Osi4oAXHS6pul+j89/w6XNK9/njnRmssTeCgpQcXLgrRBW9xF5WDGjBhND0vyDdeHp88FMw6T/BazxLPhxLDkekRkQ4MK6+HKoQc6+ZEvVeu+IgibPsnm+wPTBMKQsfHolaEHjWNW09PZ1qgUPUDCXhdFfdRgundGu04Qcw9DgbDg/uzEkZo35o1FPz54MpPWJ/SmdNrZtUFg0oL5hHVUphDmRlYfv8EyoCUMaXR84oR39jUPsQ8+HHdT3FPa1SRKx7orij3RXFHuiu6R6/Ezle4Usyb23xNER1xOJwZxxvKt4Yi2Oj7LgNhLV6Vz5aOf/8yX/+E+rkJydg5CtaWoDmZ19D5Vu6t4y6F5kSXWJ4BdJX1y7EPhGbyAZcyn57Q2URUQ7/sFawFnzUA8sUXDHqGaumg102u7ISuqVOuRM7Ff43Xkwq+ZRGihio9CWdWqdnDg9bS6IalsZf2Xo+Eg3SgcqIk1RZbsqOY67yPBdLbj+16wVj67LF5GacMQgTM1cGZXfAh8NIqGvu6+buj7fKsZVGI9QIsy0fc/uLbeL7orkHx/fQ3SUla8BwTyydkSGc87tOpbGu9JSzBTgAAAAUAoffs/DXvMpj8GAABDqG2+SICPdAKbvT6dvnAk5Fha0QP/9X6LshPTxJzVa89Sly/C00aVaJo1xv5Rw+PTpBuQzLoz6JS50Mv6/QfnLsiiKiCff3pyvd2oB9U0/uykqWsmOJqpO9Y60p9MK1DpH+S+ztgrVk5hoyKvPdRz/VqWO+dYbq6Q96RSmPp05BrFUdPVP3gZrG8U57dHsfflpVffVNWxXPL7NPtDz2E4l1cN3iTKuurHAfQbc9GcbfNq+q3BXSYO7i/a4Gq73u/1/ENfXTDRII3bBwuY7BeEVIGRkiqBG/PjAtceXUXvB0OGh/CX8A8Udp454BgsAs/2L1AniO/ZFckmKXp5anVkvMqwBTVCHeJmKDkHvTQhpzbjnIC5T+5lJqA0mKqmHOFtRvd7OqDKPvjHS+n/+XcebIeNf8pdW6FbcvKIda0KG6L5EyUdrRBbalZjwIwKUEI9K6aMJ7F3lN/DiqD4irmFENprNtc+BRz6URJehF2MEsV9G6JtDQn5TlmixWGMqp4cdIC590RMJVBz3BxwtESyc2nC0D6vp4vwWjpuCpWeP/sZZxj/Lg7l0KnVy/ocxxnYXRYKZ4heWx9QbH+ZiEkXDc3pe9C+dHGipDNm65lCFVh+niBLzwZ4YdAjy0N57FVppH+JAQTsSEDT6AAABtiIPmtg+CfY9bFSQeTbAAAEZxgbgaPXydIESmi4IXxVROCnnOekYDQTY7VIduVu8awGTABhMvcWlzNIo7krsD6xj5XIqxrcjrcCPORyoj4eLmSe/DVgBLkxZR3NxW05He0si/5KgHmAvcRoy+6umpdTYpcoQbiqa/DRcsZdMz/FP9l1/HtcwrM0EkdsUBeG3jlE7ANjAaXcT4yRoUSbmX4pCATydAMisRHoLJB91NOYiNDV1qt/rcp+RQmUdVRI4YmBVwAFn9aCFCmdi4nEwA3J/dp7imKCaGgCt8yzaC+ms0CLr3deM3sPXCqXCpjHuYaM8LVlP+3T5YHv5sOg/htPUHqf/IPeMMvjhsZXtMw2iZV6dEGQGfyZHHpdbCGhPpp7Cb2bOb4Rt2k9eakZKRj8RO/3AAABKngeqam4O+gOHGGX+ZNZucBf1cuKlLuAABCrcH4fKMq1dnPbTaHvGpH88KCgQlGT1GXwN+2aWN1/k8hQOJzzDFhBbnVe3zcPRve0B1DSmqYswKzbAujrfvxSEsECy9FzuW7G4DwbzqkIbi20PCJ1mhrRUClp6hi51nPbd7YL/MZCIFtoeN7uwGA5f6gm40ZSakHLxoYEW237uAN0pYiMFS5iw7nSJVSVdtERZ8EZxsIxnbAuIflLpPRJ7VK87hNp+z/4FN6dtyz47+fCaYtv4hKTi7fX5Uh/VOKq9tdG4KhYH2WpBR7L03Qm6JJRmu3/owVAYsvJ8db+ASPdFcpr8M+Rw6PI5RWE7TdX5i12cscCaFZLZQRtJl4MOFpklv43I2qr9q9cenONpgrZoqpUImRuW13D9YAN+cJQGLBp1fkZhfuqZGYX7qmRmF+6xl+OCGq/GS14OQ6looMz0EdHZ3iWvFdnD0K8//3f+Zb/imeWTi/l5CCLViXRbDvz0n0P8eaUanFGZANZeCxxE2XrQ7McCwieMm7lUNIMtVjDF0NTN4cazwffkub+LndrDY6Yo0Crc4MtV+zm8aK090wNvIhyVEgAwDaowgxDeQGvCKGrug7Ns3MI2PgnyDmXYEARtCMyPT/A81RKzbDi644de0eD7s1hkP6WibHTRMmMU8X2A+ggaZ3KsSgpPq6Oi6ayqjTT3n3T0v5sh+CLH6DYeMVx6TL9tWeQqIAA=';
  const miniStyle = document.createElement('style'); miniStyle.id = 'qx-mini-css';
  miniStyle.textContent = `
    #qx-mini { display: none; }
    #qx-box#qx-box[data-min="1"] { width: 170px !important; min-width: 0 !important; height: auto !important; background: transparent !important; border: 0 !important; box-shadow: none !important; clip-path: none !important; border-radius: 0 !important; overflow: visible !important; animation: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; opacity: 1 !important; pointer-events: none !important; }
    #qx-box#qx-box[data-min="1"]::before, #qx-box#qx-box[data-min="1"]::after { display: none !important; }
    #qx-box#qx-box[data-min="1"] > :not(#qx-mini) { display: none !important; }
    #qx-box#qx-box[data-min="1"] #qx-mini { display: block; }
    #qx-mini { all: unset; width: 170px; height: 110px; perspective: 600px; cursor: grab; pointer-events: auto; touch-action: none; user-select: none; -webkit-user-select: none; }
    #qx-mini { background: radial-gradient(ellipse at 50% 55%, rgba(0, 255, 140, 0.22), transparent 68%); }
    #qx-mini .qx-r3d { display: block; position: relative; width: 100%; height: 100%; transform-style: preserve-3d; pointer-events: none; animation: qxRifleSpin 5s linear infinite; }
    #qx-mini .qx-r3d i { position: absolute; inset: 0; background: center / contain no-repeat; }
    #qx-mini .qx-r3d i:nth-child(1) { transform: translateZ(-8.8px); }
    #qx-mini .qx-r3d i:nth-child(2) { transform: translateZ(-7.7px); filter: brightness(0.67); }
    #qx-mini .qx-r3d i:nth-child(3) { transform: translateZ(-6.6px); filter: brightness(0.64); }
    #qx-mini .qx-r3d i:nth-child(4) { transform: translateZ(-5.5px); filter: brightness(0.61); }
    #qx-mini .qx-r3d i:nth-child(5) { transform: translateZ(-4.4px); filter: brightness(0.57); }
    #qx-mini .qx-r3d i:nth-child(6) { transform: translateZ(-3.3px); filter: brightness(0.54); }
    #qx-mini .qx-r3d i:nth-child(7) { transform: translateZ(-2.2px); filter: brightness(0.51); }
    #qx-mini .qx-r3d i:nth-child(8) { transform: translateZ(-1.1px); filter: brightness(0.48); }
    #qx-mini .qx-r3d i:nth-child(9) { transform: translateZ(0.0px); filter: brightness(0.45); }
    #qx-mini .qx-r3d i:nth-child(10) { transform: translateZ(1.1px); filter: brightness(0.48); }
    #qx-mini .qx-r3d i:nth-child(11) { transform: translateZ(2.2px); filter: brightness(0.51); }
    #qx-mini .qx-r3d i:nth-child(12) { transform: translateZ(3.3px); filter: brightness(0.54); }
    #qx-mini .qx-r3d i:nth-child(13) { transform: translateZ(4.4px); filter: brightness(0.57); }
    #qx-mini .qx-r3d i:nth-child(14) { transform: translateZ(5.5px); filter: brightness(0.61); }
    #qx-mini .qx-r3d i:nth-child(15) { transform: translateZ(6.6px); filter: brightness(0.64); }
    #qx-mini .qx-r3d i:nth-child(16) { transform: translateZ(7.7px); filter: brightness(0.67); }
    #qx-mini .qx-r3d i:nth-child(17) { transform: translateZ(8.8px); }
    @keyframes qxRifleSpin { from { transform: rotateX(-9deg) rotateY(0deg); } to { transform: rotateX(-9deg) rotateY(360deg); } }
  `;
  document.head.appendChild(miniStyle);
  const mini = document.createElement('button');
  mini.type = 'button'; mini.id = 'qx-mini'; mini.title = 'Toucher pour agrandir le panneau';
  mini.setAttribute('data-qx-collapse', '1'); mini.setAttribute('aria-label', 'Agrandir le panneau');
  mini.innerHTML = '<span class="qx-r3d">' + '<i></i>'.repeat(17) + '</span>';
  miniStyle.textContent += `#qx-mini .qx-r3d i { background-image: url(${RIFLE_IMG}); }`;
  box.appendChild(mini);
  if (S.collapsed) box.setAttribute('data-min', '1');

  // le panneau prend au plus la hauteur de l'écran : TOUTES les cases restent accessibles (défilement au toucher si le contenu dépasse)
  function applyLayout() {
    const m = layoutMode();
    S._mode = m;
    const vh = window.innerHeight || 700;
    const maxH = Math.max(160, vh - 12) + 'px';
    if (m === 'phone') {
      box.style.width = 'min(420px, calc(100vw - 12px))';
      box.style.fontSize = '11px';
    } else if (m === 'tablet') {
      box.style.width = 'min(440px, calc(100vw - 16px))';
      box.style.fontSize = '12px';
    } else {
      box.style.width = '398px';
      box.style.fontSize = '11.5px';
    }
    box.style.maxHeight = maxH;
  }
  applyLayout();

  // si le contenu dépasse l'écran, le panneau devient défilable (pointer-events actifs) ; sinon il reste « transparent aux clics »
  function fitPanel() {
    try {
      const over = !S.collapsed && box.scrollHeight > box.clientHeight + 2;
      box.style.pointerEvents = (!S.isClickThrough || over) ? 'auto' : 'none';
      box.style.overflowY = 'auto';
    } catch (_) {}
  }

  // ================================================================ thèmes
  const THEMES = {
    k4: {
      cls: 'qx-sniper qx-k4',
      bg: o => `rgba(1, 8, 5, ${o})`,
      border: 'rgba(0, 255, 140, 0.9)', top: '#00ff8c', bottom: '#ff1f3d',
      shadow: '0 1px 0 #00a85c, 0 2px 0 #007a42, 0 3px 0 #003a1e, 0 8px 14px rgba(0, 0, 0, 0.7), 0 0 22px rgba(0, 255, 140, 0.42), 0 0 38px rgba(255, 31, 61, 0.26), inset 0 0 0 1px rgba(255, 255, 255, 0.20), inset 0 0 0 2px rgba(0, 255, 140, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -2px 8px rgba(0, 0, 0, 0.75)',
      flash: '#ff2a3d',
      flashShadow: '0 1px 0 #00a85c, 0 2px 0 #007a42, 0 3px 0 #003a1e, 0 0 32px rgba(255, 42, 61, 0.95), 0 0 64px rgba(255, 255, 255, 0.5), 0 0 90px rgba(0, 255, 140, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.4), inset 0 0 18px rgba(255, 42, 61, 0.40)'
    },
    sniper: {
      cls: 'qx-sniper',
      bg: o => `rgba(2, 10, 6, ${o})`,
      border: 'rgba(0, 255, 140, 0.75)', top: '#00ff8c', bottom: '#ff1f3d',
      shadow: '0 1px 0 #00a85c, 0 2px 0 #007a42, 0 3px 0 #005a30, 0 4px 0 #003a1e, 0 5px 0 #011f10, 0 12px 20px rgba(0, 0, 0, 0.7), 0 0 26px rgba(0, 255, 140, 0.45), 0 0 46px rgba(255, 31, 61, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -2px 10px rgba(0, 0, 0, 0.75)',
      flash: '#ff2a3d',
      flashShadow: '0 1px 0 #00a85c, 0 2px 0 #007a42, 0 3px 0 #005a30, 0 4px 0 #003a1e, 0 0 36px rgba(255, 42, 61, 0.95), 0 0 72px rgba(255, 255, 255, 0.55), 0 0 96px rgba(0, 255, 140, 0.55), inset 0 0 20px rgba(255, 42, 61, 0.40)'
    },
    cia: {
      cls: 'qx-cia-grid',
      bg: o => `rgba(5, 14, 11, ${o})`,
      border: 'rgba(16, 185, 129, 0.42)', top: '#006233', bottom: '#D21034',
      shadow: '0 0 24px rgba(0, 98, 51, 0.28), inset 0 0 18px rgba(0, 0, 0, 0.65)',
      flash: '#34d399',
      flashShadow: '0 0 28px rgba(52, 211, 153, 0.65), inset 0 0 18px rgba(0, 98, 51, 0.45)'
    },
    fire: {
      cls: 'qx-fire',
      bg: o => `rgba(20, 4, 0, ${o})`,
      border: 'rgba(255, 140, 40, 0.85)', top: '#ffd27a', bottom: '#7a0c00',
      shadow: '0 1px 0 #ff9a2a, 0 2px 0 #c2410c, 0 3px 0 #7c2d12, 0 4px 0 #431407, 0 5px 0 #260a02, 0 11px 18px rgba(0, 0, 0, 0.65), 0 0 26px rgba(255, 90, 0, 0.5), inset 0 1px 0 rgba(255, 220, 160, 0.5), inset 0 -2px 8px rgba(0, 0, 0, 0.7)',
      flash: '#fff2a8',
      flashShadow: '0 1px 0 #ff9a2a, 0 2px 0 #c2410c, 0 3px 0 #7c2d12, 0 4px 0 #431407, 0 0 34px rgba(255, 200, 60, 0.95), 0 0 70px rgba(255, 80, 0, 0.6), inset 0 0 18px rgba(255, 120, 0, 0.45)'
    },
    dz: {
      cls: 'qx-dz',
      bg: o => `rgba(0, 14, 8, ${o})`,
      border: 'rgba(255, 255, 255, 0.85)', top: '#00d974', bottom: '#D21034',
      shadow: '0 1px 0 #00a859, 0 2px 0 #007a40, 0 3px 0 #005a2f, 0 4px 0 #003a1e, 0 5px 0 #01200f, 0 11px 18px rgba(0, 0, 0, 0.65), 0 0 24px rgba(0, 196, 106, 0.45), 0 0 42px rgba(210, 16, 52, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -2px 8px rgba(0, 0, 0, 0.7)',
      flash: '#ffffff',
      flashShadow: '0 1px 0 #00a859, 0 2px 0 #007a40, 0 3px 0 #005a2f, 0 4px 0 #003a1e, 0 0 34px rgba(255, 255, 255, 0.95), 0 0 70px rgba(0, 196, 106, 0.7), 0 0 92px rgba(210, 16, 52, 0.55), inset 0 0 18px rgba(255, 255, 255, 0.35)'
    }
  };

  // ============================================================ PATCH v7.2.1 — MODIF 2 : thèmes ALIEN + SPIDER + formes
  THEMES.alien = {
    cls: 'qx-alien', shape: 'spike',
    bg: o => `rgba(2, 10, 1, ${o})`,
    border: 'rgba(150, 255, 0, 0.85)', top: '#9dff00', bottom: '#ff2a2a',
    shadow: '0 1px 0 #6fb800, 0 2px 0 #4c8300, 0 3px 0 #2d5000, 0 4px 0 #162800, 0 11px 18px rgba(0, 0, 0, 0.7), 0 0 26px rgba(150, 255, 0, 0.45), 0 0 44px rgba(255, 40, 40, 0.25), inset 0 1px 0 rgba(220, 255, 150, 0.45), inset 0 -2px 10px rgba(0, 0, 0, 0.8)',
    flash: '#ff2a2a',
    flashShadow: '0 1px 0 #6fb800, 0 2px 0 #4c8300, 0 3px 0 #2d5000, 0 0 36px rgba(255, 42, 42, 0.95), 0 0 70px rgba(150, 255, 0, 0.7), inset 0 0 20px rgba(255, 42, 42, 0.40)'
  };
  THEMES.spider = {
    cls: 'qx-spider', shape: 'hex',
    bg: o => `rgba(6, 8, 30, ${o})`,
    border: 'rgba(255, 255, 255, 0.85)', top: '#ee2a3e', bottom: '#3b66ff',
    shadow: '0 1px 0 #b3142b, 0 2px 0 #7a0c1d, 0 3px 0 #3a0a1a, 0 4px 0 #121a52, 0 11px 18px rgba(0, 0, 0, 0.7), 0 0 26px rgba(235, 25, 45, 0.45), 0 0 44px rgba(60, 110, 255, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -2px 10px rgba(0, 0, 0, 0.75)',
    flash: '#ffffff',
    flashShadow: '0 1px 0 #b3142b, 0 2px 0 #7a0c1d, 0 3px 0 #3a0a1a, 0 0 36px rgba(255, 255, 255, 0.95), 0 0 70px rgba(235, 25, 45, 0.8), 0 0 92px rgba(60, 110, 255, 0.7), inset 0 0 18px rgba(255, 255, 255, 0.35)'
  };
  THEMES.algo = {
    cls: 'qx-algo', shape: 'cut',
    bg: o => `rgba(3, 8, 20, ${o})`,
    border: 'rgba(255, 40, 70, 0.9)', top: '#ff2846', bottom: '#00e5ff',
    shadow: '0 0 0 1px rgba(255, 40, 70, 0.35), 0 10px 22px rgba(0, 0, 0, 0.75), 0 0 26px rgba(255, 40, 70, 0.50), 0 0 46px rgba(0, 229, 255, 0.28), inset 0 0 0 1px rgba(0, 229, 255, 0.22), inset 0 -2px 10px rgba(0, 0, 0, 0.8)',
    flash: '#22c55e',
    flashShadow: '0 0 34px rgba(34, 197, 94, 0.95), 0 0 72px rgba(0, 229, 255, 0.55), inset 0 0 20px rgba(34, 197, 94, 0.40)'
  };
  // formes disponibles
  const SHAPES = ['rect', 'hex', 'cut', 'round', 'spike'];
  const SHAPE_LBL = { auto: 'AUTO', rect: 'CARRÉ', hex: 'HEXA', cut: 'COUPÉ', round: 'ARRONDI', spike: 'GRIFFES' };
  S.shape = 'auto';
  const curShape = () => { const t = THEMES[S.theme] || THEMES.dz; return S.shape === 'auto' ? (t.shape || 'rect') : S.shape; };

  function applyDzVars() {
    try {
      box.style.setProperty('--qx-flag', flagBgUrl(S.opacity));
      box.style.setProperty('--qx-ov', String(Math.min(0.72, 0.42 + S.opacity * 0.2).toFixed(2)));
    } catch (_) {}
  }
  function applyTheme(skipCtrl) {
    const t = THEMES[S.theme] || THEMES.dz;
    // MODIF 3 : classe de forme ajoutée
    box.className = t.cls + (S.anim === false ? ' qx-noanim' : '') + ' qx-sh-' + curShape();
    box.style.backgroundColor = t.bg(S.opacity);
    box.style.borderColor = t.border;
    box.style.borderTopColor = t.top;
    box.style.borderBottomColor = t.bottom;
    box.style.boxShadow = t.shadow;
    applyDzVars();
    if (!skipCtrl) { updateCtrl(); if (typeof updateView === 'function') updateView(); }
  }
  applyTheme(true);

  // ================================================================ glisser-déposer (souris + tactile) sur la barre supérieure
  const topBar = document.getElementById('qx-top-bar');
  let dragState = null, suppressNextClick = false;

  function clampCoords(left, top) {
    const rect = box.getBoundingClientRect();
    const w = rect.width || 398, h = rect.height || 44;
    const maxL = Math.max(4, window.innerWidth - w - 4);
    const maxT = Math.max(4, window.innerHeight - h - 4);
    return {
      left: Math.round(Math.min(maxL, Math.max(4, left))),
      top: Math.round(Math.min(maxT, Math.max(4, top)))
    };
  }

  function applyPixelCoords(left, top) {
    const c = clampCoords(left, top);
    box.style.transform = 'none';
    box.style.left = c.left + 'px';
    box.style.top = c.top + 'px';
  }

  function onTopBarPointerDown(ev) {
    if (ev.button !== undefined && ev.button !== 0) return;
    if (ev.target && ev.target.closest && ev.target.closest('button:not(#qx-mini)')) return;
    const rect = box.getBoundingClientRect();
    dragState = {
      id: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      origLeft: rect.left,
      origTop: rect.top,
      moved: false
    };
    try { const h = ev.currentTarget; if (h.setPointerCapture && ev.pointerId !== undefined) h.setPointerCapture(ev.pointerId); } catch (_) {}
    topBar.style.cursor = 'grabbing';
    ev.preventDefault();
  }

  function onDocPointerMove(ev) {
    if (!dragState) return;
    if (dragState.id !== undefined && ev.pointerId !== undefined && ev.pointerId !== dragState.id) return;
    const dx = ev.clientX - dragState.startX;
    const dy = ev.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) < (IS_TOUCH ? 8 : 4)) return;
    dragState.moved = true;
    S._manualPos = true;
    applyPixelCoords(dragState.origLeft + dx, dragState.origTop + dy);
    if (ev.cancelable) ev.preventDefault();
  }

  function onDocPointerUp(ev) {
    if (!dragState) return;
    const wasMoved = dragState.moved;
    try { if (topBar.releasePointerCapture && dragState.id !== undefined) topBar.releasePointerCapture(dragState.id); } catch (_) {}
    dragState = null;
    if (topBar) topBar.style.cursor = 'grab';
    if (wasMoved) {
      suppressNextClick = true;
      setTimeout(() => { suppressNextClick = false; }, 60);
    }
  }

  if (topBar) {
    topBar.addEventListener('pointerdown', onTopBarPointerDown);
    topBar.addEventListener('pointercancel', onDocPointerUp);
  }
  mini.addEventListener('pointerdown', onTopBarPointerDown);
  mini.addEventListener('pointercancel', onDocPointerUp);
  document.addEventListener('pointermove', onDocPointerMove, { passive: false });
  document.addEventListener('pointerup', onDocPointerUp);
  window.addEventListener('blur', onDocPointerUp);

  function syncTopBarButtons() {
    const ab = box.querySelector('[data-qx-alpha]');
    if (ab) ab.textContent = `OPACITÉ:${Math.round(S.opacity * 100)}%`;
    const cb = box.querySelector('[data-qx-collapse]');
    if (cb) cb.textContent = S.collapsed ? 'AGRANDIR +' : 'RÉDUIRE −';
    const wrap = document.getElementById('qx-body-wrap');
    if (wrap) wrap.style.display = S.collapsed ? 'none' : 'block';
    if (S.collapsed) box.setAttribute('data-min', '1'); else box.removeAttribute('data-min');
  }

  function setCollapsed(on) {
    S.collapsed = !!on;
    syncTopBarButtons();
    if (S._manualPos) {
      const rect = box.getBoundingClientRect();
      applyPixelCoords(rect.left, rect.top);
    } else {
      positionBox();
    }
    fitPanel();
  }

  function cycleOpacity() {
    const idx = OPACITY_STEPS.findIndex(v => Math.abs(v - S.opacity) < 0.04);
    const next = OPACITY_STEPS[(idx + 1) % OPACITY_STEPS.length];
    S.setOpacity(next);
    syncTopBarButtons();
  }

  function findChartEl() {
    let best = null, bestArea = 0;
    document.querySelectorAll('canvas').forEach(cv => {
      const r = cv.getBoundingClientRect();
      if (r.width > 200 && r.height > 150) {
        const area = r.width * r.height;
        if (area > bestArea) { bestArea = area; best = cv; }
      }
    });
    return best;
  }
  function positionBox(forceCenter = false) {
    applyLayout();
    if (forceCenter) S._manualPos = false;
    if (S._manualPos) {
      const rect = box.getBoundingClientRect();
      applyPixelCoords(rect.left, rect.top);
      return;
    }
    // téléphone : le panneau se colle en haut de l'écran (centré) pour ne pas masquer le graphique
    if (S._mode === 'phone') {
      box.style.left = '50%';
      box.style.top = 'calc(env(safe-area-inset-top, 0px) + 6px)';
      box.style.transform = 'translateX(-50%)';
      return;
    }
    const cv = findChartEl();
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    if (cv) { const r = cv.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
    // le panneau reste entièrement dans l'écran (toutes les cases visibles)
    const bw = box.offsetWidth || 398, bh = box.offsetHeight || 300, H = window.innerHeight, W = window.innerWidth;
    cx = Math.min(Math.max(cx, bw / 2 + 4), Math.max(bw / 2 + 4, W - bw / 2 - 4));
    cy = Math.min(Math.max(cy, bh / 2 + 4), Math.max(bh / 2 + 4, H - bh / 2 - 4));
    box.style.left = Math.round(cx) + 'px';
    box.style.top = Math.round(cy) + 'px';
    box.style.transform = 'translate(-50%, -50%)';
  }
  let ro = null, observedCanvas = null;
  function syncChartObserver() {
    positionBox(false);
    const cv = findChartEl();
    if (cv && cv !== observedCanvas && typeof ResizeObserver !== 'undefined') {
      if (ro) ro.disconnect();
      ro = new ResizeObserver(() => positionBox(false));
      ro.observe(cv);
      observedCanvas = cv;
    }
    fitPanel();
  }
  syncChartObserver();
  // redimensionnement, rotation de l'écran, barre d'adresse mobile (visualViewport)
  const onResizeLayout = () => { positionBox(false); fitPanel(); };
  const onOrient = () => { setTimeout(onResizeLayout, 250); };
  window.addEventListener('resize', onResizeLayout);
  window.addEventListener('orientationchange', onOrient);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', onResizeLayout);
  const posTimer = setInterval(syncChartObserver, 1500);

  let flashT = null;
  function flashBorder() {
    clearTimeout(flashT);
    const th = THEMES[S.theme] || THEMES.dz;
    box.style.borderColor = th.flash;
    box.style.boxShadow = th.flashShadow; try { sig2Flash(); } catch (_) {}
    // thème sniper : effet de tir + bannière "CIBLE VERROUILLÉE" quand un consensus est confirmé
    try {
      const cs = S.last && S.last.conf ? consensus(S.last.conf.sig) : null;
      if ((S.theme === 'sniper' || S.theme === 'k4') && S.anim !== false && cs && (cs.v === 'CALL' || cs.v === 'PUT')) {
        box.classList.remove('qx-shot'); void box.offsetWidth; box.classList.add('qx-shot');
        setTimeout(() => box.classList.remove('qx-shot'), 950);
        const lk = document.getElementById('qx-lockmsg');
        if (lk) {
          lk.textContent = '◎ CIBLE VERROUILLÉE · ' + (cs.v === 'CALL' ? 'CALL ▲' : 'PUT ▼');
          lk.style.setProperty('--lk', cs.v === 'CALL' ? '#00ff8c' : '#ff1f3d');
          lk.classList.remove('show'); void lk.offsetWidth; lk.classList.add('show');
        }
      }
    } catch (_) {}
    flashT = setTimeout(() => {
      const t2 = THEMES[S.theme] || THEMES.dz;
      box.style.borderColor = t2.border;
      box.style.borderTopColor = t2.top;
      box.style.borderBottomColor = t2.bottom;
      box.style.boxShadow = t2.shadow;
    }, 750);
  }

  const vt = v => v === 1
    ? '<span style="color:#34d399;font-weight:bold;text-shadow:0 0 6px rgba(52,211,153,0.5)">▲ CALL</span>'
    : v === -1
      ? '<span style="color:#f87171;font-weight:bold;text-shadow:0 0 6px rgba(248,113,113,0.5)">▼ PUT</span>'
      : '<span style="color:#64748b">--</span>';
  const ct = c => c === 'CALL' ? '#34d399' : c === 'PUT' ? '#f87171' : '#94a3b8';
  const fmtMs = d => fmtQx(d.getTime() + S._srvOffsetMs, true);

  const btnStyle = (active, accent) => [
    'cursor:pointer',
    `border:1px solid ${active ? accent : 'rgba(148,163,184,0.22)'}`,
    `background:${active ? 'rgba(0,98,51,0.55)' : 'rgba(6,16,13,0.75)'}`,
    `color:${active ? '#ffffff' : '#94a3b8'}`,
    active ? `box-shadow:inset 0 0 6px ${accent}55` : '',
    active ? '--qx-on:1' : '',
    'border-radius:2px',
    'padding:1px 6px'
  ].filter(Boolean).join(';');

  // MODIF 4 : libellés de thèmes (+ ALIEN, SPIDER)
  const themeLabel = () => ({ k4: 'SNIPER 4K', sniper: 'SNIPER 3D', dz: 'DRAPEAU 3D', fire: 'FEU 3D', alien: 'ALIEN', spider: 'SPIDER', algo: 'ALGO HUD' }[S.theme] || 'CLASSIQUE');

  S.stratPanelOpen = false;
  function renderStratSelector() {
    const boxEl = document.getElementById('qx-strat-box');
    if (!boxEl) return;
    if (!S.stratPanelOpen) { boxEl.style.display = 'none'; return; }
    boxEl.style.display = 'block';
    const activeList = S._only ? S._only : IDS;
    const states = (S.last && S.last.prov && S.last.prov.state) ? S.last.prov.state : {};
    const pills = IDS.map(id => {
      const on = !S._only || S._only.includes(id);
      const st = states[id] || 0;
      const dot = st === 1 ? ' <span style="color:#34d399">▲</span>' : st === -1 ? ' <span style="color:#f87171">▼</span>' : '';
      return `<button type="button" class="qx-cia-btn" data-qx-sid="${id}" title="S${id} : ${escHtml(STR[id][0])} [Exp ${stratExp(id)}]" style="${btnStyle(on, '#38bdf8')};padding:2px 5px;font-size:9.5px">S${id}${dot}</button>`;
    }).join('');
    const curVal = S._only ? S._only.join(', ') : '';
    boxEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:5px;flex-wrap:wrap">
        <span style="color:#38bdf8;font-weight:bold;letter-spacing:0.6px">⚙ ACTIVATION MANUELLE DES STRATÉGIES (${activeList.length}/${IDS.length})</span>
        <div style="display:flex;gap:4px">
          <button type="button" class="qx-cia-btn" data-qx-sall="1" style="${btnStyle(!S._only, '#34d399')}">TOUTES</button>
          <button type="button" class="qx-cia-btn" data-qx-snone="1" style="${btnStyle(Array.isArray(S._only) && S._only.length === 0, '#f87171')}">AUCUNE</button>
          <button type="button" class="qx-cia-btn" data-qx-stratpanel="1" style="${btnStyle(false, '#94a3b8')}">FERMER ✕</button>
        </div>
      </div>
      <div style="display:flex;gap:4px;align-items:center;margin-bottom:6px">
        <input id="qx-strat-input" type="text" value="${escHtml(curVal)}" placeholder="Entrer numéros ex: 2, 9, 41, 46" style="flex:1;min-width:120px;background:rgba(0,0,0,0.65);border:1px solid rgba(56,189,248,0.5);color:#fff;padding:3px 6px;border-radius:2px;font:10.5px Consolas,monospace;outline:none" />
        <button type="button" class="qx-cia-btn" data-qx-sapply="1" style="${btnStyle(true, '#38bdf8')}">ACTIVER N°</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:3px;max-height:135px;overflow-y:auto;padding-right:2px">${pills}</div>
    `;
  }

  function updateCtrl() {
    syncTopBarButtons();
    const el = document.getElementById('qx-ctrl'); if (!el) return;
    const tfs = [['auto', 'AUTO'], [5, '5S'], [15, '15S'], [30, '30S'], [60, '1M'], [300, '5M'], [900, '15M']];
    const exps = [['auto', 'AUTO'], ['5s', '5S'], ['15s', '15S'], ['30s', '30S'], ['1m', '1M'], ['5m', '5M']];
    const tfBtns = tfs.map(([v, lbl]) => {
      const act = v === 'auto' ? S.tfAuto : (!S.tfAuto && S.TF === v);
      return `<button type="button" class="qx-cia-btn" data-qx-tf="${v}" style="${btnStyle(act, '#34d399')}">${lbl}</button>`;
    }).join('');
    const expBtns = exps.map(([v, lbl]) => `<button type="button" class="qx-cia-btn" data-qx-exp="${v}" style="${btnStyle(S.expMode === v, '#38bdf8')}">${lbl}</button>`).join('');
    const themeAcc = { fire: '#ff7a18', sniper: '#ff1f3d', k4: '#ff1f3d', alien: '#9dff00', spider: '#ee2a3e', algo: '#ff2846' }[S.theme] || '#34d399';
    const themeBtn = `<button type="button" class="qx-cia-btn" data-qx-theme="1" style="${btnStyle(S.theme !== 'cia', themeAcc)}">STYLE:${themeLabel()}</button>`;
    const shapeBtn = `<button type="button" class="qx-cia-btn" data-qx-shape="1" title="Changer la forme du panneau" style="${btnStyle(true, '#38bdf8')}">FORME:${SHAPE_LBL[S.shape] || 'AUTO'}</button>`;
    const shotBtn = `<button type="button" class="qx-cia-btn" data-qx-shot="1" title="Tir de sniper (son + balle) à chaque alerte" style="${btnStyle(S.shotEnabled, '#ff1f3d')}">TIR:${S.shotEnabled ? 'ON' : 'OFF'}</button>`;
    const autoBtn = `<button type="button" class="qx-cia-btn" data-qx-autotrade="1" style="${btnStyle(S.autoTrade, '#D21034')}">EXEC:${S.autoTrade ? 'ON' : 'OFF'}</button>`;
    const syncBtn = `<button type="button" class="qx-cia-btn" data-qx-expsync="1" title="Durée du terminal Quotex = période de l'alerte" style="${btnStyle(S.expSync, '#38bdf8')}">SYNC:${S.expSync ? 'ON' : 'OFF'}</button>`;
    const refBtn = `<button type="button" class="qx-cia-btn" data-qx-refresh="1" style="${btnStyle(S.autoRefresh, '#10b981')}">SCAN ${S.refreshEverySec >= 60 ? Math.round(S.refreshEverySec / 60) + 'M' : S.refreshEverySec + 'S'}:${S.autoRefresh ? 'ON' : 'OFF'}</button>`;
    const firstBtn = `<button type="button" class="qx-cia-btn" data-qx-first="1" title="Panneau du premier signal généré dans la session" style="${btnStyle(S.firstOpen, '#00e5ff')}">1ER SIGNAL:${S.firstOpen ? 'ON' : 'OFF'}</button>`;
    const mgBtn = `<button type="button" class="qx-cia-btn" data-qx-mg="1" title="Doubler la mise après une perte" style="${btnStyle(S.martingale, '#fbbf24')}">MISE x${S.mgFactor}:${S.martingale ? 'ON' : 'OFF'} ${S.mgStep}/${S.mgMax}</button>`;
    const activeCnt = S._only ? S._only.length : IDS.length;
    const stratBtn = `<button type="button" class="qx-cia-btn" data-qx-stratpanel="1" title="Choisir et activer les stratégies manuellement par numéro" style="${btnStyle(S.stratPanelOpen || !!S._only, '#38bdf8')}">STRAT MANUEL:${S._only ? activeCnt + '/' + IDS.length : 'TOUTES'}</button>`;
    el.innerHTML = `<div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap"><span style="color:#6ee7b7;font-weight:bold;min-width:36px">TF //</span>${tfBtns}</div><div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap"><span style="color:#6ee7b7;font-weight:bold;min-width:36px">EXP//</span>${expBtns}${syncBtn}${stratBtn}${shotBtn}${autoBtn}${mgBtn}${refBtn}${firstBtn}${themeBtn}${shapeBtn}</div>`;
    renderStratSelector();
  }
  updateCtrl();

  // ================================================================ CASES MASQUABLES (barre VUE //) — au démarrage TOUTES les cases sont affichées
  const HIDE_KEYS = { info: ['qx-h', 'INFO', 'block'], ctrl: ['qx-ctrl', 'COMMANDES', 'flex'], mon: ['qx-mon', 'PRIX', 'block'], perf: ['qx-perf', 'ANALYSE/FX', 'block'], sig: ['qx-b', 'SIGNAUX', 'block'] };
  S.hidden = { info: false, ctrl: false, mon: false, perf: false, sig: false };
  try { localStorage.removeItem('qxSigHidden'); } catch (_) {}
  // ORDRE des cases (haut -> bas), mémorisé
  const DEF_ORDER = ['info', 'ctrl', 'mon', 'perf', 'sig'];
  S.order = DEF_ORDER.slice();
  try { localStorage.removeItem('qxSigOrder'); } catch (_) {}   // v6.9.6 : plus de boutons haut/bas, ordre fixe
  function saveOrder() { try { localStorage.setItem('qxSigOrder', JSON.stringify(S.order)); } catch (_) {} }
  function applyOrder() {
    const wrap = document.getElementById('qx-body-wrap'); if (!wrap) return;
    S.order.forEach(k => { if ((k === 'sig' || k === 'info') && (S.sig2Open || S._sig2Closing)) return; const e = document.getElementById(HIDE_KEYS[k][0]); if (e) wrap.appendChild(e); });   // lockmsg + barre VUE restent en tête
  }
  function applyHide() {
    for (const k in HIDE_KEYS) { const e = document.getElementById(HIDE_KEYS[k][0]); if (e) e.style.display = S.hidden[k] ? 'none' : HIDE_KEYS[k][2]; }
  }
  function updateView() {
    const v = document.getElementById('qx-view'); if (!v) return;
    const b = Object.keys(HIDE_KEYS).map(k => `<button type="button" class="qx-cia-btn" data-qx-hide="${k}" title="Cacher / afficher la case ${HIDE_KEYS[k][1]}" style="${btnStyle(!S.hidden[k], '#34d399')}">${S.hidden[k] ? '▢' : '▣'} ${HIDE_KEYS[k][1]}</button>`).join('');
    const sv = `<button type="button" class="qx-cia-btn" data-qx-spkv="1" title="Voix pour mouvement brusque / hausse / baisse du prix" style="${btnStyle(S.spikeVoice, '#fbbf24')}">VOIX PRIX:${S.spikeVoice ? 'ON' : 'OFF'}</button>`;
    const all = `<button type="button" class="qx-cia-btn" data-qx-showall="1" title="Afficher toutes les cases" style="${btnStyle(true, '#34d399')}">TOUT AFFICHER</button>`;
    const h = `<span style="color:#6ee7b7;font-weight:bold;min-width:36px">VUE //</span>${b}${all}${sv}${sig2Btn()}`;
    if (v._h !== h) { v._h = h; v.innerHTML = h; }
  }
  function saveHide() { try { localStorage.setItem('qxSigHidden', JSON.stringify(S.hidden)); } catch (_) {} }
  S.hide = (k, on) => {
    if (!HIDE_KEYS[k]) { console.log('[qxSig] cases :', Object.keys(HIDE_KEYS).join(', ')); return; }
    S.hidden[k] = typeof on === 'boolean' ? on : !S.hidden[k];
    applyHide(); updateView(); if (k === 'mon' && !S.hidden.mon) updateMon(true); if (!S.collapsed) positionBox(false); fitPanel();
  };
  function afterMove() {
    saveOrder(); applyOrder(); updateView();
    box.scrollTop = 0;                                   // on remonte pour voir tout de suite la case déplacée
    if (!S.collapsed) positionBox(false);
    fitPanel();
  }
  S.moveCase = (k, dir) => {
    const i = S.order.indexOf(k); if (i < 0) { console.log('[qxSig] cases :', DEF_ORDER.join(', ')); return; }
    const j = dir === 'up' ? i - 1 : i + 1; if (j < 0 || j >= S.order.length) return;
    [S.order[i], S.order[j]] = [S.order[j], S.order[i]]; afterMove();
  };
  S.setOrder = arr => {
    if (!Array.isArray(arr) || arr.length !== DEF_ORDER.length || !DEF_ORDER.every(k => arr.includes(k))) { console.log('[qxSig] ordre invalide, ex. : __qxSig.setOrder([\'sig\',\'mon\',\'info\',\'ctrl\'])'); return; }
    S.order = arr.slice(); afterMove();
  };
  S.sigFlip = () => { S.order = S.order[0] === 'sig' ? DEF_ORDER.slice() : ['sig'].concat(S.order.filter(k => k !== 'sig')); afterMove(); };
  S.resetOrder = () => { S.order = DEF_ORDER.slice(); afterMove(); };
  S.showAll = () => { for (const k in S.hidden) S.hidden[k] = false; S.collapsed = false; syncTopBarButtons(); applyHide(); updateView(); updateMon(true); updatePerf(true); if (S.last) render(); positionBox(false); fitPanel(); };
  S.hideAll = () => { for (const k in S.hidden) S.hidden[k] = true; applyHide(); updateView(); fitPanel(); };
  S.fitNow = () => { positionBox(false); fitPanel(); };
  applyOrder(); applyHide(); updateView();

  // ================================================================ v7.4.0 : PANNEAU SIGNAUX PARALLÈLE — glisse hors de derrière le panneau principal, écriture cybernétique
  try { if (!document.getElementById('qx-cyber-font')) { const fl = document.createElement('link'); fl.id = 'qx-cyber-font'; fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Orbitron:wght@500;700;900&display=swap'; document.head.appendChild(fl); } } catch (_) {}
  const SIG2_CSS = `
    #qx-sig2 { position: fixed; z-index: 2147483646; overflow: hidden; pointer-events: none; display: none; }
    #qx-sig2-in {
      position: absolute; inset: 0; display: flex; flex-direction: column; pointer-events: auto; opacity: 0;
      transition: transform 0.62s cubic-bezier(0.16, 0.9, 0.24, 1), opacity 0.45s ease;
      font-family: 'Share Tech Mono', 'Orbitron', 'Consolas', monospace; color: #c8fff0;
      --qs-a: 0;
      background: rgba(2, 10, 16, var(--qs-a));
      -webkit-backdrop-filter: none; backdrop-filter: none;
      border: 1px solid rgba(0, 229, 255, 0.60);
      clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
      box-shadow: inset 0 0 26px rgba(0, 229, 255, 0.10), inset 0 0 2px rgba(255, 0, 110, 0.5);
    }
    #qx-sig2[data-side="right"] #qx-sig2-in { transform: translateX(-104%); }
    #qx-sig2[data-side="left"] #qx-sig2-in { transform: translateX(104%); }
    #qx-sig2[data-side="below"] #qx-sig2-in { transform: translateY(-104%); }
    #qx-sig2[data-side="bottom"] #qx-sig2-in { transform: translateY(104%); }
    #qx-sig2.open #qx-sig2-in { transform: none; opacity: 1; }
    #qx-sig2-in::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 36%; pointer-events: none; z-index: 3; background: linear-gradient(180deg, transparent, rgba(0, 255, 220, 0.10), transparent); animation: qsSweep 4.2s linear infinite; }
    #qx-sig2-in::after { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 3; background: repeating-linear-gradient(0deg, rgba(0, 255, 200, 0.05) 0 1px, transparent 1px 3px); }
    @keyframes qsSweep { 0% { transform: translateY(-110%); } 100% { transform: translateY(290%); } }
    @keyframes qsBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @keyframes qsGl1 { 0%, 88%, 100% { clip-path: inset(0 0 0 0); transform: none; } 90% { clip-path: inset(10% 0 55% 0); transform: translate(-2px, 0); } 94% { clip-path: inset(60% 0 8% 0); transform: translate(2px, 0); } 97% { clip-path: inset(30% 0 40% 0); transform: translate(-1px, 0); } }
    @keyframes qsGl2 { 0%, 86%, 100% { clip-path: inset(0 0 0 0); transform: none; } 91% { clip-path: inset(50% 0 20% 0); transform: translate(2px, 0); } 95% { clip-path: inset(5% 0 70% 0); transform: translate(-2px, 0); } }
    @keyframes qsFlash { 0% { box-shadow: inset 0 0 60px rgba(255, 0, 110, 0.75), 0 0 0 rgba(0,0,0,0); border-color: #ff2a8a; } 100% { box-shadow: inset 0 0 26px rgba(0, 229, 255, 0.20), inset 0 0 2px rgba(255, 0, 110, 0.5); border-color: rgba(0, 229, 255, 0.60); } }
    #qx-sig2-in.qs-flash { animation: qsFlash 0.95s ease-out 1; }
    #qx-sig2-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 12px 5px 14px; border-bottom: 1px solid rgba(0, 229, 255, 0.35); background: transparent; }
    #qx-sig2-ttl { position: relative; font-family: 'Orbitron', 'Share Tech Mono', monospace; font-weight: 900; font-size: 12px; letter-spacing: 3px; color: #00f0ff; text-shadow: 0 0 8px rgba(0, 240, 255, 0.9), 0 0 18px rgba(0, 240, 255, 0.45); white-space: nowrap; }
    #qx-sig2-ttl::before, #qx-sig2-ttl::after { content: attr(data-text); position: absolute; left: 0; top: 0; width: 100%; overflow: hidden; }
    #qx-sig2-ttl::before { color: #ff2a8a; text-shadow: none; animation: qsGl1 3.6s infinite; }
    #qx-sig2-ttl::after { color: #7dffb8; text-shadow: none; animation: qsGl2 4.4s infinite; }
    #qx-sig2-tag { display: inline-flex; align-items: center; gap: 5px; font-family: 'Orbitron', monospace; font-size: 8.5px; letter-spacing: 2px; color: #ff4d8d; text-shadow: 0 0 6px rgba(255, 45, 120, 0.8); }
    #qx-sig2-tag i { width: 7px; height: 7px; border-radius: 50%; background: #ff2a6d; box-shadow: 0 0 8px #ff2a6d; animation: qsBlink 1s steps(1) infinite; }
    #qx-sig2-x { all: unset; cursor: pointer; font-family: 'Orbitron', monospace; font-size: 11px; color: #7dffb8; padding: 1px 6px; border: 1px solid rgba(125, 255, 184, 0.5); }
    #qx-sig2-x:hover { background: rgba(125, 255, 184, 0.18); }
    #qx-sig2-r { all: unset; cursor: pointer; font-family: 'Orbitron', monospace; font-size: 11px; color: #00f0ff; padding: 1px 6px; border: 1px solid rgba(0, 240, 255, 0.55); text-shadow: 0 0 6px rgba(0, 240, 255, 0.8); }
    #qx-sig2-r:hover { background: rgba(0, 240, 255, 0.18); }
    @keyframes qsRst { to { transform: rotate(360deg); } }
    #qx-sig2-r.spin i { display: inline-block; font-style: normal; animation: qsRst 0.7s linear 1; }
    #qx-sig2-exr { display: flex; padding: 5px 12px 5px 14px; border-bottom: 1px dashed rgba(0, 229, 255, 0.22); }
    #qx-sig2-ex { all: unset; cursor: pointer; flex: 1; text-align: center; font-family: 'Orbitron', 'Share Tech Mono', monospace; font-weight: 900; font-size: 11px; letter-spacing: 2px; padding: 6px 8px; border: 1px solid; }
    #qx-sig2-ex.on { color: #fff; background: rgba(210, 16, 52, 0.75); border-color: #ff4d6d; box-shadow: 0 0 10px rgba(210, 16, 52, 0.7); }
    #qx-sig2-ex.off { color: #c8fff0; background: rgba(0, 0, 0, 0.45); border-color: rgba(200, 255, 240, 0.5); }
    #qx-sig2-bpr { display: flex; align-items: center; gap: 8px; padding: 4px 12px 4px 14px; border-bottom: 1px dashed rgba(0, 229, 255, 0.22); }
    #qx-sig2-bf { all: unset; cursor: pointer; flex: none; font-family: 'Orbitron', 'Share Tech Mono', monospace; font-weight: 700; font-size: 9px; letter-spacing: 1.5px; padding: 3px 8px; border: 1px solid rgba(251, 191, 36, 0.8); color: #fbbf24; text-shadow: 0 0 6px rgba(251, 191, 36, 0.7); white-space: nowrap; }
    #qx-sig2-bf:hover { background: rgba(251, 191, 36, 0.2); }
    #qx-sig2-bp { all: unset; cursor: pointer; flex: none; font-family: 'Orbitron', 'Share Tech Mono', monospace; font-weight: 700; font-size: 9px; letter-spacing: 1.5px; padding: 3px 8px; border: 1px solid; white-space: nowrap; transition: background 0.2s, box-shadow 0.2s; }
    #qx-sig2-bp.on { color: #7dffb8; border-color: rgba(125, 255, 184, 0.7); text-shadow: 0 0 6px rgba(125, 255, 184, 0.8); box-shadow: 0 0 8px rgba(125, 255, 184, 0.25); }
    #qx-sig2-bp.on:hover { background: rgba(125, 255, 184, 0.18); }
    #qx-sig2-bp.off { color: #ff4d8d; border-color: rgba(255, 77, 141, 0.7); text-shadow: 0 0 6px rgba(255, 77, 141, 0.7); }
    #qx-sig2-bp.off:hover { background: rgba(255, 77, 141, 0.18); }
    #qx-sig2-bps { flex: 1; min-width: 0; font-size: 9px; letter-spacing: 0.8px; color: #b6ffe6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #qx-sig2-sub { padding: 3px 14px; font-size: 9.5px; letter-spacing: 1.2px; color: #7dffb8; text-shadow: 0 0 6px rgba(0, 255, 160, 0.5); border-bottom: 1px dashed rgba(0, 229, 255, 0.22); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #qx-sig2-sub::after { content: '█'; margin-left: 3px; animation: qsBlink 0.9s steps(1) infinite; }
    #qx-sig2-body { flex: 1; min-height: 0; overflow: auto; padding: 7px 10px 10px; text-shadow: 0 0 6px rgba(0, 255, 200, 0.35), 0 1px 2px rgba(0, 0, 0, 0.95), 0 0 3px rgba(0, 0, 0, 0.9); scrollbar-width: thin; scrollbar-color: rgba(0, 229, 255, 0.6) transparent; }
    #qx-sig2-body::-webkit-scrollbar { width: 5px; }
    #qx-sig2-body::-webkit-scrollbar-thumb { background: rgba(0, 229, 255, 0.55); }
    #qx-sig2-body, #qx-sig2-body * { font-family: 'Share Tech Mono', 'Orbitron', 'Consolas', monospace !important; letter-spacing: 0.5px; }
    #qx-sig2-body th, #qx-sig2-body .qx-mon-h { font-family: 'Orbitron', 'Share Tech Mono', monospace !important; color: #00f0ff !important; letter-spacing: 1.5px; font-size: 9px !important; text-transform: uppercase; }
    #qx-sig2-body #qx-h { position: relative; margin: 0 0 7px !important; padding: 14px 8px 5px !important; background: transparent !important; border-left: 2px solid #00f0ff !important; border-bottom: 1px dashed rgba(0, 229, 255, 0.28); color: #b6ffe6 !important; font-size: 10.5px !important; letter-spacing: 0.8px; line-height: 1.5; text-shadow: 0 0 6px rgba(0, 255, 200, 0.4), 0 1px 2px rgba(0, 0, 0, 0.95); }
    #qx-sig2-body #qx-h::before { content: '// INFO'; position: absolute; left: 8px; top: 2px; font-family: 'Orbitron', 'Share Tech Mono', monospace !important; font-size: 8.5px; font-weight: 700; letter-spacing: 2.5px; color: #00f0ff; text-shadow: 0 0 8px rgba(0, 240, 255, 0.8); }
    /* ---- v7.4.4 : CALL / PUT en surbrillance volumineuse ---- */
    @keyframes qsPulse { 0%, 100% { filter: brightness(1); } 50% { filter: brightness(1.45); } }
    @keyframes qsDraw { 0% { stroke-dashoffset: 100; } 100% { stroke-dashoffset: 0; } }
    @keyframes qsPop { 0% { transform: scale(0.4); opacity: 0; } 60% { transform: scale(1.18); opacity: 1; } 100% { transform: scale(1); } }
    #qx-sig2-body span[style*="#34d399"], #qx-sig2-body span[style*="rgb(52, 211, 153)"], #qx-sig2-body span[style*="#f87171"], #qx-sig2-body span[style*="rgb(248, 113, 113)"] {
      font-family: 'Orbitron', 'Share Tech Mono', monospace !important; font-weight: 900 !important; font-size: 12.5px !important; letter-spacing: 1.5px !important;
      text-shadow: 0 0 6px currentColor, 0 0 14px currentColor, 0 0 26px currentColor !important; animation: qsPulse 1.6s ease-in-out infinite;
    }
    #qx-sig2-body .qx-card3d:first-child > div:nth-child(2) { font-family: 'Orbitron', 'Share Tech Mono', monospace !important; font-weight: 900 !important; font-size: 24px !important; letter-spacing: 3px !important; line-height: 1.15; text-shadow: 0 0 8px currentColor, 0 0 20px currentColor, 0 0 40px currentColor !important; animation: qsPulse 1.3s ease-in-out infinite; }
    #qx-sig2-body .qx-card3d:first-child > div:nth-child(2) span { font-size: 11px !important; text-shadow: none !important; animation: none; }
    #qx-sig2-body .qx-card3d:nth-child(2) > div:nth-child(2) { font-family: 'Orbitron', 'Share Tech Mono', monospace !important; font-weight: 900 !important; font-size: 16px !important; letter-spacing: 2px !important; text-shadow: 0 0 6px currentColor, 0 0 16px currentColor !important; }
    /* ---- v7.4.4 : signal confirmé : flèche tracée → mot écrit → part au milieu du panneau en grand ---- */
    #qx-sig2-big { position: absolute; left: 50%; top: 66px; z-index: 6; pointer-events: none; text-align: center; display: none; opacity: 0; --c: #34d399; transform: translate(-50%, 0) scale(0.6); transition: top 0.95s cubic-bezier(0.2, 0.9, 0.2, 1), transform 0.95s cubic-bezier(0.2, 0.9, 0.2, 1), opacity 0.4s ease; white-space: nowrap; }
    #qx-sig2-big.show { opacity: 1; transform: translate(-50%, 0) scale(1); }
    #qx-sig2-big.show.mid { top: 50%; transform: translate(-50%, -50%) scale(1.9); }
    #qx-sig2-big.show.out { opacity: 0; transition: opacity 0.45s ease, top 0.95s, transform 0.95s; }
    #qx-sig2-big .qs-arrow { display: block; margin: 0 auto; color: var(--c); filter: drop-shadow(0 0 8px var(--c)) drop-shadow(0 0 22px var(--c)); }
    #qx-sig2-big .qs-arrow path { stroke-dasharray: 100; stroke-dashoffset: 100; }
    #qx-sig2-big.show .qs-arrow path { animation: qsDraw 0.8s ease-out forwards; }
    #qx-sig2-big .qs-word { font-family: 'Orbitron', 'Share Tech Mono', monospace; font-weight: 900; font-size: 24px; letter-spacing: 5px; color: #fff; min-height: 30px; text-shadow: 0 0 10px var(--c), 0 0 24px var(--c), 0 0 44px var(--c); }
    #qx-sig2-big.show.mid .qs-word { animation: qsPulse 1s ease-in-out infinite; }
    #qx-sig2-big .qs-meta { font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 2px; color: var(--c); text-shadow: 0 0 8px var(--c), 0 1px 2px #000; margin-top: 2px; }
    #qx-sig2-body table { width: 100%; border-collapse: collapse; }
    #qx-sig2-body td, #qx-sig2-body th { border-bottom: 1px solid rgba(0, 229, 255, 0.16); }
    #qx-sig2-foot { padding: 3px 14px 5px; font-size: 8.5px; letter-spacing: 2px; color: rgba(0, 240, 255, 0.55); border-top: 1px solid rgba(0, 229, 255, 0.25); display: flex; justify-content: space-between; }
    @media (max-width: 600px) { #qx-sig2-ttl { font-size: 10.5px; letter-spacing: 2px; } #qx-sig2-body { padding: 6px 7px 8px; } }
    @media (prefers-reduced-motion: reduce) { #qx-sig2-in, #qx-sig2-in::before, #qx-sig2-ttl::before, #qx-sig2-ttl::after { animation: none !important; transition-duration: 0.01s !important; } }
  `;
  try { const old = document.getElementById('qx-sig2-style'); if (old) old.remove(); const stl = document.createElement('style'); stl.id = 'qx-sig2-style'; stl.textContent = SIG2_CSS; document.head.appendChild(stl); } catch (_) {}
  function sig2Btn() { return `<button type="button" class="qx-cia-btn" data-qx-sig2="1" title="Ouvrir / fermer le panneau parallèle SIGNAUX + INFO (glisse derrière le panneau principal)" style="${btnStyle(!!S.sig2Open, '#00e5ff')}">${S.sig2Open ? '◀' : '▶'} SIGNAUX/INFO ⇢ PANNEAU</button>`; }
  function sig2Ensure() {
    let w = document.getElementById('qx-sig2'); if (w) return w;
    w = document.createElement('div'); w.id = 'qx-sig2'; w.setAttribute('data-side', 'right');
    w.innerHTML = '<div id="qx-sig2-in"><div id="qx-sig2-head"><span id="qx-sig2-ttl" data-text="SIGNAL_STREAM">SIGNAL_STREAM</span><span style="display:flex;align-items:center;gap:8px"><span id="qx-sig2-tag"><i></i>LIVE</span><button type="button" id="qx-sig2-r" title="Redémarrer l\'analyse (remet à zéro les caches, le calibrage et les compteurs, puis relance tout)"><i>⟳</i> RESTART</button><button type="button" id="qx-sig2-x" title="Fermer le panneau">✕</button></span></div><div id="qx-sig2-sub"></div><div id="qx-sig2-exr"><button type="button" id="qx-sig2-ex" title="Activer / désactiver l\'exécution automatique CALL/PUT (démo)"></button></div><div id="qx-sig2-bpr"><button type="button" id="qx-sig2-bp" title="Activer / désactiver le clic automatique qui choisit la première paire du meilleur gain (liste des paires du terminal)"></button><button type="button" id="qx-sig2-bf" title="Forcer maintenant : active la paire au meilleur pourcentage de gain">⚡ FORCER</button><span id="qx-sig2-bps"></span></div><div id="qx-sig2-body"></div><div id="qx-sig2-foot"><span>SNIPER-DZ // CYBER-LINK</span><span>v7.15.0</span></div></div>';
    document.body.appendChild(w);
    w.querySelector('#qx-sig2-x').addEventListener('click', ev => { ev.stopPropagation(); S.sig2(false); });
    w.querySelector('#qx-sig2-r').addEventListener('click', ev => { ev.stopPropagation(); S.restart(); });
    w.querySelector('#qx-sig2-bp').addEventListener('click', ev => { ev.stopPropagation(); S.bestPayToggle(); });
    w.querySelector('#qx-sig2-ex').addEventListener('click', ev => { ev.stopPropagation(); S.setAutoTrade(!S.autoTrade); updateCtrl(); sig2Ex(); });
    w.querySelector('#qx-sig2-bf').addEventListener('click', ev => { ev.stopPropagation(); S.forceBest(); });
    return w;
  }
  function sig2Place() {
    const w = document.getElementById('qx-sig2'); if (!w || !(S.sig2Open || S._sig2Closing)) return;
    const r = box.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, PW = Math.min(IS_TOUCH && W < 1100 ? 330 : 360, W - 8);
    const side = W - r.right >= PW + 6 ? 'right' : r.left >= PW + 6 ? 'left' : H - r.bottom >= 170 ? 'below' : 'bottom';
    // hauteur naturelle du contenu (mesurée au plus toutes les 400 ms) : le panneau latéral reste complet, indépendamment du panneau principal
    const inn = document.getElementById('qx-sig2-in'), bd = document.getElementById('qx-sig2-body');
    if (inn && bd && (!w._natAt || Date.now() - w._natAt > 400)) { w._natAt = Date.now(); const nn = Math.round(bd.scrollHeight + (inn.clientHeight - bd.clientHeight)); if (nn > 0 && Math.abs(nn - (w._nat || 0)) > 3) w._nat = nn; }
    const nat = w._nat || 0;
    const key = [side, Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height), W, H, nat, S.collapsed ? 1 : 0].join();
    if (w._k === key) return; w._k = key;
    if (w.getAttribute('data-side') !== side) w.setAttribute('data-side', side);
    let L, T, WW, HH;
    if (side === 'right' || side === 'left') {
      HH = Math.min(Math.max(r.height, nat, 280), H - 8); T = Math.min(Math.max(r.top, 4), H - HH - 4); WW = PW;
      L = side === 'right' ? r.right - 1 : r.left - PW + 1;
    } else if (side === 'below') {
      WW = Math.min(Math.max(r.width, 280), W - 8); L = Math.min(Math.max(r.left, 4), W - WW - 4); T = r.bottom - 1; HH = Math.max(150, Math.min(Math.max(nat, 200), H - T - 4));
    } else {
      WW = W - 8; L = 4; HH = Math.round(Math.min(Math.max(nat, 200), H * 0.6)); T = H - HH - 4;
    }
    w.style.left = Math.round(L) + 'px'; w.style.top = Math.round(T) + 'px'; w.style.width = Math.round(WW) + 'px'; w.style.height = Math.round(HH) + 'px';
  }
  function sig2Type(el, text, ms) {
    clearInterval(el._ti); let i = 0; el.setAttribute('data-text', text); el.textContent = '';
    el._ti = setInterval(() => { i++; el.textContent = text.slice(0, i) + (i < text.length ? '_' : ''); if (i >= text.length) { clearInterval(el._ti); el.textContent = text; } }, ms || 45);
  }
  // v7.13.0 : bouton ON/OFF du clic automatique « première paire du meilleur gain » + statut en direct
  function sig2Bp() {
    const b = document.getElementById('qx-sig2-bp'), st = document.getElementById('qx-sig2-bps'); if (!b || !st) return;
    const on = !!S.bestPay, bp = S._bpLast;
    const t = (on ? '● ' : '○ ') + 'CLIC AUTO PAIRE : ' + (on ? 'ON' : 'OFF');
    if (b.textContent !== t) b.textContent = t;
    const cl = on ? 'on' : 'off'; if (b.className !== cl) b.className = cl;
    let s2;
    if (!on) s2 = 'désactivé — la paire du terminal reste inchangée';
    else if (S._bpBusy) s2 = 'sélection de la paire en cours…';
    else if (S._bpErr) s2 = 'erreur : ' + String(S._bpErr).slice(0, 60);
    else if (bp && bp.best) { const pr = bp.best, sec = Math.max(0, Math.ceil((S._bpAt - Date.now()) / 1000)); s2 = '1ère : ' + String(pr.name).replace(/_otc$/i, ' OTC') + (pr.pct != null ? ' ' + pr.pct + '%' : '') + ' · prochain ' + sec + ' s'; }
    else s2 = 'prochain scan ' + Math.max(0, Math.ceil((S._bpAt - Date.now()) / 1000)) + ' s';
    if (st.textContent !== s2) { st.textContent = s2; st.title = s2; }
  }
  function sig2Ex() {
    const b = document.getElementById('qx-sig2-ex'); if (!b) return;
    const t = S.autoTrade ? '● EXEC : ON' : '○ EXEC : OFF', cl = S.autoTrade ? 'on' : 'off';
    if (b.textContent !== t) b.textContent = t;
    if (b.className !== cl) b.className = cl;
  }
  function sig2Sub() {
    try { sig2Ex(); sig2Bp(); } catch (_) {}
    const el = document.getElementById('qx-sig2-sub'); if (!el) return;
    const a = S.lock || S.active || '—', lk = S.last, cs = lk && lk.conf ? consensus(lk.conf.sig) : null;
    const txt = '> LINK::' + String(a).replace(/_otc$/i, ' OTC') + ' // TF ' + S.TF + 's // ' + (cs && cs.v !== 'aucun' ? 'LOCK ' + cs.v : 'SCAN') + ' // ' + fmtQx(srvNowMs(), true).slice(0, 8);
    if (el._t !== txt) { el._t = txt; el.textContent = txt; }
  }
  function sig2Flash() {
    const i = document.getElementById('qx-sig2-in'); if (!i || !S.sig2Open) return;
    i.classList.remove('qs-flash'); void i.offsetWidth; i.classList.add('qs-flash'); setTimeout(() => { try { i.classList.remove('qs-flash'); } catch (_) {} }, 1000);
  }
  function sig2Loop() { if (!S.sig2Open && !S._sig2Closing) return; sig2Place(); requestAnimationFrame(sig2Loop); }
  S.sig2Open = false; S._sig2Closing = false;
  S.sig2 = on => {
    on = on === undefined ? !S.sig2Open : !!on; if (on === !!S.sig2Open) return;
    const w = sig2Ensure(), b = document.getElementById('qx-b'), body = document.getElementById('qx-sig2-body'); if (!b || !body) return;
    clearTimeout(S._sig2T);
    if (on) {
      S.sig2Open = true; S._sig2Closing = false; S.hidden.sig = false;
      try { const i0 = document.getElementById('qx-sig2-in'); if (i0) i0.style.setProperty('--qs-a', String(S.sig2Alpha || 0)); } catch (_) {}
      S.hidden.info = false; body.appendChild(b); b.style.display = 'block';
      const hi = document.getElementById('qx-h'); if (hi) { body.insertBefore(hi, body.firstChild); hi.style.display = 'block'; }
      w.style.display = 'block'; w._k = ''; w.classList.remove('open'); sig2Place(); void w.offsetWidth;
      w.classList.add('open');
      sig2Type(document.getElementById('qx-sig2-ttl'), 'SIGNAL_STREAM', 55); sig2Sub();
      clearInterval(S._sig2Tick); S._sig2Tick = setInterval(sig2Sub, 1000);
      requestAnimationFrame(sig2Loop);
    } else {
      S.sig2Open = false; S._sig2Closing = true; w.classList.remove('open');
      S._sig2T = setTimeout(() => {
        S._sig2Closing = false; clearInterval(S._sig2Tick); w.style.display = 'none';
        const wrap = document.getElementById('qx-body-wrap'); if (wrap) { const hi2 = document.getElementById('qx-h'); if (hi2) wrap.appendChild(hi2); wrap.appendChild(b); }
        applyOrder(); applyHide(); updateView(); fitPanel(); if (!S.collapsed) positionBox(false);
      }, 680);
    }
    applyHide(); updateView(); if (S.last) render(); fitPanel(); if (!S.collapsed) positionBox(false);
    console.log('[qxSig] panneau SIGNAUX parallèle =', S.sig2Open ? 'OUVERT' : 'FERMÉ');
  };
  function sig2Signal(asset, cs) {
    if (!S.sig2Open || !cs || (cs.v !== 'CALL' && cs.v !== 'PUT')) return;
    const inn = document.getElementById('qx-sig2-in'); if (!inn) return;
    let big = document.getElementById('qx-sig2-big');
    if (!big) {
      big = document.createElement('div'); big.id = 'qx-sig2-big';
      big.innerHTML = '<svg class="qs-arrow" viewBox="0 0 60 64" width="60" height="64"><path d="M30 58V10M12 28L30 8L48 28" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="100"/></svg><div class="qs-word"></div><div class="qs-meta"></div>';
      inn.appendChild(big);
    }
    clearTimeout(big._t1); clearTimeout(big._t2); clearTimeout(big._t3);
    const up = cs.v === 'CALL', word = big.querySelector('.qs-word'), meta = big.querySelector('.qs-meta');
    big.style.setProperty('--c', up ? '#34d399' : '#f87171');
    big.querySelector('svg').style.transform = up ? 'none' : 'rotate(180deg)';
    meta.textContent = String(asset || '').replace(/_otc$/i, ' OTC') + ' // ' + (cs.exp || '') + ' // ' + (cs.b || 0) + '↑ ' + (cs.s || 0) + '↓' + (cs.q != null ? ' // ' + Math.round(cs.q * 100) + '%' : '');
    big.classList.remove('show', 'mid', 'out'); big.style.display = 'block'; void big.offsetWidth;
    big.classList.add('show');                                   // phase 1 : la flèche se trace, le mot s'écrit
    sig2Type(word, cs.v + (up ? ' ▲' : ' ▼'), 85); word.setAttribute('data-text', '');
    big._t1 = setTimeout(() => big.classList.add('mid'), 1500);   // phase 2 : il part au milieu du panneau, en grand
    big._t2 = setTimeout(() => big.classList.add('out'), 1500 + (S.sig2BigMs || 6000));   // phase 3 : fondu
    big._t3 = setTimeout(() => { big.classList.remove('show', 'mid', 'out'); big.style.display = 'none'; }, 1500 + (S.sig2BigMs || 6000) + 900);
  }

  // v7.17.0 : RÉSULTAT WIN / LOSS / TIE envoyé au panneau latéral SIGNAUX : s'affiche en grand puis DISPARAÎT tout seul
  try {
    const old = document.getElementById('qx-sig2-res-style'); if (old) old.remove();
    const rs = document.createElement('style'); rs.id = 'qx-sig2-res-style';
    rs.textContent = `
      #qx-sig2-res { position: absolute; left: 50%; top: 50%; z-index: 8; pointer-events: none; text-align: center; display: none; opacity: 0; --c: #34d399; transform: translate(-50%, -50%) scale(0.5); transition: opacity 0.35s ease, transform 0.5s cubic-bezier(0.2, 0.9, 0.2, 1); white-space: nowrap; padding: 10px 22px; border: 1px solid var(--c); background: rgba(0, 0, 0, 0.55); box-shadow: 0 0 18px var(--c), inset 0 0 14px rgba(0, 0, 0, 0.6); }
      #qx-sig2-res.show { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
      #qx-sig2-res.out { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
      #qx-sig2-res .qs-rw { font-family: 'Orbitron', 'Share Tech Mono', monospace; font-weight: 900; font-size: 30px; letter-spacing: 6px; color: #fff; text-shadow: 0 0 10px var(--c), 0 0 26px var(--c), 0 0 46px var(--c); }
      #qx-sig2-res .qs-rm { font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 2px; color: var(--c); text-shadow: 0 0 8px var(--c), 0 1px 2px #000; margin-top: 3px; }`;
    document.head.appendChild(rs);
  } catch (_) {}
  S.resShow = true; S.resMs = 6000;
  S.sig2Result = t => {
    if (!S.resShow || !t || !S.sig2Open) return;
    const inn = document.getElementById('qx-sig2-in'); if (!inn) return;
    let el = document.getElementById('qx-sig2-res');
    if (!el) { el = document.createElement('div'); el.id = 'qx-sig2-res'; el.innerHTML = '<div class="qs-rw"></div><div class="qs-rm"></div>'; inn.appendChild(el); }
    clearTimeout(el._t1); clearTimeout(el._t2);
    const st = String(t.status || '').toLowerCase(), win = st === 'win', tie = st === 'tie';
    el.style.setProperty('--c', win ? '#34d399' : tie ? '#94a3b8' : '#f87171');
    el.querySelector('.qs-rw').textContent = (win ? 'WIN \u2714' : tie ? 'TIE =' : 'LOSS \u2716');
    el.querySelector('.qs-rm').textContent = String(t.asset || '').replace(/_otc$/i, ' OTC') + ' // ' + (t.direction || '') + (t.period ? ' // ' + t.period : '');
    el.classList.remove('show', 'out'); el.style.display = 'block'; void el.offsetWidth; el.classList.add('show');
    el._t1 = setTimeout(() => { el.classList.add('out'); }, S.resMs || 6000);
    el._t2 = setTimeout(() => { el.classList.remove('show', 'out'); el.style.display = 'none'; }, (S.resMs || 6000) + 600);
  };
  S.setResultMs = n => { S.resMs = Math.max(1500, Math.min(60000, Number(n) || 6000)); console.log('[qxSig] résultat WIN/LOSS affiché', S.resMs, 'ms puis disparition'); };
  S.resultToggle = on => { S.resShow = on === undefined ? !S.resShow : !!on; console.log('[qxSig] résultat WIN/LOSS dans le panneau latéral =', S.resShow ? 'ON' : 'OFF'); };
  S.resultTest = r => { if (!S.sig2Open) S.sig2(true); setTimeout(() => S.sig2Result({ status: String(r || 'WIN').toLowerCase(), asset: S.lock || S.active || 'EURUSD_otc', direction: 'CALL', period: '1m' }), 900); };
  S.sig2BigMs = 6000;
  S.setSig2BigMs = n => { S.sig2BigMs = Math.max(1000, Math.min(60000, Number(n) || 6000)); console.log('[qxSig] signal en grand affiché', S.sig2BigMs, 'ms au milieu du panneau'); };
  S.sig2Test = d => { if (!S.sig2Open) S.sig2(true); setTimeout(() => sig2Signal(S.lock || S.active || 'EURUSD_otc', { v: d === 'PUT' ? 'PUT' : 'CALL', exp: '1m', b: 3, s: 0, q: 0.62 }), 900); };
  S.sig2Toggle = () => S.sig2();
  // v7.7.0 : RESTART de l'analyse (bouton du panneau latéral) — remet à zéro caches, cooldowns, calibrage et compteurs, puis relance tout ; ticks, historique et transactions ouvertes sont conservés (restart(true) = remise à zéro TOTALE)
  S.restart = hard => {
    try {
      const b = document.getElementById('qx-sig2-r');
      if (b) { b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin'); setTimeout(() => { try { b.classList.remove('spin'); } catch (_) {} }, 800); }
      S._proc = {}; S._confCache = {}; S.cool = {}; S._tradeSent = {}; S._tgSent = {}; S._gotOpenTick = {}; S._form = null;
      S.cal = {}; S._calNext = {}; S._calBusy = false; S._calWhy = ''; S._calWhyKey = ''; S._calErr = null;
      S.mgStep = 0; S._consLoss = 0; S._liveN = 0; S._liveCost = 0; S._liveAt = 0; S._liveRenderAt = 0;
      _ctxCache = { sig: '', D: null };
      if (hard === true) { S.ticks = {}; S.hist = {}; S.needSort = {}; S._lv = {}; S.last = null; S._trades = []; S.firstSig = null; S._busyUntil = 0; S._busyTrade = null; S._execN = 0; S.active = null; S.pairSrc = '-'; S._pairDom = null; }
      S._lastRefreshMs = Date.now(); S._nextRefreshMs = S._lastRefreshMs + S.refreshEverySec * 1000;
      const w = document.getElementById('qx-sig2'); if (w) { w._k = ''; w._nat = 0; }
      try { readPairDom(true); } catch (_) {}
      if (S.active || S.lock) { run(false, 'restart'); setTimeout(() => { try { calibrate('restart'); } catch (_) {} }, 600); }
      try { sig2Sub(); } catch (_) {}
      try { updateMon(true); updatePerf(true); } catch (_) {}
      try { if (S.last) render(); } catch (_) {}
      try { sig2Place(); fitPanel(); } catch (_) {}
      console.log('%c[qxSig] RESTART ' + (hard === true ? 'TOTAL' : 'de l\'analyse') + ' effectué à ' + fmtQx(srvNowMs(), true), 'font-weight:bold;color:#00f0ff');
    } catch (e) { console.warn('[qxSig] restart :', e); }
  };
  S.sig2Alpha = 0;
  S.setSig2Opacity = x => { const a = Math.max(0, Math.min(1, Number(x))); S.sig2Alpha = isNaN(a) ? 0 : a; const i = document.getElementById('qx-sig2-in'); if (i) i.style.setProperty('--qs-a', String(S.sig2Alpha)); console.log('[qxSig] opacité du panneau SIGNAUX =', Math.round(S.sig2Alpha * 100) + ' %', '(transparence', Math.round((1 - S.sig2Alpha) * 100) + ' %)'); };
  const onBoxClick = ev => {
    if (suppressNextClick) {
      suppressNextClick = false;
      ev.stopPropagation();
      return;
    }
    const btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!btn) return;
    if (btn.getAttribute('data-qx-showall')) { ev.stopPropagation(); S.showAll(); return; }
    if (btn.getAttribute('data-qx-sig2')) { ev.stopPropagation(); S.sig2(); return; }
    const hideAttr = btn.getAttribute('data-qx-hide');
    if (hideAttr) { ev.stopPropagation(); S.hide(hideAttr); return; }
    if (btn.getAttribute('data-qx-spkv')) { ev.stopPropagation(); S.spikeVoice = !S.spikeVoice; console.log('[qxSig] voix des mouvements de prix =', S.spikeVoice ? 'ON' : 'OFF'); updateView(); return; }
    if (btn.getAttribute('data-qx-collapse')) {
      ev.stopPropagation();
      setCollapsed(!S.collapsed);
      return;
    }
    if (btn.getAttribute('data-qx-alpha')) {
      ev.stopPropagation();
      cycleOpacity();
      return;
    }
    const tfAttr = btn.getAttribute('data-qx-tf');
    if (tfAttr) {
      ev.stopPropagation();
      if (tfAttr === 'auto') S.autoTF();
      else S.setTF(Number(tfAttr));
      return;
    }
    const expAttr = btn.getAttribute('data-qx-exp');
    if (expAttr) {
      ev.stopPropagation();
      S.setExp(expAttr);
      return;
    }
    if (btn.getAttribute('data-qx-first')) { ev.stopPropagation(); S.firstPanel(!S.firstOpen); return; }
    if (btn.getAttribute('data-qx-expsync')) {
      ev.stopPropagation();
      S.setExpSync(!S.expSync);
      return;
    }
    if (btn.getAttribute('data-qx-shot')) {
      ev.stopPropagation();
      S.shotToggle(!S.shotEnabled);
      if (S.shotEnabled) S.shotTest('CALL');          // tir d'essai (débloque aussi l'audio sur Android)
      return;
    }
    if (btn.getAttribute('data-qx-voice')) {
      ev.stopPropagation();
      S.voiceToggle(!S.voiceEnabled);
      return;
    }
    if (btn.getAttribute('data-qx-autotrade')) {
      ev.stopPropagation();
      S.setAutoTrade(!S.autoTrade);
      return;
    }
    // MODIF 6 : bouton FORME
    if (btn.getAttribute('data-qx-shape')) { ev.stopPropagation(); S.toggleShape(); return; }
    if (btn.getAttribute('data-qx-theme')) {
      ev.stopPropagation();
      S.toggleTheme();
      return;
    }
    if (btn.getAttribute('data-qx-mg')) {
      ev.stopPropagation();
      S.setMartingale(!S.martingale);
      return;
    }
    if (btn.getAttribute('data-qx-refresh')) {
      ev.stopPropagation();
      S.setRefresh(S.refreshEverySec, !S.autoRefresh);
      return;
    }
    if (btn.getAttribute('data-qx-stratpanel')) {
      ev.stopPropagation();
      S.stratPanelOpen = !S.stratPanelOpen;
      updateCtrl();
      fitPanel();
      return;
    }
    if (btn.getAttribute('data-qx-sall')) {
      ev.stopPropagation();
      S.only(null);
      return;
    }
    if (btn.getAttribute('data-qx-snone')) {
      ev.stopPropagation();
      S.only([]);
      return;
    }
    if (btn.getAttribute('data-qx-sapply')) {
      ev.stopPropagation();
      const inp = document.getElementById('qx-strat-input');
      S.setManualStrats(inp ? inp.value : '');
      return;
    }
    const sidAttr = btn.getAttribute('data-qx-sid');
    if (sidAttr) {
      ev.stopPropagation();
      S.toggleStrat(Number(sidAttr));
      return;
    }
  };
  box.addEventListener('click', onBoxClick);
  box.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'qx-strat-input') {
      ev.preventDefault();
      ev.stopPropagation();
      S.setManualStrats(ev.target.value);
    }
  });

  // ================================================================ SURVEILLANCE INTELLIGENTE DES PRIX
  Object.assign(S, { priceWatch: true, spikeK: 3.2, spikeVoice: false, _mon: null, _monAt: 0, _spikeAt: 0 });
  function analyzePrice() {
    const a = S.lock || S.active; if (!a || !S.ticks[a]) return null;
    const arr = getTicks(a), n = arr.length; if (n < 6) return null;
    const nowS = srvNowMs() / 1000, p = arr[n - 1][1], age = nowS - arr[n - 1][0];
    if (age > 30) return { asset: a, price: p, stale: true, age };
    const seg = [];
    for (let j = n - 1; j >= 0 && arr[j][0] >= nowS - 300; j--) seg.push(arr[j]);
    seg.reverse();
    if (seg.length < 12) return { asset: a, price: p, warm: true, n: seg.length };
    const absd = xs => { let s = 0; for (let k = 1; k < xs.length; k++) s += Math.abs(xs[k][1] - xs[k - 1][1]); return xs.length > 1 ? s / (xs.length - 1) : 0; };
    const s60 = seg.filter(x => x[0] >= nowS - 60), s5 = seg.filter(x => x[0] >= nowS - 5), old = seg.filter(x => x[0] < nowS - 5);
    const v300 = absd(seg), v60 = absd(s60), ratio = v300 > 0 ? v60 / v300 : 1;
    const state = ratio > 2.2 ? 'VOLATIL' : ratio > 1.3 ? 'ACTIF' : ratio < 0.6 ? 'CALME' : 'NORMAL';
    let hi = -Infinity, lo = Infinity; for (const x of s60) { if (x[1] > hi) hi = x[1]; if (x[1] < lo) lo = x[1]; }
    const net = s60.length > 1 ? p - s60[0][1] : 0;
    const z = v60 > 0 && s60.length > 3 ? net / (v60 * Math.sqrt(s60.length)) : 0;
    const trend = z > 1.2 ? 'HAUSSE' : z < -1.2 ? 'BAISSE' : 'LATÉRAL';
    const pos = hi > lo ? (p - lo) / (hi - lo) : 0.5;
    let ohi = -Infinity, olo = Infinity; for (const x of old) { if (x[1] > ohi) ohi = x[1]; if (x[1] < olo) olo = x[1]; }
    const brk = old.length > 10 ? (p > ohi ? 'HAUSSE' : p < olo ? 'BAISSE' : null) : null;
    const m5 = s5.length > 1 ? p - s5[0][1] : 0, exp5 = v300 * Math.sqrt(Math.max(1, seg.length / 60));
    const spike = seg.length >= 30 && exp5 > 0 && Math.abs(m5) > S.spikeK * exp5 ? (m5 > 0 ? 'HAUSSE' : 'BAISSE') : null;
    return { asset: a, price: p, state, trend, z, pos, hi, lo, brk, spike, ratio };
  }
  const stCol = s => s === 'VOLATIL' ? '#f87171' : s === 'ACTIF' ? '#fbbf24' : s === 'CALME' ? '#38bdf8' : '#94a3b8';
  function updateMon(force) {
    const now = Date.now();
    if (!force && now - S._monAt < 240) return;
    S._monAt = now;
    const m = S.priceWatch ? analyzePrice() : null; S._mon = m;
    if (m && m.spike && now - S._spikeAt > 30000) {
      S._spikeAt = now;
      console.log('%c[qxSig] SURVEILLANCE : mouvement brusque ' + m.spike + ' sur ' + m.asset + ' @ ' + m.price, 'font-weight:bold;color:#f87171');
      if (S.spikeVoice) speakAlert('Mouvement brusque ' + (m.spike === 'HAUSSE' ? 'haussier' : 'baissier') + ' sur ' + formatSpokenAsset(m.asset), false);
    }
    // lecture de la mise de base tant qu'aucune martingale n'est en cours
    if (S.martingale && S.baseStake == null && S.mgStep === 0 && now - S._peekAt > 2000) {
      S._peekAt = now;
      try { const e = findStakeInput(); const v = e ? parseNum(e.value) : null; if (v != null && v > 0 && v !== S._lastSetStake) S._baseAuto = v; } catch (_) {}
    }
    const el = document.getElementById('qx-mon'); if (!el || S.collapsed) return;
    let h = '<div class="qx-mon-h"><span>◎ SURVEILLANCE PRIX</span>';
    if (!S.priceWatch) h += '<span style="color:#64748b">OFF</span></div>';
    else if (!m) h += '<span style="color:#64748b">EN ATTENTE DU FLUX…</span></div>';
    else if (m.stale) h += `<span style="color:#f87171">FLUX FIGÉ · ${Math.round(m.age)}s</span></div><div>${m.asset} · <b>${m.price}</b></div>`;
    else if (m.warm) h += `<span style="color:#fbbf24">CALIBRAGE ${m.n}/12</span></div><div>${m.asset} · <b>${m.price}</b></div>`;
    else {
      const up = m.trend === 'HAUSSE', dn = m.trend === 'BAISSE', tc = up ? '#34d399' : dn ? '#f87171' : '#94a3b8';
      h += `<span style="color:${stCol(m.state)}"><b>${m.state}</b></span></div>`;
      h += `<div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap"><span>${m.asset} · <b style="color:#fff;font-size:12px">${m.price}</b> <b style="color:${tc}">${up ? '▲' : dn ? '▼' : '◆'} ${m.trend}</b></span><span style="color:#94a3b8">60s : ${m.lo} → ${m.hi}</span></div>`;
      h += `<div class="qx-bar"><i style="left:${Math.round(Math.min(1, Math.max(0, m.pos)) * 100)}%"></i></div>`;
      const al = [];
      if (m.spike) al.push(`<span class="qx-alert" style="color:#f87171">⚡ MOUVEMENT BRUSQUE ${m.spike}</span>`);
      if (m.brk) al.push(`<span class="qx-alert" style="color:#fbbf24">⛶ CASSURE ${m.brk} 5 MIN</span>`);
      if (al.length) h += `<div>${al.join(' · ')}</div>`;
    }
    const ms = srvNowMs();
    const trs = S._trades.filter(t => t.status === 'open').concat(S._trades.filter(t => t.status !== 'open').slice(0, 2)).slice(0, 4);
    if (trs.length) {
      h += '<div class="qx-mon-trades">' + trs.map(t => {
        const open = t.status === 'open';
        const cur = m && !m.stale && !m.warm && m.asset === t.asset ? m.price : (S.last && S.last.asset === t.asset ? S.last.price : null);
        let right;
        if (open) {
          const rem = Math.max(0, Math.ceil((t.expiresAtMs - ms) / 1000));
          let st = '';
          if (cur != null) { const d = cur - t.entryPrice, w = t.direction === 'CALL' ? d > 0 : d < 0; st = d === 0 ? '<span style="color:#94a3b8">ÉGAL</span> ' : w ? '<span style="color:#34d399">EN GAIN</span> ' : '<span style="color:#f87171">EN PERTE</span> '; }
          right = st + `<b style="color:#38bdf8">${pad2(Math.floor(rem / 60))}:${pad2(rem % 60)}</b>`;
        } else {
          right = `<b style="color:${t.status === 'win' ? '#34d399' : t.status === 'loss' ? '#f87171' : '#94a3b8'}">${t.status.toUpperCase()}</b>`;
        }
        const stk = t.stake != null ? ` · mise ${fmtStake(t.stake)}${t.step ? ' (x' + Math.pow(S.mgFactor, t.step) + ')' : ''}` : '';
        return `<div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap"><span><b style="color:${ct(t.direction)}">${t.direction}</b> ${t.asset} [${t.period}] @ ${t.entryPrice} <span style="color:#94a3b8">${fmtQx(t.entryTimeMs)}→${fmtQx(t.expiresAtMs)}</span>${stk}${(!t.clicked && S.autoTrade && t.source === 'auto') ? ' <span style="color:#fbbf24">(non passé)</span>' : ''}</span>${right}</div>`;
      }).join('') + '</div>';
    }
    if (S.martingale) {
      const b = baseStake(), nx = nextStake();
      h += `<div class="qx-mon-mg">MISE x${S.mgFactor} : base <b>${b == null ? '?' : fmtStake(b)}</b> → prochaine <b style="color:${S.mgStep ? '#fbbf24' : '#34d399'}">${nx == null ? '?' : fmtStake(nx)}</b> · étape ${S.mgStep}/${S.mgMax} · EXEC:${S.autoTrade ? 'ON' : 'OFF'}</div>`;
    }
    if (S.expSync) {
      const x = S._expState;
      const st = !x ? '<span style="color:#94a3b8">en attente</span>' : x.ok ? '<b style="color:#34d399">✓ ' + escHtml(x.terminal || x.period) + '</b>' : '<b style="color:#f87171">✗ ' + escHtml(String(x.info || '').slice(0, 70)) + '</b>';
      h += `<div class="qx-mon-mg">PÉRIODE ALERTE <b>${x ? x.period : (fixedExpPeriod() || 'auto')}</b> → TERMINAL ${st}</div>`;
    }
    if (el._h !== h) { el._h = h; el.innerHTML = h; }
  }

  // ================================================================ ANALYSE DE PERFORMANCE & SITES MARCHÉS / DEVISES
  const MARKET_SITES = [
    { name: 'Investing Cal.', url: 'https://fr.investing.com/economic-calendar/', tip: 'Calendrier économique & annonces devises en temps réel' },
    { name: 'ForexFactory', url: 'https://www.forexfactory.com/calendar', tip: 'Impact news USD/EUR/GBP/JPY (dossiers rouges/oranges)' },
    { name: 'FXStreet', url: 'https://www.fxstreet.fr/calendrier-economique', tip: 'Actualités devises, banques centrales & analyses FX' },
    { name: 'TradingView', url: 'https://fr.tradingview.com/markets/currencies/', tip: 'Graphiques multi-timeframes & force des devises' },
    { name: 'DailyFX', url: 'https://www.dailyfx.com/francais', tip: 'Analyses techniques & sentiment des marchés devises' }
  ];

  function getMarketSessions() {
    const d = new Date(srvNowMs());
    const uh = d.getUTCHours() + d.getUTCMinutes() / 60;
    const active = [];
    if (uh >= 22 || uh < 7) active.push('SYDNEY');
    if (uh >= 0 && uh < 9) active.push('TOKYO');
    if (uh >= 7 && uh < 16) active.push('LONDRES');
    if (uh >= 12 && uh < 21) active.push('NEW YORK');
    const overlap = (uh >= 12 && uh < 16) ? ' · 🔥 CHEVAUCHEMENT LDN/NY (FORTE LIQUIDITÉ)' : (uh >= 7 && uh < 9) ? ' · ⚡ OUVERTURE LONDRES' : '';
    const isWeekend = d.getUTCDay() === 0 || d.getUTCDay() === 6;
    return {
      label: isWeekend ? 'MARCHÉ OTC (WEEK-END)' : (active.length ? active.join(' + ') : 'TRANSITION') + overlap,
      highLiq: !isWeekend && (uh >= 7 && uh < 20)
    };
  }

  function computePerformanceStats() {
    const closed = S._trades.filter(t => t.status === 'win' || t.status === 'loss' || t.status === 'tie');
    const wins = closed.filter(t => t.status === 'win').length;
    const losses = closed.filter(t => t.status === 'loss').length;
    const ties = closed.filter(t => t.status === 'tie').length;
    const decided = wins + losses;
    const wr = decided > 0 ? Math.round((wins / decided) * 100) : null;
    const stratScore = {};
    for (const t of closed) {
      if (!Array.isArray(t.strats)) continue;
      for (const id of t.strats) {
        if (!stratScore[id]) stratScore[id] = { w: 0, l: 0 };
        if (t.status === 'win') stratScore[id].w++;
        else if (t.status === 'loss') stratScore[id].l++;
      }
    }
    const ranked = Object.keys(stratScore).map(Number).map(id => {
      const s = stratScore[id], tot = s.w + s.l;
      return { id, w: s.w, l: s.l, tot, rate: tot ? Math.round((s.w / tot) * 100) : 0 };
    }).sort((a, b) => (b.rate - a.rate) || (b.w - a.w));

    const ind = (S.last && !S.last.wait && S.last.prov && S.last.prov.ind) ? S.last.prov.ind : null;
    const m = S._mon;
    let advice = 'Observer la synchronisation indicateurs/stratégies avant entrée.';
    if (decided >= 3 && wr < 50) {
      advice = 'Winrate < 50% : filtrez avec ADX ≥ 20, augmentez minVotes ou désactivez les stratégies en perte.';
    } else if (m && m.state === 'VOLATIL') {
      advice = 'Volatilité élevée : privilégiez EXP 30s/1m ou attendez stabilisation post-annonce.';
    } else if (ind && ind.regime === 'RANGE / PLAT') {
      advice = 'Marché en range (ADX faible) : privilégiez S9, S10, S13, S36, S43 (oscillateurs).';
    } else if (ind && ind.regime === 'TENDANCE FORTE') {
      advice = 'Tendance forte détectée : privilégiez S6, S22, S41, S44, S45, S46 (suivi tendance).';
    }
    return { wins, losses, ties, decided, wr, ranked, ind, advice };
  }

  let _perfAt = 0;
  function updatePerf(force) {
    const now = Date.now();
    if (!force && now - _perfAt < 900) return;
    _perfAt = now;
    const el = document.getElementById('qx-perf');
    if (!el || S.collapsed || S.hidden.perf) return;
    const st = computePerformanceStats();
    const sess = getMarketSessions();
    const wrCol = st.wr == null ? '#94a3b8' : st.wr >= 65 ? '#34d399' : st.wr >= 50 ? '#fbbf24' : '#f87171';
    const indLine = st.ind
      ? `<span>IND SYNC: <b style="color:${st.ind.score > 0 ? '#34d399' : st.ind.score < 0 ? '#f87171' : '#94a3b8'}">${st.ind.score > 0 ? '+' + st.ind.score : st.ind.score}/4</b> · RSI <b>${st.ind.rsi}</b> · ADX <b>${st.ind.adx}</b> (${st.ind.regime})</span>`
      : `<span>IND SYNC: calibrage en cours…</span>`;
    const topStrats = st.ranked.slice(0, 3).map(x => `<span style="color:${x.rate >= 60 ? '#34d399' : '#fbbf24'}">S${x.id}(${x.w}W/${x.l}L ${x.rate}%)</span>`).join(' ');
    // ---- v7.2.1 : portefeuille des 8 bots (S47-S54) : état actuel, résultats réels (démo) et fiabilité du calibrage
    const BOTS = [[47, 'MOMENTUM'], [48, 'MEAN REV.'], [49, 'BREAKOUT'], [50, 'SCALPING'], [51, 'SWING'], [52, 'ARBITRAGE'], [53, 'NEWS'], [54, 'OPT. FLOW']];
    const _ck = (S.lock || S.active) + '|' + S.TF, _cal = S.cal && S.cal[_ck], _stt = (S.last && S.last.prov && S.last.prov.state) || {};
    const botRows = BOTS.map(([id, nm]) => {
      const r = st.ranked.find(x => x.id === id), q = _cal && _cal.res[id], mut = _cal && _cal.muted.includes(id);
      const sv = _stt[id] || 0, dot = sv === 1 ? '<span style="color:#34d399">▲</span>' : sv === -1 ? '<span style="color:#f87171">▼</span>' : '<span style="color:#64748b">•</span>';
      const on = !S._only || S._only.includes(id);
      const live = r ? '<span style="color:' + (r.rate >= 55 ? '#34d399' : '#fbbf24') + '">' + r.w + 'W/' + r.l + 'L</span>' : '<span style="color:#64748b">--</span>';
      const bt = q && q.n ? Math.round(q.wr * 100) + '% <span style="color:#64748b">(' + q.n + ')</span>' : '<span style="color:#64748b">--</span>';
      return '<tr style="' + (mut || !on ? 'opacity:.45' : '') + '"><td>' + dot + ' <span style="color:#6ee7b7">S' + id + '</span> ' + nm + '</td><td>' + live + '</td><td>' + bt + '</td><td>' + (!on ? 'OFF' : mut ? 'COUPÉE' : 'ACTIVE') + '</td></tr>';
    }).join('');
    const botsHtml = '<table class="qx-cia-table"><tr><th>Bot</th><th>Démo</th><th>Backtest</th><th>État</th></tr>' + botRows + '</table>';
    const _rg = riskGauge(), _rgc = _rg == null ? '#94a3b8' : _rg < 40 ? '#34d399' : _rg < 70 ? '#fbbf24' : '#f87171';
    const gaugeHtml = '<div style="margin-top:3px;display:flex;align-items:center;gap:6px"><span style="color:#38bdf8;font-size:9.5px;letter-spacing:0.6px;white-space:nowrap">JAUGE DE RISQUE</span><div style="flex:1;height:7px;border-radius:4px;background:linear-gradient(90deg,#34d399,#fbbf24 55%,#f87171);position:relative"><i style="position:absolute;top:-3px;left:' + (_rg == null ? 0 : _rg) + '%;width:3px;height:13px;background:#fff;box-shadow:0 0 6px #fff;transform:translateX(-50%)"></i></div><b style="color:' + _rgc + '">' + (_rg == null ? '--' : _rg + '%') + '</b></div>';
    const linksHtml = MARKET_SITES.map(s => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" title="${escHtml(s.tip)}" class="qx-cia-btn" style="text-decoration:none;display:inline-block;padding:1px 5px;border:1px solid rgba(56,189,248,0.45);background:rgba(15,23,42,0.8);color:#7dd3fc;border-radius:2px;font-size:9px">🌐 ${escHtml(s.name)}</a>`).join('');

    const h = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;color:#38bdf8;font-size:9.5px;letter-spacing:0.6px;text-transform:uppercase">
        <span>📊 ANALYSE PERFORMANCE & MARCHÉS</span>
        <span>WINRATE: <b style="color:${wrCol}">${st.wr == null ? '--' : st.wr + '%'}</b> (${st.wins}W/${st.losses}L${st.ties ? '/' + st.ties + 'E' : ''})</span>
      </div>
      <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;color:#cbd5e1;margin-top:2px">
        ${indLine}
        <span style="color:${sess.highLiq ? '#6ee7b7' : '#fbbf24'}">🕒 ${sess.label}</span>
      </div>
      ${topStrats ? `<div style="margin-top:2px;color:#94a3b8">TOP STRATÉGIES : ${topStrats}</div>` : ''}
      ${gaugeHtml}
      <div style="margin-top:4px;color:#38bdf8;font-size:9.5px;letter-spacing:0.6px">🤖 PORTFOLIO DES BOTS</div>${botsHtml}
      <div style="margin-top:2px;color:#e2e8f0;font-style:italic">💡 ${escHtml(st.advice)}</div>
      <div style="display:flex;align-items:center;gap:3px;flex-wrap:wrap;margin-top:4px;padding-top:3px;border-top:1px dashed rgba(56,189,248,0.25)">
        <span style="color:#6ee7b7;font-weight:bold;font-size:9px">MARCHÉS/FX:</span>${linksHtml}
      </div>
    `;
    if (el._h !== h) { el._h = h; el.innerHTML = h; }
  }

  function updateHeader() {
    const a = S.lock || S.active, h = document.getElementById('qx-h'); if (!h) return;
    const remSec = Math.max(0, Math.ceil(S.TF - ((srvNowMs() / 1000) % S.TF)));
    const fm = x => x >= 3600 ? Math.floor(x / 3600) + 'h' + String(Math.floor(x % 3600 / 60)).padStart(2, '0') : String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
    const syncLbl = (S._qxClockOK ? 'SYNC QUOTEX' : S._srvSynced ? 'SYNC FLUX' : 'HORLOGE LOCALE') + (S._srvSynced ? ` Δ${S._srvOffsetMs >= 0 ? '+' : ''}${S._srvOffsetMs}ms` : '');
    const rf = S.autoRefresh ? ` | SCAN:${Math.max(0, Math.ceil((S._nextRefreshMs - Date.now()) / 1000))}s` : '';
    const tfl = S.TF >= 60 ? S.TF / 60 + 'm' : S.TF + 's';
    const fo = S._form, lvOk = S.liveOn && fo && a && fo.k.indexOf(a + '|' + S.TF + '|') === 0, lvCol = lvOk && fo.c >= fo.o ? '#34d399' : '#f87171';
    const lv = lvOk ? ` | <span style="color:${lvCol}">LIVE ${fo.c >= fo.o ? '▲' : '▼'} corps ${fo.h > fo.l ? Math.round(Math.abs(fo.c - fo.o) / (fo.h - fo.l) * 100) : 0}% · ${fo.n}t</span>` : '';
    h.innerHTML = a
      ? `CIBLE: <b style="color:#fff">${a}</b> | TF:${tfl}${S.tfAuto ? '(A)' : '(M)'} | T-00: <b style="color:#fbbf24">${fm(remSec)}</b>${lv} <span style="color:#6ee7b7">[${syncLbl}]</span>${rf}`
      : `TF:${tfl}${S.tfAuto ? '(AUTO)' : '(MAN)'} — EN ATTENTE DE FLUX WEBSOCKET…${rf}`;
    updateMon();
    updatePerf();
    if (a && S.last && !S.last.wait) { if (settleTrades(a, S.last.price)) { updatePerf(true); render(); } }
  }

  function render() {
    updateCtrl();
    updateHeader();
    const r = S.last, b = document.getElementById('qx-b'); if (!r || !b) return;
    if (r.wait) {
      b.innerHTML = `<div style="color:#fbbf24;background:rgba(251,191,36,0.08);border:1px solid rgba(251,191,36,0.3);padding:5px 7px;border-radius:3px;font-size:10.5px">⚠ ACQUISITION DONNÉES : TF ${r.TF}s · ${r.n}/3 bougies (déclenchement 00 pile imminent)</div>`;
      fitPanel();
      return;
    }
    const cc = consensus(r.conf.sig), cp = consensus(r.prov.sig);
    const bull = Object.values(r.conf.state).filter(x => x === 1).length, bear = Object.values(r.conf.state).filter(x => x === -1).length;
    const expVal = cc.v !== 'aucun' ? cc.exp : cp.v !== 'aucun' ? cp.exp : tradePeriod(r.conf.sig, 'aucun');

    let h = `<div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:10px;color:#94a3b8;margin-bottom:4px">
      <span>HORODATAGE: <b style="color:#e2e8f0">${fmtMs(r.time)}</b>${r.onOpen ? ' <span style="color:#34d399">[00 PILE]</span>' : ''}</span>
      <span>PRIX: <b style="color:#ffffff">${r.price}</b> (${r.n}b)</span>
    </div>`;

    h += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px">
      <div class="qx-card3d" style="background:rgba(0,0,0,0.45);border:1px solid ${cc.v === 'CALL' ? 'rgba(52,211,153,0.55)' : cc.v === 'PUT' ? 'rgba(210,16,52,0.65)' : 'rgba(148,163,184,0.2)'};padding:4px 7px;border-radius:3px">
        <div style="font-size:9px;color:#94a3b8;letter-spacing:0.6px">ORDRE CONFIRMÉ (00)</div>
        <div style="font-size:14px;font-weight:bold;color:${ct(cc.v)}">${cc.v.toUpperCase()} <span style="font-size:10.5px;font-weight:normal;color:#cbd5e1">(${cc.b}↑ ${cc.s}↓)</span></div>
      </div>
      <div class="qx-card3d" style="background:rgba(0,0,0,0.45);border:1px solid rgba(16,185,129,0.22);padding:4px 7px;border-radius:3px">
        <div style="font-size:9px;color:#94a3b8;letter-spacing:0.6px">RADAR PROVISOIRE</div>
        <div style="font-size:12px;font-weight:bold;color:${ct(cp.v)}">${cp.v.toUpperCase()} <span style="font-size:10px;color:#38bdf8">[EXP ${expVal}]</span></div>
      </div>
    </div>`;


    try {
      const a0 = S.lock || S.active, all0 = a0 ? candlesFor(a0, S.TF).slice(-S.MAXC) : [], co = Math.floor((srvNowMs() / 1000) / S.TF) * S.TF, cl0 = all0.length && all0[all0.length - 1].t >= co ? all0.slice(0, -1) : all0, fl = flowOf(a0, cl0);
      if (fl && fl.ok) {
        const bt = flowBacktest(a0, cl0), pB = fl.pctB, pS = fl.pctS, who = fl.dir === 1 ? 'ACHETEURS' : fl.dir === -1 ? 'VENDEURS' : 'ÉQUILIBRE';
        const bars = fl.bars.slice(-12).map(b => `<span title="${b.pctB} % acheteurs" style="display:inline-block;width:6px;margin-right:1px;height:${Math.max(3, Math.round(b.pctB * 0.2))}px;background:${b.pctB >= 50 ? '#34d399' : '#f87171'};opacity:${b.src === 'ticks' ? 1 : 0.55}"></span>`).join('');
        h += `<div class="qx-card3d" style="background:rgba(0,0,0,0.45);border:1px solid rgba(56,189,248,0.3);padding:4px 7px;border-radius:3px;margin-bottom:5px">
          <div style="display:flex;justify-content:space-between;font-size:9px;color:#94a3b8;letter-spacing:0.6px"><span>FLUX ACHETEURS / VENDEURS (${fl.N} bougies)</span><span style="color:${fl.dir === 1 ? '#34d399' : fl.dir === -1 ? '#f87171' : '#94a3b8'}">${who}</span></div>
          <div style="display:flex;height:9px;margin:3px 0;border-radius:2px;overflow:hidden"><div style="width:${pB}%;background:#34d399"></div><div style="width:${pS}%;background:#f87171"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:bold"><span style="color:#34d399">ACHETEURS ${pB}% <span style="font-weight:normal;font-size:9.5px">(${fl.nbBuy}↑)</span></span><span style="color:#f87171"><span style="font-weight:normal;font-size:9.5px">(${fl.nbSell}↓)</span> VENDEURS ${pS}%</span></div>
          ${fl.cur ? `<div style="font-size:9.5px;color:#cbd5e1;margin-top:2px">BOUGIE EN COURS : A ${fl.cur.pctB}% · V ${fl.cur.pctS}% <span style="color:#64748b">(${fl.cur.ticks} ticks)</span></div>` : ''}
          <div style="display:flex;align-items:flex-end;gap:0;height:22px;margin-top:3px">${bars}</div>
          <div style="font-size:9px;color:#64748b;margin-top:2px">estimation à partir des ticks (${fl.srcTicks}/${fl.N} bougies) et de la forme des bougies${fl.div ? ' · <span style="color:#fbbf24">divergence ' + (fl.div === 1 ? 'haussière' : 'baissière') + '</span>' : ''}${bt ? ' · contrôle historique : ' + Math.round(bt.wr * 100) + '% (' + bt.n + ' cas)' : ''}</div>
        </div>`;
      }
    } catch (_) {}
    const tgStat = !S.tgEnabled ? 'OFF' : (S.tgToken && S.tgChatId) ? 'ACTIF' : S.tgProxyUrl ? 'RELAIS' : 'NON CONFIG.';
    const activeStratCount = S._only ? S._only.length : IDS.length;
    h += `<div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:10px;color:#a7f3d0;background:rgba(0,98,51,0.18);padding:2px 6px;border-radius:2px;margin-bottom:4px">
      <span>CAPTEURS: <b>${r.ready}/${IDS.length}</b> · ACTIVES: <b>${activeStratCount}</b> (${bull}▲ / ${bear}▼)</span>
      <span>TIR:${S.shotEnabled ? 'ON' : 'OFF'} · TG: <b>${tgStat}</b></span>
    </div>`;
    updatePerf(true);

    const ids = IDS.filter(id => (r.conf.sig[id] || r.prov.sig[id]));
    h += ids.length
      ? '<table class="qx-cia-table"><tr><th>Vecteur / Stratégie</th><th>Exp</th><th>Conf</th><th>Prov</th></tr>' + ids.map(id => `<tr><td style="color:#e2e8f0"><span style="color:#6ee7b7">S${id}</span> ${STR[id][0]}</td><td style="color:#38bdf8">${stratExp(id)}</td><td>${vt(r.conf.sig[id] || 0)}</td><td>${vt(r.prov.sig[id] || 0)}</td></tr>`).join('') + '</table>'
      : '<div style="color:#64748b;font-size:10.5px;text-align:center;padding:4px 0;letter-spacing:0.5px">— AUCUNE ANOMALIE / SIGNAL DÉTECTÉ —</div>';
    b.innerHTML = h;
    fitPanel();
  }

  S.addTick = addTick; S.addHist = addHist; S.candlesFor = candlesFor; S.run = run; S.STR = STR; S.evalAll = evalAll; S.build = build;
  S.center = () => positionBox(true);
  // MODIF 7 : thèmes (+ alien, spider) et formes du panneau
  S.setTheme = m => {
    S.theme = (['cia', 'fire', 'dz', 'sniper', 'k4', 'alien', 'spider', 'algo'].includes(m)) ? m : 'sniper';
    applyTheme();
    console.log('[qxSig] style =', themeLabel());
    render();
  };
  S.toggleTheme = () => {
    const cycle = ['algo', 'sniper', 'k4', 'alien', 'spider', 'dz', 'fire', 'cia'];
    S.setTheme(cycle[(cycle.indexOf(S.theme) + 1) % cycle.length]);
  };
  S.setShape = sh => {
    S.shape = (sh === 'auto' || SHAPES.includes(sh)) ? sh : 'auto';
    applyTheme();
    positionBox(false); fitPanel();
    console.log('[qxSig] forme du panneau =', S.shape, '→', curShape());
  };
  S.toggleShape = () => {
    const cycle = ['auto'].concat(SHAPES);
    S.setShape(cycle[(cycle.indexOf(S.shape) + 1) % cycle.length]);
  };
  S.setAnim = on => { S.anim = !!on; applyTheme(); console.log('[qxSig] animations du thème =', S.anim ? 'ON' : 'OFF'); };
  S.setLayout = m => { S.layout = ['phone', 'tablet', 'desktop'].includes(m) ? m : 'auto'; S._manualPos = false; positionBox(true); fitPanel(); console.log('[qxSig] mise en page =', S.layout, '→', S._mode); };
  S.toggleCollapse = on => setCollapsed(typeof on === 'boolean' ? on : !S.collapsed);
  S.cycleOpacity = cycleOpacity;
  S.voiceToggle = on => { S.voiceEnabled = !!on; console.log('[qxSig] Alerte vocale', S.voiceEnabled ? 'activée' : 'désactivée'); render(); };
  S.voiceTest = () => speakAlert('Bienvenue trader. Unité sniper D Z opérationnelle.', true);
  // ---- TIR DE SNIPER
  S.shotToggle = on => { S.shotEnabled = !!on; console.log('[qxSig] tir de sniper', S.shotEnabled ? 'activé' : 'désactivé'); render(); };
  S.shotTest = dir => { const had = S.shotEnabled; S.shotEnabled = true; fireSniper(dir === 'PUT' ? 'PUT' : 'CALL'); S.shotEnabled = had; };
  S.setShotVolume = v => { S.shotVolume = Math.min(1, Math.max(0, Number(v) || 0.9)); console.log('[qxSig] volume du tir =', S.shotVolume); };
  S.shotFxToggle = on => { S.shotFx = !!on; console.log('[qxSig] effet visuel de la balle =', S.shotFx ? 'ON' : 'OFF'); };
  S.setTelegram = (token, chatId) => { S.tgToken = String(token || '').trim(); S.tgChatId = String(chatId || '').trim(); S.tgEnabled = true; console.log('[qxSig] Telegram @momotrad_bot configuré'); render(); };
  S.setProxy = url => { S.tgProxyUrl = String(url || '').replace(/\/+$/, ''); console.log('[qxSig] relais Telegram =', S.tgProxyUrl); render(); };
  S.tgToggle = on => { S.tgEnabled = !!on; console.log('[qxSig] Telegram', S.tgEnabled ? 'activé' : 'désactivé'); render(); };
  S.tgTest = () => sendTelegramText('<b>🇩🇿 SNIPER -DZ // qxSig v7.16.0</b> · Test connexion @momotrad_bot réussi (déclenchement 00 pile).', { type: 'test' });
  S.setExp = m => { S.expMode = (m === '5s' || m === '15s' || m === '30s' || m === '1m' || m === '5m') ? m : 'auto'; S._expLastSynced = null; console.log('[qxSig] période transaction =', S.expMode); if (S.expSync && S.expMode !== 'auto') applyExpiry(S.expMode); render(); };
  const _setExp0 = S.setExp; S.setExp = function (m) { if (m !== '5s' && m !== '15s' && m !== '30s' && m !== '1m' && m !== '5m' && S.followTerm) { S.followTerm = false; console.log('[qxSig] période « auto » demandée : suivi du terminal désactivé (S.setFollow(true) pour le remettre)'); } return _setExp0.apply(this, arguments); };
  S.setStratExp = (id, exp) => { if (exp === '5s' || exp === '15s' || exp === '30s' || exp === '1m' || exp === '5m') S._expOverrides[id] = exp; else delete S._expOverrides[id]; render(); };
  S.setAutoTrade = on => { S.autoTrade = !!on; console.log('[qxSig] exécution auto sur Quotex =', S.autoTrade ? 'ON' : 'OFF'); render(); try { updateCtrl(); sig2Ex(); } catch (_) {} };
  S.setRefresh = (sec, on = true) => { S.refreshEverySec = Math.max(10, Number(sec) || 900); S.autoRefresh = !!on; S._nextRefreshMs = Date.now() + S.refreshEverySec * 1000; console.log('[qxSig] maj auto des stratégies =', S.autoRefresh ? 'toutes les ' + S.refreshEverySec + 's' : 'OFF'); render(); };
  S.refreshNow = () => fullRefresh('manuel');
  S.applyTrade = dir => { const a = S.lock || S.active; if (!a || !S.last) return; const d = dir === 'PUT' ? 'PUT' : 'CALL'; const p = S.last.prov ? consensus(S.last.prov.sig).exp : tradePeriod({}, d); applyConfirmedTrade(a, S.TF, { v: d, exp: p }, S.last.price, Math.floor(srvNowMs() / 1000), { manual: 1 }, true); render(); };
  S.setOpacity = a => { S.opacity = Math.min(0.96, Math.max(0.1, Number(a) || 0.78)); box.style.backgroundColor = (THEMES[S.theme] || THEMES.dz).bg(S.opacity); applyDzVars(); syncTopBarButtons(); };
  S.clickThrough = on => { S.isClickThrough = !!on; fitPanel(); };
  S.only = ids => {
    if (Array.isArray(ids)) {
      const valid = [...new Set(ids.map(Number).filter(id => IDS.includes(id)))];
      S._only = (ids.length === 0) ? [] : (valid.length === IDS.length ? null : valid);
    } else {
      S._only = null;
    }
    const a = S.lock || S.active;
    if (a) { const key = a + '|' + S.TF; delete S._proc[key]; delete S._confCache[key]; }
    console.log('[qxSig] stratégies actives :', S._only === null ? 'toutes (' + IDS.length + ')' : S._only);
    updateCtrl();
    run(false, 'filtre manuel');
    fitPanel();
  };
  S.toggleStrat = id => {
    id = Number(id);
    if (!IDS.includes(id)) return;
    const cur = S._only === null ? IDS.slice() : S._only.slice();
    const idx = cur.indexOf(id);
    if (idx >= 0) cur.splice(idx, 1); else cur.push(id);
    cur.sort((a, b) => a - b);
    S.only(cur);
  };
  S.setManualStrats = raw => {
    if (Array.isArray(raw)) { S.only(raw); return; }
    const nums = String(raw || '').match(/\d+/g);
    if (!nums || !nums.length) { S.only(null); return; }
    S.only(nums.map(Number));
  };
  S.sample = () => { console.log(S.raw); return S.raw; };
  S.setTF = s => { S.TF = s; S.tfAuto = false; lastBucket = bucketNow(); scheduleNextOpen(); updateCtrl(); updateHeader(); console.log('[qxSig] TF manuel =', s, 's (autoTF() pour revenir à la détection)'); run(false, 'TF manuel'); };
  { const _setTF0 = S.setTF; S.setTF = function (v) { const r = _setTF0.apply(this, arguments); if (S.panelMaster) { S._pmTfTry = 0; S._tfApplyAt = Date.now(); applyTerminalTF(v).then(x => console.log('%c[qxSig] PANNEAU → TERMINAL : TF ' + v + ' s : ' + x.info, 'color:#38bdf8')).catch(() => {}); } return r; }; }
  S.autoTF = () => { S.tfAuto = true; updateCtrl(); updateHeader(); detectDom(); console.log('[qxSig] détection auto du TF réactivée'); run(false, 'TF auto'); };
  S.setAsset = a => { S.lock = a || null; console.log('[qxSig] actif verrouillé :', S.lock); run(false, 'actif'); };
  S.detectButtons = () => {
    const r = scanButtons();
    console.table(['CALL', 'PUT'].map(d => ({ sens: d, trouvé: !!r[d], score: r[d] ? r[d].sc : '-', désactivé: r[d] ? r[d].dis : '-', élément: r[d] ? describeEl(r[d].el) : '-', candidats: r.all[d].length })));
    ['CALL', 'PUT'].forEach(d => { const x = r[d]; if (!x) return; const old = x.el.style.outline; x.el.style.outline = '3px solid ' + (d === 'CALL' ? '#34d399' : '#D21034'); setTimeout(() => { x.el.style.outline = old; }, 2500); });
    if (!r.CALL || !r.PUT) console.log('[qxSig] bouton manquant → utilisez __qxSig.learn("CALL") puis __qxSig.learn("PUT") (clic intercepté, aucun trade placé)');
    return r;
  };
  S.learn = dir => {
    dir = dir === 'PUT' ? 'PUT' : 'CALL';
    if (S._learnOff) S._learnOff();
    const h = ev => {
      const el = (ev.target.closest && ev.target.closest('button,[role=button],a,[class*=btn],[class*=button]')) || ev.target;
      if (el.closest && el.closest('#qx-box,#qx-sig2')) return;
      ev.preventDefault(); ev.stopImmediatePropagation(); ev.stopPropagation();
      const sel = cssPath(el);
      if (dir === 'CALL') S.callSelector = sel; else S.putSelector = sel;
      S._btnCache[dir] = { el, t: Date.now() };
      console.log(`[qxSig] bouton ${dir} appris : ${sel} → ${describeEl(el)}`);
      off();
    };
    const off = () => { document.removeEventListener('click', h, true); S._learnOff = null; };
    document.addEventListener('click', h, true); S._learnOff = off;
    console.log(`[qxSig] APPRENTISSAGE ${dir} : cliquez/touchez le bouton ${dir === 'CALL' ? 'BUY / UP' : 'SELL / DOWN'} de Quotex (clic intercepté, aucune transaction placée)`);
  };
  S.setButtons = (callSel, putSel) => { if (callSel) S.callSelector = callSel; if (putSel) S.putSelector = putSel; S._btnCache = {}; console.log('[qxSig] sélecteurs boutons :', S.callSelector, '/', S.putSelector); };
  S.testClick = dir => { const r = clickTrade(dir === 'PUT' ? 'PUT' : 'CALL'); console.log('[qxSig] testClick', dir, r); return r; };
  // ---- horloge Quotex
  S.clockInfo = () => {
    const info = { synchroQuotex: S._qxClockOK, heureQuotexLue: S._qxClockTxt || '-', heurePanneau: fmtQx(srvNowMs(), true), fuseau: tzLabel(), decalageMs: S._srvOffsetMs, ajustageMs: S.clkTrimMs, element: S._clkEl ? describeEl(S._clkEl) : '-', selecteur: S._clkEl ? cssPath(S._clkEl) : '-' };
    console.table(info); return info;
  };
  S.clockSync = on => { S.clkSync = !!on; if (!S.clkSync) { S._qxClockOK = false; S._srvOffsetMs = 0; S._srvSynced = false; } console.log('[qxSig] synchro horloge Quotex =', S.clkSync ? 'ON' : 'OFF'); };
  S.setClockSelector = sel => { S.clkSel = sel || null; S._clkEl = null; S._clkSamples = []; S._clkFindAt = 0; S._clkBad = new WeakSet(); console.log('[qxSig] sélecteur horloge =', S.clkSel || 'auto'); };
  S.clockTrim = ms => { const n = Number(ms) || 0; S._srvOffsetMs += n - S.clkTrimMs; S.clkTrimMs = n; scheduleNextOpen(); console.log('[qxSig] ajustage horloge =', n, 'ms'); };
  // ---- mise / martingale
  S.setMartingale = on => { S.martingale = !!on; if (!S.martingale) S.mgStep = 0; console.log('[qxSig] martingale x' + S.mgFactor + ' =', S.martingale ? 'ON' : 'OFF'); updateCtrl(); updateMon(true); };
  S.setBaseStake = n => { const v = Number(n); S.baseStake = v > 0 ? v : null; if (S.baseStake == null) S._baseAuto = null; S.mgStep = 0; console.log('[qxSig] mise de base =', S.baseStake == null ? 'auto (lue sur Quotex)' : S.baseStake); updateCtrl(); updateMon(true); };
  S.setMgMax = n => { S.mgMax = Math.max(1, Math.min(10, Math.floor(Number(n) || 5))); if (S.mgStep > S.mgMax) S.mgStep = 0; console.log('[qxSig] martingale : étapes max =', S.mgMax, '(mise max = base x', Math.pow(S.mgFactor, S.mgMax) + ')'); updateCtrl(); updateMon(true); };
  S.mgReset = () => { S.mgStep = 0; console.log('[qxSig] martingale remise à l\'étape 0'); updateCtrl(); updateMon(true); };
  S.setStakeSelector = sel => { S.stakeSelector = sel || null; S._stakeEl = null; console.log('[qxSig] sélecteur champ mise =', S.stakeSelector || 'auto'); };
  S.detectStake = () => {
    S._stakeEl = null; const el = findStakeInput();
    if (!el) { console.log('[qxSig] champ de mise introuvable → S.learnStake() puis cliquez dans le champ « Montant »'); return null; }
    const old = el.style.outline; el.style.outline = '3px solid #fbbf24'; setTimeout(() => { el.style.outline = old; }, 2500);
    console.log('[qxSig] champ de mise :', cssPath(el), '→ valeur', el.value); return el;
  };
  S.learnStake = () => {
    if (S._stakeLearnOff) S._stakeLearnOff();
    const h = ev => {
      const el = ev.target && ev.target.closest ? ev.target.closest('input') : null;
      if (!el || (el.closest && el.closest('#qx-box,#qx-sig2'))) return;
      S.stakeSelector = cssPath(el); S._stakeEl = el;
      console.log('[qxSig] champ de mise appris :', S.stakeSelector, '→ valeur', el.value); off();
    };
    const off = () => { document.removeEventListener('click', h, true); document.removeEventListener('focusin', h, true); S._stakeLearnOff = null; };
    document.addEventListener('click', h, true); document.addEventListener('focusin', h, true); S._stakeLearnOff = off;
    console.log('[qxSig] APPRENTISSAGE MISE : cliquez dans le champ « Montant / Investissement » de Quotex');
  };
  // ---- synchro période terminal ⇄ alerte
  S.setExpSync = on => { S.expSync = !!on; S._expLastSynced = null; console.log('[qxSig] synchro durée terminal ⇄ alerte =', S.expSync ? 'ON' : 'OFF'); updateCtrl(); updateMon(true); };
  S.setExpStrict = on => { S.expStrict = !!on; console.log('[qxSig] mode strict (pas d\'ordre si la durée du terminal ≠ alerte) =', S.expStrict ? 'ON' : 'OFF'); };
  S.syncExp = p => { p = p === '5s' ? '5s' : (p === '5m' || p === 5 || p === 300) ? '5m' : (p === '15s' || p === 15) ? '15s' : (p === '30s' || p === 30) ? '30s' : '1m'; S._expLastSynced = p; return applyExpiry(p); };
  S.setExpSelector = sel => { S.expSelector = sel || null; S._expEl = null; console.log('[qxSig] sélecteur durée terminal =', S.expSelector || 'auto'); };
  S.detectExp = () => {
    S._expEl = null; const el = findExpControl();
    if (!el) { console.log('[qxSig] contrôle de durée introuvable → S.learnExp() puis cliquez sur la case « Durée / Temps » de Quotex'); return null; }
    const old = el.style.outline; el.style.outline = '3px solid #38bdf8'; setTimeout(() => { el.style.outline = old; }, 2500);
    console.log('[qxSig] contrôle de durée :', cssPath(el), '→ lu', readExpTxt(el), '=', expSecOf(el), 's'); return el;
  };
  S.learnExp = () => {
    if (S._expLearnOff) S._expLearnOff();
    const h = ev => {
      let el = ev.target;
      if (!el || (el.closest && el.closest('#qx-box,#qx-sig2'))) return;
      for (let e = el, k = 0; e && k < 3; e = e.parentElement, k++) if (parseDur(readExpTxt(e), true) != null && readExpTxt(e).length <= 40) { el = e; break; }
      S.expSelector = cssPath(el); S._expEl = el;
      console.log('[qxSig] contrôle de durée appris :', S.expSelector, '→ lu', readExpTxt(el), '=', expSecOf(el), 's'); off();
    };
    const off = () => { document.removeEventListener('click', h, true); S._expLearnOff = null; };
    document.addEventListener('click', h, true); S._expLearnOff = off;
    console.log('[qxSig] APPRENTISSAGE DURÉE : cliquez sur la case « Durée / Temps » du terminal Quotex (celle qui affiche 00:01:00 / 1 min…)');
  };
  S.expInfo = () => {
    const el = findExpControl();
    const info = { synchro: S.expSync, strict: S.expStrict, preSync: S.expPreSync, element: el ? describeEl(el) : '-', selecteur: el ? cssPath(el) : '-', valeurLue: el ? readExpTxt(el) : '-', secondes: el ? expSecOf(el) : null, derniereSynchro: S._expState ? (S._expState.ok ? 'OK ' : 'ÉCHEC ') + S._expState.period + ' : ' + S._expState.info : '-' };
    console.table(info); return info;
  };
  // ================================================================ PAIRE AUTO : active la paire au POURCENTAGE (payout) le plus élevé — DÉMO uniquement
  Object.assign(S, { bestPay: (() => { try { return localStorage.getItem('qxsig_bp_on') !== '0'; } catch (_) { return true; } })(), bpEverySec: 120, _bpErr: '', _bpScanN: 0, bpMin: 0, bpKind: 'all', bpCol: 'auto', bpTrigSel: null, _bpTrigEl: null, _bpLearnOff: null, _bpBusy: false, _bpAt: Date.now() + 6000, _bpLast: null, _bpLearning: false, _bpLearnRowOff: null, bpRow: (() => { try { return JSON.parse(localStorage.getItem('qxsig_pairrow')) || null; } catch (_) { return null; } })() });
  const bpSleep = ms => new Promise(r => setTimeout(r, ms));
  const bpNorm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const BP_PCT = /(?<![\d.,])(\d{2,3})(?![\d.,])\s*%/, BP_PCTG = /(?<![\d.,])\d{2,3}(?![\d.,])\s*%/g;

  // ---- repérage de la paire affichée à l'écran (v7.0.5) : on cherche, en haut à gauche, un élément dont le nom correspond EXACTEMENT à un actif connu du flux
  const PAIR_ALIAS = { xauusd: ['gold'], xagusd: ['silver'], btcusd: ['bitcoin'], ethusd: ['ethereum'], ltcusd: ['litecoin'], ukbrent: ['brentoil', 'ukbrentoil'], uscrude: ['crudeoil', 'uscrudeoil', 'wti'] };
  const pairKeys = id => { const k = bpNorm(id), otc = /otc$/.test(k), base = k.replace(/otc$/, ''), o = [k]; (PAIR_ALIAS[base] || []).forEach(a => o.push(a + (otc ? 'otc' : ''))); return o; };
  const pairIs = (id, key) => !!id && !!key && pairKeys(id).includes(key);   // égalité exacte : « EUR/USD » ≠ « EUR/USD (OTC) »
  const nameEq = (tk, key) => { if (!tk || !key) return false; if (tk === key) return true; if (tk.indexOf(key) !== 0) return false; const rest = tk.slice(key.length); return rest.length <= 4 && !/otc/.test(rest); };
  S.pairAlias = (id, name) => { const b = bpNorm(id).replace(/otc$/, ''); (PAIR_ALIAS[b] = PAIR_ALIAS[b] || []).push(bpNorm(name).replace(/otc$/, '')); console.log('[qxSig] alias paire :', id, '=', name); };
  function readPairDom(force) {
    try {
      if (S._bpBusy && !force) return S._pairDom;
      const ids = Object.keys(S.ticks); if (!ids.length) return null;
      const idx = ids.map(id => ({ id, keys: pairKeys(id) })), W = innerWidth, H = innerHeight, now = Date.now(), found = [];
      document.querySelectorAll('div,span,button,a,p,b,strong,h1,h2,h3,li').forEach(el => {
        if (el.childElementCount > 4) return;
        const raw0 = el.textContent; if (!raw0 || raw0.length > 60) return;
        const raw = normTxt(raw0); if (raw.length < 3 || raw.length > 40) return;
        const tk = bpNorm(bpName(raw)); if (!tk) return;
        const hit = idx.find(x => x.keys.includes(tk)); if (!hit) return;
        if ((el.closest && el.closest('#qx-box,#qx-bp-toast')) || !isVisible(el)) return;
        const r = el.getBoundingClientRect(); if (r.top > H * 0.3 || r.left > W * 0.6 || r.bottom < 0) return;
        found.push({ id: hit.id, el, top: Math.round(r.top), left: Math.round(r.left), txt: raw });
      });
      if (!found.length) return S._pairDom;
      found.sort((a, b) => a.top - b.top || a.left - b.left);   // l'en-tête est au-dessus de la liste déroulante et du graphique
      const live = found.filter(x => S._lv[x.id] && now - S._lv[x.id].t < 10000);   // parmi les candidats, celui qui reçoit des ticks en direct
      const f = (live.length ? live : found)[0];
      S._pairDom = { id: f.id, el: f.el, txt: f.txt, at: now };
      if (S.active !== f.id) { console.log('[qxSig] PAIRE ACTIVE (lue à l\'écran) : ' + f.id + (S.active ? ' (était ' + S.active + ')' : '')); S.active = f.id; S.pairSrc = 'écran'; }
      return S._pairDom;
    } catch (_) { return S._pairDom; }
  }
  const pairTimer = setInterval(() => readPairDom(false), 1500);
  setTimeout(() => readPairDom(false), 800);
  S.pairInfo = () => {
    const now = Date.now(), rank = Object.keys(S._lv).map(id => ({ actif: id, ticksVifs: +pairDecay(S._lv[id], now).toFixed(2), dernierTick_s: Math.round((now - S._lv[id].t) / 1000) })).sort((a, b) => b.ticksVifs - a.ticksVifs);
    const d = readPairDom(true), t = bpTrigger();
    console.log('[qxSig] paire active =', S.active, '| source =', S.pairSrc, '| verrou =', S.lock || '-', '| écran =', d ? d.id + ' « ' + d.txt + ' » (' + cssPath(d.el) + ')' : '(non trouvée)');
    console.log('[qxSig] bouton de la liste des paires :', t ? describeEl(t) + ' → ' + cssPath(t) : '(introuvable → __qxSig.learnAssetBtn())');
    console.table(rank.slice(0, 10));
    return { active: S.active, source: S.pairSrc, ecran: d && d.id, bouton: t ? cssPath(t) : null, flux: rank };
  };

  // bouton qui ouvre la liste des paires (en haut à gauche du terminal : nom de la paire + %)
  function bpTrigger() {
    if (S.bpTrigSel) { try { const e = document.querySelector(S.bpTrigSel); if (e && isVisible(e)) return e; } catch (_) {} }
    if (S._bpTrigEl && isVisible(S._bpTrigEl)) return S._bpTrigEl;
    const pd = S._pairDom;
    if (pd && pd.el && pd.el.isConnected && isVisible(pd.el) && Date.now() - pd.at < 6000) {
      let e = pd.el; for (let k = 0; e.parentElement && k < 4; k++) { if (getComputedStyle(e).cursor === 'pointer') return e; e = e.parentElement; }
      return pd.el;
    }
    let best = null, bsc = 0; const W = innerWidth, H = innerHeight;
    document.querySelectorAll('div,button,span,a,li').forEach(el => {
      if ((el.closest && el.closest('#qx-box,#qx-sig2')) || !isVisible(el)) return;
      const tx = normTxt(el.innerText || el.textContent); if (tx.length < 4 || tx.length > 45) return;
      const r = el.getBoundingClientRect(); if (r.top > H * 0.35 || r.left > W * 0.6) return;
      let sc = 0;
      if (BP_PCT.test(tx)) sc += 40;
      if (/[a-z]{3}\s*\/?\s*[a-z]{3}|otc|gold|oil|btc|silver/i.test(tx)) sc += 30;
      if (getComputedStyle(el).cursor === 'pointer') sc += 15;
      if (el.children.length > 8) sc -= 30;
      sc -= Math.min(12, (r.width * r.height) / 8000);
      if (sc > bsc) { bsc = sc; best = el; }
    });
    if (bsc >= 50) { S._bpTrigEl = best; return best; }
    return null;
  }

  // lecture de toutes les lignes « NOM … 88% » visibles
  // pourcentages ENTIERS d'une ligne (les variations décimales du jour, ex. « 0.08% » ou « -4.94% », sont ignorées) : [gain 1+ min, gain 5+ min]
  const bpPcts = txt => (String(txt).match(BP_PCTG) || []).map(x => parseInt(x, 10)).filter(n => n >= 30 && n <= 100);
  const bpName = txt => normTxt(String(txt).replace(/[-+−]?\s*\d+(?:[.,]\d+)?\s*%/g, ' ')).replace(/^[+\s]+|[+\s]+$/g, '');
  const bpColIdx = () => S.bpCol === 'auto' ? ((S.expMode === '5m' || S.TF >= 180) ? 1 : 0) : (+S.bpCol || 0);
  function bpScanHeur() {
    const trig = bpTrigger(), cur = bpNorm(S.active), rowsSet = new Set(), cand = [];
    document.querySelectorAll('div,span,p,b,strong,li,td').forEach(el => {
      if ((el.closest && el.closest('#qx-box,#qx-sig2')) || !isVisible(el)) return;
      if (el.querySelectorAll('*').length > 2) return;
      const t0 = normTxt(el.textContent); if (!/^\+?\s*\d{2,3}\s*%$/.test(t0)) return;           // cellule « 93% »
      let row = el, txt = t0;
      for (let k = 0; k < 6 && row.parentElement; k++) {                                      // on remonte jusqu'à la LIGNE (nom + 1 à 2 gains entiers)
        const p = row.parentElement, tp = normTxt(p.innerText || p.textContent);
        if (tp.length > 90 || (tp.match(BP_PCTG) || []).length > 2) break;
        row = p; txt = tp;
      }
      if (rowsSet.has(row)) return;
      const name = bpName(txt), letters = (name.match(/[a-z]/gi) || []).length;
      if (letters < 3 || name.length > 40) return;
      if (trig && row === trig) return;   // v7.14.0 : on n'écarte plus les lignes « contenues » dans le bouton (le menu déroulant peut être DANS le bouton → liste vide) ; la paire de l'en-tête est de toute façon écartée par la règle du plus grand groupe
      if (!bpPcts(txt).length) return;
      rowsSet.add(row); cand.push({ row, txt, name });
    });
    // v7.14.0 : lignes où le nom ET le pourcentage sont dans le même petit élément (« EUR/USD 93% »)
    document.querySelectorAll('div,span,p,li,td,a,button').forEach(el => {
      if ((el.closest && el.closest('#qx-box,#qx-sig2')) || !isVisible(el) || rowsSet.has(el)) return;
      if (el.querySelectorAll('*').length > 6) return;
      const t1 = normTxt(el.textContent); if (t1.length < 6 || t1.length > 45 || !/[a-z]{3}/i.test(t1) || !/(?<![\d.,])\d{2,3}\s*%\s*$/.test(t1)) return;
      if ((t1.match(BP_PCTG) || []).length > 2 || !bpPcts(t1).length) return;
      for (const r0 of rowsSet) if (r0.contains(el) || el.contains(r0)) return;
      const name1 = bpName(t1); if ((name1.match(/[a-z]/gi) || []).length < 3 || name1.length > 40) return;
      rowsSet.add(el); cand.push({ row: el, txt: t1, name: name1 });
    });
    // la vraie liste = le plus grand groupe de lignes qui ont le même parent (écarte la paire affichée en haut à gauche et dans le panneau de droite)
    const groups = new Map();
    cand.forEach(c => { const pr = c.row.parentElement; if (pr) { if (!groups.has(pr)) groups.set(pr, []); groups.get(pr).push(c); } });
    let best = []; groups.forEach(g => { if (g.length > best.length) best = g; });
    if (best.length < 3) return [];
    const out = new Map(), col = bpColIdx();
    best.forEach(({ row, txt, name }) => {
      const pcts = bpPcts(txt), pct = pcts[Math.min(col, pcts.length - 1)], key = bpNorm(name); if (out.has(key)) return;
      const closed = /closed|ferm[ée]|unavailable|indispon/i.test(txt) || parseFloat(getComputedStyle(row).opacity) < 0.4;
      out.set(key, { name, pct, pcts, otc: /otc/i.test(name), closed, current: pairIs(S.active, key), el: row });
    });
    return Array.from(out.values()).sort((a, b) => b.pct - a.pct);   // tri stable : à pourcentage égal, la 1ère de la liste
  }

  // ---- clic APPRIS : l'utilisateur clique UNE fois sur une paire, le script mémorise la structure de la ligne (et la rejoue sur la meilleure paire)
  function bpToast(msg, ms) {
    let t = document.getElementById('qx-bp-toast');
    if (!t) { t = document.createElement('div'); t.id = 'qx-bp-toast'; t.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;background:rgba(10,14,20,.92);color:#fff;border:1px solid #22c55e;padding:10px 14px;border-radius:10px;font:600 13px/1.35 system-ui,sans-serif;max-width:86vw;text-align:center;pointer-events:none'; document.body.appendChild(t); }
    t.textContent = msg; clearTimeout(t._h); if (ms) t._h = setTimeout(() => { try { t.remove(); } catch (_) {} }, ms); return t;
  }
  function bpLearnFrom(tg) {
    let row = null;
    for (let e = tg, k = 0; e && e !== document.body && k < 10; e = e.parentElement, k++) {
      const tx = normTxt(e.textContent); if (tx.length > 90 || !BP_PCT.test(tx)) continue;
      const par = e.parentElement; if (!par) continue;
      const sib = Array.from(par.children).filter(c => c.tagName === e.tagName && BP_PCT.test(normTxt(c.textContent)));
      if (sib.length >= 4) { row = e; break; }
    }
    if (!row) return null;
    const ok = x => { try { const q = Array.from(document.querySelectorAll(x)); return q.length >= 4 && q.includes(row) && q.filter(n => BP_PCT.test(normTxt(n.textContent))).length >= q.length * 0.8; } catch (_) { return false; } };
    const tag = row.tagName.toLowerCase(), cls = Array.from(row.classList).filter(c => c.length < 40 && !/^(active|selected|current|hover|focus|disabled|checked|is-|has-|ng-|v-)/i.test(c));
    let sel = null;
    if (cls.length && ok(tag + '.' + cls.join('.'))) sel = tag + '.' + cls.join('.');
    if (!sel) for (const c of cls) if (ok(tag + '.' + c)) { sel = tag + '.' + c; break; }
    if (!sel) { try { const ps = cssPath(row.parentElement) + ' > ' + tag; if (ok(ps)) sel = ps; } catch (_) {} }
    if (!sel) return null;
    const rel = []; for (let e = tg; e && e !== row; e = e.parentElement) { const pr = e.parentElement; if (!pr) return null; rel.unshift(Array.prototype.indexOf.call(pr.children, e)); }
    return { sel, rel, at: Date.now() };
  }
  function bpScanLearned() {
    const cfg = S.bpRow; if (!cfg) return [];
    let rows; try { rows = Array.from(document.querySelectorAll(cfg.sel)); } catch (_) { return []; }
    const cur = bpNorm(S.active), out = new Map();
    rows.forEach(row => {
      if ((row.closest && row.closest('#qx-box,#qx-sig2')) || !isVisible(row)) return;
      const txt = normTxt(row.innerText || row.textContent), pcts = bpPcts(txt); if (!pcts.length) return;
      const pct = pcts[Math.min(bpColIdx(), pcts.length - 1)];
      const name = bpName(txt); if ((name.match(/[a-z]/gi) || []).length < 3 || name.length > 40) return;
      const key = bpNorm(name); if (out.has(key)) return;
      let ce = row; for (const i of (cfg.rel || [])) { ce = ce && ce.children[i]; }
      if (!ce || !ce.isConnected) ce = row;
      out.set(key, { name, pct, pcts, otc: /otc/i.test(name), closed: /closed|ferm[ée]|unavailable|indispon/i.test(txt) || parseFloat(getComputedStyle(row).opacity) < 0.4, current: pairIs(S.active, key), el: row, clickEl: ce });
    });
    return Array.from(out.values()).sort((a, b) => b.pct - a.pct);   // tri stable : à pourcentage égal, la 1ère de la liste
  }
  function bpScan() { const L = S.bpRow ? bpScanLearned() : []; return L.length >= 3 ? L : bpScanHeur(); }
  S.learnPairRow = () => {
    if (S._bpLearnRowOff) S._bpLearnRowOff();
    S._bpLearning = true;
    const h = ev => {
      const tg = ev.target; if (!tg || (tg.closest && (tg.closest('#qx-box,#qx-sig2') || tg.closest('#qx-bp-toast')))) return;
      const cfg = bpLearnFrom(tg);
      if (!cfg) { bpToast('qxSig : ligne de paire non reconnue — cliquez directement sur le nom ou le pourcentage d\'une paire de la liste', 6000); return; }
      S.bpRow = cfg; try { localStorage.setItem('qxsig_pairrow', JSON.stringify(cfg)); } catch (_) {}
      off(); S._bpAt = Date.now() + 2500;
      bpToast('qxSig : clic de paire appris ✔ — activation automatique de la meilleure paire…', 4000);
      console.log('[qxSig] ligne de paire apprise :', cfg.sel, 'chemin du clic :', JSON.stringify(cfg.rel));
    };
    const off = () => { document.removeEventListener('click', h, true); clearTimeout(S._bpLearnT); S._bpLearning = false; S._bpLearnRowOff = null; };
    document.addEventListener('click', h, true); S._bpLearnRowOff = off;
    S._bpLearnT = setTimeout(() => { if (S._bpLearnRowOff) { off(); S._bpAt = Date.now() + 300000; bpToast('qxSig : apprentissage annulé (délai dépassé) — relancez __qxSig.learnPairRow()', 4000); } }, 90000);
    bpToast('qxSig : ouvrez la liste des paires, puis cliquez UNE fois sur n\'importe quelle paire — le script apprend le clic', 0);
    console.log('[qxSig] APPRENTISSAGE DU CLIC : ouvrez la liste des paires puis cliquez une fois sur une paire');
  };
  S.forgetPairRow = () => { S.bpRow = null; try { localStorage.removeItem('qxsig_pairrow'); } catch (_) {} console.log('[qxSig] ligne de paire apprise : oubliée'); };


  // v7.10.0 : SECOURS — si la liste n'est pas lue ou si le clic sur la meilleure paire échoue, on clique FORCÉ sur la PREMIÈRE paire de la liste affichée (en haut de la liste)
  function bpFirstRow(trig) {
    const H = innerHeight, W = innerWidth, tb = trig ? trig.getBoundingClientRect() : null, seen = new Set(), rows = [];
    const addRow = (leaf) => {
      let row = leaf;
      for (let k = 0; k < 6 && row.parentElement; k++) { const p = row.parentElement, tp = normTxt(p.innerText || p.textContent); if (tp.length > 90 || (tp.match(BP_PCTG) || []).length > 2) break; row = p; }
      if (seen.has(row) || (trig && row === trig)) return;
      const txt = normTxt(row.innerText || row.textContent), name = bpName(txt);
      if ((name.match(/[a-z]/gi) || []).length < 3 || name.length > 40) return;
      if (/closed|ferm[ée]|unavailable|indispon/i.test(txt) || parseFloat(getComputedStyle(row).opacity) < 0.4) return;
      const r = row.getBoundingClientRect(); if (r.width < 30 || r.height < 14 || r.height > 120 || r.bottom < 0 || r.top > H) return;
      if (tb && r.top < tb.bottom - 4 && Math.abs(r.left - tb.left) < 40) return;   // ignore la paire affichée dans l'en-tête
      seen.add(row); const pc = bpPcts(txt); rows.push({ row, name, pct: pc.length ? pc[Math.min(bpColIdx(), pc.length - 1)] : null, top: r.top, left: r.left });
    };
    document.querySelectorAll('div,span,p,b,strong,li,td,a').forEach(el => {
      if ((el.closest && el.closest('#qx-box,#qx-sig2,#qx-bp-toast')) || !isVisible(el) || el.querySelectorAll('*').length > 2) return;
      const t = normTxt(el.textContent);
      if (/^\+?\s*\d{2,3}\s*%$/.test(t) || /^[A-Za-z]{3}\s*\/\s*[A-Za-z]{3}(\s*\(?OTC\)?)?$/i.test(t) || /^[A-Za-z]{3,8}(\s+[A-Za-z]+)?\s*\(?OTC\)?$/i.test(t)) addRow(el);
    });
    const withPct = rows.filter(x => x.pct != null), pool = withPct.length >= 2 ? withPct : rows;
    pool.sort((a, b) => (a.top - b.top) || (a.left - b.left));
    return pool.length >= 2 ? pool[0] : null;   // il faut au moins 2 lignes pour être sûr d'être dans une liste
  }
  async function bpFallbackFirst(trig) {
    trig = trig || bpTrigger();
    let f = bpFirstRow(trig);
    for (let i = 0; i < 3 && !f; i++) { await bpSleep(350); f = bpFirstRow(trig); }   // la liste est peut-être déjà ouverte
    if (!f && trig) { fireClick(trig); for (let i = 0; i < 7 && !f; i++) { await bpSleep(350); f = bpFirstRow(trig); } }
    if (!f) return null;
    const key = bpNorm(f.name), tn0 = () => { const t = bpTrigger(); return t ? bpNorm(bpName(normTxt(t.textContent))) : ''; };
    const targets = []; const add = e => { if (e && e.isConnected && !targets.includes(e) && !bpInStar(e, f.row)) targets.push(e); };
    let leaf = null; f.row.querySelectorAll('*').forEach(e => { const t = bpNorm(e.textContent); if (!e.children.length && t && key.indexOf(t) === 0 && (!leaf || t.length > bpNorm(leaf.textContent).length)) leaf = e; });
    add(leaf); add(f.row);
    try { const q = f.row.getBoundingClientRect(); add(document.elementFromPoint(Math.round(q.left + q.width * 0.3), Math.round(q.top + q.height / 2))); } catch (_) {}
    add(f.row.parentElement);
    for (const t of targets) {
      bpForce(t); await bpSleep(450);
      const d = readPairDom(true);
      if (!f.row.isConnected || !isVisible(f.row) || nameEq(tn0(), key) || (d && pairIs(d.id, key))) { S._bpHow = 'première paire de la liste (secours forcé)'; return { name: f.name, pct: f.pct }; }
    }
    return null;
  }

  async function bpOpenAndScan() {
    let list = bpScan(); if (list.length >= 3) return { list, opened: false, trig: bpTrigger() };
    const trig = bpTrigger(); if (!trig) return { list: [], err: 'sélecteur de paire introuvable → S.learnAssetBtn() puis cliquez sur la paire affichée en haut à gauche' };
    fireClick(trig);
    for (let i = 0; i < 6; i++) { await bpSleep(350); list = bpScan(); if (list.length >= 3) return { list, opened: true, trig }; }
    return { list, opened: true, trig, err: 'liste des paires non détectée (S.setAssetBtnSelector(css) si besoin)' };
  }
  async function bpClose(trig) {
    await bpSleep(500);
    if (bpScan().length < 3) return;
    try { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true })); } catch (_) {}
    await bpSleep(350);
    if (bpScan().length >= 3 && trig && isVisible(trig)) { fireClick(trig); await bpSleep(300); }
  }
  const bpPool = list => list.filter(x => !x.closed && x.pct >= S.bpMin && (S.bpKind === 'all' || (S.bpKind === 'otc' ? x.otc : !x.otc)));

  // clic FORCÉ sur la ligne de la paire : survol + souris + tactile + clavier, plusieurs cibles, plusieurs tours, vérification à chaque essai
  function bpForce(el) {
    try { el.focus && el.focus({ preventScroll: true }); } catch (_) {}
    const r = el.getBoundingClientRect(), x = Math.round(r.left + r.width / 2), y = Math.round(r.top + r.height / 2);
    const base = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0 };
    const mk = (T, t, extra) => { try { el.dispatchEvent(new T(t, Object.assign({}, base, extra))); } catch (_) {} };
    const P = window.PointerEvent;
    if (P) { mk(P, 'pointerover', { pointerId: 1, pointerType: 'mouse', isPrimary: true }); mk(P, 'pointerenter', { pointerId: 1, pointerType: 'mouse', isPrimary: true }); }
    mk(MouseEvent, 'mouseover'); mk(MouseEvent, 'mouseenter'); mk(MouseEvent, 'mousemove');
    if (P) mk(P, 'pointerdown', { pointerId: 1, pointerType: 'mouse', isPrimary: true, buttons: 1 });
    mk(MouseEvent, 'mousedown', { buttons: 1 });
    try { if (window.Touch && window.TouchEvent) { const tc = new Touch({ identifier: 7, target: el, clientX: x, clientY: y, pageX: x, pageY: y }); el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, cancelable: true, touches: [tc], targetTouches: [tc], changedTouches: [tc] })); el.dispatchEvent(new TouchEvent('touchend', { bubbles: true, cancelable: true, touches: [], targetTouches: [], changedTouches: [tc] })); } } catch (_) {}
    if (P) mk(P, 'pointerup', { pointerId: 1, pointerType: 'mouse', isPrimary: true, buttons: 0 });
    mk(MouseEvent, 'mouseup', { buttons: 0 });
    mk(MouseEvent, 'click', { buttons: 0 });
    try { el.click(); } catch (_) {}
  }
  async function bpPick(best) {
    const key = bpNorm(best.name);
    const trigHas = () => { const d = readPairDom(true); if (d && Date.now() - d.at < 3000 && pairIs(d.id, key)) return true; const t = bpTrigger(); return !!t && nameEq(bpNorm(bpName(normTxt(t.textContent))), key); };
    const actHas = () => pairIs(S.active, key);
    const state = async () => {
      if (trigHas() || actHas()) return 'ok';
      if (bpScan().length < 3) { await bpSleep(700); return (trigHas() || actHas()) ? 'ok' : 'closed'; }
      return 'open';
    };
    const tried = []; let closedAfter = null; S._bpUnverified = false;
    for (let round = 1; round <= 4; round++) {
      let r = { list: bpScan() };
      if (r.list.length < 3) { r = await bpOpenAndScan(); if (r.list.length < 3) { await bpSleep(500); continue; } }
      const fresh = r.list.find(x => bpNorm(x.name) === key); if (!fresh) break;
      const row = fresh.el;
      try { row.scrollIntoView({ block: 'center' }); } catch (_) {}
      await bpSleep(250);
      const targets = [];
      const add = (el, how) => { if (el && el.isConnected && !(el.closest && el.closest('#qx-box,#qx-sig2')) && !bpInStar(el, row) && !targets.some(x => x.el === el)) targets.push({ el, how }); };
      let leaf = null;
      row.querySelectorAll('*').forEach(e => { const t = bpNorm(e.textContent); if (!e.children.length && t && key.indexOf(t) === 0 && (!leaf || t.length > bpNorm(leaf.textContent).length)) leaf = e; });
      add(fresh.clickEl, 'appris'); add(leaf, 'nom'); add(row, 'ligne');
      try { const q = row.getBoundingClientRect(); add(document.elementFromPoint(Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)), 'centre'); add(document.elementFromPoint(Math.round(q.left + q.width * 0.2), Math.round(q.top + q.height / 2)), 'gauche'); } catch (_) {}
      for (let e = row.parentElement, k = 0; e && k < 3; e = e.parentElement, k++) add(e, 'parent' + (k + 1));
      for (const tg of targets) {
        bpForce(tg.el); tried.push('T' + round + ':' + tg.how);
        await bpSleep(350);
        const st = await state();
        if (st === 'ok') { S._bpHow = 'tour ' + round + ' · ' + tg.how + ' (forcé)'; return true; }
        if (st === 'closed') { closedAfter = tg.how; break; }   // la liste s'est fermée sans changer la paire lisible → on rouvre au tour suivant
      }
    }
    // v7.14.0 : FORCE — la ligne a été cliquée et la liste s'est refermée : on considère la paire activée (le titre du terminal n'est parfois pas relisible) ; un recontrôle suit 25 s plus tard
    if (closedAfter) { S._bpHow = 'clic sur « ' + closedAfter + ' », liste refermée (forcé, vérification dans 25 s)'; S._bpUnverified = true; return true; }
    try { const f = bpScan().find(x => bpNorm(x.name) === key); console.log('[qxSig] PAIRE AUTO : clic forcé sans effet. Essais :', tried.join(' '), '\nHTML de la ligne :', f ? f.el.outerHTML.slice(0, 600) : '(ligne introuvable)'); } catch (_) {}
    return false;
  }


  // ================================================================ v7.15.0 : ACTIVATION DIRECTE de la première / meilleure paire — lecture géométrique de la liste « choisissez la paire de devises »
  // (nom | variation du jour | bénéfice 1+ min | bénéfice 5+ min) ; le clic part sur le NOM de la ligne, jamais sur l'étoile
  const BP_NAMEX = /^[A-Za-z]{3}\s*\/\s*[A-Za-z]{3}(?:\s*\(?OTC\)?)?$|^[A-Za-z][A-Za-z0-9 .&'-]{1,26}\s*\(OTC\)$/i;
  function bpInStar(e, row) {
    for (let a = e, k = 0; a && k < 10; a = a.parentElement, k++) {
      if (row && a === row.parentElement) break;
      const c = String(a.className && a.className.baseVal !== undefined ? a.className.baseVal : (a.className || ''));
      if (/(^|[\s_-])(star|favou?rite|fav|bookmark)(?![a-z])/i.test(c) || (a.tagName && /^(svg|path)$/i.test(a.tagName))) return true;
      if (row && a === row) break;
    }
    return false;
  }
  function bpDirectRows() {
    let trig = null; try { trig = bpTrigger(); } catch (_) {}
    const found = [], seen = new Set();
    document.querySelectorAll('div,span,p,b,strong,a,li,td').forEach(el => {
      if (el.children.length > 3) return;
      const t = normTxt(el.textContent); if (t.length < 5 || t.length > 34 || !BP_NAMEX.test(t)) return;
      if ((el.closest && el.closest('#qx-box,#qx-sig2,#qx-bp-toast')) || !isVisible(el)) return;
      let row = el, txt = t;
      for (let k = 0; k < 8 && row.parentElement; k++) { const p = row.parentElement, tp = normTxt(p.innerText || p.textContent); if (tp.length > 110 || (tp.match(BP_PCTG) || []).length > 2) break; row = p; txt = tp; }
      if (seen.has(row)) return;
      const pcts = bpPcts(txt); if (!pcts.length) return;
      const r = row.getBoundingClientRect(); if (r.height < 14 || r.height > 140 || r.bottom < 0 || r.top > innerHeight) return;
      seen.add(row);
      let ne = el; for (let k = 0; k < 4 && ne.children.length === 1 && normTxt(ne.children[0].textContent) === t; k++) ne = ne.children[0];   // élément le plus profond qui porte le nom
      found.push({ row, nameEl: ne, name: t, txt, pcts, top: r.top, inTrig: !!(trig && trig.contains(el) && trig.getBoundingClientRect().height < 120) });
    });
    const n2 = found.filter(x => x.pcts.length >= 2);
    const list = n2.length >= 3 ? n2 : found.filter(x => !x.inTrig);
    const groups = new Map(); list.forEach(x => { const p = x.row.parentElement; if (!p) return; if (!groups.has(p)) groups.set(p, []); groups.get(p).push(x); });
    let grp = []; groups.forEach(g => { if (g.length > grp.length) grp = g; });
    if (grp.length < 3) grp = list;                       // chaque ligne dans son propre conteneur
    if (grp.length < 3) return [];
    const col = bpColIdx(), out = [], keys = new Set();
    grp.slice().sort((a, b) => a.top - b.top).forEach(x => {
      const key = bpNorm(x.name); if (keys.has(key)) return; keys.add(key);
      const pct = x.pcts[Math.min(col, x.pcts.length - 1)], op = parseFloat(getComputedStyle(x.row).opacity);
      out.push({ name: x.name, pct, pcts: x.pcts, otc: /otc/i.test(x.name), closed: /closed|ferm[ée]|unavailable|indispon/i.test(x.txt) || op < 0.4, row: x.row, nameEl: x.nameEl, top: x.top });
    });
    return out;
  }
  function bpDirectTargets(x) {
    const out = [], add = (el, how) => { if (el && el.isConnected && !(el.closest && el.closest('#qx-box,#qx-sig2')) && !bpInStar(el, x.row) && !out.some(o => o.el === el)) out.push({ el, how }); };
    add(x.nameEl, 'nom');
    try { const q = x.nameEl.getBoundingClientRect(); add(document.elementFromPoint(Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)), 'point nom'); } catch (_) {}
    for (let e = x.nameEl.parentElement, k = 0; e && e !== x.row && k < 3; e = e.parentElement, k++) add(e, 'cellule' + (k + 1));
    add(x.row, 'ligne');
    try { const q = x.row.getBoundingClientRect(); add(document.elementFromPoint(Math.round(q.left + q.width * 0.35), Math.round(q.top + q.height / 2)), 'point ligne'); add(document.elementFromPoint(Math.round(q.left + q.width * 0.8), Math.round(q.top + q.height / 2)), 'point droite'); } catch (_) {}
    return out;
  }
  async function bpDirClose(trig) {
    await bpSleep(450);
    if (bpDirectRows().length < 3) return;
    try { ['keydown', 'keyup'].forEach(t => document.dispatchEvent(new KeyboardEvent(t, { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true }))); } catch (_) {}
    await bpSleep(350);
    if (bpDirectRows().length < 3) return;
    const x = Array.from(document.querySelectorAll('button,div,span,a,svg')).find(e => { if (!isVisible(e) || (e.closest && e.closest('#qx-box,#qx-sig2')) || e.querySelectorAll('*').length > 3) return false; const c = String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : (e.className || '')), t = normTxt(e.textContent); return /clos/i.test(c) || /^[×✕✖]$/.test(t); });
    if (x) { fireClick(x); await bpSleep(350); }
    if (bpDirectRows().length >= 3 && trig && isVisible(trig)) { fireClick(trig); await bpSleep(300); }
  }
  async function bpDirect(dry, src) {
    try {
      let rows = bpDirectRows(), opened = false;
      const trig = bpTrigger();
      if (rows.length < 3) {
        if (!trig) { S._bpErr = 'bouton de la paire introuvable (haut gauche du terminal)'; return { done: false }; }
        opened = true;
        const tries = [trig, trig.parentElement, trig.parentElement && trig.parentElement.parentElement].filter(Boolean);
        for (let i = 0; i < tries.length && rows.length < 3; i++) {
          if (i === 0) fireClick(tries[i]); else bpForce(tries[i]);
          for (let j = 0; j < 6 && rows.length < 3; j++) { await bpSleep(300); rows = bpDirectRows(); }
        }
      }
      if (rows.length < 3) { S._bpErr = 'liste des paires non lue (lecture directe)'; return { done: false }; }
      const hn = () => { const t = bpTrigger(); return t ? bpNorm(bpName(normTxt(t.textContent))) : ''; };
      const pool = rows.filter(x => !x.closed && x.pct != null && x.pct >= S.bpMin && (S.bpKind === 'all' || (S.bpKind === 'otc' ? x.otc : !x.otc)));
      let best = null; for (const x of pool) if (!best || x.pct > best.pct) best = x;   // à pourcentage égal : la plus haute de la liste
      S._bpErr = ''; S._bpScanN++; S._bpLastMs = Date.now();
      S._bpLast = { at: fmtQx(srvNowMs(), true), top: rows.slice(0, 5).map(x => x.name + ' ' + x.pct + '%'), best: best && { name: best.name, pct: best.pct }, cur: null, n: rows.length, direct: true };
      console.log('[qxSig] PAIRE AUTO DIRECTE (' + (src || 'manuel') + ') : ' + rows.length + ' paires lues — meilleure : ' + (best ? best.name + ' ' + best.pct + '%' : 'aucune') + ' — 1ère de la liste : ' + rows[0].name + ' ' + rows[0].pct + '%');
      console.table(rows.slice(0, 10).map(x => ({ paire: x.name, pourcentage: x.pct, '1+min': x.pcts[0], '5+min': x.pcts.length > 1 ? x.pcts[1] : '-', fermee: x.closed })));
      if (dry || !best) { if (opened) await bpDirClose(trig); return { done: true, best }; }
      const key = bpNorm(best.name);
      const already = () => nameEq(hn(), key) || (S._pairDom && pairIs(S._pairDom.id, key) && Date.now() - S._pairDom.at < 3000);
      if (already()) { S._bpLast.cur = { name: best.name, pct: best.pct }; console.log('[qxSig] PAIRE AUTO : ' + best.name + ' est déjà la paire affichée'); if (opened) await bpDirClose(trig); return { done: true, best }; }
      let ok = false, closedAfter = null;
      for (let round = 1; round <= 3 && !ok && !closedAfter; round++) {
        if (bpDirectRows().length < 3) { fireClick(trig); for (let j = 0; j < 6 && bpDirectRows().length < 3; j++) await bpSleep(300); }
        const cur = bpDirectRows().find(x => bpNorm(x.name) === key); if (!cur) break;
        try { cur.row.scrollIntoView({ block: 'nearest' }); } catch (_) {}
        await bpSleep(150);
        for (const tg of bpDirectTargets(cur)) {
          bpForce(tg.el); await bpSleep(420);
          if (already()) { ok = true; S._bpHow = 'tour ' + round + ' · ' + tg.how + ' (direct)'; break; }
          if (bpDirectRows().length < 3) { await bpSleep(500); if (already()) { ok = true; S._bpHow = 'tour ' + round + ' · ' + tg.how + ' (direct)'; } else closedAfter = tg.how; break; }
        }
      }
      if (!ok && !closedAfter) { console.log('[qxSig] PAIRE AUTO DIRECTE : clic sans effet sur ' + best.name); S._bpErr = 'clic sans effet sur ' + best.name; if (bpDirectRows().length >= 3) await bpDirClose(trig); return { done: false }; }
      if (!ok) { S._bpHow = 'clic sur « ' + closedAfter + ' », liste refermée (direct, vérification dans 25 s)'; }
      if (S.lock) S.lock = null;
      S._bpLast.cur = { name: best.name, pct: best.pct };
      console.log('%c[qxSig] PAIRE ACTIVÉE (directe) : ' + best.name + ' (' + best.pct + '%) à ' + fmtQx(srvNowMs(), true) + ' — ' + S._bpHow, 'font-weight:bold;font-size:14px');
      await bpDirClose(trig);
      setTimeout(() => { try { run(false, 'paire auto'); } catch (_) {} }, 2000); setTimeout(() => { try { calibrate('paire auto'); } catch (_) {} }, 7000);
      return { done: true, best, unverified: !ok };
    } catch (e) { console.warn('[qxSig] PAIRE AUTO DIRECTE erreur :', e); return { done: false }; }
  }

  async function bpRun(dry, src, force) {
    // v7.14.0 : watchdog — un scan bloqué depuis plus de 45 s est abandonné (sinon plus aucun changement de paire)
    if (S._bpBusy && Date.now() - (S._bpBusyAt || 0) > 45000) { console.log('[qxSig] PAIRE AUTO : scan précédent bloqué → déverrouillé'); S._bpBusy = false; }
    if (S._bpBusy) return null;
    // v7.14.0 : le choix d'une paire n'est PAS un ordre → plus de blocage « page non démo »
    if (!dry && !force) {
      // seules les transactions réellement en cours bloquent (les anciennes restées « open » sur une autre paire ne bloquent plus)
      const nowS = srvNowMs(), live = S._trades.filter(t => t.status === 'open' && nowS < t.expiresAtMs + 4000);
      S._trades.forEach(t => { if (t.status === 'open' && nowS > t.expiresAtMs + 20000) { t.status = 'void'; t.counted = false; } });
      if (live.length) { S._bpAt = Date.now() + 5000; return null; }   // jamais de changement pendant une transaction ouverte
      if (S.TF >= 30) { const sec = (srvNowMs() / 1000) % S.TF; if (sec > S.TF - 12 || sec < 4) { S._bpAt = Date.now() + 1500; return null; } }
    }
    S._bpBusy = true; S._bpBusyAt = Date.now();
    try {
      if (!S.bpNoDirect) { const d = await bpDirect(dry, src); if (d && d.done) { if (d.unverified) { S._bpRetry = true; S._bpAt = Date.now() + 25000; } return d.best || null; } }   // v7.15.0 : lecture + clic directs en premier
      const r = await bpOpenAndScan();
      if (!r.list.length) {
        S._bpErr = r.err || 'aucune paire lue';
        if (!dry) {
          const fb = await bpFallbackFirst(r.trig);
          if (fb) {
            S._bpErr = ''; S._bpScanN++; S._bpLastMs = Date.now(); S._bpLast = { at: fmtQx(srvNowMs(), true), top: [fb.name + (fb.pct != null ? ' ' + fb.pct + '%' : '')], best: fb, cur: fb, n: 0, fallback: true };
            if (S.lock) S.lock = null;
            console.log('%c[qxSig] PAIRE ACTIVÉE (secours) : première paire de la liste = ' + fb.name + (fb.pct != null ? ' (' + fb.pct + '%)' : ''), 'font-weight:bold;font-size:14px');
            await bpClose(r.trig || bpTrigger());
            setTimeout(() => { try { run(false, 'paire auto'); } catch (_) {} }, 2000); setTimeout(() => { try { calibrate('paire auto'); } catch (_) {} }, 7000);
            return fb;
          }
        }
        console.log('[qxSig] PAIRE AUTO : ' + S._bpErr + ' — secours « première paire » sans effet'); if (r.opened) await bpClose(r.trig);
        if (!S.bpTrigSel && !r.trig && !S._bpLearning && !S._bpAskedLearn) { S._bpAskedLearn = true; bpToast('qxSig : paire introuvable — touchez la paire affichée en haut à gauche du terminal pour que le script l\'apprenne', 8000); S.learnAssetBtn(); }
        S._bpAt = Date.now() + 30000; S._bpRetry = true; return null;
      }
      S._bpErr = '';
      const pool = bpPool(r.list), best = pool[0] || null, cur = r.list.find(x => x.current) || null;
      S._bpScanN++; S._bpLastMs = Date.now();
      S._bpLast = { at: fmtQx(srvNowMs(), true), top: r.list.slice(0, 5).map(x => x.name + ' ' + x.pct + '%'), best: best && { name: best.name, pct: best.pct }, cur: cur && { name: cur.name, pct: cur.pct }, n: r.list.length };
      console.log('[qxSig] PAIRE AUTO (' + (src || 'manuel') + ') : ' + r.list.length + ' paires lues — meilleure : ' + (best ? best.name + ' ' + best.pct + '%' : 'aucune') + (cur ? ' — actuelle : ' + cur.name + ' ' + cur.pct + '%' : ''));
      console.table(r.list.slice(0, 10).map(x => ({ paire: x.name, pourcentage: x.pct, '1+min': x.pcts ? x.pcts[0] : '-', '5+min': x.pcts && x.pcts.length > 1 ? x.pcts[1] : '-', OTC: x.otc, fermee: x.closed, actuelle: x.current })));
      if (dry || !best) { if (r.opened) await bpClose(r.trig); return best; }
      if (cur && cur.pct >= best.pct) { console.log('[qxSig] PAIRE AUTO : la paire actuelle a déjà le meilleur pourcentage'); if (r.opened) await bpClose(r.trig); return best; }
      try { const tg = bpTrigger(), tn = tg ? bpNorm(bpName(normTxt(tg.textContent))) : '', pd = S._pairDom; if (nameEq(tn, bpNorm(best.name)) || (pd && pairIs(pd.id, bpNorm(best.name)))) { S._bpLast.cur = { name: best.name, pct: best.pct }; console.log('[qxSig] PAIRE AUTO : ' + best.name + ' est déjà affichée dans le terminal'); if (r.opened) await bpClose(r.trig); return best; } } catch (_) {}
      const okPick = await bpPick(best);
      if (!okPick) {
        const fb2 = await bpFallbackFirst(r.trig || bpTrigger());
        if (fb2) {
          S._bpErr = ''; S._bpLast.cur = { name: fb2.name, pct: fb2.pct }; if (S.lock) S.lock = null;
          console.log('%c[qxSig] PAIRE ACTIVÉE (secours) : clic sur la meilleure paire sans effet → première paire de la liste = ' + fb2.name, 'font-weight:bold');
          await bpClose(r.trig || bpTrigger());
          setTimeout(() => { try { run(false, 'paire auto'); } catch (_) {} }, 2000); setTimeout(() => { try { calibrate('paire auto'); } catch (_) {} }, 7000);
          return fb2;
        }
        if (!S.bpRow && !S._bpAskedRow) { S._bpAskedRow = true; console.log('[qxSig] PAIRE AUTO : clic automatique sans effet → apprentissage du clic'); S.learnPairRow(); return best; }
        console.log('[qxSig] PAIRE AUTO : la plateforme ignore le clic automatique sur ' + best.name + ' (voir « HTML de la ligne » ci-dessus) — nouvel essai dans 30 s');
        S._bpErr = 'clic sans effet sur ' + best.name; S._bpRetry = true; S._bpAt = Date.now() + 30000; await bpClose(r.trig || bpTrigger()); return best;
      }
      if (S._bpUnverified) { S._bpRetry = true; S._bpAt = Date.now() + 25000; }
      if (S.lock) { console.log('[qxSig] PAIRE AUTO : verrou d\'actif levé (' + S.lock + ')'); S.lock = null; }
      S._bpLast.cur = { name: best.name, pct: best.pct };
      console.log('%c[qxSig] PAIRE ACTIVÉE : ' + best.name + ' (' + best.pct + '%) à ' + fmtQx(srvNowMs(), true) + ' — clic : ' + S._bpHow, 'font-weight:bold;font-size:14px');
      await bpClose(r.trig || bpTrigger());
      setTimeout(() => { try { run(false, 'paire auto'); } catch (_) {} }, 2000); setTimeout(() => { try { calibrate('paire auto'); } catch (_) {} }, 7000);
      return best;
    } catch (e) { console.warn('[qxSig] PAIRE AUTO erreur :', e); return null; }
    finally { S._bpBusy = false; if (S._bpRetry) S._bpRetry = false; else S._bpAt = Math.max(S._bpAt, Date.now() + S.bpEverySec * 1000); }
  }
  const bpTimer = setInterval(() => { if (S.bestPay && !S._bpBusy && !S._bpLearning && Date.now() >= S._bpAt) bpRun(false, 'auto ' + S.bpEverySec + ' s'); }, 1000);

  S.bestPayToggle = on => { S.bestPay = on === undefined ? !S.bestPay : !!on; S._bpAt = Date.now() + 1500; try { localStorage.setItem('qxsig_bp_on', S.bestPay ? '1' : '0'); } catch (_) {} try { sig2Bp(); } catch (_) {} console.log('[qxSig] paire auto (meilleur %) =', S.bestPay ? 'ON' : 'OFF'); };
  S.bestPayNow = () => bpRun(false, 'manuel', true);
  // v7.14.0 : FORCER — ignore transaction en cours, fenêtre de bougie, verrou bloqué et page non démo ; active la paire au meilleur gain tout de suite
  S.forceBest = async () => {
    S._bpBusy = false; S._bpLearning = false; S._bpErr = '';
    try { bpToast('qxSig : activation forcée de la paire au meilleur gain…', 3500); } catch (_) {}
    let r = await bpRun(false, 'FORCÉ', true);
    if (!r) { await bpSleep(800); r = await bpRun(false, 'FORCÉ (2e essai)', true); }
    if (!r) { const fb = await S.firstPair(); r = fb; }
    console.log('[qxSig] forceBest :', r ? 'OK ' + (r.name || '') : 'ÉCHEC — ouvrez la liste des paires puis __qxSig.learnPairRow()');
    return r;
  };
  S.pickPair = async name => { const k = bpNorm(name); if (!k) return null; S._bpBusy = true; try { const r = await bpOpenAndScan(); const f = r.list.find(x => bpNorm(x.name).indexOf(k) >= 0); if (!f) { console.log('[qxSig] paire introuvable dans la liste :', name); if (r.opened) await bpClose(r.trig); return null; } const ok = await bpPick(f); if (ok) { S.lock = null; setTimeout(() => { try { run(false, 'paire manuelle'); } catch (_) {} }, 2000); } console.log('[qxSig] pickPair', f.name, ok ? 'OK — ' + S._bpHow : 'ÉCHEC'); if (r.opened) await bpClose(r.trig || bpTrigger()); return ok; } finally { S._bpBusy = false; } };
  S.firstPair = async () => { S._bpBusy = true; try { const r = await bpFallbackFirst(bpTrigger()); console.log('[qxSig] firstPair :', r ? 'OK ' + r.name : 'ÉCHEC'); if (r) { S._bpErr = ''; S.lock = null; setTimeout(() => { try { run(false, 'première paire'); } catch (_) {} }, 2000); await bpClose(bpTrigger()); } return r; } finally { S._bpBusy = false; } };
  S.bestPayScan = () => bpRun(true, 'scan sans clic');
  S.setBestPayEvery = n => { S.bpEverySec = Math.max(15, Math.floor(Number(n) || 120)); S._bpAt = Date.now() + S.bpEverySec * 1000; console.log('[qxSig] paire auto : vérification toutes les', S.bpEverySec, 's'); };
  S.setBestPayMin = n => { S.bpMin = Math.max(0, Math.min(100, Number(n) || 0)); console.log('[qxSig] paire auto : pourcentage minimum =', S.bpMin); };
  S.setBestPayCol = c => { S.bpCol = (c === 0 || c === 1) ? c : 'auto'; console.log('[qxSig] colonne de gain utilisée =', S.bpCol === 0 ? '1+ min' : S.bpCol === 1 ? '5+ minutes' : 'auto (1+ min, ou 5+ min si expiration 5 min)'); };
  S.setBestPayKind = k => { S.bpKind = (k === 'otc' || k === 'real') ? k : 'all'; console.log('[qxSig] paire auto : type =', S.bpKind, "('all' = toutes, 'otc', 'real' = marché réel)"); };
  S.setAssetBtnSelector = sel => { S.bpTrigSel = sel || null; S._bpTrigEl = null; console.log('[qxSig] sélecteur bouton paire =', S.bpTrigSel || 'auto'); };
  S.learnAssetBtn = () => {
    if (S._bpLearnOff) S._bpLearnOff();
    const h = ev => {
      let el = ev.target; if (!el || (el.closest && el.closest('#qx-box,#qx-sig2'))) return;
      for (let e = el, k = 0; e && k < 4; e = e.parentElement, k++) if (BP_PCT.test(normTxt(e.textContent)) && normTxt(e.textContent).length <= 45) { el = e; break; }
      S.bpTrigSel = cssPath(el); S._bpTrigEl = el; console.log('[qxSig] bouton paire appris :', S.bpTrigSel, '→', describeEl(el)); off();
    };
    const off = () => { document.removeEventListener('click', h, true); S._bpLearnOff = null; };
    document.addEventListener('click', h, true); S._bpLearnOff = off;
    console.log('[qxSig] APPRENTISSAGE PAIRE : cliquez sur la paire affichée en haut à gauche du terminal Quotex (celle qui ouvre la liste)');
  };
  S.bestPayInfo = () => { const t = bpTrigger(); const info = { actif: S.bestPay, toutesLesSec: S.bpEverySec, pctMin: S.bpMin, type: S.bpKind, colonne: S.bpCol, bouton: t ? describeEl(t) : '-', selecteur: t ? cssPath(t) : '-', ligneApprise: S.bpRow ? S.bpRow.sel : '-', dernier: S._bpLast ? JSON.stringify(S._bpLast) : '-', erreur: S._bpErr || '-', scans: S._bpScanN, prochainScan_s: Math.max(0, Math.ceil((S._bpAt - Date.now()) / 1000)), dernierClic: S._bpHow || '-' }; console.table(info); return info; };

  // ================================================================ CALIBRAGE : précision par stratégie (backtest glissant sur l'historique, relancé toutes les 10 min)
  Object.assign(S, { calOn: true, calWindow: 240, calMinSig: 8, calMinWr: 0.55, calGate: 0.55, cal: {}, _calBusy: false, _calNextTry: 0, _calNext: {}, _calWhy: '', _calWhyKey: '', calMinBars: 45 });
  const stratBars = id => { const p = stratExp(id), sec = p === '5m' ? 300 : p === '30s' ? 30 : p === '15s' ? 15 : p === '5s' ? 5 : 60; return Math.max(1, Math.round(sec / S.TF)); };
  const calNext = (key, ms) => { S._calNext[key] = Date.now() + ms; };
  async function calibrate(src) {
    if (!S.calOn || S._calBusy) return null;
    const a = S.lock || S.active; if (!a) return null;
    const key = a + '|' + S.TF;
    let all = candlesFor(a, S.TF); if (all.length > S.MAXC) all = all.slice(-S.MAXC);
    const curOpen = Math.floor((srvNowMs() / 1000) / S.TF) * S.TF;
    const cs = all.length && all[all.length - 1].t >= curOpen ? all.slice(0, -1) : all;
    if (cs.length < S.calMinBars) {   // historique insuffisant : on dit pourquoi et on réessaie vite (par paire)
      S._calWhy = 'histo ' + cs.length + '/' + S.calMinBars;
      const wk = key + ':' + (cs.length >> 3);
      if (S._calWhyKey !== wk) { S._calWhyKey = wk; console.log('[qxSig] CALIBRAGE en attente : ' + a + ' TF' + S.TF + 's — ' + cs.length + ' bougies fermées sur ' + S.calMinBars + ' requises (' + ((S.hist[key] || []).length) + ' d\'historique plateforme, ' + ((S.ticks[a] || []).length) + ' ticks). __qxSig.calDiag() pour le détail'); }
      calNext(key, 8000); return null;
    }
    S._calBusy = true; const stat = {}, lastK = {}; let errs = 0, firstErr = null, bars = 0;
    for (const id of IDS) stat[id] = { n: 0, w: 0 };
    const start = Math.max(40, cs.length - S.calWindow), t0 = Date.now();
    try {
      for (let k = start; k <= cs.length - 1; k++) {
        bars++;
        let r; try { r = evalAll(cs.slice(0, k)); } catch (e) { errs++; if (!firstErr) firstErr = e; continue; }   // une bougie en erreur ne bloque plus tout le calibrage
        for (const id of IDS) {
          try {
            const d = r.sig[id]; if (!d) continue;
            const lk = lastK[id]; if (lk && lk.d === d && k - lk.k < C.cooldown) continue;   // même anti-répétition que l'analyse en direct
            lastK[id] = { d, k };
            const j = k - 1 + stratBars(id); if (j > cs.length - 1) continue;
            const diff = cs[j].c - cs[k - 1].c; if (diff === 0) continue;
            stat[id].n++; if ((diff > 0 ? 1 : -1) === d) stat[id].w++;
          } catch (e) { errs++; if (!firstErr) firstErr = e; }
        }
        if ((k - start) % 3 === 2) await new Promise(res => setTimeout(res, 0));   // ne fige jamais l'interface
      }
      const muted = [], res = {};
      for (const id of IDS) { const st = stat[id], wr = st.n ? (st.w + 3) / (st.n + 6) : null;   /* taux lissé (a priori 50 %) */ res[id] = { n: st.n, w: st.w, wr }; if (st.n >= S.calMinSig && wr < S.calMinWr) muted.push(id); }
      S.cal[key] = { at: Date.now(), n: cs.length, hl: (S.hist[key] || []).length, res, muted, errs };
      S._calWhy = errs && errs >= bars ? 'erreur analyse' : '';
      if (errs) { S._calErr = firstErr; console.warn('[qxSig] calibrage : ' + errs + ' erreur(s) d\'analyse ignorée(s) — première :', firstErr && (firstErr.stack || firstErr.message || firstErr)); }
      console.log('[qxSig] CALIBRAGE (' + (src || 'manuel') + ') ' + a + ' TF' + S.TF + 's : ' + (cs.length - start) + ' bougies analysées en ' + (Date.now() - t0) + ' ms — ' + muted.length + ' stratégie(s) coupée(s) car perdantes sur cette paire' + (muted.length ? ' : ' + muted.map(id => 'S' + id).join(' ') : ''));
      calNext(key, 60000);
      return S.cal[key];
    } catch (e) { console.warn('[qxSig] calibrage erreur :', e); S._calWhy = 'erreur'; calNext(key, 20000); return null; }
    finally { S._calBusy = false; }
  }
  function calApply(key, sig, fresh) { const c = S.calOn && S.cal[key]; if (!c) return; for (const id of c.muted) { delete sig[id]; if (fresh) delete fresh[id]; } }
  function calPrune(key, out) { const c = S.calOn && S.cal[key]; if (c && out && out.sig) for (const id of c.muted) delete out.sig[id]; return out; }
  function calQuality(key, sig, v) {
    const c = S.cal[key]; if (!c || (v !== 'CALL' && v !== 'PUT')) return null;
    const want = v === 'CALL' ? 1 : -1; let sum = 0, n = 0;
    for (const id in sig) if (sig[id] === want) { const q = c.res[id]; if (q && q.n >= S.calMinSig && q.wr != null) { sum += q.wr; n++; } }
    return n ? sum / n : null;
  }
  Object.assign(S, { riskGuard: true, riskMaxLoss: 5, _consLoss: 0 });
  S.setRiskGuard = (on, n) => { S.riskGuard = !!on; if (n) S.riskMaxLoss = Math.max(1, Math.floor(Number(n))); S._consLoss = 0; console.log('[qxSig] garde-fou risque =', S.riskGuard ? 'ON (coupe EXEC après ' + S.riskMaxLoss + ' pertes de suite)' : 'OFF'); };
  S.calNow = () => calibrate('manuel');
  S.calDiag = () => {
    const a = S.lock || S.active; if (!a) { console.log('[qxSig] aucune paire active'); return null; }
    const key = a + '|' + S.TF, hk = Object.keys(S.hist).filter(k => k.startsWith(a + '|')).map(k => k + ':' + S.hist[k].length);
    const info = { paire: a, source: S.pairSrc, TF: S.TF, bougiesTotal: candlesFor(a, S.TF).length, ticks: (S.ticks[a] || []).length, historiquePlateforme: hk.join(' ') || '(aucun reçu)', minRequis: S.calMinBars, calibre: !!S.cal[key], raison: S._calWhy || '-', erreursAnalyse: S.cal[key] ? S.cal[key].errs : '-', occupe: S._calBusy };
    console.table(info); if (S._calErr) console.log('[qxSig] dernière erreur d\'analyse :', S._calErr.stack || S._calErr); return info;
  };
  S.calToggle = on => { S.calOn = on === undefined ? !S.calOn : !!on; console.log('[qxSig] calibrage des stratégies =', S.calOn ? 'ON' : 'OFF'); };
  S.setMinVotes = n => { C.minVotes = Math.max(3, Math.floor(Number(n)) || 3); console.log('[qxSig] confirmation : minimum', C.minVotes, 'stratégies d\'accord (3 = plancher imposé)'); };
  S.setMinMargin = n => { C.minMargin = Math.max(1, Math.floor(Number(n)) || 2); console.log('[qxSig] écart minimum entre les deux camps =', C.minMargin); };
  S.setMinFamilies = n => { C.minFamilies = Math.max(1, Math.floor(Number(n)) || 2); console.log('[qxSig] familles de stratégies différentes requises =', C.minFamilies); };
  S.trendGuardToggle = on => { C.trendGuard = on === undefined ? !C.trendGuard : !!on; console.log('[qxSig] filtre de tendance =', C.trendGuard ? 'ON' : 'OFF'); };
  // v7.6.0 : BILAN D'ANALYSE COMPLET — réunit en une seule vue : bougie en formation, tendance (score + tendance supérieure), indicateurs, état des stratégies par famille, calibrage, consensus et verdict
  S.fullAnalysis = () => {
    const a = S.lock || S.active; if (!a || !S.last || S.last.wait) { console.log('[qxSig] bilan impossible : pas encore assez de données'); return null; }
    const all = candlesFor(a, S.TF).slice(-S.MAXC), curOpen = Math.floor((srvNowMs() / 1000) / S.TF) * S.TF;
    const closed = all.length && all[all.length - 1].t >= curOpen ? all.slice(0, -1) : all, prov = S.last.prov || S.last.conf || { sig: {}, state: {} }, st = prov.state || {}, ind = prov.ind || null;
    let t = null; try { t = closed.length > 57 ? trendOf(closed) : null; } catch (_) {}
    const fam = {}; let up = 0, dn = 0, neu = 0, wait = 0;
    for (const id of IDS) {
      if (S._only && !S._only.includes(id)) continue;
      if (NEED[id] > all.length) { wait++; continue; }
      const v = st[id] || 0; v === 1 ? up++ : v === -1 ? dn++ : neu++;
      const f = famOf(id), o = fam[f] || (fam[f] = { haussier: 0, baissier: 0, neutre: 0 }); o[v === 1 ? 'haussier' : v === -1 ? 'baissier' : 'neutre']++;
    }
    const cal = S.cal[a + '|' + S.TF], cp = consensus(prov.sig || {}), cc = S.last.conf ? consensus(S.last.conf.sig || {}) : null, f = S._form, fOk = f && f.k.indexOf(a + '|' + S.TF + '|') === 0;
    const tdir = t && t.ok ? t.dir : 0, bias = up > dn ? 1 : dn > up ? -1 : 0, vdir = cp.v === 'CALL' ? 1 : cp.v === 'PUT' ? -1 : 0;
    const verdict = vdir ? (!tdir ? cp.v + ' mais tendance latérale : prudence' : vdir === tdir ? cp.v + ' DANS LE SENS de la tendance ' + trendName(tdir) : cp.v + ' CONTRE la tendance ' + trendName(tdir) + ' : à éviter') : (bias && tdir && bias === tdir ? 'pas de signal : biais ' + trendName(bias) + ' des stratégies, aligné avec la tendance' : 'pas de signal');
    const res = {
      paire: a, TF: S.TF + 's', sourcePaire: S.pairSrc, bougies: all.length, bougieLive: fOk ? (f.c >= f.o ? '▲' : '▼') + ' corps ' + (f.h > f.l ? Math.round(Math.abs(f.c - f.o) / (f.h - f.l) * 100) : 0) + '% · ' + f.n + ' ticks' : '-',
      tendance: t && t.ok ? trendName(t.dir) + ' (' + t.score + ') · supérieure ' + (t.htf ? trendName(t.htf) : '-') : '-',
      RSI: ind ? ind.rsi : '-', ADX: ind ? ind.adx : '-', stoch: ind ? ind.sto : '-', regime: ind ? ind.regime : '-', biaisIndicateurs: ind ? ind.score : '-',
      strategies: up + '▲ / ' + dn + '▼ / ' + neu + ' neutres' + (wait ? ' / ' + wait + ' en attente de bougies' : ''),
      calibrage: cal ? cal.muted.length + ' coupée(s) sur ' + IDS.length : (S._calWhy || 'en cours'),
      consensusConfirme: cc ? cc.v + ' (' + cc.b + '↑ / ' + cc.s + '↓)' : '-', consensusLive: cp.v + ' (' + cp.b + '↑ / ' + cp.s + '↓, ' + cp.fam + ' famille(s))',
      verdict
    };
    console.table(res); console.table(fam); return Object.assign({ familles: fam }, res);
  };
  S.setInstant = on => { S.instantExec = on === undefined ? !S.instantExec : !!on; console.log('[qxSig] exécution immédiate dès confirmation =', S.instantExec ? 'ON (sans attendre 00 pile ; suivi live requis)' : 'OFF (ordre seulement à l\'ouverture de bougie)'); };
  S.setInstantHold = ms => { S.instantHoldMs = Math.max(0, Math.min(10000, Math.floor(Number(ms)) || 0)); console.log('[qxSig] le signal doit rester confirmé', S.instantHoldMs, 'ms avant exécution (0 = immédiat)'); };
  S.setInstantMinSec = n => { S.instantMinSec = Math.max(0, Math.min(S.TF - 1, Number(n) || 0)); console.log('[qxSig] pas d\'exécution avant', S.instantMinSec, 's après l\'ouverture de la bougie'); };
  S.instantInfo = () => { const info = { instantExec: S.instantExec, suiviLive: S.liveOn, execAuto: S.autoTrade, tenueMs: S.instantHoldMs, minSec: S.instantMinSec, bougiesDejaExecutees: Object.keys(S._instFired).length }; console.table(info); return info; };
  S.liveToggle = on => { S.liveOn = on === undefined ? !S.liveOn : !!on; console.log('[qxSig] suivi live de la bougie =', S.liveOn ? 'ON (stratégies + indicateurs recalculés à chaque mouvement)' : 'OFF'); };
  S.setLiveMs = ms => { S.liveMs = Math.max(80, Math.min(5000, Math.floor(Number(ms)) || 250)); console.log('[qxSig] intervalle mini entre deux recalculs live =', S.liveMs, 'ms (s\'adapte au temps de calcul)'); };
  S.liveInfo = () => {
    const a = S.lock || S.active; if (!a) { console.log('[qxSig] aucune paire active'); return null; }
    const f = S._form, ok = f && f.k.indexOf(a + '|' + S.TF + '|') === 0, all = candlesFor(a, S.TF).slice(-S.MAXC);
    const curOpen = Math.floor((srvNowMs() / 1000) / S.TF) * S.TF, closed = all.length && all[all.length - 1].t >= curOpen ? all.slice(0, -1) : all;
    let t = null; try { t = closed.length > 57 ? trendOf(closed) : null; } catch (_) {}
    const cp = S.last && S.last.prov ? consensus(S.last.prov.sig) : null, tdir = t && t.ok ? t.dir : 0, pd = cp ? (cp.v === 'CALL' ? 1 : cp.v === 'PUT' ? -1 : 0) : 0;
    const info = {
      paire: a, TF: S.TF, suiviLive: S.liveOn ? 'ON' : 'OFF', recalculs: S._liveN, coutMs: Math.round(S._liveCost),
      ouverture: ok ? f.o : '-', haut: ok ? f.h : '-', bas: ok ? f.l : '-', cloture: ok ? f.c : '-', ticks: ok ? f.n : '-',
      corpsPct: ok && f.h > f.l ? Math.round(Math.abs(f.c - f.o) / (f.h - f.l) * 100) : '-', ticksHaussiers: ok ? f.up : '-', ticksBaissiers: ok ? f.dn : '-',
      tendance: t && t.ok ? trendName(t.dir) + ' (' + t.score + ')' : '-',
      consensusLive: cp ? cp.v + ' (' + cp.b + '↑ / ' + cp.s + '↓)' : '-',
      alignement: !pd ? '-' : !tdir ? 'tendance latérale' : pd === tdir ? 'DANS LE SENS de la tendance' : 'CONTRE la tendance'
    };
    console.table(info); return info;
  };
  S.setTrendMode = m => { C.trendMode = m === 'souple' ? 'souple' : 'strict'; console.log('[qxSig] filtre de tendance :', C.trendMode === 'strict' ? 'STRICT (uniquement dans le sens d\'une tendance claire)' : 'SOUPLE (tendance latérale : +1 stratégie requise)'); };
  S.setTrendMin = n => { C.trendMinScore = Math.max(15, Math.min(90, Math.floor(Number(n)) || 40)); console.log('[qxSig] score de tendance minimum = ±' + C.trendMinScore + ' (sur 100)'); };
  S.setTrendExt = x => { C.trendExt = Math.max(0.8, Math.min(8, Number(x) || 3)); console.log('[qxSig] étirement maximum du prix par rapport à l\'EMA20 =', C.trendExt, 'ATR'); };
  S.trendNow = () => {
    const a = S.lock || S.active; if (!a) { console.log('[qxSig] aucune paire active'); return null; }
    let all = candlesFor(a, S.TF); if (all.length > S.MAXC) all = all.slice(-S.MAXC);
    const curOpen = Math.floor((srvNowMs() / 1000) / S.TF) * S.TF, closed = all.length && all[all.length - 1].t >= curOpen ? all.slice(0, -1) : all;
    const t = trendOf(closed); if (!t.ok) { console.log('[qxSig] tendance non évaluable :', t.why); return t; }
    console.log('[qxSig] TENDANCE ' + a + ' TF' + S.TF + 's : ' + trendName(t.dir) + ' (score ' + t.score + ') | supérieure : ' + (t.htf ? trendName(t.htf) : '-') + ' | étirement ' + (fin(t.ext) ? t.ext.toFixed(1) + ' ATR' : '-') + ' | ADX ' + (fin(t.adx) ? t.adx.toFixed(0) : '-'));
    console.table(t.P); return t;
  };
  S.confInfo = () => { const info = { stratMin: Math.max(3, C.minVotes), ecartMin: C.minMargin, famillesMin: C.minFamilies, filtreTendance: C.trendGuard ? C.trendMode + ' (score ≥ ' + C.trendMinScore + ', étirement ≤ ' + C.trendExt + ' ATR)' : 'OFF', fiabiliteMin: Math.round(S.calGate * 100) + ' %', coupeSous: Math.round(S.calMinWr * 100) + ' %', fenetreCalibrage: S.calWindow }; console.table(info); return info; };
  S.setCalGate = x => { S.calGate = Math.max(0, Math.min(0.95, Number(x) || 0)); console.log('[qxSig] seuil de fiabilité du consensus =', S.calGate ? Math.round(S.calGate * 100) + ' %' : 'désactivé'); };
  S.setCalMinWr = x => { S.calMinWr = Math.max(0.3, Math.min(0.8, Number(x) || 0.5)); console.log('[qxSig] une stratégie est coupée sous', Math.round(S.calMinWr * 100), '% de réussite (après', S.calMinSig, 'signaux)'); };
  S.calInfo = () => { const a = S.lock || S.active, c = S.cal[a + '|' + S.TF]; if (!c) { console.log('[qxSig] pas encore de calibrage pour', a, S.TF); return null; } console.table(IDS.filter(id => c.res[id].n).map(id => ({ strategie: 'S' + id + ' ' + STR[id][0], signaux: c.res[id].n, reussite: Math.round(c.res[id].wr * 100) + ' %', etat: c.muted.includes(id) ? 'COUPÉE' : 'active' }))); return c; };

  // ================================================================ THÈME « ALGO HUD » (v7.2.1) : tableau de bord type « Trading Algo · Code Deployment », alimenté par les VRAIES données du script
  const ALGO_CSS = `
    #qx-algo { display: none; padding: 7px 10px 8px; background: linear-gradient(180deg, rgba(0, 24, 48, 0.62), rgba(0, 0, 0, 0.30)); border-bottom: 1px solid rgba(0, 229, 255, 0.30); font-family: 'Orbitron', 'Consolas', monospace; pointer-events: none; }
    #qx-box.qx-algo #qx-algo { display: block; }
    @keyframes qxAlgoScan { 0% { background-position: -60% 0; } 100% { background-position: 160% 0; } }
    @keyframes qxAlgoGlow { 0%, 100% { filter: drop-shadow(0 0 5px rgba(255, 40, 70, 0.65)); } 50% { filter: drop-shadow(0 0 11px rgba(0, 229, 255, 0.70)); } }
    @keyframes qaSpin { to { transform: rotate(360deg); } }
    @keyframes qaPulse { 0%, 100% { box-shadow: 0 0 10px rgba(34, 197, 94, 0.45), inset 0 0 8px rgba(34, 197, 94, 0.2); } 50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.95), inset 0 0 12px rgba(34, 197, 94, 0.35); } }
    #qx-box.qx-algo {
      background-image:
        radial-gradient(ellipse at 50% 0%, rgba(255, 40, 70, 0.22), transparent 62%),
        linear-gradient(rgba(0, 229, 255, 0.055) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 229, 255, 0.055) 1px, transparent 1px),
        repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.028) 0, rgba(255, 255, 255, 0.028) 1px, transparent 1px, transparent 3px),
        linear-gradient(160deg, rgba(4, 14, 34, 0.55), rgba(2, 6, 16, 0.55));
      background-repeat: no-repeat, repeat, repeat, repeat, no-repeat;
      background-size: 100% 100%, 20px 20px, 20px 20px, auto, 100% 100%;
      animation: qxAlgoGlow 4s ease-in-out infinite;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95) !important;
    }
    #qx-box.qx-algo.qx-noanim, #qx-box.qx-algo.qx-noanim #qx-top-bar::after, #qx-box.qx-algo.qx-noanim #qx-algo *, #qx-box.qx-algo.qx-noanim .qx-scope { animation: none !important; }
    @media (prefers-reduced-motion: reduce) { #qx-box.qx-algo, #qx-box.qx-algo #qx-top-bar::after, #qx-box.qx-algo #qx-algo *, #qx-box.qx-algo .qx-scope { animation: none !important; } }
    #qx-box.qx-algo::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #ff2846, #00e5ff); }
    #qx-box.qx-algo::-webkit-scrollbar-track { background: rgba(3, 8, 20, 0.7); }
    #qx-box.qx-algo #qx-top-bar {
      position: relative; overflow: hidden; flex-wrap: wrap;
      background: linear-gradient(100deg, rgba(255, 40, 70, 0.42) 0%, rgba(4, 12, 30, 0.96) 45%, rgba(0, 120, 160, 0.38) 100%) !important;
      border-bottom: 2px solid #ff2846 !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 3px 10px rgba(0, 0, 0, 0.6);
    }
    #qx-box.qx-algo #qx-top-bar::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; pointer-events: none;
      background: linear-gradient(90deg, transparent, #ffffff, transparent) 0 0 / 40% 100% no-repeat;
      animation: qxAlgoScan 2.4s linear infinite;
    }
    #qx-box.qx-algo .qx-flag3d { border: 1px solid rgba(255, 255, 255, 0.85) !important; box-shadow: 0 0 10px rgba(255, 40, 70, 0.8), 3px 4px 6px rgba(0, 0, 0, 0.7) !important; }
    #qx-box.qx-algo .qx-scope { display: block; filter: drop-shadow(0 0 5px #00e5ff); animation: qxSnSpin 8s linear infinite; }
    #qx-box.qx-algo .qx-scope g { stroke: #00e5ff; }
    @media (max-width: 600px) { #qx-box.qx-algo .qx-scope { display: none; } }
    #qx-box.qx-algo .qx-title { font-family: 'Orbitron', 'Impact', 'Arial Black', sans-serif !important; font-size: 15px; letter-spacing: 2px; color: #ffffff !important; text-shadow: 0 0 10px rgba(255, 40, 70, 0.95), 0 0 22px rgba(255, 40, 70, 0.55) !important; }
    #qx-box.qx-algo .qx-sub, #qx-box.qx-algo .qx-clk, #qx-box.qx-algo .qx-mon-h { font-family: 'Orbitron', 'Consolas', monospace; color: #ff9a3c !important; }
    #qx-box.qx-algo .qx-cia-btn {
      font-family: 'Orbitron', 'Consolas', monospace !important; font-weight: 700; border-radius: 2px !important;
      border: 1px solid rgba(0, 229, 255, 0.55) !important;
      background: linear-gradient(180deg, rgba(0, 229, 255, 0.14), rgba(0, 0, 0, 0.55)), rgba(3, 12, 28, 0.95) !important;
      color: #d6f6ff !important; text-shadow: 0 1px 0 #000 !important;
      box-shadow: 0 2px 0 #02101c, 0 0 8px rgba(0, 229, 255, 0.25) !important;
    }
    #qx-box.qx-algo .qx-cia-btn:active { transform: translateY(2px); box-shadow: 0 0 0 #02101c, inset 0 2px 6px rgba(0, 0, 0, 0.6) !important; }
    #qx-box.qx-algo .qx-cia-btn[style*="--qx-on:1"] {
      background: linear-gradient(180deg, #bff6ff 0%, #00e5ff 45%, #006a85 100%) !important; color: #00121a !important; text-shadow: none !important; border-color: #bff6ff !important;
      box-shadow: 0 2px 0 #01212c, 0 0 14px rgba(0, 229, 255, 0.9) !important;
    }
    #qx-box.qx-algo #qx-h { background: rgba(2, 12, 28, 0.82) !important; color: #bfe9ff !important; border-left: 3px solid #00e5ff !important; border-right: 3px solid #ff2846 !important; border-radius: 2px; }
    #qx-box.qx-algo #qx-ctrl { background: rgba(2, 16, 34, 0.66) !important; border: 1px solid rgba(0, 229, 255, 0.36) !important; border-radius: 3px !important; }
    #qx-box.qx-algo #qx-mon { background: rgba(2, 10, 24, 0.72); border-left: 3px solid #ff2846; border-right: 3px solid #00e5ff; border-radius: 2px; }
    #qx-box.qx-algo .qx-card3d { background: linear-gradient(180deg, rgba(0, 229, 255, 0.12), rgba(0, 0, 0, 0.70)) !important; border-left: 3px solid #ff2846 !important; border-radius: 3px !important; }
    #qx-box.qx-algo .qx-cia-table th { color: #7dd3fc; border-bottom-color: rgba(0, 229, 255, 0.5); font-family: 'Orbitron', 'Consolas', monospace; }
    #qx-box.qx-algo .qx-cia-table td { background: rgba(0, 0, 0, 0.5); }
    #qx-box.qx-algo [style*="#6ee7b7"] { color: #7dd3fc !important; }
    #qx-algo .qa-row { display: flex; gap: 7px; flex-wrap: wrap; }
    #qx-algo .qa-card { flex: 1 1 150px; min-width: 0; position: relative; border: 1px solid rgba(0, 229, 255, 0.38); border-radius: 3px; padding: 5px 7px; background: rgba(2, 14, 30, 0.74); box-shadow: inset 0 0 12px rgba(0, 229, 255, 0.08), 0 0 8px rgba(0, 229, 255, 0.12); }
    #qx-algo .qa-card::before { content: ''; position: absolute; left: -1px; top: -1px; width: 9px; height: 9px; border-left: 2px solid #ff2846; border-top: 2px solid #ff2846; }
    #qx-algo .qa-card::after { content: ''; position: absolute; right: -1px; bottom: -1px; width: 9px; height: 9px; border-right: 2px solid #ff2846; border-bottom: 2px solid #ff2846; }
    #qx-algo .qa-h { font-size: 8.5px; font-weight: 700; letter-spacing: 1px; color: #7dd3fc; margin-bottom: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #qx-algo .qa-it { display: flex; align-items: center; gap: 5px; font-size: 9px; line-height: 1.6; color: #cfe8ff; white-space: nowrap; }
    #qx-algo .qa-it i { flex: 0 0 13px; height: 13px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-style: normal; font-size: 9px; font-weight: 900; border: 1px solid #22c55e; color: #22c55e; background: rgba(34, 197, 94, 0.12); box-shadow: 0 0 6px rgba(34, 197, 94, 0.55); }
    #qx-algo .qa-it.wip i { border-color: #fbbf24; color: #fbbf24; background: rgba(251, 191, 36, 0.10); box-shadow: 0 0 6px rgba(251, 191, 36, 0.5); animation: qaSpin 1s linear infinite; }
    #qx-algo .qa-it.no i { border-color: #ef4444; color: #ef4444; background: rgba(239, 68, 68, 0.10); box-shadow: 0 0 6px rgba(239, 68, 68, 0.5); }
    #qx-algo .qa-it span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
    #qx-algo .qa-it b { font-size: 8.5px; color: #7dd3fc; }
    #qx-algo .qa-kv { display: flex; justify-content: space-between; align-items: baseline; font-size: 9.5px; color: #9db4cc; line-height: 1.55; }
    #qx-algo .qa-kv b { font-size: 12px; color: #ffffff; text-shadow: 0 0 6px rgba(255, 255, 255, 0.4); }
    #qx-algo .qa-spark { display: block; width: 100%; height: 30px; margin-top: 3px; overflow: visible; }
    #qx-algo .qa-bar-l { display: flex; justify-content: space-between; font-size: 10px; font-weight: 800; letter-spacing: 1.4px; color: #ffffff; margin: 7px 0 3px; }
    #qx-algo .qa-track { height: 11px; border: 1px solid rgba(34, 197, 94, 0.7); border-radius: 6px; background: rgba(0, 0, 0, 0.65); overflow: hidden; box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.9), 0 0 8px rgba(34, 197, 94, 0.3); }
    #qx-algo #qa-fill { height: 100%; width: 0; border-radius: 6px; background: linear-gradient(90deg, #065f2c, #22c55e 70%, #a7f3a0); box-shadow: 0 0 10px #22c55e; transition: width 0.6s ease; }
    #qx-algo .qa-banner { margin-top: 6px; text-align: center; padding: 5px 6px; font-size: 10.5px; font-weight: 900; letter-spacing: 1.5px; border: 1.5px solid #22c55e; border-radius: 6px; color: #eaffea; background: linear-gradient(180deg, rgba(34, 197, 94, 0.25), rgba(2, 40, 18, 0.80)); text-shadow: 0 0 8px rgba(34, 197, 94, 0.8); animation: qaPulse 2.2s ease-in-out infinite; }
    #qx-algo .qa-banner.scan { border-color: #38bdf8; color: #bae6fd; background: rgba(2, 24, 48, 0.72); text-shadow: 0 0 8px rgba(56, 189, 248, 0.7); animation: none; box-shadow: 0 0 10px rgba(56, 189, 248, 0.4); }
    #qx-algo .qa-banner.put { border-color: #ff2846; color: #fff0f2; background: linear-gradient(180deg, rgba(255, 40, 70, 0.30), rgba(60, 0, 10, 0.88)); text-shadow: 0 0 8px rgba(255, 40, 70, 0.9); animation: none; box-shadow: 0 0 18px rgba(255, 40, 70, 0.7), inset 0 0 10px rgba(255, 40, 70, 0.3); }
    #qx-algo .qa-banner.call { font-size: 11.5px; }
    #qx-algo .qa-meta { margin-top: 5px; font-size: 8.5px; color: #8fb3d6; letter-spacing: 0.5px; display: flex; flex-wrap: wrap; gap: 3px 10px; justify-content: space-between; }
    #qx-algo .qa-meta b { color: #ffffff; }
  `;
  const algoStyle = document.createElement('style'); algoStyle.id = 'qx-algo-css'; algoStyle.textContent = ALGO_CSS; document.head.appendChild(algoStyle);

  const algoHud = document.createElement('div');
  algoHud.id = 'qx-algo';
  algoHud.innerHTML = `
    <div class="qa-row">
      <div class="qa-card">
        <div class="qa-h">&lt;/&gt; DÉPLOIEMENT DES STRATÉGIES</div>
        <div class="qa-it" data-k="s"><i>✔</i><span>Compilation des stratégies</span><b></b></div>
        <div class="qa-it" data-k="c"><i>✔</i><span>Calibrage de la paire</span><b></b></div>
        <div class="qa-it" data-k="p"><i>✔</i><span>Paire au meilleur gain</span><b></b></div>
        <div class="qa-it" data-k="h"><i>✔</i><span>Horloge Quotex synchro</span><b></b></div>
        <div class="qa-it" data-k="a"><i>✔</i><span>Analyse en direct</span><b></b></div>
      </div>
      <div class="qa-card">
        <div class="qa-h">◉ PERFORMANCE EN DIRECT</div>
        <div class="qa-kv"><span>Trades</span><b id="qa-tr">0</b></div>
        <div class="qa-kv"><span>Réussite</span><b id="qa-wr">--</b></div>
        <div class="qa-kv"><span>P&amp;L net</span><b id="qa-pl">--</b></div>
        <svg class="qa-spark" id="qa-spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"></svg>
      </div>
    </div>
    <div class="qa-bar-l"><span id="qa-bt">DÉPLOIEMENT…</span><span id="qa-bp">0%</span></div>
    <div class="qa-track"><div id="qa-fill"></div></div>
    <div class="qa-banner scan" id="qa-banner">⟳ SCAN EN COURS…</div>
    <div class="qa-meta" id="qa-meta"></div>
  `;
  (function () { const bw = document.getElementById('qx-body-wrap'); if (bw && bw.parentNode === box) box.insertBefore(algoHud, bw); else box.appendChild(algoHud); })();

  function algoBars(vals) {
    const W = 100, H = 30, n = 8;
    if (!vals.length) { let h = ''; for (let i = 0; i < n; i++) { const bh = 5 + i * 2.6; h += '<rect x="' + (i * 12.5 + 1) + '" y="' + (H - bh) + '" width="9" height="' + bh + '" fill="rgba(125,211,252,0.18)"/>'; } return h; }
    const v = vals.slice(-n), mn = Math.min(0, ...v), mx = Math.max(0, ...v), rg = (mx - mn) || 1;
    let bars = '', pts = [];
    v.forEach((x, i) => {
      const y = H - 4 - ((x - mn) / rg) * (H - 9), bx = i * (W / n) + 1, col = x >= 0 ? '#22c55e' : '#ef4444';
      bars += '<rect x="' + bx.toFixed(1) + '" y="' + y.toFixed(1) + '" width="9" height="' + Math.max(1.5, H - y).toFixed(1) + '" fill="' + col + '" fill-opacity="0.85"/>';
      pts.push((bx + 4.5).toFixed(1) + ',' + (y - 1.5).toFixed(1));
    });
    const last = pts[pts.length - 1].split(','), lc = v[v.length - 1] >= 0 ? '#86efac' : '#fca5a5';
    return bars + (pts.length > 1 ? '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + lc + '" stroke-width="1.4" stroke-linejoin="round"/>' : '') +
      '<polygon points="' + (+last[0] + 3.5).toFixed(1) + ',' + (+last[1] - 1.5).toFixed(1) + ' ' + (+last[0] - 2).toFixed(1) + ',' + (+last[1] - 4.5).toFixed(1) + ' ' + (+last[0] - 2).toFixed(1) + ',' + (+last[1] + 1.5).toFixed(1) + '" fill="' + lc + '"/>';
  }
  function algoUpdate() {
    try {
      const hud = document.getElementById('qx-algo'); if (!hud) return;
      const on = S.theme === 'algo' && !S.collapsed;
      hud.style.display = on ? '' : 'none'; if (!on) return;
      const a = S.lock || S.active, key = a + '|' + S.TF, L = S.last, total = IDS.length;
      const ready = L && !L.wait ? (L.ready || 0) : 0, cal = S.cal && S.cal[key], bp = S._bpLast;
      const items = {
        s: { v: total ? Math.min(1, ready / total) : 0, t: ready + '/' + total },
        c: { v: !S.calOn ? 1 : S._calBusy ? 0.5 : cal ? 1 : 0, t: !S.calOn ? 'OFF' : S._calBusy ? '…' : cal ? cal.muted.length + ' coupée(s)' : (S._calWhy || '…') },
        p: !S.bestPay ? { v: 1, t: 'OFF' } : S._bpErr ? { v: 0, t: 'ERREUR' } : (bp && bp.best) ? { v: (!bp.cur || bp.cur.pct >= bp.best.pct) ? 1 : 0.5, t: (bp.cur ? bp.cur.pct : bp.best.pct) + '% · ' + Math.max(0, Math.ceil((S._bpAt - Date.now()) / 1000)) + 's' } : { v: S._bpBusy ? 0.5 : 0.5, t: S._bpBusy ? 'scan…' : Math.max(0, Math.ceil((S._bpAt - Date.now()) / 1000)) + 's' },
        h: { v: S._srvSynced ? 1 : 0, t: S._srvSynced ? 'OK' : '…' },
        a: { v: L && !L.wait ? 1 : 0, t: L && !L.wait ? 'TF' + S.TF + 's' : '…' }
      };
      let sum = 0, n = 0;
      for (const k in items) {
        const it = items[k], el = hud.querySelector('.qa-it[data-k="' + k + '"]'); sum += it.v; n++;
        if (!el) continue;
        el.className = 'qa-it' + (it.v >= 1 ? '' : it.v > 0 ? ' wip' : ' no');
        el.querySelector('i').textContent = it.v >= 1 ? '✔' : it.v > 0 ? '◌' : '✖';
        el.querySelector('b').textContent = it.t;
      }
      const pct = Math.round(100 * sum / n);
      document.getElementById('qa-fill').style.width = pct + '%';
      document.getElementById('qa-bp').textContent = pct + '%';
      document.getElementById('qa-bt').textContent = pct >= 100 ? 'SYSTÈME PRÊT' : 'DÉPLOIEMENT…';
      // performance en direct (trades de la session, démo)
      const closed = S._trades.filter(t => t.status === 'win' || t.status === 'loss').slice().sort((x, y) => (x.closeTimeMs || 0) - (y.closeTimeMs || 0));
      const wins = closed.filter(t => t.status === 'win').length, losses = closed.length - wins;
      const pr = bp && (bp.cur || bp.best), payout = (pr ? pr.pct : 85) / 100, hasStake = S._trades.some(t => t.stake != null);
      let run = 0; const cum = closed.map(t => { const st = t.stake != null ? t.stake : 1; run += t.status === 'win' ? st * payout : -st; return run; });
      const wr = closed.length ? Math.round(100 * wins / closed.length) : null;
      document.getElementById('qa-tr').textContent = String(S._trades.length);
      const wrEl = document.getElementById('qa-wr'); wrEl.textContent = wr == null ? '--' : wr + '%'; wrEl.style.color = wr == null ? '#ffffff' : wr >= 55 ? '#4ade80' : wr >= 50 ? '#fbbf24' : '#f87171';
      const plEl = document.getElementById('qa-pl'); plEl.textContent = closed.length ? (run >= 0 ? '+' : '') + run.toFixed(2) + (hasStake ? ' $' : ' u') : '--'; plEl.style.color = !closed.length ? '#ffffff' : run >= 0 ? '#4ade80' : '#f87171';
      document.getElementById('qa-spark').innerHTML = algoBars(cum);
      // bannière : signal en cours > système prêt > scan
      const cs = L && L.conf ? consensus(L.conf.sig) : null, ban = document.getElementById('qa-banner');
      if (cs && (cs.v === 'CALL' || cs.v === 'PUT')) {
        const q = calQuality(key, L.conf.sig, cs.v);
        ban.className = 'qa-banner ' + (cs.v === 'CALL' ? 'call' : 'put');
        ban.textContent = (cs.v === 'CALL' ? '▲ SIGNAL CALL · ' + cs.b : '▼ SIGNAL PUT · ' + cs.s) + ' stratégies' + (q != null ? ' · fiabilité ' + Math.round(q * 100) + '%' : '');
      } else if (pct >= 100) { ban.className = 'qa-banner'; ban.textContent = '✔ STRATÉGIES DÉPLOYÉES · SIGNAUX EN DIRECT ›››'; }
      else { ban.className = 'qa-banner scan'; ban.textContent = '⟳ SCAN EN COURS…'; }
      // ligne d'infos
      const nm = a ? String(a).replace(/_otc$/i, ' (OTC)').replace(/^([A-Za-z]{3})([A-Za-z]{3})/, '$1/$2').toUpperCase() : '--';
      const ms = S.autoRefresh ? Math.max(0, S._nextRefreshMs - Date.now()) : -1, mm = ms < 0 ? 'OFF' : String(Math.floor(ms / 60000)).padStart(2, '0') + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0');
      document.getElementById('qa-meta').innerHTML = '<span>PAIRE <b>' + nm + '</b>' + (pr ? ' · <b>' + pr.pct + '%</b>' : '') + '</span><span>TF <b>' + S.TF + 's</b></span><span>MAJ <b>' + mm + '</b></span><span>AUTO-TRADE <b>' + (S.autoTrade ? 'ON' : 'OFF') + '</b></span><span>INSPECTION <b>' + inspMM() + '</b></span>';
    } catch (e) { /* le tableau de bord ne doit jamais gêner l'analyse */ }
  }
  const algoTimer = setInterval(algoUpdate, 1000);
  setTimeout(algoUpdate, 300);


  // ================================================================ v7.16.0 : INSPECTEUR DE PLATEFORME (toutes les 30 min) + INTERCEPTION PASSIVE DES BOUTONS
  // Inspecte le terminal Quotex (boutons CALL/PUT, mise, durée, horloge, bouton de paire, démo/réel, inventaire de TOUS les boutons),
  // compare avec l'inspection précédente, corrige les sélecteurs cassés, met en pause l'EXEC auto si le terminal est incohérent.
  // L'interception des clics est PASSIVE : elle n'empêche, ne bloque et ne modifie jamais un clic.
  Object.assign(S, {
    insp: { on: true, everySec: 120, nextAt: Date.now() + 8000, snap: null, prevSnap: null, count: 0, changes: [], busy: false, retry: 0, notifyTg: true, autoHeal: true, guardTrade: true, pausedTrade: false },
    btnIntercept: true, btnLogMax: 300, _btnLog: [], _btnStats: {}
  });
  const hash32 = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(16); };
  const isOwnUi = el => !!(el && el.closest && el.closest('#qx-box,#qx-sig2,#qx-bp-toast'));
  const btnSigOf = el => {
    const tk = tokensOf(el).filter(t => !/\d{3,}|^(active|hover|focus|selected|disabled|pressed|open|opened)$/i.test(t)).slice(0, 3).join('.');
    return el.tagName.toLowerCase() + (tk ? '.' + tk : '') + '|' + normTxt(el.innerText || el.textContent || el.value).replace(/\d+/g, '#').slice(0, 24);   // chiffres neutralisés (gains, minuteurs)
  };
  const probe = fn => { try { return fn(); } catch (_) { return null; } };
  function inventoryButtons() {
    const out = [];
    document.querySelectorAll('button,[role=button],a[href],[class*=btn],[class*=button],input[type=button],input[type=submit]').forEach(el => {
      if (out.length >= 600 || isOwnUi(el) || !isVisible(el) || el.querySelector('button,[role=button]')) return;
      out.push(btnSigOf(el));
    });
    return out;
  }
  const elInfo = (el, extra) => el ? Object.assign({ ok: true, sel: probe(() => cssPath(el)) || '', txt: normTxt(el.tagName === 'INPUT' ? el.value : (el.innerText || el.textContent)).slice(0, 30), vis: isVisible(el), dis: isDisabledEl(el) }, extra || {}) : { ok: false, sel: '', txt: '', vis: false, dis: false };

  function takeSnapshot() {
    const sb = probe(scanButtons) || { CALL: null, PUT: null };
    const keys = [...new Set(inventoryButtons())].sort();
    const stake = probe(findStakeInput), exp = probe(findExpControl), clk = probe(findClockEl), pair = probe(bpTrigger);
    return {
      at: Date.now(), url: location.origin + location.pathname, demo: /demo/i.test(location.href),
      call: elInfo(sb.CALL && sb.CALL.el, { sc: sb.CALL ? sb.CALL.sc : 0 }),
      put: elInfo(sb.PUT && sb.PUT.el, { sc: sb.PUT ? sb.PUT.sc : 0 }),
      stake: elInfo(stake, { val: stake ? stake.value : null }),
      exp: elInfo(exp, { lu: exp ? readExpTxt(exp) : '' }),
      clock: elInfo(clk, { lu: clk ? normTxt(clk.textContent) : '' }),
      pair: elInfo(pair),
      tfb: elInfo(probe(tfTriggerEl), { lu: readTerminalTF() }),
      tf: S.TF, asset: S.lock || S.active || null, feedAssets: Object.keys(S.ticks || {}).length,
      nBtn: keys.length, keys, hash: hash32(keys.join('\n'))
    };
  }
  function diffSnap(a, b) {
    const ch = []; if (!a) return ch;
    if (a.demo !== b.demo) ch.push({ lvl: b.demo ? 'info' : 'crit', msg: 'page ' + (b.demo ? 'DÉMO' : 'NON DÉMO (compte réel ?)') });
    if (a.url !== b.url) ch.push({ lvl: 'info', msg: 'adresse modifiée : ' + b.url });
    [['call', 'bouton CALL', 'crit'], ['put', 'bouton PUT', 'crit'], ['stake', 'champ de mise', 'warn'], ['exp', 'contrôle de durée', 'warn'], ['clock', 'horloge Quotex', 'warn'], ['pair', 'bouton de paire', 'warn'], ['tfb', 'bouton TF', 'warn']].forEach(([k, nm, lv]) => {
      if (!a[k] || !b[k]) return;
      if (a[k].ok && !b[k].ok) ch.push({ lvl: lv, msg: nm + ' INTROUVABLE' });
      else if (!a[k].ok && b[k].ok) ch.push({ lvl: 'info', msg: nm + ' retrouvé' });
      else if (a[k].ok && b[k].ok && a[k].sel !== b[k].sel) ch.push({ lvl: 'warn', msg: nm + ' : emplacement modifié' });
    });
    const A = new Set(a.keys), B = new Set(b.keys), added = b.keys.filter(x => !A.has(x)), removed = a.keys.filter(x => !B.has(x));
    if (added.length + removed.length >= 3) ch.push({ lvl: 'warn', msg: 'boutons : +' + added.length + ' / −' + removed.length, added: added.slice(0, 8), removed: removed.slice(0, 8) });
    return ch;
  }
  function healAfter(snap, ch) {
    const fixed = [], lost = ch.filter(c => /INTROUVABLE|modifié/.test(c.msg)).map(c => c.msg);
    const has = w => lost.some(m => m.indexOf(w) >= 0);
    if (has('CALL') || has('PUT')) S._btnCache = {};
    if (has('mise')) S._stakeEl = null;
    if (has('durée')) S._expEl = null;
    if (has('horloge')) { S._clkEl = null; S._clkFindAt = 0; }
    if (has('paire')) S._bpTrigEl = null;
    [['callSelector', 'CALL'], ['putSelector', 'PUT'], ['stakeSelector', 'mise'], ['expSelector', 'durée'], ['bpTrigSel', 'paire'], ['clkSel', 'horloge']].forEach(([p, nm]) => {
      const sel = S[p]; if (!sel) return; let ok = false;
      try { const e = document.querySelector(sel); ok = !!(e && isVisible(e)); } catch (_) {}
      if (!ok) { S[p] = null; fixed.push(nm); }
    });
    if (fixed.length) { S._btnCache = {}; S._stakeEl = null; S._expEl = null; S._bpTrigEl = null; }
    return fixed;
  }
  function inspNotify(ch, why, extra) {
    const ic = { crit: '🔴', warn: '🟠', info: '🟢' }, lines = ch.map(c => ic[c.lvl] + ' ' + c.msg).concat(extra || []);
    console.log('[qxSig] INSPECTION (' + why + ') :\n' + lines.join('\n'));
    try { bpToast('qxSig · inspection : ' + lines.join(' · '), ch.some(c => c.lvl === 'crit') ? 12000 : 7000); } catch (_) {}
    if (S.insp.notifyTg && S.tgToken && S.tgChatId && ch.some(c => c.lvl !== 'info')) sendTelegramText('<b>🛰 qxSig · inspection plateforme</b> (' + why + ')\n' + lines.join('\n'), { type: 'inspect' });
  }
  function inspectPlatform(why) {
    const I = S.insp; if (I.busy) return null; I.busy = true;
    try {
      const snap = takeSnapshot(), prev = I.snap, first = !prev;
      I.prevSnap = prev; I.snap = snap; I.count++; I.nextAt = Date.now() + I.everySec * 1000;
      const ch = diffSnap(prev, snap), extra = [];
      if (I.autoHeal) { const fx = healAfter(snap, ch); if (fx.length) extra.push('🔧 sélecteurs périmés effacés (redétection auto) : ' + fx.join(', ')); }
      const critical = !snap.call.ok || !snap.put.ok || (S.demoOnly && !snap.demo);
      if (I.guardTrade) {
        if (critical && S.autoTrade) { S.autoTrade = false; I.pausedTrade = true; extra.push('⏸ EXEC auto mise en PAUSE (terminal incohérent)'); try { render(); } catch (_) {} }
        else if (!critical && I.pausedTrade) { S.autoTrade = true; I.pausedTrade = false; extra.push('▶ EXEC auto reprise (terminal de nouveau cohérent)'); try { render(); } catch (_) {} }
      }
      if (critical && I.retry < 6) { I.retry++; I.nextAt = Date.now() + 5000; }
      else if (!critical) { I.retry = 0; const miss = ['stake', 'exp', 'clock', 'pair', 'tfb'].filter(k => snap[k] && !snap[k].ok); if (miss.length && (I.retryMiss || 0) < 4) { I.retryMiss = (I.retryMiss || 0) + 1; I.nextAt = Date.now() + 8000; } else if (!miss.length) I.retryMiss = 0; }   // contre-vérification rapide avant de conclure
      I.changes.push({ at: snap.at, why, ch, extra }); if (I.changes.length > 50) I.changes.shift();
      if (first) console.log('[qxSig] INSPECTION initiale (' + why + ') : CALL ' + (snap.call.ok ? '✔' : '✘') + ' · PUT ' + (snap.put.ok ? '✔' : '✘') + ' · mise ' + (snap.stake.ok ? '✔' : '✘') + ' · durée ' + (snap.exp.ok ? '✔' : '✘') + ' · horloge ' + (snap.clock.ok ? '✔' : '✘') + ' · paire ' + (snap.pair.ok ? '✔' : '✘') + ' · ' + snap.nBtn + ' boutons · démo ' + (snap.demo ? '✔' : '✘'));
      else if (ch.length || extra.length) inspNotify(ch, why, extra);
      else console.log('[qxSig] inspection (' + why + ') : aucun changement (' + snap.nBtn + ' boutons)');
      return snap;
    } catch (e) { console.warn('[qxSig] inspection en erreur :', e); return null; }
    finally { I.busy = false; }
  }
  // ---- interception passive de TOUS les boutons (jamais de preventDefault / stopPropagation)
  const onBtnIntercept = ev => {
    if (!S.btnIntercept) return;
    try {
      const t = ev.target; if (!t || !t.closest) return;
      const el = t.closest('button,[role=button],a,[class*=btn],[class*=button],input[type=button],input[type=submit]');
      if (!el || isOwnUi(el)) return;
      const sig = btnSigOf(el), txt = normTxt(el.innerText || el.textContent || el.value).slice(0, 30);
      const kind = BTN_TXT.CALL.test(txt) ? 'CALL' : BTN_TXT.PUT.test(txt) ? 'PUT' : '';
      const known = !S.insp.snap || S.insp.snap.keys.indexOf(sig) >= 0;
      const rec = { t: Date.now(), heure: fmtQx(srvNowMs(), true), txt, sig, sel: cssPath(el), kind, user: ev.isTrusted, dis: isDisabledEl(el), nouveau: !known };
      S._btnLog.push(rec); if (S._btnLog.length > S.btnLogMax) S._btnLog.shift();
      const st = S._btnStats[sig] || (S._btnStats[sig] = { n: 0, txt, sel: rec.sel, last: 0 }); st.n++; st.last = rec.t; st.sel = rec.sel;
      if (Object.keys(S._btnStats).length > 500) delete S._btnStats[Object.keys(S._btnStats)[0]];
    } catch (_) {}
  };
  document.addEventListener('click', onBtnIntercept, true);
  const inspTimer = setInterval(() => { if (S.insp.on && !S.insp.busy && Date.now() >= S.insp.nextAt) inspectPlatform(S.insp.retry ? 'contre-vérification' : 'auto ' + Math.round(S.insp.everySec / 60) + ' min'); }, 1000);
  setTimeout(() => inspectPlatform('démarrage'), 6000);
  function inspMM() { const I = S.insp; if (!I || !I.on) return 'OFF'; const ms = Math.max(0, I.nextAt - Date.now()); return String(Math.floor(ms / 60000)).padStart(2, '0') + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0'); }
  const _sat = S.setAutoTrade; S.setAutoTrade = on => { S.insp.pausedTrade = false; return _sat(on); };   // un choix manuel annule la reprise automatique
  S.inspectNow = () => inspectPlatform('manuel');
  S.detectAll = () => {
    S._btnCache = {}; S._stakeEl = null; S._expEl = null; S._bpTrigEl = null;   // on repart de zéro : tout est redétecté
    const snap = inspectPlatform('détection complète') || S.insp.snap; if (!snap) { console.log('[qxSig] détection impossible pour le moment'); return null; }
    const rows = [
      ['ACHAT (CALL)', snap.call, snap.call.txt || '', "S.learn('CALL')"],
      ['VENTE (PUT)', snap.put, snap.put.txt || '', "S.learn('PUT')"],
      ['DURÉE (EXP)', snap.exp, snap.exp.lu || '', 'S.learnExp()'],
      ['PÉRIODE (TF)', snap.tfb, snap.tfb && snap.tfb.lu ? snap.tfb.lu + ' s' : '', 'S.detectNow()'],
      ['PAIRE', snap.pair, snap.asset || '', 'S.learnAssetBtn()'],
      ['MISE', snap.stake, snap.stake.val != null ? snap.stake.val : '', 'S.learnStake()'],
      ['HORLOGE', snap.clock, snap.clock.lu || '', 'S.inspectInfo()']
    ];
    console.table(rows.map(([nm, e, lu, fix]) => ({ élément: nm, trouvé: !!(e && e.ok), visible: !!(e && e.vis), désactivé: !!(e && e.dis), lu: lu, sélecteur: (e && e.sel) || '', réparation: e && e.ok ? '' : fix })));
    const miss = rows.filter(r => !(r[1] && r[1].ok));
    console.log(miss.length ? '[qxSig] DÉTECTION : ' + (rows.length - miss.length) + '/' + rows.length + ' éléments trouvés — manquants : ' + miss.map(r => r[0] + ' → ' + r[3]).join(' ; ') + ' (nouvelle vérification automatique dans quelques secondes)' : '[qxSig] DÉTECTION COMPLÈTE : ' + rows.length + '/' + rows.length + ' éléments trouvés (achat, vente, durée, période, paire, mise, horloge)');
    return { trouves: rows.length - miss.length, total: rows.length, manquants: miss.map(r => r[0]) };
  };
  setTimeout(() => { try { S.detectAll(); } catch (_) {} }, 10000);   // tableau complet au démarrage
  S.inspectInfo = () => {
    const s = S.insp.snap || inspectPlatform('manuel'); if (!s) return null;
    console.table(['call', 'put', 'stake', 'exp', 'tfb', 'pair', 'clock'].map(k => ({ élément: k, trouvé: s[k].ok, visible: s[k].vis, désactivé: s[k].dis, texte: s[k].txt, lu: s[k].lu || s[k].val || '', sélecteur: s[k].sel })));
    console.log('[qxSig] démo:', s.demo, '· boutons:', s.nBtn, '· paire:', s.asset, '· TF:', s.tf + 's', '· prochaine inspection dans', inspMM(), '· inspections:', S.insp.count, '· EXEC auto en pause (inspecteur):', S.insp.pausedTrade);
    return s;
  };
  S.inspectChanges = () => { console.log(S.insp.changes.filter(c => c.ch.length || c.extra.length)); return S.insp.changes; };
  S.inspectToggle = on => { S.insp.on = on !== false; S.insp.nextAt = Date.now() + S.insp.everySec * 1000; console.log('[qxSig] inspection plateforme =', S.insp.on ? 'ON (toutes les ' + Math.round(S.insp.everySec / 60) + ' min)' : 'OFF'); };
  S.setInspectEvery = sec => { S.insp.everySec = Math.max(60, Number(sec) || 1800); S.insp.nextAt = Date.now() + S.insp.everySec * 1000; console.log('[qxSig] inspection toutes les', S.insp.everySec, 's'); };
  S.inspGuard = on => { S.insp.guardTrade = on !== false; console.log('[qxSig] garde EXEC auto (pause si terminal incohérent) =', S.insp.guardTrade ? 'ON' : 'OFF'); };
  S.inspHeal = on => { S.insp.autoHeal = on !== false; console.log('[qxSig] auto-correction des sélecteurs =', S.insp.autoHeal ? 'ON' : 'OFF'); };
  S.inspTg = on => { S.insp.notifyTg = on !== false; console.log('[qxSig] alertes Telegram d\'inspection =', S.insp.notifyTg ? 'ON' : 'OFF'); };
  S.interceptToggle = on => { S.btnIntercept = on !== false; console.log('[qxSig] interception des boutons =', S.btnIntercept ? 'ON (passive)' : 'OFF'); };
  S.btnLog = (n = 30) => { const r = S._btnLog.slice(-n); console.table(r.map(x => ({ heure: x.heure, bouton: x.txt, sens: x.kind, source: x.user ? 'humain' : 'script', désactivé: x.dis, nouveau: x.nouveau, sélecteur: x.sel }))); return r; };
  S.btnStats = (n = 20) => { const r = Object.values(S._btnStats).sort((a, b) => b.n - a.n).slice(0, n); console.table(r.map(x => ({ bouton: x.txt, clics: x.n, sélecteur: x.sel }))); return r; };

  const fitTimer = setInterval(fitPanel, 1000);
  S.stop = () => {
    clearInterval(inspTimer); document.removeEventListener('click', onBtnIntercept, true);
    if (S._learnOff) S._learnOff();
    if (S._expLearnOff) S._expLearnOff();
    clearInterval(expTimer); clearInterval(fitTimer); try { clearInterval(pmTimer); clearInterval(followTimer); } catch (_) {}
    if (S._stakeLearnOff) S._stakeLearnOff();
    clearInterval(clkTimer); if (S._clkMO) S._clkMO.disconnect();
    clearInterval(bpTimer); clearInterval(pairTimer); clearInterval(calTimer); clearInterval(algoTimer); try { algoHud.remove(); algoStyle.remove(); } catch (_) {} if (S._bpLearnOff) S._bpLearnOff(); if (S._bpLearnRowOff) S._bpLearnRowOff(); const _bt = document.getElementById('qx-bp-toast'); if (_bt) _bt.remove();
    if (_bfx) _bfx.remove();
    try { if (_actx) _actx.close(); } catch (_) {}
    const sf = document.getElementById('qx-sniper-font'); if (sf) sf.remove();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (_) {} }
    clearTimeout(openTimeout); clearInterval(uiTimer); clearInterval(domTimer); clearInterval(posTimer); clearInterval(refreshTimer); clearTimeout(flashT);
    window.removeEventListener('resize', onResizeLayout);
    window.removeEventListener('orientationchange', onOrient);
    if (window.visualViewport) window.visualViewport.removeEventListener('resize', onResizeLayout);
    window.removeEventListener('blur', onDocPointerUp);
    document.removeEventListener('pointermove', onDocPointerMove);
    document.removeEventListener('pointerup', onDocPointerUp);
    document.removeEventListener('touchend', unlockVoice, true);
    document.removeEventListener('pointerdown', unlockVoice, true);
    if (topBar) { topBar.removeEventListener('pointerdown', onTopBarPointerDown); topBar.removeEventListener('pointercancel', onDocPointerUp); }
    box.removeEventListener('click', onBoxClick);
    if (ro) ro.disconnect();
    if (document.removeEventListener) document.removeEventListener('click', onClick, true);
    if (mo) mo.disconnect();
    WebSocket.prototype.send = origSend; window.WebSocket = OrigWS;
    box.remove(); miniStyle.remove();
    const st = document.getElementById('qx-cia-style'); if (st) st.remove();
    // MODIF 8 : retrait de la feuille de style ALIEN/SPIDER/FORMES
    const st2 = document.getElementById('qx-cia-style2'); if (st2) st2.remove();
    try { clearInterval(S._sig2Tick); const w2 = document.getElementById('qx-sig2'); if (w2) w2.remove(); const s2 = document.getElementById('qx-sig2-style'); if (s2) s2.remove(); S.sig2Open = false; } catch (_) {}
    delete window.__qxSig; console.log('[qxSig] arrêté');
  };
  S.showAll();   // toutes les cases visibles dès le démarrage
  setTimeout(() => { try { if (window.innerWidth >= 900) S.sig2(true); } catch (_) {} }, 1800);   // v7.4.0 : le panneau SIGNAUX glisse hors du panneau principal (fermer : __qxSig.sig2(false))

  // ================================================================ v7.33.0 : PANNEAU « PREMIER SIGNAL » (génération du tout premier signal de la session)
  Object.assign(S, { firstOpen: true, firstSig: null });
  const FIRST_CSS = `
    #qx-first { position: fixed; left: 8px; bottom: 8px; z-index: 2147483645; width: min(300px, calc(100vw - 16px)); box-sizing: border-box; font: 11px/1.35 Consolas, 'Courier New', monospace; color: #e2e8f0; background: rgba(6, 14, 24, 0.88); border: 1px solid rgba(0, 229, 255, 0.55); border-radius: 6px; box-shadow: 0 0 14px rgba(0, 229, 255, 0.25); backdrop-filter: blur(4px); display: none; user-select: none; }
    #qx-first-h { display: flex; justify-content: space-between; align-items: center; padding: 5px 9px; cursor: move; font-weight: bold; letter-spacing: 2px; font-size: 10px; color: #67e8f9; border-bottom: 1px solid rgba(0, 229, 255, 0.3); touch-action: none; }
    #qx-first-x { cursor: pointer; padding: 0 4px; color: #94a3b8; }
    #qx-first-b { padding: 7px 10px 8px; }
    #qx-first-b .r { display: flex; justify-content: space-between; gap: 8px; padding: 1px 0; }
    #qx-first-b .k { color: #94a3b8; }
    #qx-first-dir { font-size: 20px; font-weight: bold; text-align: center; letter-spacing: 2px; padding: 4px 0 6px; }
    #qx-first-res { margin-top: 5px; padding: 4px 0; text-align: center; font-weight: bold; letter-spacing: 2px; border-radius: 3px; }
    @media (max-width: 600px), (pointer: coarse) { #qx-first { font-size: 10.5px; width: min(260px, calc(100vw - 16px)); } #qx-first-dir { font-size: 17px; } }
  `;
  function firstEnsure() {
    let w = document.getElementById('qx-first'); if (w) return w;
    try { const old = document.getElementById('qx-first-style'); if (old) old.remove(); const st = document.createElement('style'); st.id = 'qx-first-style'; st.textContent = FIRST_CSS; document.head.appendChild(st); } catch (_) {}
    w = document.createElement('div'); w.id = 'qx-first';
    w.innerHTML = '<div id="qx-first-h"><span>PREMIER SIGNAL</span><span id="qx-first-x" title="Fermer">✕</span></div><div id="qx-first-b"></div>';
    document.body.appendChild(w);
    w.querySelector('#qx-first-x').addEventListener('click', ev => { ev.stopPropagation(); S.firstPanel(false); });
    const hd = w.querySelector('#qx-first-h'); let dr = null;   // déplacement souris / tactile
    hd.addEventListener('pointerdown', ev => { if (ev.target && ev.target.id === 'qx-first-x') return; const r = w.getBoundingClientRect(); dr = { dx: ev.clientX - r.left, dy: ev.clientY - r.top }; try { hd.setPointerCapture(ev.pointerId); } catch (_) {} ev.preventDefault(); });
    hd.addEventListener('pointermove', ev => { if (!dr) return; const r = w.getBoundingClientRect(); const L = Math.min(Math.max(ev.clientX - dr.dx, 0), Math.max(0, window.innerWidth - r.width)), T = Math.min(Math.max(ev.clientY - dr.dy, 0), Math.max(0, window.innerHeight - r.height)); w.style.left = L + 'px'; w.style.top = T + 'px'; w.style.bottom = 'auto'; });
    const end = () => { dr = null; }; hd.addEventListener('pointerup', end); hd.addEventListener('pointercancel', end);
    return w;
  }
  function firstPaint() {
    const w = firstEnsure();
    if (!S.firstOpen) { w.style.display = 'none'; return; }
    w.style.display = 'block';
    const b = w.querySelector('#qx-first-b'), F = S.firstSig, row = (k, v) => '<div class="r"><span class="k">' + k + '</span><span>' + v + '</span></div>';
    const nice = a => escHtml(String(a || '-').replace(/_otc$/i, ' OTC').replace(/_/g, ' '));
    let html;
    if (!F) {
      html = '<div style="text-align:center;color:#94a3b8;padding:6px 0">En attente du premier signal de la session…</div>'
        + row('Paire suivie', nice(S.lock || S.active)) + row('TF', S.TF >= 60 ? S.TF / 60 + 'm' : S.TF + 's');
    } else {
      const call = F.direction === 'CALL', col = call ? '#34d399' : '#f87171', tfl = F.tf >= 60 ? F.tf / 60 + 'm' : F.tf + 's';
      const left = Math.max(0, Math.ceil((F.expiresAtMs - srvNowMs()) / 1000));
      let rt, rc, rb;
      if (F.res === 'win') { rt = 'WIN ✔'; rc = '#34d399'; rb = 'rgba(52,211,153,0.18)'; }
      else if (F.res === 'loss') { rt = 'LOSS ✘'; rc = '#f87171'; rb = 'rgba(248,113,113,0.18)'; }
      else if (F.res === 'tie') { rt = 'ÉGALITÉ'; rc = '#fbbf24'; rb = 'rgba(251,191,36,0.18)'; }
      else if (left > 0) { rt = 'EN COURS · ' + left + ' s'; rc = '#67e8f9'; rb = 'rgba(103,232,249,0.12)'; }
      else { rt = 'RÉSULTAT EN ATTENTE…'; rc = '#94a3b8'; rb = 'rgba(148,163,184,0.12)'; }
      const mode = F.t && F.t.status === 'void' ? 'ordre non passé' : F.mode;
      html = '<div id="qx-first-dir" style="color:' + col + '">' + (call ? '▲ CALL' : '▼ PUT') + '</div>'
        + row('Heure', escHtml(fmtQx(F.entryTimeMs, true))) + row('Paire', nice(F.asset)) + row('TF / Exp', tfl + ' / ' + escHtml(F.period))
        + row('Entrée', escHtml(String(F.entryPrice))) + row('Sortie', F.closePrice != null ? escHtml(String(F.closePrice)) : '—')
        + row('Confiance', F.conf != null ? F.conf + '/100' : '—') + row('Stratégies', String(F.nStrats)) + row('Mode', escHtml(mode))
        + '<div id="qx-first-res" style="color:' + rc + ';background:' + rb + '">' + rt + '</div>';
    }
    if (b._h !== html) { b._h = html; b.innerHTML = html; }
  }
  function firstSigSettle(asset, price) {
    const F = S.firstSig; if (!F || F.res || asset !== F.asset || !Number.isFinite(price) || srvNowMs() < F.expiresAtMs) return;
    F.closePrice = price; F.res = price === F.entryPrice ? 'tie' : ((F.direction === 'CALL') === (price > F.entryPrice)) ? 'win' : 'loss';
    console.log('%c[qxSig] PREMIER SIGNAL ' + F.direction + ' ' + F.asset + ' [' + F.period + '] = ' + F.res.toUpperCase() + ' (entrée ' + F.entryPrice + ' / sortie ' + price + ')', 'font-weight:bold;color:#67e8f9');
    firstPaint();
  }
  S.firstPanel = on => { S.firstOpen = on === undefined ? !S.firstOpen : !!on; try { updateCtrl(); } catch (_) {} firstPaint(); console.log('[qxSig] panneau PREMIER SIGNAL =', S.firstOpen ? 'ON' : 'OFF'); };
  S.firstInfo = () => { const F = S.firstSig; if (!F) { console.log('[qxSig] aucun signal généré pour l\'instant dans cette session'); return null; } const o = { heure: fmtQx(F.entryTimeMs, true), paire: F.asset, direction: F.direction, TF: F.tf + 's', exp: F.period, entree: F.entryPrice, sortie: F.closePrice, resultat: F.res || 'en attente', confiance: F.conf, strategies: F.nStrats, mode: F.mode }; console.table(o); return o; };
  S.firstReset = () => { S.firstSig = null; firstPaint(); console.log('[qxSig] premier signal remis à zéro : le prochain signal confirmé sera le nouveau « premier »'); };
  firstPaint();
  S._firstTimer = setInterval(() => { try { if (S.firstOpen) firstPaint(); } catch (_) {} }, 500);
  { const _stopF = S.stop; if (typeof _stopF === 'function') S.stop = function () { try { clearInterval(S._firstTimer); const e = document.getElementById('qx-first'); if (e) e.remove(); const s = document.getElementById('qx-first-style'); if (s) s.remove(); } catch (_) {} return _stopF.apply(this, arguments); }; }
  console.log('[qxSig v7.33.0 SNIPER -DZ] confirmation ≥ ' + Math.max(3, C.minVotes) + ' stratégies — style ' + S.theme + ' — forme ' + S.shape + ' — TIR:' + (S.shotEnabled ? 'ON' : 'OFF') + ' — toutes les cases affichées — mode ' + S._mode + (IS_TOUCH ? ' (tactile)' : '') + ' — ' + IDS.length + ' stratégies déclenchées à 00 pile, maj auto toutes les ' + S.refreshEverySec + 's.');
})();
