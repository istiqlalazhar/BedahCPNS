/* RUANG BELAJAR BEDAH CPNS: masuk dengan kode, daftar materi, soal, dan pembahasan */
window.SOAL = {};
(() => {
  const D = MATERI;
  const GARAM = "FnHBCCEg6TsF7C5uKt7liA==",
    PUTAR = 200000,
    TOKO = "https://lynk.id/bedahcpns";
  const $ = (i) => document.getElementById(i),
    data = {};
  let S = {},
    id = "",
    Q = [];
  let A = null,
    akhir = "";
  const by = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)),
    buka2 = async (k, s) =>
      new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: by(s.i) }, k, by(s.d)));
  const ambil = (k) => {
      try {
        return localStorage.getItem("bedah:" + k);
      } catch {
        return null;
      }
    },
    taruh = (k, v) => {
      try {
        v === null ? localStorage.removeItem("bedah:" + k) : localStorage.setItem("bedah:" + k, v);
      } catch {}
    };
  const rapi = (t) => t.toUpperCase().replace(/[^A-Z0-9]/g, "");
  /* Mengubah kode akses menjadi nomor pencarian dan kunci pembuka */
  const cekKode = async (t) => {
    const b = await crypto.subtle.importKey("raw", new TextEncoder().encode(rapi(t)), "PBKDF2", false, [
      "deriveBits",
    ]);
    const r = new Uint8Array(
      await crypto.subtle.deriveBits(
        { name: "PBKDF2", hash: "SHA-256", salt: by(GARAM), iterations: PUTAR },
        b,
        384,
      ),
    );
    const nomor = [...r.slice(32)].map((x) => x.toString(16).padStart(2, "0")).join(""),
      baris = AKSES[nomor];
    if (!baris) return null;
    const kunci = (k) => crypto.subtle.importKey("raw", k, "AES-GCM", false, ["decrypt"]);
    const izin = JSON.parse(await buka2(await kunci(r.slice(0, 32)), baris));
    return { ...JSON.parse(await buka2(await kunci(by(izin.kunci)), PAKET[izin.paket])), nomor: izin.nomor };
  };
  /* Memuat berkas soal yang masih terkunci */
  const muat = (n) =>
    SOAL[n]
      ? Promise.resolve(SOAL[n])
      : new Promise((ok, gagal) => {
          const s = document.createElement("script");
          s.src = "soal/" + n + ".js";
          s.onload = () => (SOAL[n] ? ok(SOAL[n]) : gagal());
          s.onerror = () => {
            s.remove();
            gagal();
          };
          document.head.append(s);
        });
  const punya = () => D.filter((x) => A.kunci[x.id]);
  const gerbang = () => {
    id = "";
    $("jd").textContent = "Ruang Belajar";
    $("sb").textContent = "Tempat pembeli paket Bedah CPNS mengerjakan soal dan membaca pembahasannya.";
    $("bk").hidden = $("bar").hidden = $("keluar").hidden = true;
    $("no").textContent = "";
    $("isi").innerHTML =
      `<form class="gb" id="fm"><h2>Masuk dengan kode akses</h2><p>Kode ada di pesan pembelian kamu.</p><label for="kd">Kode akses</label><input id="kd" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Tulis atau tempel kodenya" required aria-describedby="gl"><p class="gl" id="gl" role="alert"></p><button class="ut">Buka materi saya</button><p class="kt">Belum punya kode? <a href="${TOKO}" target="_blank" rel="noopener">Lihat paket di Lynk</a>.<br>Kode tidak berfungsi? Kirim pesan ke Instagram <a href="https://www.instagram.com/bedah_cpns" target="_blank" rel="noopener">@bedah_cpns</a>.</p></form>`;
  };
  const masuk = async (t) => {
    const p = await cekKode(t);
    if (!p) return false;
    A = p;
    taruh("kode", rapi(t));
    return true;
  };
  const st = () => (S[id] ??= { a: {}, c: {}, o: {} });
  const teks = (h) => {
    const d = document.createElement("div");
    d.innerHTML = h;
    return d.textContent;
  };
  const kelas = (o) => {
    const n = Math.max(...o.map((x) => teks(x).length));
    return o.some((x) => x.includes("<svg")) ? "" : n > 26 ? "p" : n > 13 ? "t" : n > 6 ? "s" : "";
  };
  const depan = () => {
    id = "";
    $("jd").textContent = "Ruang Belajar";
    $("sb").textContent =
      "Pilih materi, jawab soalnya, lalu ketuk Lihat pembahasan untuk membuka kunci dan penjelasannya.";
    $("bk").hidden = $("bar").hidden = true;
    $("keluar").hidden = false;
    $("no").textContent = "Kode akses nomor " + A.nomor;
    const D = punya(),
      jwb = D.reduce((t, x) => t + Object.keys(S[x.id]?.a || {}).length, 0),
      tot = D.length * 50,
      ak = D.find((x) => x.id === akhir),
      f = (n) => n.toLocaleString("id-ID");
    $("isi").innerHTML =
      `<section class="rk"><div><b>${A.nama}</b><p>${D.length} materi, ${f(jwb)} dari ${f(tot)} soal terjawab</p><div class="jl"><i style="width:${(jwb / tot) * 100}%"></i></div></div>${ak ? `<a class="ut" href="#${ak.id}">Lanjutkan ${ak.judul}</a>` : D.length < 27 ? `<a class="ut" href="${TOKO}" target="_blank" rel="noopener">Lihat paket lain</a>` : ""}</section>` +
      [...new Set(D.map((x) => x.grup))]
        .map(
          (g) =>
            `<section><h2>${g}<small>${D.filter((x) => x.grup === g).length} materi</small></h2><div class="mt">${D.filter(
              (x) => x.grup === g,
            )
              .map((x) => {
                const s = S[x.id],
                  n = s ? Object.keys(s.a).length : 0;
                return `<a href="#${x.id}"><b>${x.judul}</b><span>${x.sub}</span><i>${n ? n + " dari 50 terjawab" : "Mulai 50 soal"}</i></a>`;
              })
              .join("")}</div></section>`,
        )
        .join("");
  };
  const gambar = () => {
    const s = st(),
      V = {};
    taruh("jawab", JSON.stringify(S));
    let b = 0,
      sk = 0;
    for (const q of Q) if (q.v) V[q.n] = q.v;
    for (const e of document.querySelectorAll("article")) {
      const n = e.dataset.n,
        k = e.dataset.k,
        p = s.a[n],
        c = !!s.c[n];
      const v5 = V[n],
        nv = v5 && p ? v5["ABCDE".indexOf(p)] : 0;
      if (c && p === k) b++;
      if (c) sk += nv;
      for (const x of e.querySelectorAll(".op button")) {
        const l = x.dataset.l;
        x.setAttribute("aria-pressed", l === p);
        x.disabled = c;
        x.className = c ? (l === k ? "ok" : l === p ? (v5 ? "pl" : "no") : "") : "";
        if (v5 && c) x.dataset.v = v5["ABCDE".indexOf(l)];
        else delete x.dataset.v;
      }
      const v = e.querySelector(".vs");
      v.className = "vs " + (p === k ? "y" : v5 ? "" : "x");
      v.textContent =
        !c || !p
          ? ""
          : v5
            ? "Pilihanmu " + p + ", nilainya " + nv + " dari 5."
            : p === k
              ? "Jawabanmu benar."
              : "Jawabanmu " + p + ", belum tepat.";
      const d = e.querySelector("details");
      if (d.open !== !!s.o[n]) d.open = !!s.o[n];
    }
    $("dj").textContent = Object.keys(s.a).length;
    const dk = Object.keys(s.c).filter((n) => s.a[n]).length;
    $("sk").innerHTML = Q[0]?.v
      ? `Skor <b>${sk}</b> dari <b>${5 * dk}</b>`
      : `Benar <b>${b}</b> dari <b>${dk}</b> yang diperiksa`;
    $("semua").textContent = Q.every((q) => s.o[q.n]) ? "Tutup semua" : "Buka semua";
  };
  const buka = async (x) => {
    id = akhir = x.id;
    taruh("akhir", id);
    $("keluar").hidden = true;
    $("no").textContent = "Kode akses nomor " + A.nomor;
    $("jd").textContent = x.judul;
    $("sb").textContent = x.sub + ".";
    $("bk").hidden = false;
    $("isi").innerHTML = '<p style="padding:30px 0">Memuat soal...</p>';
    scrollTo(0, 0);
    try {
      data[x.id] ??= await muat(x.id).then(async (s) =>
        JSON.parse(
          await buka2(
            await crypto.subtle.importKey("raw", by(A.kunci[x.id]), "AES-GCM", false, ["decrypt"]),
            s,
          ),
        ),
      );
    } catch {
      if (id === x.id)
        $("isi").innerHTML =
          '<p style="padding:30px 0">Soal gagal dimuat. Periksa koneksi, lalu muat ulang halaman ini.</p>';
      return;
    }
    if (id !== x.id) return;
    Q = data[id];
    $("bar").hidden = false;
    $("nav").innerHTML = x.model
      .map((m, i) => `<button type="button" data-m="${i + 1}">${m}</button>`)
      .join("");
    $("isi").innerHTML = x.model
      .map(
        (m, i) =>
          `<section id="m${i + 1}"><h2>${m}<small>${x.jumlah[i]} soal</small></h2><div class="list">${Q.filter(
            (q) => q.m === i + 1,
          )
            .map(
              (q) =>
                `<article data-n="${q.n}" data-k="${q.k}"><header><h3>Soal ${q.n}</h3><i>${q.lv}</i></header><div>${q.q}</div>${q.t ? `<div class="scroll">${q.t}</div>` : ""}<p class="ask">${q.a}</p><div class="op ${kelas(q.o)}" role="group" aria-label="Pilihan jawaban soal ${q.n}">${q.o.map((o, j) => `<button type="button" data-l="${"ABCDE"[j]}"><b>${"ABCDE"[j]}</b><span>${o}</span></button>`).join("")}</div><details><summary><span class="a">Lihat pembahasan</span><span class="z">Tutup pembahasan</span></summary><div class="pb"><p class="vs" aria-live="polite"></p>${q.h.replace(/<table class="k">.*?<\/table>/gs, (t) => `<div class="scroll">${t}</div>`)}</div></details></article>`,
            )
            .join("")}</div></section>`,
      )
      .join("");
    gambar();
  };
  const rute = () => {
    if (!A) return gerbang();
    const x = punya().find((d) => "#" + d.id === location.hash);
    x ? buka(x) : depan();
  };
  $("isi").addEventListener("click", (e) => {
    const b = e.target.closest(".op button");
    if (!b) return;
    const n = b.closest("article").dataset.n,
      s = st();
    if (s.c[n]) return;
    if (s.a[n] === b.dataset.l) delete s.a[n];
    else s.a[n] = b.dataset.l;
    gambar();
  });
  $("isi").addEventListener(
    "toggle",
    (e) => {
      const a = e.target.closest("article");
      if (!a) return;
      const n = a.dataset.n,
        o = e.target.open,
        s = st();
      if (o === !!s.o[n]) return;
      if (o) s.o[n] = s.c[n] = 1;
      else delete s.o[n];
      gambar();
    },
    true,
  );
  $("nav").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) $("m" + b.dataset.m).scrollIntoView();
  });
  $("semua").addEventListener("click", () => {
    const s = st(),
      t = Q.every((q) => s.o[q.n]);
    s.o = {};
    if (!t) for (const q of Q) s.o[q.n] = s.c[q.n] = 1;
    gambar();
  });
  $("ulang").addEventListener("click", () => {
    S[id] = { a: {}, c: {}, o: {} };
    gambar();
    scrollTo(0, 0);
  });
  $("isi").addEventListener("submit", async (e) => {
    e.preventDefault();
    const b = e.target.querySelector("button"),
      i = $("kd");
    $("gl").textContent = "";
    b.disabled = true;
    b.textContent = "Memeriksa kode";
    let ok = false,
      m = "Kode belum cocok atau sudah tidak aktif. Periksa lagi huruf dan angkanya.";
    try {
      ok = await masuk(i.value);
    } catch {
      m = "Browser ini belum mendukung. Coba buka lewat Chrome atau Safari terbaru.";
    }
    if (ok) {
      rute();
      scrollTo(0, 0);
    } else {
      $("gl").textContent = m;
      b.disabled = false;
      b.textContent = "Buka materi saya";
      i.focus();
    }
  });
  $("keluar").addEventListener("click", () => {
    A = null;
    taruh("kode", null);
    for (const k in data) delete data[k];
    if (location.hash) history.replaceState(null, "", location.pathname);
    rute();
  });
  addEventListener("hashchange", () => mulai());
  const mulai = async () => {
    const m = location.hash.match(/^#kode=(.+)$/);
    if (m) {
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch {}
      try {
        await masuk(decodeURIComponent(m[1]));
      } catch {}
    }
    rute();
  };
  (async () => {
    try {
      S = JSON.parse(ambil("jawab")) || {};
    } catch {
      S = {};
    }
    akhir = ambil("akhir") || "";
    const k = ambil("kode");
    if (k && !/^#kode=/.test(location.hash))
      try {
        await masuk(k);
      } catch {}
    mulai();
  })();
})();
