/* AKSI US Studio Contact v13: 1-Click Copy Email + Mobile-Safe Quick Brief Drawer */
(() => {
  const STUDIO_EMAIL = "oljobaevsayan@gmail.com";
  const DEFAULT_SUBJECT = "AKSI Project Inquiry";
  const COPIED_LABEL = "Copied \u2713";
  const COPY_RESET_MS = 2200;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const copyTimers = new WeakMap();
  const liveRegion = document.getElementById("copy-live-region");

  function announce(message) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    requestAnimationFrame(() => {
      liveRegion.textContent = message;
    });
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.style.cssText =
      "position:fixed;top:0;left:0;width:2em;height:2em;padding:0;border:0;outline:none;box-shadow:none;background:transparent;opacity:0;font-size:16px;";
    document.body.appendChild(textarea);

    const selection = document.getSelection();
    const prevRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

    let copied = false;
    try {
      textarea.focus({ preventScroll: true });
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
      if (selection && prevRange) {
        selection.removeAllRanges();
        selection.addRange(prevRange);
      }
    }
    return copied;
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        return fallbackCopyText(text);
      }
    }
    return fallbackCopyText(text);
  }

  function flashButtonCopied(button, defaultText) {
    const labelEl = button.querySelector(".copy-pill__label") || button;
    const prevTimer = copyTimers.get(button);
    if (prevTimer) window.clearTimeout(prevTimer);

    button.classList.add("is-copied");
    labelEl.textContent = COPIED_LABEL;

    const timer = window.setTimeout(() => {
      button.classList.remove("is-copied");
      labelEl.textContent = defaultText;
      copyTimers.delete(button);
    }, COPY_RESET_MS);
    copyTimers.set(button, timer);
  }

  function bindCopyEmailButtons() {
    document.querySelectorAll("[data-copy-email]").forEach((button) => {
      const labelEl = button.querySelector(".copy-pill__label") || button;
      const defaultText = labelEl.textContent.trim() || "Copy Email";

      button.addEventListener("click", async () => {
        const address = button.dataset.copyEmail || STUDIO_EMAIL;
        const ok = await copyText(address);
        if (ok) {
          flashButtonCopied(button, defaultText);
          announce(`${address} copied to clipboard`);
        } else {
          window.prompt("Copy studio email:", address);
        }
      });
    });
  }

  function normalizeProjectUrl(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(trimmed)) return `https://${trimmed}`;
    return trimmed;
  }

  function buildBriefPayload(fields) {
    const url = normalizeProjectUrl(fields.url || "");
    const goal = (fields.goal || "").trim();
    const contactEmail = (fields.contactEmail || "").trim();
    const subject = (fields.subject || DEFAULT_SUBJECT).trim() || DEFAULT_SUBJECT;

    const bodyLines = [
      `Project URL: ${url}`,
      `Goal: ${goal}`,
    ];
    if (contactEmail) {
      bodyLines.push(`Contact Email: ${contactEmail}`);
    }

    const emailBody = bodyLines.join("\n");
    const clipboardText = [
      `To: ${STUDIO_EMAIL}`,
      `Subject: ${subject}`,
      "",
      emailBody,
    ].join("\n");
    const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

    return Object.freeze({ url, goal, contactEmail, subject, emailBody, clipboardText, mailtoHref });
  }

  function initBriefDrawer() {
    const drawer = document.getElementById("brief-drawer");
    if (!drawer) return;

    const panel = drawer.querySelector(".brief-drawer__panel");
    const form = document.getElementById("brief-form");
    const urlInput = document.getElementById("brief-url");
    const goalInput = document.getElementById("brief-goal");
    const emailInput = document.getElementById("brief-email");
    const copyBtn = document.getElementById("brief-copy-btn");
    const mailtoLink = document.getElementById("brief-mailto-link");
    const statusEl = document.getElementById("brief-status");
    const fallbackWrap = document.getElementById("brief-fallback");
    const fallbackText = document.getElementById("brief-fallback-text");
    const presetButtons = [...drawer.querySelectorAll("[data-brief-preset]")];

    const copyBtnDefault = copyBtn ? copyBtn.textContent.trim() : "Copy Brief to Clipboard";
    let currentSubject = DEFAULT_SUBJECT;
    let lastTrigger = null;
    let closeTimer = 0;

    function getFields() {
      return {
        url: urlInput ? urlInput.value : "",
        goal: goalInput ? goalInput.value : "",
        contactEmail: emailInput ? emailInput.value : "",
        subject: currentSubject,
      };
    }

    function setStatus(message, tone = "") {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.className = tone ? `brief-status brief-status--${tone}` : "brief-status";
    }

    function syncPresetState() {
      const currentGoal = goalInput ? goalInput.value.trim() : "";
      presetButtons.forEach((btn) => {
        const match = btn.dataset.briefPreset === currentGoal;
        btn.setAttribute("aria-pressed", String(match));
      });
    }

    function syncMailto() {
      const payload = buildBriefPayload(getFields());
      if (mailtoLink) mailtoLink.setAttribute("href", payload.mailtoHref);
      if (fallbackText && fallbackWrap && !fallbackWrap.hidden) {
        fallbackText.value = payload.clipboardText;
      }
      syncPresetState();
      return payload;
    }

    function openDrawer(trigger) {
      window.clearTimeout(closeTimer);
      lastTrigger = trigger || document.activeElement;

      if (trigger) {
        currentSubject = trigger.dataset.briefSubject || DEFAULT_SUBJECT;
        if (goalInput && trigger.dataset.briefGoal) {
          goalInput.value = trigger.dataset.briefGoal;
        }
      }

      setStatus("");
      if (fallbackWrap) fallbackWrap.hidden = true;
      syncMailto();

      drawer.hidden = false;
      document.documentElement.classList.add("is-modal-open");
      requestAnimationFrame(() => {
        drawer.classList.add("is-open");
      });

      window.setTimeout(() => {
        if (urlInput) urlInput.focus({ preventScroll: true });
      }, reducedMotion ? 0 : 80);
    }

    function closeDrawer() {
      if (drawer.hidden) return;
      drawer.classList.remove("is-open");
      document.documentElement.classList.remove("is-modal-open");

      const finishClose = () => {
        drawer.hidden = true;
        if (lastTrigger && typeof lastTrigger.focus === "function") {
          lastTrigger.focus({ preventScroll: true });
        }
      };

      if (reducedMotion) {
        finishClose();
      } else {
        closeTimer = window.setTimeout(finishClose, 260);
      }
    }

    function trapFocus(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusables = [
        ...panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ].filter((el) => !el.closest("[hidden]"));
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.querySelectorAll("[data-open-brief]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        openDrawer(trigger);
      });
    });

    drawer.querySelectorAll("[data-close-brief]").forEach((closer) => {
      closer.addEventListener("click", closeDrawer);
    });

    drawer.addEventListener("keydown", trapFocus);

    presetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (goalInput) goalInput.value = btn.dataset.briefPreset || "";
        setStatus("");
        syncMailto();
      });
    });

    [urlInput, goalInput, emailInput].forEach((input) => {
      if (!input) return;
      input.addEventListener("input", () => {
        setStatus("");
        syncMailto();
      });
    });

    if (form) {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const payload = syncMailto();

        if (!payload.url && !payload.goal) {
          setStatus("Add your project URL or goal first.", "error");
          if (urlInput) urlInput.focus();
          return;
        }

        if (payload.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.contactEmail)) {
          setStatus("Check your contact email format.", "error");
          if (emailInput) emailInput.focus();
          return;
        }

        const copied = await copyText(payload.clipboardText);
        if (copied) {
          if (copyBtn) flashButtonCopied(copyBtn, copyBtnDefault);
          if (fallbackWrap) fallbackWrap.hidden = true;
          setStatus(`Brief copied. Paste into Gmail or any mail app to ${STUDIO_EMAIL}.`, "ok");
          announce("Formatted brief copied to clipboard");
        } else if (fallbackWrap && fallbackText) {
          fallbackText.value = payload.clipboardText;
          fallbackWrap.hidden = false;
          fallbackText.focus();
          fallbackText.select();
          setStatus("Clipboard blocked by browser. Select and copy the brief below.", "error");
        }
      });
    }

    syncMailto();
  }

  bindCopyEmailButtons();
  initBriefDrawer();
})();
