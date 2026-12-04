"use strict";

// ==========================================
// 1. إعدادات Supabase
// ==========================================

const SUPABASE_URL = "https://sakvqbipmgurqsvokyts.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_r8L3gx1_yPU0S08ZMMqV7w_sM08qVKf";
const ADMIN_USER_ID = "385e27bb-4d41-473e-8777-9785e80b9a64";

const supabaseClient = window.supabase?.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// ==========================================
// 2. أدوات عامة
// ==========================================

const $ = (id) => document.getElementById(id);

const toast = (message) => {
  const el = $("toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("visible");

  window.clearTimeout(toast.timer);

  toast.timer = window.setTimeout(() => {
    el.classList.remove("visible");
  }, 2800);
};

function randomItem(items) {
  if (!items?.length) return "";
  return items[Math.floor(Math.random() * items.length)];
}

function makeId(prefix = "item") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function safeNumber(value, fallback, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

// ==========================================
// 3. الورود المتساقطة
// ==========================================

const petalsContainer = $("petals");
const flowerSymbols = ["🌸", "🌷", "🌹", "💗", "🌺", "♡"];

if (petalsContainer) {
  for (let i = 0; i < 35; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = randomItem(flowerSymbols);
    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = (13 + Math.random() * 20) + "px";
    petal.style.animationDuration = (9 + Math.random() * 13) + "s";
    petal.style.animationDelay = (-Math.random() * 20) + "s";
    petal.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");

    petalsContainer.appendChild(petal);
  }
}

// ==========================================
// 4. انفجار الورود والقلوب
// ==========================================

function createFlowerExplosion(count = 24) {
  const symbols = ["🌸", "💗", "🌷", "✨", "🌹", "🦋"];

  for (let i = 0; i < count; i++) {
    const item = document.createElement("span");

    item.className = "burst-item";
    item.textContent = randomItem(symbols);
    item.style.left = Math.random() * 100 + "vw";
    item.style.top = Math.random() * 75 + "vh";
    item.style.setProperty("--x", (Math.random() * 220 - 110) + "px");
    item.style.setProperty("--y", (Math.random() * 220 - 110) + "px");

    document.body.appendChild(item);

    window.setTimeout(() => item.remove(), 1900);
  }
}

// ==========================================
// 5. الموسيقى
// ==========================================

let audioContext = null;
let isPlaying = false;
let musicTimer = null;
let noteIndex = 0;
let musicStartedByUser = false;

const melody = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880, 698.46,
  523.25, 659.25, 783.99, 1046.5,
  880, 783.99, 659.25, 587.33
];

function playNote(frequency, time) {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  volume.gain.setValueAtTime(0.0001, time);
  volume.gain.exponentialRampToValueAtTime(0.045, time + 0.08);
  volume.gain.exponentialRampToValueAtTime(0.0001, time + 1.1);

  oscillator.connect(volume);
  volume.connect(audioContext.destination);

  oscillator.start(time);
  oscillator.stop(time + 1.2);
}

async function startMusic(silentFailure = false) {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      if (!silentFailure) toast("متصفحك لا يدعم تشغيل النغمات.");
      return;
    }

    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    await audioContext.resume();

    if (isPlaying) return;

    isPlaying = true;
    musicStartedByUser = true;

    if ($("musicBtn")) {
      $("musicBtn").textContent = "Ⅱ إيقاف الموسيقى";
    }

    musicTimer = window.setInterval(() => {
      if (audioContext?.state !== "running") return;

      const now = audioContext.currentTime;

      playNote(melody[noteIndex % melody.length], now);

      if (noteIndex % 4 === 0) {
        playNote(melody[(noteIndex + 4) % melody.length] / 2, now);
      }

      noteIndex++;
    }, 650);

  } catch (error) {
    console.warn("Music autoplay was blocked:", error);

    if (!silentFailure) {
      toast("اضغطي على زر الموسيقى لتشغيلها.");
    }
  }
}

function stopMusic() {
  isPlaying = false;

  if (musicTimer) {
    window.clearInterval(musicTimer);
  }

  musicTimer = null;

  if ($("musicBtn")) {
    $("musicBtn").textContent = "♫ تشغيل الموسيقى";
  }
}

$("musicBtn")?.addEventListener("click", () => {
  if (isPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});

$("enterBtn")?.addEventListener("click", () => {
  $("garden")?.scrollIntoView({ behavior: "smooth" });
  createFlowerExplosion();
  startMusic();
});

// محاولة التشغيل عند فتح الموقع.
// إذا منع المتصفح التشغيل، ننتظر أول تفاعل مناسب من الزائرة.
startMusic(true);

document.addEventListener("pointerdown", (event) => {
  if (musicStartedByUser || isPlaying) return;

  if (event.target.closest("#musicBtn, #enterBtn")) return;

  startMusic(true);
}, { once: true });

document.addEventListener("keydown", () => {
  if (!musicStartedByUser && !isPlaying) {
    startMusic(true);
  }
}, { once: true });

// ==========================================
// 6. عداد الحب
// ==========================================

const loveStart = new Date("2026-05-18T00:00:00+03:00").getTime();

function updateLoveCounter() {
  const elapsed = Math.max(0, Date.now() - loveStart);

  const totalSeconds = Math.floor(elapsed / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if ($("days")) $("days").textContent = days.toLocaleString("ar");
  if ($("hours")) $("hours").textContent = String(hours).padStart(2, "0");
  if ($("minutes")) $("minutes").textContent = String(minutes).padStart(2, "0");
  if ($("seconds")) $("seconds").textContent = String(seconds).padStart(2, "0");
}

updateLoveCounter();
window.setInterval(updateLoveCounter, 1000);

// ==========================================
// 7. وضع الليل والنهار
// ==========================================

$("themeBtn")?.addEventListener("click", () => {
  document.body.classList.toggle("night-mode");

  $("themeBtn").textContent =
    document.body.classList.contains("night-mode")
      ? "☀️ وضع النهار"
      : "🌙 ليل / نهار";
});

// ==========================================
// 8. إعدادات الحديقة الافتراضية
// ==========================================

// نقرأ الورود الأصلية من HTML حتى لا نخسر أسماءها أو رسائلها.

const originalFlowerElements = [
  ...document.querySelectorAll("#flowersGrid .flower:not(.extra-flower)")
];

const defaultFlowers = originalFlowerElements.map((element, index) => {
  const nameElement = element.querySelector("span");

  const icon = element.childNodes[0]?.textContent?.trim() || "🌹";
  const name = nameElement?.textContent?.trim() || `زهرة ${index + 1}`;

  return {
    id: `flower-${index}`,
    icon,
    name,
    message: element.dataset.message || "هذه الزهرة تحمل لكِ رسالة حب ♡"
  };
});

const defaultLetters = [
  "أحبك وانا غارق في حب أميرتي ♡",
  "وجودكِ يضيف إلى الأيام معنى طيبا لا تصنعه الأشياء.",
  "إن تعبتِ يوماً، تذكّري أن لكِ في قلبي مكاناً من الحب والمودة.",
  "أجمل ما في بعض اللحظات أنها تصبح ذكرى دافئة حين نتذكرها.",
  "لكِ دعوة صادقة بأن يرافق الفرح قلبكِ أينما ذهبتِي"
];

const defaultWishes = [
  "أمنيتي أن نبقى سويا بأيام هادئة، وقلبكِ مطمئناً.",
  "ليزهر الفرح في قلبك كما تزهر الورود في الربيع.",
  "أرجو أن تبقي وردتي وصغيرتي، وأن تجدي الخير في كل خطوة.",
  "أن تبقى بيننا المودة، وأن تحمل الأيام لنا أجمل الذكريات.",
  "أمنيتي ان اراك في كل الاواقات سعيدة"
];

const defaultSettings = {
  flowers: defaultFlowers,
  letters: defaultLetters,
  wishes: defaultWishes,

  secret: {
    hint: "اجمعي القلوب المخفية لتكتشفي المفاجأة ♡",
    message: "أنتِ أجمل مفاجأة في حياتي، وأجمل ما في هذه الحديقة أنكِ أنتِ من تزهر فيها ♡",
    requiredHearts: 3
  },

  fireflies: {
    count: 24,
    speed: 3,
    glow: 12
  }
};

let gardenSettings = JSON.parse(JSON.stringify(defaultSettings));

// ==========================================
// 9. تحميل وحفظ إعدادات الحديقة
// ==========================================

async function loadGardenSettings() {
  if (!supabaseClient) {
    renderFlowers();
    updateSecretDisplay();
    return;
  }

  const { data, error } = await supabaseClient
    .from("garden_settings")
    .select("settings")
    .eq("id", "main")
    .maybeSingle();

  if (error) {
    console.error("Garden settings loading error:", error);
    renderFlowers();
    updateSecretDisplay();
    return;
  }

  if (data?.settings) {
    const saved = data.settings;

    gardenSettings = {
      flowers: Array.isArray(saved.flowers)
        ? saved.flowers
        : defaultSettings.flowers,

      letters: Array.isArray(saved.letters)
        ? saved.letters
        : defaultSettings.letters,

      wishes: Array.isArray(saved.wishes)
        ? saved.wishes
        : defaultSettings.wishes,

      secret: {
        ...defaultSettings.secret,
        ...(saved.secret || {})
      },

      fireflies: {
        ...defaultSettings.fireflies,
        ...(saved.fireflies || {})
      }
    };
  }

  renderFlowers();
  updateSecretDisplay();
}

async function saveGardenSettings() {
  if (!currentUser || currentUser.id !== ADMIN_USER_ID) {
    toast("يجب تسجيل الدخول بصفتك مالك الحديقة.");
    return false;
  }

  const payload = {
    id: "main",
    settings: gardenSettings,
    updated_at: new Date().toISOString()
  };

  const { error } = await supabaseClient
    .from("garden_settings")
    .upsert(payload, { onConflict: "id" });

  if (error) {
    console.error("Garden settings saving error:", error);
    toast("تعذّر حفظ التغييرات. تحقق من صلاحيات Supabase.");
    return false;
  }

  return true;
}

// ==========================================
// 10. القلوب المخفية والزهور
// ==========================================

let foundHearts = Number(localStorage.getItem("gardenFoundHearts") || 0);

const foundFlowerIds = new Set(
  JSON.parse(localStorage.getItem("gardenFoundFlowerIds") || "[]")
);

// نقل بيانات الإصدارات القديمة إلى نظام المعرفات الجديد.
const oldFoundIndexes = JSON.parse(
  localStorage.getItem("gardenFoundFlowerIndexes") || "[]"
);

oldFoundIndexes.forEach(index => {
  const id = `flower-${index}`;
  foundFlowerIds.add(id);
});

function updateHeartCount() {
  if ($("heartCount")) {
    $("heartCount").textContent = Math.min(
      foundHearts,
      gardenSettings.secret.requiredHearts
    );
  }

  updateSecretDisplay();
}

function updateSecretDisplay() {
  const required = safeNumber(
    gardenSettings.secret.requiredHearts,
    3,
    1,
    100
  );

  if ($("secretText")) {
    $("secretText").textContent =
      foundHearts >= required
        ? "لقد جمعتِ القلوب المطلوبة! افتحي مفاجأتكِ."
        : gardenSettings.secret.hint;
  }

  if ($("secretMessage")) {
    $("secretMessage").classList.toggle(
      "hidden",
      foundHearts < required
    );
  }

  const secretContent = $("secretMessage");

  if (secretContent) {
    const messageElement = secretContent.querySelector("p, .secret-content");

    if (messageElement) {
      messageElement.textContent = gardenSettings.secret.message;
    } else {
      const textNode = [...secretContent.childNodes].find(
        node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
      );

      if (textNode) {
        textNode.textContent = gardenSettings.secret.message;
      }
    }
  }
}

function renderFlowers() {
  const grid = $("flowersGrid");
  if (!grid) return;

  grid.querySelectorAll(".flower:not(.extra-flower)").forEach(
    element => element.remove()
  );

  gardenSettings.flowers.forEach((flower, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "flower managed-flower";
    button.dataset.flowerId = flower.id;
    button.dataset.message = flower.message;

    button.append(document.createTextNode(`${flower.icon} `));

    const name = document.createElement("span");
    name.textContent = flower.name;

    button.appendChild(name);

    if (foundFlowerIds.has(flower.id)) {
      button.classList.add("bloomed");
    }

    button.addEventListener("click", () => {
      button.classList.add("bloomed");

      if ($("flowerResult")) {
        $("flowerResult").textContent = flower.message;
      }

      if (!foundFlowerIds.has(flower.id)) {
        foundFlowerIds.add(flower.id);

        localStorage.setItem(
          "gardenFoundFlowerIds",
          JSON.stringify([...foundFlowerIds])
        );

        if (foundHearts < gardenSettings.secret.requiredHearts) {
          foundHearts++;

          localStorage.setItem(
            "gardenFoundHearts",
            String(foundHearts)
          );

          updateHeartCount();
          toast("وجدتِ قلباً مخفياً! 💗");
        }
      }

      createFlowerExplosion(8);
    });

    grid.appendChild(button);
  });

  renderExtraFlowers();

  if ($("flowerCount")) {
    $("flowerCount").textContent =
      gardenSettings.flowers.length + extraFlowers;
  }
}

updateHeartCount();

// ==========================================
// 11. إدارة الزهور من لوحة المالك
// ==========================================

function renderAdminFlowers() {
  const list = $("adminFlowerList");
  if (!list) return;

  list.replaceChildren();

  if (!gardenSettings.flowers.length) {
    list.textContent = "لا توجد ورود حالياً.";
    return;
  }

  gardenSettings.flowers.forEach(flower => {
    const row = document.createElement("div");
    row.className = "admin-poem-row";

    const info = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = `${flower.icon} ${flower.name}`;

    const message = document.createElement("small");
    message.textContent = flower.message;

    info.append(title, message);

    const actions = document.createElement("div");
    actions.className = "row-actions";

    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "soft-btn";
    edit.textContent = "تعديل";

    edit.addEventListener("click", () => {
      $("editFlowerId").value = flower.id;
      $("adminFlowerIcon").value = flower.icon;
      $("adminFlowerName").value = flower.name;
      $("adminFlowerMessage").value = flower.message;

      $("adminFlowerName").focus();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "danger-btn";
    del.textContent = "حذف";

    del.addEventListener("click", async () => {
      if (!confirm(`هل تريد حذف الزهرة «${flower.name}»؟`)) return;

      gardenSettings.flowers = gardenSettings.flowers.filter(
        item => item.id !== flower.id
      );

      const saved = await saveGardenSettings();

      if (saved) {
        renderFlowers();
        renderAdminFlowers();
        toast("تم حذف الزهرة.");
      }
    });

    actions.append(edit, del);
    row.append(info, actions);
    list.appendChild(row);
  });
}

$("flowerAdminForm")?.addEventListener("submit", async event => {
  event.preventDefault();

  const id = $("editFlowerId").value;

  const flower = {
    id: id || makeId("flower"),
    icon: $("adminFlowerIcon").value.trim() || "🌹",
    name: $("adminFlowerName").value.trim(),
    message: $("adminFlowerMessage").value.trim()
  };

  if (!flower.name || !flower.message) {
    toast("يرجى إدخال اسم الزهرة ورسالتها.");
    return;
  }

  if (id) {
    gardenSettings.flowers = gardenSettings.flowers.map(item =>
      item.id === id ? flower : item
    );
  } else {
    gardenSettings.flowers.push(flower);
  }

  if (await saveGardenSettings()) {
    $("flowerAdminForm").reset();
    $("editFlowerId").value = "";

    renderFlowers();
    renderAdminFlowers();

    toast(id ? "تم تعديل الزهرة ♡" : "أُضيفت زهرة جديدة 🌹");
  }
});

$("resetFlowerForm")?.addEventListener("click", () => {
  $("flowerAdminForm")?.reset();
  if ($("editFlowerId")) $("editFlowerId").value = "";
});

// ==========================================
// 12. إدارة الرسائل من لوحة المالك
// ==========================================

function renderAdminLetters() {
  const list = $("adminMessageList");
  if (!list) return;

  list.replaceChildren();

  if (!gardenSettings.letters.length) {
    list.textContent = "لا توجد رسائل حالياً.";
    return;
  }

  gardenSettings.letters.forEach((message, index) => {
    const row = document.createElement("div");
    row.className = "admin-poem-row";

    const info = document.createElement("div");
    info.textContent = message;

    const actions = document.createElement("div");
    actions.className = "row-actions";

    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "soft-btn";
    edit.textContent = "تعديل";

    edit.addEventListener("click", () => {
      $("editMessageId").value = String(index);
      $("adminMessageText").value = message;
      $("adminMessageText").focus();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "danger-btn";
    del.textContent = "حذف";

    del.addEventListener("click", async () => {
      if (!confirm("هل تريد حذف هذه الرسالة؟")) return;

      gardenSettings.letters.splice(index, 1);

      if (await saveGardenSettings()) {
        renderAdminLetters();
        toast("تم حذف الرسالة.");
      }
    });

    actions.append(edit, del);
    row.append(info, actions);
    list.appendChild(row);
  });
}

$("messageAdminForm")?.addEventListener("submit", async event => {
  event.preventDefault();

  const id = $("editMessageId").value;
  const message = $("adminMessageText").value.trim();

  if (!message) {
    toast("اكتب نص الرسالة أولاً.");
    return;
  }

  if (id !== "") {
    gardenSettings.letters[Number(id)] = message;
  } else {
    gardenSettings.letters.push(message);
  }

  if (await saveGardenSettings()) {
    $("messageAdminForm").reset();
    $("editMessageId").value = "";

    renderAdminLetters();
    toast(id !== "" ? "تم تعديل الرسالة ♡" : "أُضيفت رسالة جديدة ♡");
  }
});

$("resetMessageForm")?.addEventListener("click", () => {
  $("messageAdminForm")?.reset();
  if ($("editMessageId")) $("editMessageId").value = "";
});

// ==========================================
// 13. إدارة الأمنيات
// ==========================================

function renderAdminWishes() {
  const list = $("adminWishList");
  if (!list) return;

  list.replaceChildren();

  if (!gardenSettings.wishes.length) {
    list.textContent = "لا توجد أمنيات حالياً.";
    return;
  }

  gardenSettings.wishes.forEach((wish, index) => {
    const row = document.createElement("div");
    row.className = "admin-poem-row";

    const info = document.createElement("div");
    info.textContent = wish;

    const actions = document.createElement("div");
    actions.className = "row-actions";

    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "soft-btn";
    edit.textContent = "تعديل";

    edit.addEventListener("click", () => {
      $("editWishId").value = String(index);
      $("adminWishText").value = wish;
      $("adminWishText").focus();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "danger-btn"
    del.textContent = "حذف";

del.addEventListener("click", async () => {
  if (!window.confirm("هل تريد حذف هذه الأمنية؟")) return;

  gardenSettings.wishes.splice(index, 1);

  if (typeof saveGardenSettings === "function") {
    await saveGardenSettings();
  }

  renderAdminWishes();
  toast("تم حذف الأمنية بنجاح ♡");
});

actions.append(edit, del);
row.append(info, actions);
list.appendChild(row);
});
}