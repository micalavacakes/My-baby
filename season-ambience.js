(() => {
  const storageKey = "little-love-letters-season";
  const validSeasons = new Set(["all", "winter", "spring", "summer", "autumn"]);
  const particleSymbols = {
    winter: ["❄", "❅", "❆"],
    spring: ["✿", "❀", "✽", "❋"],
    summer: ["✦", "✧", "☼"],
    autumn: ["🍁", "🍂", "🍁"]
  };
  const particleCounts = {
    winter: 26,
    spring: 20,
    summer: 12,
    autumn: 18
  };

  const ambience = document.createElement("div");
  ambience.className = "season-ambience";
  ambience.setAttribute("aria-hidden", "true");
  ambience.hidden = true;
  document.body.append(ambience);

  function readSavedSeason() {
    let savedSeason;
    try {
      savedSeason = localStorage.getItem(storageKey);
    } catch (error) {
      console.warn("Season ambience preference could not be loaded.", error);
      return "all";
    }

    if (savedSeason === null || validSeasons.has(savedSeason)) return savedSeason || "all";
    console.warn("Unrecognized season ambience preference; using the default.", savedSeason);
    return "all";
  }

  function saveSeason(season) {
    try {
      localStorage.setItem(storageKey, season);
    } catch (error) {
      console.warn("Season ambience preference could not be stored.", error);
    }
  }

  function renderParticles(season) {
    ambience.replaceChildren();
    ambience.hidden = season === "all";
    if (season === "all") {
      delete ambience.dataset.season;
      return;
    }

    ambience.dataset.season = season;
    const symbols = particleSymbols[season];
    for (let index = 0; index < particleCounts[season]; index += 1) {
      const particle = document.createElement("span");
      const duration = season === "summer" ? 4 + (index % 5) : 9 + ((index * 7) % 9);
      particle.className = "season-particle";
      particle.setAttribute("aria-hidden", "true");
      particle.textContent = symbols[index % symbols.length];
      particle.style.setProperty("--x", `${(index * 37 + 11) % 100}%`);
      particle.style.setProperty("--y", `${(index * 29 + 13) % 86 + 7}%`);
      particle.style.setProperty("--drift", `${(index * 47) % 161 - 80}px`);
      particle.style.setProperty("--turn", `${(index * 103) % 721 - 360}deg`);
      particle.style.setProperty("--size", `${0.65 + ((index * 17) % 10) / 10}rem`);
      particle.style.setProperty("--duration", `${duration}s`);
      particle.style.setProperty("--delay", `${-((index * 2.7) % duration)}s`);
      ambience.append(particle);
    }
  }

  function setSeasonAmbience(season, persist = true) {
    if (!validSeasons.has(season)) {
      console.warn("Unsupported season ambience was ignored.", season);
      return;
    }

    if (season === "all") delete document.body.dataset.season;
    else document.body.dataset.season = season;
    renderParticles(season);
    if (persist) saveSeason(season);
  }

  window.setSeasonAmbience = setSeasonAmbience;
  setSeasonAmbience(readSavedSeason(), false);
})();
