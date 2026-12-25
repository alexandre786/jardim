(() => {
  if (typeof window === "undefined") return

  const RATES = [1.0, 1.25, 1.5, 1.75, 2.0]
  let manifestPromise = null
  let currentAudio = null
  let currentRate = 1.0

  function getBasePrefix() {
    const script = document.querySelector('script[src*="static/read-aloud.js"]')
    if (!script) return ""
    const src = script.getAttribute("src") || ""
    return src.replace(/static\/read-aloud\.js.*$/, "")
  }

  function loadManifest() {
    if (!manifestPromise) {
      const url = getBasePrefix() + "static/audio/manifest.json"
      manifestPromise = fetch(url)
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({}))
    }
    return manifestPromise
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00"
    const m = Math.floor(sec / 60)
    const s = Math.floor(sec % 60)
    return `${m}:${String(s).padStart(2, "0")}`
  }

  function stopCurrent() {
    if (currentAudio) {
      try {
        currentAudio.pause()
        currentAudio.currentTime = 0
      } catch (_) {}
      currentAudio = null
    }
  }

  async function initReadAloud() {
    stopCurrent()
    document.querySelectorAll(".jd-read-aloud").forEach((el) => el.remove())

    const slug = (document.body && document.body.dataset && document.body.dataset.slug) || ""
    if (!slug) return
    const manifest = await loadManifest()
    const entry = manifest[slug]
    if (!entry || !entry.url) return

    const article = document.querySelector("article")
    if (!article) return

    const audio = new Audio()
    audio.preload = "none"
    audio.src = getBasePrefix() + entry.url
    audio.playbackRate = currentRate
    currentAudio = audio

    const bar = document.createElement("div")
    bar.className = "jd-read-aloud"
    bar.setAttribute("role", "region")
    bar.setAttribute("aria-label", "Áudio desta nota")
    bar.innerHTML =
      '<button type="button" class="jd-ra-btn jd-ra-primary" data-ra="play">Ouvir</button>' +
      '<input type="range" class="jd-ra-seek" data-ra="seek" min="0" max="100" value="0" aria-label="Posição do áudio" />' +
      `<span class="jd-ra-status" data-ra="status">${formatTime(entry.duration || 0)}</span>` +
      `<button type="button" class="jd-ra-btn" data-ra="rate" title="Alterar velocidade">${currentRate.toFixed(currentRate % 1 === 0 ? 1 : 2).replace(/0$/, "")}×</button>`

    const metaTarget = document.querySelector(".content-meta") || document.querySelector(".page-header")
    if (metaTarget && metaTarget.parentNode) {
      metaTarget.insertAdjacentElement("afterend", bar)
    } else {
      article.insertAdjacentElement("beforebegin", bar)
    }

    const playBtn = bar.querySelector("[data-ra='play']")
    const seekEl = bar.querySelector("[data-ra='seek']")
    const statusEl = bar.querySelector("[data-ra='status']")
    const rateBtn = bar.querySelector("[data-ra='rate']")

    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().catch(() => {})
      } else {
        audio.pause()
      }
    })
    audio.addEventListener("play", () => {
      playBtn.textContent = "Pausar"
    })
    audio.addEventListener("pause", () => {
      playBtn.textContent = audio.currentTime > 0 && !audio.ended ? "Retomar" : "Ouvir"
    })
    audio.addEventListener("ended", () => {
      playBtn.textContent = "Ouvir"
      seekEl.value = 0
      statusEl.textContent = formatTime(audio.duration || entry.duration || 0)
    })
    audio.addEventListener("timeupdate", () => {
      const dur = audio.duration || entry.duration || 0
      if (dur > 0) {
        seekEl.value = String((audio.currentTime / dur) * 100)
        statusEl.textContent = `${formatTime(audio.currentTime)} / ${formatTime(dur)}`
      }
    })
    seekEl.addEventListener("input", () => {
      const dur = audio.duration || entry.duration || 0
      if (dur > 0) {
        audio.currentTime = (Number(seekEl.value) / 100) * dur
      }
    })
    rateBtn.addEventListener("click", () => {
      const idx = RATES.indexOf(currentRate)
      currentRate = RATES[(idx + 1) % RATES.length]
      audio.playbackRate = currentRate
      rateBtn.textContent = `${currentRate.toFixed(currentRate % 1 === 0 ? 1 : 2).replace(/0$/, "")}×`
    })
  }

  document.addEventListener("nav", initReadAloud)
  document.addEventListener("prenav", stopCurrent)
  window.addEventListener("beforeunload", stopCurrent)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initReadAloud)
  } else {
    initReadAloud()
  }
})()
