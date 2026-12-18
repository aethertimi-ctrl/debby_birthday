/* ==========================================================================
   PHOTO FRAMES — reusable component for the two exhibition frames.
   • Loads the photo set in config.js (photos.one / photos.two).
   • Lets the visitor upload a replacement. The original file is displayed
     untouched (no resizing or re-compression) and is remembered on this
     device via IndexedDB so it survives a reload.
   ========================================================================== */
(function () {
  const DB_NAME = "birthday-gift";
  const STORE = "photos";

  /* ---- Minimal IndexedDB helpers (fail silently, e.g. in private mode) ---- */
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("no idb"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idb(mode, fn) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const req = fn(tx.objectStore(STORE));
        tx.oncomplete = () => resolve(req && req.result);
        tx.onerror = () => reject(tx.error);
      });
    } catch (e) { return undefined; }
  }
  const store = {
    get: (k) => idb("readonly", (s) => s.get(k)),
    set: (k, v) => idb("readwrite", (s) => s.put(v, k)),
    del: (k) => idb("readwrite", (s) => s.delete(k)),
  };

  class PhotoFrame {
    constructor(root, cfg, { allowUpload = true } = {}) {
      this.root = root;
      this.key = root.dataset.frame;
      this.cfg = cfg || {};
      this.img = root.querySelector(".frame__img");
      this.input = root.querySelector("[data-photo-input]");
      this.label = root.querySelector("[data-photo-label]");
      this.resetBtn = root.querySelector("[data-photo-reset]");
      this.objectUrl = null;

      const titleEl = root.querySelector("[data-photo-title]");
      const captionEl = root.querySelector("[data-photo-caption]");
      if (titleEl) titleEl.textContent = this.cfg.title || "";
      if (captionEl) captionEl.textContent = this.cfg.caption || "";
      this.img.alt = this.cfg.alt || "";
      this.img.style.setProperty("--pos", this.cfg.position || "50% 50%");

      if (!allowUpload) root.classList.add("no-upload");
      if (this.input) this.input.addEventListener("change", () => this.onFile());
      if (this.resetBtn) this.resetBtn.addEventListener("click", () => this.reset());
      this.init();
    }

    async init() {
      const saved = await store.get(this.key);
      if (saved instanceof Blob) this.showBlob(saved, true);
      else if (this.cfg.src) this.show(this.cfg.src, false);
      else this.empty();
    }

    show(src, uploaded) {
      this.img.onload = () => this.root.classList.add("has-photo");
      this.img.onerror = () => this.empty();
      this.img.src = src;
      if (this.img.complete && this.img.naturalWidth > 0) this.root.classList.add("has-photo");
      if (this.label) this.label.textContent = "Replace photo";
      if (this.resetBtn) this.resetBtn.hidden = !uploaded;
    }

    showBlob(blob, uploaded) {
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = URL.createObjectURL(blob);
      this.img.loading = "eager";
      this.show(this.objectUrl, uploaded);
    }

    empty() {
      this.img.onload = this.img.onerror = null;
      this.img.removeAttribute("src");
      this.root.classList.remove("has-photo");
      if (this.label) this.label.textContent = "Add photo";
      if (this.resetBtn) this.resetBtn.hidden = true;
    }

    async onFile() {
      const file = this.input.files && this.input.files[0];
      this.input.value = "";
      if (!file || !file.type.startsWith("image/")) return;
      this.showBlob(file, true);
      await store.set(this.key, file);
      const r = this.root.querySelector(".frame").getBoundingClientRect();
      window.FX && FX.twinkle(r.left + r.width / 2, r.top + r.height / 2, 24);
    }

    async reset() {
      await store.del(this.key);
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
      if (this.cfg.src) this.show(this.cfg.src, false);
      else this.empty();
    }
  }

  window.PhotoFrame = PhotoFrame;
})();
