(function () {
  "use strict";

  var MARK = "&#x1F319; &#x2B50; &#x1F319;";
  var STORAGE_KEY = "odyssey-pwa-v1-state";
  var VERSION = "Odyssey PWA v1.0";
  var app = document.getElementById("app");

  var ODYSSEY_READONLY_SNAPSHOT = {
    source: "Exported desktop Odyssey snapshot",
    mode: "Read-only data preview",
    masterDataSource: "Desktop HTA",
    generatedFrom: [
      "odyssey_data.json record counts and public display fields",
      "executive_memory.json mission outcome history"
    ],
    executiveMemory: {
      currentPriorities: [
        "Protect the desktop Command Center as the master system",
        "Test Odyssey PWA Version 1 on iPhone before live data connection",
        "Review Elijah McClain article opportunity from mission check-in history",
        "Keep RTD, 13CR0793, and 25CA2323 records visible for follow-up"
      ],
      activeProjectFocus: "Odyssey mobile readiness, Elijah McClain publishing follow-up, RTD investigation, and appeal/court record review.",
      strategicNotes: [
        "Executive memory includes completed verification activity for Create Elijah article draft.",
        "Outcome history shows Mission Check-In is feeding learning data without touching Odyssey master records.",
        "Current PWA phase should remain read-only until the mobile shell is proven."
      ],
      recentSystemStatus: [
        "Executive Memory: available",
        "Outcome History: available",
        "Desktop HTA: master system",
        "Mobile write access: disabled"
      ],
      legacyMissionDirection: "Turn the desktop intelligence system into a safe mobile companion for mission, timeline, intelligence, and legacy review."
    },
    missionControl: {
      topMission: "Validate Odyssey PWA read-only preview",
      activeMissions: [
        "Odyssey Mobile PWA",
        "Elijah McClain follow-up article",
        "RTD investigation review",
        "25CA2323 appeal record review",
        "13CR0793 record integrity review"
      ],
      priorityAction: "Use the PWA to display real Odyssey priorities without adding edit, delete, sync, or save behavior.",
      risk: "Accidentally treating the mobile shell as a writable system before migration is tested.",
      opportunity: "Give Socrates a phone-ready command view of Odyssey while keeping the desktop system authoritative.",
      momentumStatus: "Rising: PWA shell exists, visual identity is active, and read-only content is now being connected.",
      recordCounts: [
        ["Action Queue", 216],
        ["Link Queue", 24],
        ["Digital Footprint", 26],
        ["RTD Records", 6],
        ["13CR0793 Records", 4],
        ["25CA2323 Records", 2],
        ["Elijah McClain Records", 1]
      ]
    },
    actionCenter: {
      currentActionItems: [
        {
          title: "Review Elijah McClain follow-up angle",
          project: "Elijah McClain",
          priority: "High",
          status: "Completed in test memory",
          reason: "Executive memory contains a completed mission check-in for Create Elijah article draft.",
          nextStep: "Review the article opportunity in the desktop master system before creating any new record."
        },
        {
          title: "Review RTD imported source records",
          project: "RTD",
          priority: "High",
          status: "Needs Review",
          reason: "Six RTD records exist and reference Joseph Jones, bus records, liability, articles, and source material.",
          nextStep: "Open the desktop Command Center source records for review."
        },
        {
          title: "Check 25CA2323 appeal material",
          project: "25CA2323",
          priority: "High",
          status: "Needs Review",
          reason: "Two appeal-related records are present, including OdysseyRealtime.com and an opening brief file reference.",
          nextStep: "Review appeal status in the desktop master system."
        },
        {
          title: "Review 13CR0793 court record integrity",
          project: "13CR0793",
          priority: "Medium",
          status: "Needs Review",
          reason: "Four case records are present, including preservation and missing-page references.",
          nextStep: "Confirm the related records are complete in the HTA."
        },
        {
          title: "Audit approved publishing links",
          project: "Odyssey / Bring It To The Table Colorado",
          priority: "Medium",
          status: "Pending",
          reason: "Action Queue contains approved website, media, podcast, and project links.",
          nextStep: "Review link destinations before any future publishing workflow."
        }
      ],
      nextRecommendedMove: "Open the desktop Command Center and review the Elijah, RTD, and appeal records before adding any new material.",
      pendingItems: 4,
      completedItems: 1,
      dailyFocus: "Read-only mobile review and iPhone testing.",
      weeklyFocus: "Prove the PWA shell, then plan a safe exported-data bridge."
    }
  };

  var odyssey = {
    currentMission: {
      title: ODYSSEY_READONLY_SNAPSHOT.missionControl.topMission,
      priority: "High",
      status: "Active",
      progress: 82,
      importance: "Read-only mobile command view",
      nextAction: ODYSSEY_READONLY_SNAPSHOT.missionControl.priorityAction,
      forecast: "A stable read-only PWA can show real Odyssey priorities while the desktop HTA remains the master system."
    },
    momentum: {
      score: 88,
      trend: "Rising",
      energy: "Strong",
      recentWin: ODYSSEY_READONLY_SNAPSHOT.missionControl.momentumStatus
    },
    risk: {
      title: "Mobile write access before safe migration",
      impact: "High",
      probability: "Medium",
      mitigation: ODYSSEY_READONLY_SNAPSHOT.missionControl.risk
    },
    opportunity: {
      title: "Read-only Odyssey in your pocket",
      value: "High",
      confidence: "92%",
      action: ODYSSEY_READONLY_SNAPSHOT.missionControl.opportunity
    },
    legacy: {
      score: 86,
      book: "ODYSSEY manuscript foundation forming",
      documentary: "A Story Told in Real Time visual language emerging",
      platform: "Read-only PWA preview connected to exported Odyssey priorities",
      community: "Public story and impact structure developing",
      publicImpact: ODYSSEY_READONLY_SNAPSHOT.executiveMemory.legacyMissionDirection
    },
    missions: [
      {
        title: "Odyssey Mobile PWA",
        priority: "High",
        status: "Active",
        progress: 76,
        nextAction: "Test launch, navigation, hero image, and offline shell.",
        forecast: "Ready for iPhone Add to Home Screen testing."
      },
      {
        title: "Odyssey Visual Identity",
        priority: "High",
        status: "Active",
        progress: 88,
        nextAction: "Keep the moon-star-moon mark consistent across screens.",
        forecast: "Brand system becomes stable enough for public presentation."
      },
      {
        title: "Read-Only Data Preview",
        priority: "Critical",
        status: "Protected",
        progress: 82,
        nextAction: "Display exported Odyssey priorities without writing to source JSON.",
        forecast: "Real mobile content appears while master data remains protected."
      },
      {
        title: "Elijah / RTD / Appeal Review",
        priority: "High",
        status: "Read-Only",
        progress: 58,
        nextAction: "Review the top records in the desktop master system before creating new work.",
        forecast: "Mobile can guide attention without becoming the record system."
      },
      {
        title: "iPhone Deployment Test",
        priority: "Medium",
        status: "Next",
        progress: 35,
        nextAction: "Open in Safari, use Share, then Add to Home Screen.",
        forecast: "Confirms Odyssey can behave like a full-screen mobile app."
      }
    ],
    timeline: {
      past: [
        ["Design system established", "The Odyssey Design Bible, brand system, UI system, screen specs, and mobile prototype references are complete."],
        ["Visual identity integrated", "The official moon-star-moon mark, hero artwork, dark navy, gold, and cinematic style are now established."]
      ],
      present: [
        ["Mobile shell running", "The first Odyssey PWA source files exist with launch, Home, Missions, Timeline, Legacy, Intelligence, Story, and Settings."],
        ["Local-first safety active", "The mobile app is static and visual-first. It does not write to Odyssey JSON or intelligence systems."]
      ],
      future: [
        ["iPhone deployment", "Open Odyssey in Safari, tap Share, add it to the Home Screen, and test full-screen use."],
        ["Read-only content connection", "After the shell works, Odyssey can safely display exported records without mutating master data."]
      ],
      milestones: [
        ["Legal milestone", "Appeal and court-related work remains protected in the desktop master system."],
        ["Creative milestone", "The Odyssey visual language now supports film, book, website, and mobile presentation."],
        ["Book/documentary milestone", "The platform now has a structure for manuscript progress, documentary progress, and legacy tracking."]
      ]
    }
  };

  var state = loadLocalState();

  function defaultState() {
    return {
      launched: false,
      activeScreen: "launch",
      lastUpdated: new Date().toISOString()
    };
  }

  function loadLocalState() {
    return defaultState();
  }

  function saveLocalState() {
    state.lastUpdated = new Date().toISOString();
    // Phase 3 is a read-only preview. Navigation state stays in memory and is not persisted.
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function metaJoin(items) {
    return items.join(" &bull; ");
  }

  function navigate(screen) {
    state.activeScreen = screen;
    if (screen !== "launch") {
      state.launched = true;
    }
    saveLocalState();
    renderApp();
  }

  function continueJourney() {
    navigate("home");
  }

  function renderApp() {
    if (!state.launched || state.activeScreen === "launch") {
      app.innerHTML = renderLaunch();
      bindLaunch();
      return;
    }

    var screen = state.activeScreen || "home";
    var html = "";
    if (screen === "home") html = renderHome();
    else if (screen === "missions") html = renderMissions();
    else if (screen === "timeline") html = renderTimeline();
    else if (screen === "legacy") html = renderLegacy();
    else if (screen === "intelligence") html = renderIntelligence();
    else if (screen === "story") html = renderStory();
    else if (screen === "settings") html = renderSettings();
    else if (screen === "more") html = renderMore();
    else html = renderHome();

    app.innerHTML = html + renderBottomNavigation(screen);
    bindNavigation();
  }

  function renderLaunch() {
    return '' +
      '<section class="launch-screen">' +
      '<div class="hero-image" aria-hidden="true"></div>' +
      '<div class="launch-content">' +
      '<div class="logo-mark">' + MARK + '</div>' +
      '<h1 class="wordmark">ODYSSEY</h1>' +
      '<div class="tagline">A Story Told in Real Time</div>' +
      '<button class="primary-button" data-action="continue">Continue The Journey</button>' +
      '</div>' +
      '</section>';
  }

  function renderHeader(title, intro) {
    return '' +
      '<section class="screen">' +
      '<header class="topbar">' +
      '<div class="brand-lockup">' +
      '<div class="brand-mark-small">' + MARK + '</div>' +
      '<div class="brand-title">ODYSSEY</div>' +
      '<div class="brand-subtitle">A Story Told in Real Time</div>' +
      '</div>' +
      '</header>' +
      '<p class="screen-kicker">' + escapeHtml(title) + '</p>' +
      '<h2 class="screen-title">' + escapeHtml(title) + '</h2>' +
      '<p class="screen-intro">' + escapeHtml(intro) + '</p>';
  }

  function closeScreen() {
    return '</section>';
  }

  function renderHome() {
    return renderHeader("Home", "The command center for what matters now, what is moving, and what must be protected.") +
      '<article class="card hero-card">' +
      '<div class="card-label">Current Mission</div>' +
      '<div class="card-title">' + escapeHtml(odyssey.currentMission.title) + '</div>' +
      '<div class="card-meta">' + metaJoin([escapeHtml(odyssey.currentMission.priority), escapeHtml(odyssey.currentMission.status), odyssey.currentMission.progress + "% complete"]) + '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + odyssey.currentMission.progress + '%"></div></div>' +
      '</article>' +
      '<div class="stat-row">' +
      '<article class="card"><div class="card-label">Momentum</div><div class="stat-value">' + odyssey.momentum.score + '</div><div class="card-meta">' + metaJoin([escapeHtml(odyssey.momentum.trend), escapeHtml(odyssey.momentum.energy), escapeHtml(odyssey.momentum.recentWin)]) + '</div></article>' +
      '<article class="card"><div class="card-label">Top Risk</div><div class="card-title">' + escapeHtml(odyssey.risk.title) + '</div><div class="card-meta">' + escapeHtml(odyssey.risk.mitigation) + '</div></article>' +
      '</div>' +
      '<article class="card"><div class="card-label">Top Opportunity</div><div class="card-title">' + escapeHtml(odyssey.opportunity.title) + '</div><div class="card-meta">' + metaJoin(["Expected value: " + escapeHtml(odyssey.opportunity.value), "Confidence: " + escapeHtml(odyssey.opportunity.confidence), escapeHtml(odyssey.opportunity.action)]) + '</div></article>' +
      '<article class="card"><div class="card-label">Legacy Snapshot</div><div class="card-title">Legacy Score ' + odyssey.legacy.score + '</div><div class="card-meta">' + metaJoin([escapeHtml(odyssey.legacy.book), escapeHtml(odyssey.legacy.documentary), escapeHtml(odyssey.legacy.platform)]) + '</div></article>' +
      renderExecutiveMemoryCard() +
      renderRecordCountsCard() +
      closeScreen();
  }

  function renderMissions() {
    var html = renderHeader("Missions", "Active Odyssey missions and action structure from the read-only mobile snapshot.");
    html += '<article class="card"><div class="card-label">Priority Mission</div><div class="card-title">' + escapeHtml(odyssey.currentMission.title) + '</div><div class="card-meta">Next action: ' + escapeHtml(odyssey.currentMission.nextAction) + '</div><div class="progress-track"><div class="progress-fill" style="width:' + odyssey.currentMission.progress + '%"></div></div></article>';
    html += '<div class="mission-list">';
    for (var i = 0; i < odyssey.missions.length; i += 1) {
      html += missionCard(odyssey.missions[i]);
    }
    html += '</div>';
    html += renderActionCenterCard();
    html += '<article class="card"><div class="card-label">Daily / Weekly Focus</div><div class="card-title">' + escapeHtml(ODYSSEY_READONLY_SNAPSHOT.actionCenter.dailyFocus) + '</div><div class="card-meta">' + escapeHtml(ODYSSEY_READONLY_SNAPSHOT.actionCenter.weeklyFocus) + '</div></article>';
    html += '<article class="card"><div class="card-label">Outcome Forecast</div><div class="card-title">Read-only Odyssey mobile command view</div><div class="card-meta">' + escapeHtml(odyssey.currentMission.forecast) + '</div></article>';
    return html + closeScreen();
  }

  function missionCard(mission) {
    return '<article class="card compact-card"><div class="card-label">' + escapeHtml(mission.priority) + ' Priority</div><div class="card-title">' + escapeHtml(mission.title) + '</div><div class="card-meta">' + metaJoin([escapeHtml(mission.status), mission.progress + "%", escapeHtml(mission.nextAction)]) + '</div><div class="progress-track"><div class="progress-fill" style="width:' + mission.progress + '%"></div></div></article>';
  }

  function renderExecutiveMemoryCard() {
    return '<article class="card">' +
      '<div class="card-label">Executive Memory</div>' +
      '<div class="card-title">Active project focus</div>' +
      '<div class="card-meta">' + escapeHtml(ODYSSEY_READONLY_SNAPSHOT.executiveMemory.activeProjectFocus) + '</div>' +
      renderBulletList(ODYSSEY_READONLY_SNAPSHOT.executiveMemory.currentPriorities) +
      '</article>';
  }

  function renderRecordCountsCard() {
    return '<article class="card">' +
      '<div class="card-label">Mission Control Snapshot</div>' +
      '<div class="card-title">Desktop data preview</div>' +
      renderMetricGrid(ODYSSEY_READONLY_SNAPSHOT.missionControl.recordCounts) +
      '</article>';
  }

  function renderActionCenterCard() {
    var items = ODYSSEY_READONLY_SNAPSHOT.actionCenter.currentActionItems;
    var html = '<article class="card"><div class="card-label">Action Center</div><div class="card-title">Current action items</div>';
    for (var i = 0; i < items.length; i += 1) {
      html += '<div class="action-row">' +
        '<div class="card-title small-title">' + escapeHtml(items[i].title) + '</div>' +
        '<div class="card-meta">' + metaJoin([escapeHtml(items[i].project), escapeHtml(items[i].priority), escapeHtml(items[i].status)]) + '</div>' +
        '<div class="card-meta">Reason: ' + escapeHtml(items[i].reason) + '</div>' +
        '<div class="card-meta">Next: ' + escapeHtml(items[i].nextStep) + '</div>' +
        '</div>';
    }
    html += '</article>';
    html += '<article class="card"><div class="card-label">Next Recommended Move</div><div class="card-title">' + escapeHtml(ODYSSEY_READONLY_SNAPSHOT.actionCenter.nextRecommendedMove) + '</div><div class="card-meta">' + metaJoin(["Pending: " + ODYSSEY_READONLY_SNAPSHOT.actionCenter.pendingItems, "Completed: " + ODYSSEY_READONLY_SNAPSHOT.actionCenter.completedItems]) + '</div></article>';
    return html;
  }

  function renderMetricGrid(items) {
    var html = '<div class="metric-grid">';
    for (var i = 0; i < items.length; i += 1) {
      html += '<div class="metric-item"><span>' + escapeHtml(items[i][0]) + '</span><strong>' + escapeHtml(items[i][1]) + '</strong></div>';
    }
    html += '</div>';
    return html;
  }

  function renderBulletList(items) {
    var html = '<ul class="clean-list">';
    for (var i = 0; i < items.length; i += 1) {
      html += '<li>' + escapeHtml(items[i]) + '</li>';
    }
    html += '</ul>';
    return html;
  }

  function renderTimeline() {
    var html = renderHeader("Timeline", "A living record of where Odyssey has been, where it is, and where it is going.");
    html += timelineSection("Past", odyssey.timeline.past);
    html += timelineSection("Present", odyssey.timeline.present);
    html += timelineSection("Future", odyssey.timeline.future);
    html += timelineSection("Milestones", odyssey.timeline.milestones);
    return html + closeScreen();
  }

  function timelineSection(label, items) {
    var html = '<article class="card"><div class="card-label">' + escapeHtml(label) + '</div>';
    for (var i = 0; i < items.length; i += 1) {
      html += timelineItem(items[i][0], items[i][1]);
    }
    html += '</article>';
    return html;
  }

  function timelineItem(title, meta) {
    return '<div class="timeline-line"><div class="timeline-dot"></div><div><div class="card-title small-title">' + escapeHtml(title) + '</div><div class="card-meta">' + escapeHtml(meta) + '</div></div></div>';
  }

  function renderLegacy() {
    return renderHeader("Legacy", "The long-term impact layer: book, documentary, platform, community, and public record.") +
      '<article class="card"><div class="card-label">Legacy Score</div><div class="stat-value">' + odyssey.legacy.score + '</div><div class="card-meta">Direction: Building &bull; Signal: platform legacy emerging</div></article>' +
      '<div class="card-grid">' +
      '<article class="card"><div class="card-label">Book Progress</div><div class="card-title">Building</div><div class="card-meta">' + escapeHtml(odyssey.legacy.book) + '</div></article>' +
      '<article class="card"><div class="card-label">Documentary Progress</div><div class="card-title">Developing</div><div class="card-meta">' + escapeHtml(odyssey.legacy.documentary) + '</div></article>' +
      '<article class="card"><div class="card-label">Platform Progress</div><div class="card-title">Active</div><div class="card-meta">' + escapeHtml(odyssey.legacy.platform) + '</div></article>' +
      '<article class="card"><div class="card-label">Community Impact</div><div class="card-title">Emerging</div><div class="card-meta">' + escapeHtml(odyssey.legacy.community) + '</div></article>' +
      '</div>' +
      '<article class="card"><div class="card-label">Public Impact</div><div class="card-meta">' + escapeHtml(odyssey.legacy.publicImpact) + '</div></article>' +
      closeScreen();
  }

  function renderIntelligence() {
    return renderHeader("Intelligence", "A read-only executive briefing from the exported Odyssey snapshot.") +
      '<article class="card"><div class="card-label">Strategic Briefing</div><div class="card-title">Protect master data while previewing real Odyssey priorities.</div><div class="card-meta">' + escapeHtml(ODYSSEY_READONLY_SNAPSHOT.executiveMemory.legacyMissionDirection) + '</div></article>' +
      '<article class="card"><div class="card-label">Strategic Notes</div>' + renderBulletList(ODYSSEY_READONLY_SNAPSHOT.executiveMemory.strategicNotes) + '</article>' +
      '<article class="card"><div class="card-label">Top Opportunity</div><div class="card-title">' + escapeHtml(odyssey.opportunity.title) + '</div><div class="card-meta">' + escapeHtml(odyssey.opportunity.action) + '</div></article>' +
      '<article class="card"><div class="card-label">Top Risk</div><div class="card-title">' + escapeHtml(odyssey.risk.title) + '</div><div class="card-meta">' + metaJoin(["Impact: " + escapeHtml(odyssey.risk.impact), "Probability: " + escapeHtml(odyssey.risk.probability), escapeHtml(odyssey.risk.mitigation)]) + '</div></article>' +
      '<article class="card"><div class="card-label">Recommended Move</div><div class="card-title">' + escapeHtml(ODYSSEY_READONLY_SNAPSHOT.actionCenter.nextRecommendedMove) + '</div><div class="card-meta">This keeps Odyssey mobile useful without giving the PWA write access.</div></article>' +
      '<article class="card"><div class="card-label">Reality Forecast</div><div class="card-meta">Do now: safe mobile confidence rises. Delay: phone testing waits. Enable writing too early: master-data risk increases.</div></article>' +
      '<article class="card"><div class="card-label">Recent System Status</div>' + renderBulletList(ODYSSEY_READONLY_SNAPSHOT.executiveMemory.recentSystemStatus) + '</article>' +
      closeScreen();
  }

  function renderStory() {
    return renderHeader("Story", "ODYSSEY: A Story Told in Real Time. The living journey behind the platform.") +
      '<article class="card hero-card"><div class="card-label">The Living Journey</div><div class="card-title">A story being understood while it is still being lived.</div><div class="card-meta">Odyssey turns complexity into clarity, experience into record, and record into legacy.</div></article>' +
      '<article class="card"><div class="card-label">Book</div><div class="card-title">ODYSSEY Manuscript</div><div class="card-meta">The written record of the journey, decisions, questions, and transformation.</div></article>' +
      '<article class="card"><div class="card-label">Documentary</div><div class="card-title">A Story Told in Real Time</div><div class="card-meta">The visual record of the Odyssey as it unfolds.</div></article>' +
      '<article class="card"><div class="card-label">App</div><div class="card-title">Personal Command System</div><div class="card-meta">A mobile-first platform for mission, memory, timeline, intelligence, and legacy.</div></article>' +
      '<article class="card"><div class="card-label">Legacy Platform</div><div class="card-title">What remains</div><div class="card-meta">A future archive connecting book, film, platform, public impact, and historical record.</div></article>' +
      closeScreen();
  }

  function renderSettings() {
    return renderHeader("Settings", "Version 1 safety, read-only data preview, offline, and future sync status.") +
      '<article class="card"><div class="card-label">Version</div><div class="card-title">' + VERSION + '</div><div class="card-meta">Read-only mobile preview. No live data writes.</div></article>' +
      '<div class="card settings-list">' +
      '<div class="settings-item"><span>Mode</span><span>Read-only data preview</span></div>' +
      '<div class="settings-item"><span>Local-first mode</span><span>Active</span></div>' +
      '<div class="settings-item"><span>Hero image status</span><span>assets/odyssey-hero.png</span></div>' +
      '<div class="settings-item"><span>Offline shell status</span><span>Cached after first supported load</span></div>' +
      '<div class="settings-item"><span>Master data source</span><span>Desktop HTA</span></div>' +
      '<div class="settings-item"><span>Mobile write access</span><span>Disabled</span></div>' +
      '<div class="settings-item"><span>Sync</span><span>Not active</span></div>' +
      '<div class="settings-item"><span>Safe testing mode</span><span>Active</span></div>' +
      '<div class="settings-item"><span>Future sync</span><span>Placeholder only</span></div>' +
      '</div>' +
      '<p class="notice">Version 1 does not modify odyssey_data.json, executive_memory.json, Odyssey intelligence systems, or desktop save/load behavior.</p>' +
      closeScreen();
  }

  function renderMore() {
    return renderHeader("More", "Additional Odyssey rooms for decision support, story, and controls.") +
      '<div class="more-grid">' +
      moreButton("intelligence", "Intelligence", "Strategic briefing, opportunity, risk, recommendation, and forecast.") +
      moreButton("story", "Story", "Book, documentary, app, and legacy platform context.") +
      moreButton("settings", "Settings", "Local-first mode, offline shell, version, and future sync placeholder.") +
      '</div>' +
      closeScreen();
  }

  function moreButton(screen, title, meta) {
    return '<button class="card" data-nav="' + screen + '"><div class="card-label">Open</div><div class="card-title">' + escapeHtml(title) + '</div><div class="card-meta">' + escapeHtml(meta) + '</div></button>';
  }

  function renderBottomNavigation(active) {
    var items = [
      ["home", "Home"],
      ["missions", "Missions"],
      ["timeline", "Timeline"],
      ["legacy", "Legacy"],
      ["more", "More"]
    ];
    var html = '<nav class="bottom-nav" aria-label="Primary navigation">';
    for (var i = 0; i < items.length; i += 1) {
      var selected = active === items[i][0] || (active === "intelligence" || active === "story" || active === "settings") && items[i][0] === "more";
      html += '<button class="nav-item' + (selected ? ' active' : '') + '" data-nav="' + items[i][0] + '">' + items[i][1] + '</button>';
    }
    html += '</nav>';
    return html;
  }

  function bindLaunch() {
    var button = app.querySelector('[data-action="continue"]');
    if (button) {
      button.addEventListener("click", continueJourney);
    }
  }

  function bindNavigation() {
    var buttons = app.querySelectorAll("[data-nav]");
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function () {
        navigate(this.getAttribute("data-nav"));
      });
    }
  }

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js")["catch"](function () {
        // Offline support is progressive. The app still runs if registration is unavailable.
      });
    });
  }

  renderApp();
}());
