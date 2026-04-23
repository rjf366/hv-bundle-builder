// ===============================================================================
// FLAVOR CONFIG - Edit this block to update flavors, variant IDs, and copy.
// To add a flavor: duplicate an entry, fill in all fields, set variantId.
// To remove a placeholder: replace null variantId with the real one and
//   update name, emoji, accentColor, description, and nutrition.
// IMPORTANT: nutrition values are placeholders - update per actual label.
// ===============================================================================

const FLAVOR_CONFIG = [
  {
    id: "vanilla-bean",
    name: "Vanilla Bean",
    variantId: 44693360312579,
    emoji: "🍦",
    accentColor: "#E5D9C0",
    description:
      "Smooth, creamy, and grounded in real vanilla - this is your everyday shake done right. Thirty grams of clean protein make it as satisfying post-workout as it is first thing in the morning.",
    nutrition: {
      servingSize: "1 scoop (45g)",
      calories: 160,
      totalFat: { amount: "3g", dv: "4%" },
      saturatedFat: { amount: "1g", dv: "5%" },
      transFat: { amount: "0g", dv: null },
      cholesterol: { amount: "30mg", dv: "10%" },
      sodium: { amount: "220mg", dv: "10%" },
      totalCarb: { amount: "12g", dv: "4%" },
      fiber: { amount: "10g", dv: "36%" },
      totalSugars: { amount: "2g", dv: null },
      addedSugars: { amount: "0g", dv: "0%" },
      protein: { amount: "30g", dv: null },
      vitaminD: { amount: "2mcg", dv: "10%" },
      calcium: { amount: "260mg", dv: "20%" },
      iron: { amount: "8mg", dv: "45%" },
      potassium: { amount: "235mg", dv: "6%" },
    },
  },
  {
    id: "triple-chocolate",
    name: "Triple Chocolate",
    variantId: 44693358477571,
    emoji: "🍫",
    accentColor: "#6B3A2A",
    description:
      "Rich cocoa, dark chocolate, and a hint of cacao nibs come together in a shake that tastes like dessert but trains like a champion. Thirty grams of protein with serious fiber to keep you full and fueled.",
    nutrition: {
      servingSize: "1 scoop (45g)",
      calories: 160,
      totalFat: { amount: "3.5g", dv: "4%" },
      saturatedFat: { amount: "1.5g", dv: "8%" },
      transFat: { amount: "0g", dv: null },
      cholesterol: { amount: "30mg", dv: "10%" },
      sodium: { amount: "230mg", dv: "10%" },
      totalCarb: { amount: "12g", dv: "4%" },
      fiber: { amount: "10g", dv: "36%" },
      totalSugars: { amount: "2g", dv: null },
      addedSugars: { amount: "0g", dv: "0%" },
      protein: { amount: "30g", dv: null },
      vitaminD: { amount: "2mcg", dv: "10%" },
      calcium: { amount: "260mg", dv: "20%" },
      iron: { amount: "8mg", dv: "45%" },
      potassium: { amount: "235mg", dv: "6%" },
    },
  },
  {
    id: "strawberry",
    name: "Strawberry",
    variantId: 44693358018819,
    emoji: "🍓",
    accentColor: "#F2A0A0",
    description:
      "Bright, fresh strawberry flavor built from real fruit concentrates - no artificial anything. Pair it with a handful of ice and you've got thirty grams of protein that tastes like a summer smoothie.",
    nutrition: {
      servingSize: "1 scoop (45g)",
      calories: 160,
      totalFat: { amount: "2.5g", dv: "3%" },
      saturatedFat: { amount: "1g", dv: "5%" },
      transFat: { amount: "0g", dv: null },
      cholesterol: { amount: "25mg", dv: "8%" },
      sodium: { amount: "210mg", dv: "9%" },
      totalCarb: { amount: "13g", dv: "5%" },
      fiber: { amount: "10g", dv: "36%" },
      totalSugars: { amount: "3g", dv: null },
      addedSugars: { amount: "0g", dv: "0%" },
      protein: { amount: "30g", dv: null },
      vitaminD: { amount: "2mcg", dv: "10%" },
      calcium: { amount: "260mg", dv: "20%" },
      iron: { amount: "8mg", dv: "45%" },
      potassium: { amount: "235mg", dv: "6%" },
    },
  },
  {
    id: "berry-parfait",
    name: "Berry Parfait",
    variantId: 44693353857283,
    emoji: "🫐",
    accentColor: "#7B5EA7",
    description:
      "A layered medley of blueberry, raspberry, and blackberry with a subtle yogurt finish - like your favorite parfait in shake form. Thirty grams of protein and 10g of fiber make every sip count toward your goals.",
    nutrition: {
      servingSize: "1 scoop (45g)",
      calories: 160,
      totalFat: { amount: "2.5g", dv: "3%" },
      saturatedFat: { amount: "1g", dv: "5%" },
      transFat: { amount: "0g", dv: null },
      cholesterol: { amount: "25mg", dv: "8%" },
      sodium: { amount: "210mg", dv: "9%" },
      totalCarb: { amount: "13g", dv: "5%" },
      fiber: { amount: "10g", dv: "36%" },
      totalSugars: { amount: "3g", dv: null },
      addedSugars: { amount: "0g", dv: "0%" },
      protein: { amount: "30g", dv: null },
      vitaminD: { amount: "2mcg", dv: "10%" },
      calcium: { amount: "260mg", dv: "20%" },
      iron: { amount: "8mg", dv: "45%" },
      potassium: { amount: "235mg", dv: "6%" },
    },
  },
  {
    id: "greena-colada",
    name: "Greena Colada",
    variantId: 44608124354819,
    emoji: "🥥",
    accentColor: "#A8D5B5",
    description:
      "Tropical coconut and pineapple meet a full serving of greens in this bright, refreshing shake. It's the one that makes hitting thirty grams of protein feel like a vacation.",
    nutrition: {
      servingSize: "1 scoop (45g)",
      calories: 160,
      totalFat: { amount: "4g", dv: "5%" },
      saturatedFat: { amount: "2.5g", dv: "13%" },
      transFat: { amount: "0g", dv: null },
      cholesterol: { amount: "20mg", dv: "7%" },
      sodium: { amount: "200mg", dv: "9%" },
      totalCarb: { amount: "12g", dv: "4%" },
      fiber: { amount: "10g", dv: "36%" },
      totalSugars: { amount: "3g", dv: null },
      addedSugars: { amount: "0g", dv: "0%" },
      protein: { amount: "30g", dv: null },
      vitaminD: { amount: "2mcg", dv: "10%" },
      calcium: { amount: "260mg", dv: "20%" },
      iron: { amount: "8mg", dv: "45%" },
      potassium: { amount: "235mg", dv: "6%" },
    },
  },
  {
    id: "cookies-and-cream",
    name: "Cookies & Cream",
    variantId: 44608126714115,
    emoji: "🍪",
    accentColor: "#D4C8B8",
    description:
      "The nostalgia of a classic cookie sandwich packed into a high-protein shake - with none of the junk. Cocoa cookie pieces and a creamy vanilla base deliver thirty grams of protein and real satisfaction.",
    nutrition: {
      servingSize: "1 scoop (45g)",
      calories: 160,
      totalFat: { amount: "3.5g", dv: "4%" },
      saturatedFat: { amount: "1.5g", dv: "8%" },
      transFat: { amount: "0g", dv: null },
      cholesterol: { amount: "30mg", dv: "10%" },
      sodium: { amount: "240mg", dv: "10%" },
      totalCarb: { amount: "13g", dv: "5%" },
      fiber: { amount: "10g", dv: "36%" },
      totalSugars: { amount: "3g", dv: null },
      addedSugars: { amount: "0g", dv: "0%" },
      protein: { amount: "30g", dv: null },
      vitaminD: { amount: "2mcg", dv: "10%" },
      calcium: { amount: "260mg", dv: "20%" },
      iron: { amount: "8mg", dv: "45%" },
      potassium: { amount: "235mg", dv: "6%" },
    },
  },
  {
    id: "tbd-flavor-7",
    name: "Coming Soon",
    variantId: null,
    emoji: "✨",
    accentColor: "#E5E2DB",
    description: "Something new is brewing. Check back soon for our next flavor drop.",
    nutrition: null,
  },
  {
    id: "tbd-flavor-8",
    name: "Coming Soon",
    variantId: null,
    emoji: "🌟",
    accentColor: "#E5E2DB",
    description: "We're always working on something delicious. This slot is reserved for our next innovation.",
    nutrition: null,
  },
];

// ===============================================================================
// BUNDLE PARENT VARIANT ID
// Create a product in Shopify with:
//   - Price: $0.00
//   - Product type: "dynamic price bundle"
// Then paste its variant ID here. Ordergroove uses this to group the line
// items into a single bundle subscription at checkout.
// ===============================================================================

const BUNDLE_PARENT_VARIANT_ID = 47990964289795;

// ===============================================================================
// PACK SIZES CONFIG - Edit price here to update all pack pricing.
// ===============================================================================

const PACK_SIZES = [
  { count: 12, price: 60,  discount: 0.10, badge: null },
  { count: 24, price: 120, discount: 0.25, badge: "Most Popular" },
  { count: 36, price: 180, discount: 0.30, badge: "Best Value" },
];

// --- State -------------------------------------------------------------------

const state = {
  mode: "new",
  subscriptionId: null,
  packSize: null,
  quantities: {},
};

// --- DOM refs (populated in init) --------------------------------------------

let els = {};

// --- Init --------------------------------------------------------------------

function init() {
  els = {
    packOptions:   document.getElementById("hv-pack-options"),
    flavorSection: document.getElementById("hv-flavor-section"),
    flavorGrid:    document.getElementById("hv-flavor-grid"),
    tallyText:     document.getElementById("hv-tally-text"),
    tallyFill:     document.getElementById("hv-tally-fill"),
    ctaSummary:    document.getElementById("hv-cta-summary"),
    ctaBtn:        document.getElementById("hv-cta-btn"),
    ctaFeedback:   document.getElementById("hv-cta-feedback"),
    modalOverlay:  document.getElementById("hv-modal-overlay"),
    modalContent:  document.getElementById("hv-modal-content"),
    loginNotice:   document.getElementById("hv-login-notice"),
  };

  FLAVOR_CONFIG.forEach((f) => {
    state.quantities[f.id] = 0;
  });

  renderPackOptions();
  renderFlavorGrid();
  updateTally();
  updateCTA();
  initEditMode();

  els.ctaBtn.addEventListener("click", handleCTAClick);
  els.modalOverlay.addEventListener("click", (e) => {
    if (e.target === els.modalOverlay) closeModal();
  });
  document.getElementById("hv-modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// --- Render: pack options -----------------------------------------------------

function renderPackOptions() {
  els.packOptions.innerHTML = "";

  PACK_SIZES.forEach((pack) => {
    const card = document.createElement("button");
    card.className = "pack-card";
    card.type = "button";
    card.dataset.count = pack.count;
    card.setAttribute("aria-pressed", "false");

    if (pack.badge) {
      const badge = document.createElement("span");
      badge.className = "pack-badge";
      badge.textContent = pack.badge;
      card.appendChild(badge);
    }

    const discountedPrice = Math.round(pack.price * (1 - pack.discount));
    const perUnit = (discountedPrice / pack.count).toFixed(2);
    const pctOff = Math.round(pack.discount * 100);

    card.innerHTML += `
      <div class="pack-count">${pack.count}</div>
      <div class="pack-label">shakes / order</div>
      <div class="pack-original-price">$${pack.price}</div>
      <div class="pack-price">$${discountedPrice}</div>
      <div class="pack-per-unit">$${perUnit} per shake</div>
      <div class="pack-discount-pill">${pctOff}% off</div>
    `;

    card.addEventListener("click", () => selectPack(pack.count));
    els.packOptions.appendChild(card);
  });
}

function selectPack(count) {
  if (state.packSize === count) return;

  const prevSize = state.packSize;
  state.packSize = count;

  // If switching to a smaller pack, trim quantities down to the new cap
  if (prevSize !== null) {
    let total = getTotalSelected();
    const flavors = FLAVOR_CONFIG.filter((f) => f.variantId !== null);
    for (let i = flavors.length - 1; i >= 0 && total > count; i--) {
      const excess = total - count;
      const cut = Math.min(state.quantities[flavors[i].id], excess);
      state.quantities[flavors[i].id] -= cut;
      total -= cut;
    }
  }

  document.querySelectorAll(".hv-bundle .pack-card").forEach((c) => {
    const selected = parseInt(c.dataset.count, 10) === count;
    c.classList.toggle("selected", selected);
    c.setAttribute("aria-pressed", String(selected));
  });

  // data-locked removal is the signal to CSS to fully reveal and enable step 2
  els.flavorSection.removeAttribute("data-locked");

  renderFlavorGrid();
  updateTally();
  updateCTA();
}

// --- Render: flavor grid ------------------------------------------------------

function renderFlavorGrid() {
  els.flavorGrid.innerHTML = "";

  FLAVOR_CONFIG.forEach((flavor) => {
    const isPlaceholder = flavor.variantId === null;
    const qty = state.quantities[flavor.id];

    const card = document.createElement("div");
    card.className = "flavor-card" + (qty > 0 ? " has-qty" : "") + (isPlaceholder ? " is-placeholder" : "");
    card.id = `hv-flavor-card-${flavor.id}`;

    const imgWrap = document.createElement("div");
    imgWrap.className = "flavor-img-wrap";
    imgWrap.style.background = flavor.accentColor;
    if (!isPlaceholder) {
      imgWrap.setAttribute("role", "button");
      imgWrap.setAttribute("tabindex", "0");
      imgWrap.setAttribute("aria-label", `View details for ${flavor.name}`);
      imgWrap.addEventListener("click", () => openModal(flavor.id));
      imgWrap.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") openModal(flavor.id);
      });
    }

    const emoji = document.createElement("span");
    emoji.className = "flavor-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = flavor.emoji;
    imgWrap.appendChild(emoji);
    card.appendChild(imgWrap);

    const body = document.createElement("div");
    body.className = "flavor-body";

    const nameEl = document.createElement("div");
    nameEl.className = "flavor-name";
    nameEl.textContent = flavor.name;
    if (!isPlaceholder) {
      nameEl.setAttribute("role", "button");
      nameEl.setAttribute("tabindex", "0");
      nameEl.addEventListener("click", () => openModal(flavor.id));
      nameEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") openModal(flavor.id);
      });
    }
    body.appendChild(nameEl);

    if (!isPlaceholder) {
      const detailBtn = document.createElement("button");
      detailBtn.className = "flavor-detail-btn";
      detailBtn.type = "button";
      detailBtn.innerHTML = "See details &rarr;";
      detailBtn.addEventListener("click", () => openModal(flavor.id));
      body.appendChild(detailBtn);

      const stepper = buildStepper(flavor);
      body.appendChild(stepper);
    } else {
      const chip = document.createElement("span");
      chip.className = "placeholder-chip";
      chip.textContent = "Coming Soon";
      body.appendChild(chip);
    }

    card.appendChild(body);
    els.flavorGrid.appendChild(card);
  });
}

function buildStepper(flavor) {
  const wrap = document.createElement("div");
  wrap.className = "stepper";
  wrap.id = `hv-stepper-${flavor.id}`;

  const minusBtn = document.createElement("button");
  minusBtn.className = "stepper-btn stepper-minus";
  minusBtn.type = "button";
  minusBtn.setAttribute("aria-label", `Remove one ${flavor.name}`);
  minusBtn.textContent = "-";

  const qtyEl = document.createElement("span");
  qtyEl.className = "stepper-qty";
  qtyEl.textContent = state.quantities[flavor.id];

  const plusBtn = document.createElement("button");
  plusBtn.className = "stepper-btn stepper-plus";
  plusBtn.type = "button";
  plusBtn.setAttribute("aria-label", `Add one ${flavor.name}`);
  plusBtn.textContent = "+";

  refreshStepperState(flavor.id, minusBtn, plusBtn);

  minusBtn.addEventListener("click", () => adjustQty(flavor.id, -1));
  plusBtn.addEventListener("click", () => adjustQty(flavor.id, 1));

  wrap.appendChild(minusBtn);
  wrap.appendChild(qtyEl);
  wrap.appendChild(plusBtn);
  return wrap;
}

// --- Quantity adjustment (targeted DOM update, no full re-render) -------------

function adjustQty(flavorId, delta) {
  const total = getTotalSelected();
  const current = state.quantities[flavorId];
  const newQty = current + delta;

  if (newQty < 0) return;
  if (delta > 0 && total >= state.packSize) return;

  state.quantities[flavorId] = newQty;

  const stepperWrap = document.getElementById(`hv-stepper-${flavorId}`);
  if (stepperWrap) {
    const qtyEl = stepperWrap.querySelector(".stepper-qty");
    const minusBtn = stepperWrap.querySelector(".stepper-minus");
    const plusBtn = stepperWrap.querySelector(".stepper-plus");
    if (qtyEl) qtyEl.textContent = newQty;
    refreshStepperState(flavorId, minusBtn, plusBtn);
  }

  const card = document.getElementById(`hv-flavor-card-${flavorId}`);
  if (card) {
    card.classList.toggle("has-qty", newQty > 0);
  }

  // Refresh plus buttons on all other cards since total changed
  FLAVOR_CONFIG.forEach((f) => {
    if (f.id === flavorId || f.variantId === null) return;
    const otherWrap = document.getElementById(`hv-stepper-${f.id}`);
    if (otherWrap) {
      const otherPlus = otherWrap.querySelector(".stepper-plus");
      if (otherPlus) {
        otherPlus.disabled = getTotalSelected() >= state.packSize;
      }
    }
  });

  updateTally();
  updateCTA();
}

function refreshStepperState(flavorId, minusBtn, plusBtn) {
  const qty = state.quantities[flavorId];
  const total = getTotalSelected();
  if (minusBtn) minusBtn.disabled = qty === 0;
  if (plusBtn) plusBtn.disabled = state.packSize !== null && total >= state.packSize;
}

function getTotalSelected() {
  return Object.values(state.quantities).reduce((sum, q) => sum + q, 0);
}

// --- Tally --------------------------------------------------------------------

function updateTally() {
  const total = getTotalSelected();
  const packSize = state.packSize || 0;

  if (els.tallyText) {
    els.tallyText.innerHTML = `<span class="tally-count">${total}</span> of ${packSize || "-"} selected`;
  }

  if (els.tallyFill) {
    const pct = packSize > 0 ? Math.min((total / packSize) * 100, 100) : 0;
    els.tallyFill.style.width = pct + "%";
  }
}

// --- Sticky CTA ---------------------------------------------------------------

function updateCTA() {
  const total = getTotalSelected();
  const pack = PACK_SIZES.find((p) => p.count === state.packSize);
  const isComplete = state.packSize !== null && total === state.packSize;
  const isEditMode = state.mode === "edit";

  if (!state.packSize) {
    els.ctaSummary.innerHTML = "Choose a pack size to get started.";
    els.ctaBtn.disabled = true;
    els.ctaBtn.textContent = "Select a pack size to get started";
    return;
  }

  if (!isComplete) {
    const remaining = state.packSize - total;
    els.ctaSummary.innerHTML = `<strong>${state.packSize}-pack</strong> &middot; ${total} of ${state.packSize} selected`;
    els.ctaBtn.disabled = true;
    els.ctaBtn.textContent = `${total} of ${state.packSize} selected - keep going`;
    return;
  }

  const discountedPrice = Math.round(pack.price * (1 - pack.discount));
  const pctOff = Math.round(pack.discount * 100);
  els.ctaSummary.innerHTML = `<strong>${state.packSize}-pack</strong> &middot; <s>$${pack.price}</s> $${discountedPrice}/order &middot; ${pctOff}% off applied at checkout`;
  els.ctaBtn.disabled = false;
  els.ctaBtn.textContent = isEditMode ? `Update Bundle - $${discountedPrice}` : `Add to Subscription - $${discountedPrice}`;
}

// --- Modal --------------------------------------------------------------------

function openModal(flavorId) {
  const flavor = FLAVOR_CONFIG.find((f) => f.id === flavorId);
  if (!flavor) return;

  const imgArea = els.modalContent.querySelector(".modal-img");
  imgArea.innerHTML = "";

  const emojiEl = document.createElement("span");
  emojiEl.className = "modal-img-emoji";
  emojiEl.setAttribute("aria-hidden", "true");
  emojiEl.textContent = flavor.emoji;
  imgArea.style.background = flavor.accentColor;
  imgArea.appendChild(emojiEl);

  els.modalContent.querySelector(".modal-flavor-name").textContent = flavor.name;
  els.modalContent.querySelector(".modal-description").textContent = flavor.description;

  const nutritionSlot = els.modalContent.querySelector(".modal-nutrition-slot");
  nutritionSlot.innerHTML = "";
  if (flavor.nutrition) {
    nutritionSlot.appendChild(buildNutritionPanel(flavor.nutrition));
  } else {
    const note = document.createElement("p");
    note.style.cssText = "font-size:14px;color:var(--hv-fg-3);font-style:italic;margin:0;";
    note.textContent = "Nutrition info coming soon.";
    nutritionSlot.appendChild(note);
  }

  els.modalOverlay.classList.add("open");
  els.modalOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  els.modalOverlay.classList.remove("open");
  els.modalOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// --- Nutrition panel ----------------------------------------------------------

function buildNutritionPanel(n) {
  const panel = document.createElement("div");
  panel.className = "nutrition-panel";

  panel.innerHTML = `
    <div class="nf-title">Nutrition Facts</div>
    <div class="nf-servings">
      About 1 serving per container<br>
      <strong>Serving size</strong> ${n.servingSize}
    </div>
    <div class="nf-calories-row">
      <span class="nf-calories-label">Calories</span>
      <span class="nf-calories-value">${n.calories}</span>
    </div>
    <div class="nf-dv-note">% Daily Value*</div>
  `;

  const rows = [
    { name: "Total Fat",          value: n.totalFat.amount,       dv: n.totalFat.dv,       bold: true,  thick: true  },
    { name: "Saturated Fat",      value: n.saturatedFat.amount,   dv: n.saturatedFat.dv,   bold: false, thick: false, sub: true },
    { name: "Trans Fat",          value: n.transFat.amount,       dv: null,                bold: false, thick: false, sub: true },
    { name: "Cholesterol",        value: n.cholesterol.amount,    dv: n.cholesterol.dv,    bold: true,  thick: false },
    { name: "Sodium",             value: n.sodium.amount,         dv: n.sodium.dv,         bold: true,  thick: false },
    { name: "Total Carbohydrate", value: n.totalCarb.amount,      dv: n.totalCarb.dv,      bold: true,  thick: false },
    { name: "Dietary Fiber",      value: n.fiber.amount,          dv: n.fiber.dv,          bold: false, thick: false, sub: true },
    { name: "Total Sugars",       value: n.totalSugars.amount,    dv: null,                bold: false, thick: false, sub: true },
    { name: "Incl. Added Sugars", value: n.addedSugars.amount,    dv: n.addedSugars.dv,   bold: false, thick: false, sub: true },
    { name: "Protein",            value: n.protein.amount,        dv: null,                bold: true,  thick: false },
    { name: "Vitamin D",          value: n.vitaminD.amount,       dv: n.vitaminD.dv,       bold: false, thick: true  },
    { name: "Calcium",            value: n.calcium.amount,        dv: n.calcium.dv,        bold: false, thick: false },
    { name: "Iron",               value: n.iron.amount,           dv: n.iron.dv,           bold: false, thick: false },
    { name: "Potassium",          value: n.potassium.amount,      dv: n.potassium.dv,      bold: false, thick: false },
  ];

  rows.forEach((row) => {
    const div = document.createElement("div");
    div.className = "nf-row" + (row.thick ? " thick-top" : "");

    const nameClass = "nf-name" + (row.sub ? " sub" : "");
    const dvHtml = row.dv ? `<span class="nf-dv">${row.dv}</span>` : "";

    div.innerHTML = `
      <span class="${nameClass}">${row.bold ? `<strong>${row.value}</strong> ` : `${row.value} `}${row.name}</span>
      ${dvHtml}
    `;
    panel.appendChild(div);
  });

  const footnote = document.createElement("div");
  footnote.style.cssText = "font-size:10px;border-top:1px solid #ccc;padding-top:4px;margin-top:4px;color:#111;";
  footnote.textContent = "* The % Daily Value tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.";
  panel.appendChild(footnote);

  return panel;
}

// --- CTA click handler --------------------------------------------------------

async function handleCTAClick() {
  if (els.ctaBtn.disabled) return;

  const lineItems = FLAVOR_CONFIG
    .filter((f) => f.variantId !== null && state.quantities[f.id] > 0)
    .map((f) => ({ variantId: f.variantId, quantity: state.quantities[f.id] }));

  els.ctaBtn.classList.add("loading");
  els.ctaBtn.disabled = true;
  showFeedback(null);

  try {
    if (state.mode === "edit") {
      await updateBundleSubscription(state.subscriptionId, lineItems);
      showFeedback("success", "Your bundle has been updated. Changes will apply to your next order.");
      els.ctaBtn.classList.remove("loading");
      updateCTA();
    } else {
      els.ctaBtn.textContent = "Adding to cart...";
      await addBundleSubscription(lineItems);
      // Redirect to cart - themes with a slide-out cart drawer can intercept here instead
      window.location.href = "/cart";
    }
  } catch (err) {
    showFeedback("error", err.message || "Something went wrong. Please try again.");
    els.ctaBtn.classList.remove("loading");
    updateCTA();
  }
}

function showFeedback(type, message) {
  if (!els.ctaFeedback) return;
  els.ctaFeedback.className = "cta-feedback";
  if (!type) return;
  els.ctaFeedback.classList.add(type);
  els.ctaFeedback.textContent = message;
}

// --- Edit mode ----------------------------------------------------------------

function initEditMode() {
  const params = new URLSearchParams(window.location.search);
  const subscriptionId = params.get("og_subscription_id");

  if (!subscriptionId) return;

  state.mode = "edit";
  state.subscriptionId = subscriptionId;

  if (window.HV_CUSTOMER === null || window.HV_CUSTOMER === undefined) {
    if (els.loginNotice) {
      els.loginNotice.style.display = "block";
      els.loginNotice.textContent = "Please log in to manage your subscription.";
    }
    return;
  }

  loadBundleSubscription(subscriptionId)
    .then((savedItems) => {
      if (!Array.isArray(savedItems)) return;

      savedItems.forEach(({ variantId, quantity }) => {
        const flavor = FLAVOR_CONFIG.find((f) => f.variantId === variantId);
        if (flavor) state.quantities[flavor.id] = quantity;
      });

      const totalQty = getTotalSelected();
      const matchingPack = PACK_SIZES.find((p) => p.count === totalQty);
      if (matchingPack) {
        selectPack(matchingPack.count);
      }

      renderFlavorGrid();
      updateTally();
      updateCTA();
    })
    .catch(() => {
      showFeedback("error", "Subscription service coming soon - check back shortly.");
    });
}

// ===============================================================================
// ORDERGROOVE INTEGRATION - Wire these up when credentials arrive
//
// Replace the bodies of these three functions with real Ordergroove API calls.
// The rest of the UI (edit mode, CTA click, pre-fill) already calls them and
// handles success/error via the returned Promises.
//
// Endpoint docs: https://docs.ordergroove.com/reference
// ===============================================================================

/**
 * Add bundle to the Shopify cart with Ordergroove line item properties.
 * Each item gets __og_parent_product_id so Ordergroove groups them into
 * a single dynamic bundle subscription at checkout.
 * @param {Array<{variantId: number, quantity: number}>} lineItems
 * @returns {Promise<void>}
 */
async function addBundleSubscription(lineItems) {
  if (!BUNDLE_PARENT_VARIANT_ID) {
    throw new Error(
      "BUNDLE_PARENT_VARIANT_ID is not set. Create a $0 'dynamic price bundle' product in Shopify and add its variant ID to the config at the top of bundle-builder.js."
    );
  }

  const items = lineItems.map(({ variantId, quantity }) => ({
    id: variantId,
    quantity,
    properties: {
      __og_parent_product_id: String(BUNDLE_PARENT_VARIANT_ID),
    },
  }));

  const res = await fetch("/cart/add.js", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({ items }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.description || "Failed to add items to cart.");
  }
}

/**
 * Update an existing bundle subscription.
 * @param {string} subscriptionId  - from the og_subscription_id URL param
 * @param {Array<{variantId: number, quantity: number}>} lineItems
 * @returns {Promise<void>}
 */
async function updateBundleSubscription(subscriptionId, lineItems) {
  console.log("[Ordergroove] updateBundleSubscription called with:", subscriptionId, lineItems);
  throw new Error(
    "updateBundleSubscription is not yet wired to Ordergroove. Provide API credentials to complete integration."
  );
}

/**
 * Fetch an existing bundle subscription to pre-fill edit mode.
 * @param {string} subscriptionId  - from the og_subscription_id URL param
 * @returns {Promise<Array<{variantId: number, quantity: number}>>}
 */
async function loadBundleSubscription(subscriptionId) {
  console.log("[Ordergroove] loadBundleSubscription called with:", subscriptionId);
  throw new Error(
    "loadBundleSubscription is not yet wired to Ordergroove. Provide API credentials to complete integration."
  );
}

// --- Boot ---------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", init);
