"use strict";

// ======================================================
// 1. إعدادات Supabase
// ======================================================

const SUPABASE_URL = "https://sakvqbipmgurqsvokyts.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_r8L3gx1_yPU0S08ZMMqV7w_sM08qVKf";
const ADMIN_USER_ID = "385e27bb-4d41-473e-8777-9785e80b9a64";

const supabaseClient = window.supabase?.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// ======================================================
// 2. أدوات عامة
// ======================================================

const $ = id => document.getElementById(id);

const toast = message => {
  const el = $("toast");
  if (!el) {
    console.log(message);
    return;
  }

  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("visible"), 2800);
};

function randomItem(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return items[Math.floor(Math.random() * items.length)];
}

function makeId(prefix = "item") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function safeNumber(value, fallback = 0, min = -Infinity, max = Infinity) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function setText(id, value) {
  const element = $(id);
  if (element) element.textContent = value;
}

// ======================================================
// 3. الورود المتساقطة
// ======================================================

const petalsContainer = $("petals");
const flowerSymbols = ["🌸", "🌷", "🌹", "💗", "🌺", "♡"];

if (petalsContainer) {
  for (let i = 0; i < 35; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = randomItem(flowerSymbols);
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${13 + Math.random() * 20}px`;
    petal.style.animationDuration = `${9 + Math.random() * 13}s`;
    petal.style.animationDelay = `${-Math.random() * 20}s`;
    petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    petalsContainer.appendChild(petal);
  }
}

// ======================================================
// 4. انفجار الورود والقلوب
// ======================================================

function createFlowerExplosion(count = 24) {
  const symbols = ["🌸", "💗", "🌷", "✨", "🌹", "🦋"];

  for (let i = 0; i < count; i++) {
    const item = document.createElement("span");
    item.className = "burst-item";
    item.textContent = randomItem(symbols);
    item.style.left = `${Math.random() * 100}vw`;
    item.style.top = `${Math.random() * 75}vh`;
    item.style.setProperty("--x", `${Math.random() * 220 - 110}px`);
    item.style.setProperty("--y", `${Math.random() * 220 - 110}px`);
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 1900);
  }
}

// ======================================================
// 5. الموسيقى
// ======================================================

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
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      if (!silentFailure) toast("متصفحك لا يدعم تشغيل الموسيقى.");
      return;
    }

    if (!audioContext) audioContext = new AudioContextClass();
    await audioContext.resume();

    if (isPlaying) return;

    isPlaying = true;
    musicStartedByUser = true;
    setText("musicBtn", "Ⅱ إيقاف الموسيقى");

    musicTimer = setInterval(() => {
      if (audioContext?.state !== "running") return;

      const now = audioContext.currentTime;
      playNote(melody[noteIndex % melody.length], now);

      if (noteIndex % 4 === 0) {
        playNote(melody[(noteIndex + 4) % melody.length] / 2, now);
      }
      noteIndex++;
    }, 650);
  } catch (error) {
    console.warn("Music could not start:", error);
    if (!silentFailure) toast("اضغطي على زر الموسيقى لتشغيلها.");
  }
}

function stopMusic() {
  isPlaying = false;
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
  setText("musicBtn", "♫ تشغيل الموسيقى");
}

$("musicBtn")?.addEventListener("click", () => {
  if (isPlaying) stopMusic();
  else startMusic();
});

$("enterBtn")?.addEventListener("click", () => {
  $("garden")?.scrollIntoView({ behavior: "smooth" });
  createFlowerExplosion();
  startMusic();
});

startMusic(true);

document.addEventListener("pointerdown", event => {
  if (musicStartedByUser || isPlaying) return;
  if (event.target.closest("#musicBtn, #enterBtn")) return;
  startMusic(true);
}, { once: true });

document.addEventListener("keydown", () => {
  if (!musicStartedByUser && !isPlaying) startMusic(true);
}, { once: true });

// ======================================================
// 6. عداد الحب
// ======================================================

const loveStart = new Date("2026-05-18T00:00:00+03:00").getTime();

function updateLoveCounter() {
  const elapsed = Math.max(0, Date.now() - loveStart);
  const totalSeconds = Math.floor(elapsed / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setText("days", days.toLocaleString("ar"));
  setText("hours", String(hours).padStart(2, "0"));
  setText("minutes", String(minutes).padStart(2, "0"));
  setText("seconds", String(seconds).padStart(2, "0"));
}

updateLoveCounter();
setInterval(updateLoveCounter, 1000);

// ======================================================
// 7. وضع الليل والنهار
// ======================================================

$("themeBtn")?.addEventListener("click", () => {
  document.body.classList.toggle("night-mode");
  setText(
    "themeBtn",
    document.body.classList.contains("night-mode")
      ? "☀️ وضع النهار"
      : "🌙 ليل / نهار"
  );
});

// ======================================================
// 8. إعدادات الحديقة الافتراضية
// ======================================================

const originalFlowerElements = [
  ...document.querySelectorAll("#flowersGrid .flower:not(.extra-flower)")
];

const defaultFlowers = originalFlowerElements.map((element, index) => ({
  id: `flower-${index}`,
  icon: element.childNodes[0]?.textContent?.trim() || "🌹",
  name: element.querySelector("span")?.textContent?.trim() || `زهرة ${index + 1}`,
  message: element.dataset.message || "هذه الزهرة تحمل لكِ رسالة حب ♡"
}));

// نحتفظ بمعلومات الورود الأصلية ثم نزيل عناصر HTML الثابتة،
// لأن renderFlowers يعيد إنشاءها كأزرار تفاعلية مرتبطة بإعدادات الحديقة.
originalFlowerElements.forEach(element => element.remove());

const defaultLetters = [
  "أحبك وانا غارق في حب أميرتي ♡",
  "وجودكِ يضيف إلى الأيام معنى طيبا لا تصنعه الأشياء.",
  "إن تعبتِ يوماً، تذكّري أن لكِ في قلبي مكاناً من الحب والمودة.",
  "أجمل ما في بعض اللحظات أنها تصبح ذكرى دافئة حين نتذكرها.",
  "لكِ دعوة صادقة بأن يرافق الفرح قلبكِ أينما ذهبتِ."
];

const defaultWishes = [
  "أمنيتي أن نبقى سوياً بأيام هادئة، وقلبكِ مطمئناً.",
  "ليزهر الفرح في قلبك كما تزهر الورود في الربيع.",
  "أرجو أن تبقي وردتي وصغيرتي، وأن تجدي الخير في كل خطوة.",
  "أن تبقى بيننا المودة، وأن تحمل الأيام لنا أجمل الذكريات.",
  "أمنيتي أن أراكِ في كل الأوقات سعيدة."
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
  fireflies: { count: 24, speed: 3, glow: 12 }
};

let gardenSettings = JSON.parse(JSON.stringify(defaultSettings));
let currentUser = null;

// ======================================================
// 9. تحميل وحفظ إعدادات الحديقة
// ======================================================

async function loadGardenSettings() {
  if (!supabaseClient) {
    console.error("Supabase is not initialized.");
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
      flowers: Array.isArray(saved.flowers) ? saved.flowers : defaultSettings.flowers,
      letters: Array.isArray(saved.letters) ? saved.letters : defaultSettings.letters,
      wishes: Array.isArray(saved.wishes) ? saved.wishes : defaultSettings.wishes,
      secret: { ...defaultSettings.secret, ...(saved.secret || {}) },
      fireflies: { ...defaultSettings.fireflies, ...(saved.fireflies || {}) }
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

  if (!supabaseClient) {
    toast("تعذّر الاتصال بقاعدة البيانات.");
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
    toast("تعذّر حفظ التغييرات. تحقق من جدول garden_settings وصلاحياته.");
    return false;
  }

  return true;
}

// ======================================================
// 10. القلوب المخفية والرسالة السرية
// ======================================================

let foundHearts = safeNumber(localStorage.getItem("gardenFoundHearts"), 0, 0, 1000);

let foundFlowerIds;
try {
  foundFlowerIds = new Set(
    JSON.parse(localStorage.getItem("gardenFoundFlowerIds") || "[]")
  );
} catch {
  foundFlowerIds = new Set();
}

try {
  const oldFoundIndexes = JSON.parse(
    localStorage.getItem("gardenFoundFlowerIndexes") || "[]"
  );
  oldFoundIndexes.forEach(index => foundFlowerIds.add(`flower-${index}`));
} catch (error) {
  console.warn("Old flower data could not be read:", error);
}

function updateHeartCount() {
  const required = safeNumber(gardenSettings.secret?.requiredHearts, 3, 1, 100);
  setText("heartCount", Math.min(foundHearts, required));
  updateSecretDisplay();
}

function updateSecretDisplay() {
  const required = safeNumber(gardenSettings.secret?.requiredHearts, 3, 1, 100);
  const secretText = $("secretText");
  const secretMessage = $("secretMessage");

  if (secretText) {
    secretText.textContent = foundHearts >= required
      ? "لقد جمعتِ القلوب المطلوبة! افتحي مفاجأتكِ."
      : (gardenSettings.secret?.hint || defaultSettings.secret.hint);
  }

  if (secretMessage) {
    secretMessage.classList.toggle("hidden", foundHearts < required);
    const messageElement = secretMessage.querySelector("p, .secret-content");
    if (messageElement) {
      messageElement.textContent = gardenSettings.secret?.message || "";
    } else if (foundHearts >= required) {
      secretMessage.textContent = gardenSettings.secret?.message || "";
    }
  }
}

// ======================================================
// 11. عرض الورود في الحديقة
// ======================================================

let extraFlowers = safeNumber(localStorage.getItem("gardenExtraFlowers"), 0, 0, 500);

function renderFlowers() {
  const grid = $("flowersGrid");
  if (!grid) return;

  grid.querySelectorAll(".managed-flower").forEach(element => element.remove());

  (gardenSettings.flowers || []).forEach(flower => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flower managed-flower";
    button.dataset.flowerId = flower.id;
    button.dataset.message = flower.message || "";

    button.append(document.createTextNode(`${flower.icon || "🌹"} `));

    const name = document.createElement("span");
    name.textContent = flower.name || "زهرة";
    button.appendChild(name);

    if (foundFlowerIds.has(flower.id)) button.classList.add("bloomed");

    button.addEventListener("click", () => {
      button.classList.add("bloomed");
      setText("flowerResult", flower.message || "زهرة تحمل لكِ رسالة حب ♡");

      if (!foundFlowerIds.has(flower.id)) {
        foundFlowerIds.add(flower.id);
        localStorage.setItem(
          "gardenFoundFlowerIds",
          JSON.stringify([...foundFlowerIds])
        );

        const required = safeNumber(gardenSettings.secret?.requiredHearts, 3, 1, 100);
        if (foundHearts < required) {
          foundHearts++;
          localStorage.setItem("gardenFoundHearts", String(foundHearts));
          updateHeartCount();
          toast("وجدتِ قلباً مخفياً! 💗");
        }
      }

      createFlowerExplosion(8);
    });

    grid.appendChild(button);
  });

  renderExtraFlowers();
  setText("flowerCount", (gardenSettings.flowers?.length || 0) + extraFlowers);
}

// ======================================================
// 12. الورود الإضافية
// ======================================================

function renderExtraFlowers() {
  const grid = $("flowersGrid");
  if (!grid) return;

  grid.querySelectorAll(".extra-flower").forEach(element => element.remove());

  const extraNames = ["وردة إضافية", "زهرة جميلة", "وردة حب"];

  for (let i = 0; i < extraFlowers; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flower extra-flower";
    button.innerHTML = `🌷 <span>${extraNames[i % extraNames.length]}</span>`;

    button.addEventListener("click", () => {
      setText("flowerResult", "حتى هذه الزهرة تذكّركِ بمدى محبتكِ ♡");
      createFlowerExplosion(8);
    });

    grid.appendChild(button);
  }

  setText("flowerCount", (gardenSettings.flowers?.length || 0) + extraFlowers);
}

$("growFlowerBtn")?.addEventListener("click", () => {
  extraFlowers++;
  localStorage.setItem("gardenExtraFlowers", String(extraFlowers));
  renderExtraFlowers();
  createFlowerExplosion(12);
  toast("نمت زهرة جديدة في حديقتكِ 🌷");
});

updateHeartCount();
// ======================================================
// 13. إدارة الورود من لوحة المالك
// ======================================================

function renderAdminFlowers() {
  const list = $("adminFlowerList");
  if (!list) return;

  list.replaceChildren();

  if (!gardenSettings.flowers?.length) {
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
      $("adminFlowerIcon").value = flower.icon || "";
      $("adminFlowerName").value = flower.name || "";
      $("adminFlowerMessage").value = flower.message || "";
      $("adminFlowerName").focus();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "danger-btn";
    del.textContent = "حذف";
    del.addEventListener("click", async () => {
      if (!confirm(`هل تريد حذف الزهرة «${flower.name}»؟`)) return;

      const oldFlowers = [...gardenSettings.flowers];
      gardenSettings.flowers = gardenSettings.flowers.filter(item => item.id !== flower.id);

      if (await saveGardenSettings()) {
        renderFlowers();
        renderAdminFlowers();
        toast("تم حذف الزهرة.");
      } else {
        gardenSettings.flowers = oldFlowers;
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

  const oldFlowers = [...gardenSettings.flowers];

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
  } else {
    gardenSettings.flowers = oldFlowers;
  }
});

$("resetFlowerForm")?.addEventListener("click", () => {
  $("flowerAdminForm")?.reset();
  if ($("editFlowerId")) $("editFlowerId").value = "";
});

// ======================================================
// 14. إدارة الرسائل في لوحة المالك
// ======================================================

function renderAdminMessages() {
  const list = $("adminMessageList");
  if (!list) return;

  list.replaceChildren();
  const messages = gardenSettings.letters || [];

  if (!messages.length) {
    list.textContent = "لا توجد رسائل حالياً.";
    return;
  }

  messages.forEach((message, index) => {
    const item = document.createElement("div");
    item.className = "admin-poem-row";

    const content = document.createElement("p");
    content.textContent = message;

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

      const oldLetters = [...gardenSettings.letters];
      gardenSettings.letters = gardenSettings.letters.filter((_, i) => i !== index);

      if (await saveGardenSettings()) {
        renderAdminMessages();
        toast("تم حذف الرسالة.");
      } else {
        gardenSettings.letters = oldLetters;
      }
    });

    item.append(content, edit, del);
    list.appendChild(item);
  });
}

$("messageAdminForm")?.addEventListener("submit", async event => {
  event.preventDefault();

  const text = $("adminMessageText").value.trim();
  const idValue = $("editMessageId").value;

  if (!text) {
    toast("اكتب نص الرسالة أولاً.");
    return;
  }

  const oldLetters = [...gardenSettings.letters];
  if (idValue !== "") {
    const index = Number(idValue);
    if (Number.isInteger(index) && index >= 0 && index < gardenSettings.letters.length) {
      gardenSettings.letters[index] = text;
    }
  } else {
    gardenSettings.letters.push(text);
  }

  if (await saveGardenSettings()) {
    $("messageAdminForm").reset();
    $("editMessageId").value = "";
    renderAdminMessages();
    toast("تم حفظ الرسالة 💌");
  } else {
    gardenSettings.letters = oldLetters;
  }
});

$("resetMessageForm")?.addEventListener("click", () => {
  $("messageAdminForm")?.reset();
  if ($("editMessageId")) $("editMessageId").value = "";
});

// ======================================================
// 15. إدارة الأمنيات
// ======================================================

function renderAdminWishes() {
  const list = $("adminWishList");
  if (!list) return;

  list.replaceChildren();
  const wishes = gardenSettings.wishes || [];

  if (!wishes.length) {
    list.textContent = "لا توجد أمنيات حالياً.";
    return;
  }

  wishes.forEach((wish, index) => {
    const item = document.createElement("div");
    item.className = "admin-poem-row";

    const content = document.createElement("p");
    content.textContent = wish;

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
    del.className = "danger-btn";
    del.textContent = "حذف";
    del.addEventListener("click", async () => {
      if (!confirm("هل تريد حذف هذه الأمنية؟")) return;

      const oldWishes = [...gardenSettings.wishes];
      gardenSettings.wishes = gardenSettings.wishes.filter((_, i) => i !== index);

      if (await saveGardenSettings()) {
        renderAdminWishes();
        toast("تم حذف الأمنية.");
      } else {
        gardenSettings.wishes = oldWishes;
      }
    });

    item.append(content, edit, del);
    list.appendChild(item);
  });
}

$("wishAdminForm")?.addEventListener("submit", async event => {
  event.preventDefault();

  const text = $("adminWishText").value.trim();
  const idValue = $("editWishId").value;

  if (!text) {
    toast("اكتب الأمنية أولاً.");
    return;
  }

  const oldWishes = [...gardenSettings.wishes];
  if (idValue !== "") {
    const index = Number(idValue);
    if (Number.isInteger(index) && index >= 0 && index < gardenSettings.wishes.length) {
      gardenSettings.wishes[index] = text;
    }
  } else {
    gardenSettings.wishes.push(text);
  }

  if (await saveGardenSettings()) {
    $("wishAdminForm").reset();
    $("editWishId").value = "";
    renderAdminWishes();
    toast("تم حفظ الأمنية ✨");
  } else {
    gardenSettings.wishes = oldWishes;
  }
});

$("resetWishForm")?.addEventListener("click", () => {
  $("wishAdminForm")?.reset();
  if ($("editWishId")) $("editWishId").value = "";
});

// ======================================================
// 16. إعدادات اكتشفي السر
// ======================================================

$("saveSecretSettings")?.addEventListener("click", async () => {
  const hint = $("adminSecretHint")?.value.trim();
  const message = $("adminSecretMessage")?.value.trim();
  const hearts = safeNumber($("adminRequiredHearts")?.value, 3, 1, 100);

  if (!hint || !message) {
    toast("يرجى ملء جميع الحقول.");
    return;
  }

  const oldSecret = { ...gardenSettings.secret };
  gardenSettings.secret = { hint, message, requiredHearts: hearts };

  if (await saveGardenSettings()) {
    updateHeartCount();
    toast("تم حفظ إعدادات السر بنجاح 💗");
  } else {
    gardenSettings.secret = oldSecret;
  }
});

// ======================================================
// 17. إعدادات اليراعات
// ======================================================

function applyFireflySettings() {
  const container = $("fireflies");
  if (!container) return;

  container.replaceChildren();
  container.classList.add("active");
  const settings = gardenSettings.fireflies || defaultSettings.fireflies;

  const count = safeNumber(settings.count, 24, 0, 150);
  const speed = safeNumber(settings.speed, 3, 1, 10);
  const glow = safeNumber(settings.glow, 12, 1, 30);

  for (let i = 0; i < count; i++) {
    const firefly = document.createElement("span");
    firefly.className = "firefly";
    firefly.style.left = `${Math.random() * 100}%`;
    firefly.style.top = `${Math.random() * 100}%`;
    firefly.style.animationDuration = `${Math.max(1, 12 / speed)}s`;
    firefly.style.animationDelay = `${Math.random() * 5}s`;
    firefly.style.boxShadow = `0 0 ${glow}px ${Math.max(2, glow / 2)}px #fff1a8`;
    container.appendChild(firefly);
  }
}

$("saveFireflySettings")?.addEventListener("click", async () => {
  const oldFireflies = { ...gardenSettings.fireflies };

  gardenSettings.fireflies = {
    count: safeNumber($("adminFireflyCount")?.value, 24, 0, 150),
    speed: safeNumber($("adminFireflySpeed")?.value, 3, 1, 10),
    glow: safeNumber($("adminFireflyGlow")?.value, 12, 1, 30)
  };

  if (await saveGardenSettings()) {
    applyFireflySettings();
    toast("تم تحديث اليراعات ✨");
  } else {
    gardenSettings.fireflies = oldFireflies;
  }
});

// ======================================================
// 18. الرسائل والأمنيات في الموقع
// ======================================================

function showRandomLetter() {
  const letters = gardenSettings.letters || [];
  if (!letters.length) {
    toast("لا توجد رسائل حالياً 💌");
    return;
  }

  const letter = randomItem(letters);
  const display = $("letterDisplay") || $("letterContent") || $("letterText");
  if (display) display.textContent = letter;
  else toast(letter);
}

function showRandomWish() {
  const wishes = gardenSettings.wishes || [];
  if (!wishes.length) {
    toast("لا توجد أمنيات حالياً 🌷");
    return;
  }
  toast(randomItem(wishes));
}

$("newLetterBtn")?.addEventListener("click", showRandomLetter);
$("letterBtn")?.addEventListener("click", showRandomLetter);
$("wishBtn")?.addEventListener("click", showRandomWish);
$("randomWishBtn")?.addEventListener("click", showRandomWish);

// ======================================================
// 19. نافورة الأشعار
// ======================================================

let poems = [];
let currentPoemIndex = 0;

async function loadPublishedPoems() {
  if (!supabaseClient) {
    renderPoem();
    setText("poemStatus", "تعذّر الاتصال بقاعدة البيانات.");
    return;
  }

  const { data, error } = await supabaseClient
    .from("poems")
    .select("id, title, content, sort_order")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("خطأ تحميل الأشعار:", error);
    setText("poemStatus", "تعذّر تحميل الأشعار حالياً.");
    renderPoem();
    return;
  }

  poems = data || [];
  currentPoemIndex = 0;
  renderPoem();
  setText("poemStatus", poems.length ? `عدد القصائد: ${poems.length}` : "لا توجد قصائد منشورة بعد.");
}

function renderPoem() {
  const title = $("poemTitle");
  const content = $("poemContent");

  if (!poems.length) {
    if (title) title.textContent = "نافورة الأشعار";
    if (content) content.textContent = "ستظهر هنا كلمات جميلة قريباً 💗";
    return;
  }

  const poem = poems[currentPoemIndex];
  if (title) title.textContent = poem.title || "قصيدة حب";
  if (content) content.textContent = poem.content || "";
}

$("nextPoemBtn")?.addEventListener("click", () => {
  if (!poems.length) {
    toast("لا توجد قصائد أخرى حالياً.");
    return;
  }

  currentPoemIndex = (currentPoemIndex + 1) % poems.length;
  renderPoem();
});

// ======================================================
// 20. إدارة الأشعار من لوحة المالك
// ======================================================

async function loadAdminPoems() {
  const list = $("adminPoemList");
  if (!list || !supabaseClient) return;

  const { data, error } = await supabaseClient
    .from("poems")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error(error);
    toast("تعذّر تحميل الأشعار.");
    return;
  }

  list.replaceChildren();

  (data || []).forEach(poem => {
    const item = document.createElement("div");
    item.className = "admin-poem-row";

    const details = document.createElement("div");
    const heading = document.createElement("strong");
    heading.textContent = poem.title || "قصيدة بلا عنوان";

    const content = document.createElement("small");
    content.textContent = poem.content || "";
    const status = document.createElement("small");
    status.textContent = poem.is_published ? "منشورة" : "مسودة";
    details.append(heading, content, status);

    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "soft-btn";
    edit.textContent = "تعديل";
    edit.addEventListener("click", () => {
      $("poemId").value = poem.id;
      $("poemTitleInput").value = poem.title || "";
      $("poemContentInput").value = poem.content || "";
      if ($("poemPublished")) $("poemPublished").checked = !!poem.is_published;
      if ($("poemOrder")) $("poemOrder").value = poem.sort_order ?? 0;
      $("poemTitleInput")?.focus();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "danger-btn";
    del.textContent = "حذف";
    del.addEventListener("click", async () => {
      if (!confirm("هل تريد حذف هذه القصيدة؟")) return;

      const { error: deleteError } = await supabaseClient
        .from("poems")
        .delete()
        .eq("id", poem.id);

      if (deleteError) {
        console.error(deleteError);
        toast("تعذّر حذف القصيدة.");
        return;
      }

      await loadAdminPoems();
      await loadPublishedPoems();
      toast("تم حذف القصيدة.");
    });

    item.append(details, edit, del);
    list.appendChild(item);
  });
}

$("poemForm")?.addEventListener("submit", async event => {
  event.preventDefault();

  if (!currentUser || currentUser.id !== ADMIN_USER_ID) {
    toast("هذه العملية مخصصة للمالك فقط.");
    return;
  }
  if (!supabaseClient) {
    toast("تعذّر الاتصال بقاعدة البيانات.");
    return;
  }

  const id = $("poemId")?.value;
  const title = $("poemTitleInput")?.value.trim();
  const content = $("poemContentInput")?.value.trim();
  const published = $("poemPublished")?.checked ?? true;
  const order = safeNumber($("poemOrder")?.value, poems.length, 0, 100000);

  if (!title || !content) {
    toast("يرجى كتابة عنوان القصيدة ومحتواها.");
    return;
  }

  const poemData = {
    title,
    content,
    is_published: published,
    sort_order: order,
    updated_at: new Date().toISOString()
  };

  const result = id
    ? await supabaseClient.from("poems").update(poemData).eq("id", id)
    : await supabaseClient.from("poems").insert([poemData]);

  if (result.error) {
    console.error(result.error);
    toast("حدث خطأ أثناء حفظ القصيدة.");
    return;
  }

  $("poemForm").reset();
  if ($("poemId")) $("poemId").value = "";
  if ($("poemPublished")) $("poemPublished").checked = true;
  if ($("poemOrder")) $("poemOrder").value = "0";

  await loadAdminPoems();
  await loadPublishedPoems();
  toast("تم حفظ القصيدة بنجاح 💗");
});

$("resetPoemFormBtn")?.addEventListener("click", () => {
  $("poemForm")?.reset();
  if ($("poemId")) $("poemId").value = "";
  if ($("poemPublished")) $("poemPublished").checked = true;
  if ($("poemOrder")) $("poemOrder").value = "0";
});

// ======================================================
// 21. مؤثرات وأزرار إضافية في الصفحة
// ======================================================

$("messageBtn")?.addEventListener("click", () => {
  const message = $("message");
  if (!message) return;
  message.classList.toggle("visible");
  message.classList.toggle("show");
  message.scrollIntoView({ behavior: "smooth", block: "nearest" });
  createFlowerExplosion(10);
});

$("secretHintBtn")?.addEventListener("click", () => {
  toast(gardenSettings.secret?.hint || defaultSettings.secret.hint);
});

$("fireflyBtn")?.addEventListener("click", () => {
  const container = $("fireflies");
  if (!container) return;
  const isHidden = !container.classList.contains("active");
  container.classList.toggle("active", isHidden);
  toast(isHidden ? "عادت اليراعات لتضيء الحديقة ✨" : "أُطفئت اليراعات مؤقتاً.");
});

function createButterflies() {
  const container = $("butterflies");
  if (!container) return;

  container.replaceChildren();
  container.classList.add("active");
  for (let i = 0; i < 7; i++) {
    const butterfly = document.createElement("span");
    butterfly.className = "butterfly";
    butterfly.textContent = "🦋";
    butterfly.style.left = `${Math.random() * 90}%`;
    butterfly.style.top = `${10 + Math.random() * 75}%`;
    butterfly.style.animationDelay = `${Math.random() * 4}s`;
    butterfly.style.animationDuration = `${6 + Math.random() * 7}s`;
    container.appendChild(butterfly);
  }
}

createButterflies();

$("butterflyBtn")?.addEventListener("click", () => {
  const container = $("butterflies");
  if (!container) return;
  const isHidden = !container.classList.contains("active");
  if (isHidden) createButterflies();
  container.classList.toggle("active", isHidden);
  toast(isHidden ? "رفرفت الفراشات في الحديقة 🦋" : "اختفت الفراشات مؤقتاً.");
});

function startHeartRain() {
  const symbols = ["💗", "💕", "💖", "♡"];
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.className = "rain-heart";
    heart.textContent = randomItem(symbols);
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${3 + Math.random() * 4}s`;
    heart.style.fontSize = `${14 + Math.random() * 22}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7500);
  }
}

$("heartRainBtn")?.addEventListener("click", () => {
  startHeartRain();
  toast("مطر من القلوب لأجلكِ 💗");
});

// ======================================================
// 22. تسجيل الدخول ولوحة المالك
// ======================================================

function setAdminStatus(message) {
  setText("gardenAdminStatus", message);
  setText("adminStatus", message);
}

async function openAdminPanel() {
  if (!currentUser || currentUser.id !== ADMIN_USER_ID) {
    toast("ليس لديك صلاحية الدخول.");
    return;
  }

  if ($("adminSecretHint")) {
    $("adminSecretHint").value = gardenSettings.secret?.hint || "";
  }
  if ($("adminSecretMessage")) {
    $("adminSecretMessage").value = gardenSettings.secret?.message || "";
  }
  if ($("adminRequiredHearts")) {
    $("adminRequiredHearts").value = gardenSettings.secret?.requiredHearts ?? 3;
  }
  if ($("adminFireflyCount")) {
    $("adminFireflyCount").value = gardenSettings.fireflies?.count ?? 24;
  }
 if ($("adminFireflySpeed")) {
    $("adminFireflySpeed").value = gardenSettings.fireflies?.speed ?? 3;
  }
  if ($("adminFireflyGlow")) {
    $("adminFireflyGlow").value = gardenSettings.fireflies?.glow ?? 12;
  }

  renderAdminFlowers();
  renderAdminMessages();
  renderAdminWishes();
  await loadAdminPoems();

  const panel = $("adminDialogPanel");
  if (panel?.showModal && !panel.open) panel.showModal();
  else if (panel) panel.style.display = "block";

  setAdminStatus("تم تسجيل الدخول بصلاحية المالك.");
}
$("adminOpenBtn")?.addEventListener("click", async () => {
  if (!supabaseClient) {
    toast("تعذّر الاتصال بخدمة تسجيل الدخول.");
    return;
  }

  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    console.error(error);
    toast("تعذّر التحقق من تسجيل الدخول.");
    return;
  }

  currentUser = data.session?.user || null;

  if (currentUser?.id === ADMIN_USER_ID) {
    await openAdminPanel();
  } else {
    const loginDialog = $("adminDialog");
    if (loginDialog?.showModal && !loginDialog.open) loginDialog.showModal();
    else if (loginDialog) loginDialog.style.display = "block";
  }
});

$("adminLoginForm")?.addEventListener("submit", async event => {
  event.preventDefault();

  if (!supabaseClient) {
    toast("تعذّر الاتصال بخدمة تسجيل الدخول.");
    return;
  }
  const email = $("adminEmail")?.value.trim();
  const password = $("adminPassword")?.value;

  if (!email || !password) {
    toast("أدخل البريد الإلكتروني وكلمة المرور.");
    return;
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    console.error(error);
    setText("loginStatus", "بيانات تسجيل الدخول غير صحيحة.");
    toast("بيانات تسجيل الدخول غير صحيحة.");
    return;
  }

  if (data.user?.id !== ADMIN_USER_ID) {
    await supabaseClient.auth.signOut();
    currentUser = null;
    toast("هذا الحساب ليس حساب المالك.");
    return;
  }
  currentUser = data.user;
  $("adminDialog")?.close?.();
  await openAdminPanel();
  toast("أهلاً بمالك الحديقة 💗");
});

$("logoutBtn")?.addEventListener("click", async () => {
  if (supabaseClient) {
    const { error } = await supabaseClient.auth.signOut();
    if (error) console.error(error);
  }

  currentUser = null;
  $("adminDialogPanel")?.close?.();
  toast("تم تسجيل الخروج.");
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    button.closest("dialog")?.close();
  });
});

// ======================================================
// 23. تهيئة الموقع وتشغيل الوظائف
// ======================================================
async function initializeGarden() {
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient.auth.getSession();
      if (error) console.warn("Session check:", error);
      currentUser = data?.session?.user || null;
    }

    await loadGardenSettings();
    renderFlowers();
    renderExtraFlowers();
    applyFireflySettings();
    await loadPublishedPoems();
    updateHeartCount();
    renderAdminMessages();
    renderAdminWishes();

    console.log("🌸 تم تشغيل الحديقة الرومانسية بنجاح.");
  } catch (error) {
    console.error("خطأ في تهيئة الحديقة:", error);
    toast("حدث خطأ أثناء تشغيل الحديقة. راجعي وحدة التحكم لمعرفة التفاصيل.");
  }
}

initializeGarden();