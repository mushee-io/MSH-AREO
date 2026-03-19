const fundingData = [
  {
    id: "pg_001",
    name: "Aerodrome Public Goods Route",
    provider: "Aerodrome · Base",
    category: "Public Goods",
    region: "Base",
    stage: "MVP",
    type: "Grant",
    amount: 120000,
    displayAmount: "$120,000",
    cadence: "Rolling",
    description: "Ecosystem-facing support for Base-native public goods, infrastructure, and useful coordination tools.",
    tags: ["Public Goods", "Base", "Onchain", "Ecosystem"]
  },
  {
    id: "pg_002",
    name: "Base Builder Impact Pool",
    provider: "Base Ecosystem",
    category: "Public Goods",
    region: "Base",
    stage: "Pilot-ready",
    type: "Hybrid",
    amount: 250000,
    displayAmount: "$250,000",
    cadence: "Quarterly",
    description: "Funding route focused on public infrastructure, open tools, education, and community utility on Base.",
    tags: ["Public Goods", "Impact", "Base", "Infra"]
  },
  {
    id: "pg_003",
    name: "Open Source Tooling Track",
    provider: "Ecosystem Partner",
    category: "Web3",
    region: "Global",
    stage: "MVP",
    type: "Grant",
    amount: 50000,
    displayAmount: "$50,000",
    cadence: "Quarterly",
    description: "Builder-friendly grant route for shipping useful developer tools and ecosystem software.",
    tags: ["Open Source", "DevTool", "Infra", "Web3"]
  },
  {
    id: "pg_004",
    name: "AI for Public Coordination",
    provider: "Innovation Partner",
    category: "AI",
    region: "Global",
    stage: "Idea",
    type: "Accelerator",
    amount: 80000,
    displayAmount: "$80,000",
    cadence: "Cohort-based",
    description: "Early support for AI-native products helping communities evaluate, coordinate, or fund public goods.",
    tags: ["AI", "Public Goods", "Evaluation", "Agents"]
  },
  {
    id: "pg_005",
    name: "Base Payments Utility Fund",
    provider: "Payments Partner",
    category: "Web3",
    region: "US",
    stage: "Pilot-ready",
    type: "Grant",
    amount: 95000,
    displayAmount: "$95,000",
    cadence: "Rolling",
    description: "Support for payment rails, treasury routing, onchain checkout, and contributor payment tools.",
    tags: ["Payments", "Base", "Treasury", "Checkout"]
  },
  {
    id: "pg_006",
    name: "Founder Accelerator Route",
    provider: "Accelerator Partner",
    category: "Accelerators",
    region: "UK",
    stage: "Idea",
    type: "Accelerator",
    amount: 150000,
    displayAmount: "$150,000",
    cadence: "Quarterly",
    description: "A founder-focused acceleration path for teams building ecosystem goods with clear milestones and distribution.",
    tags: ["Accelerator", "Mentorship", "Founder", "Growth"]
  }
];

const results = document.getElementById("results");
const resultsCount = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const regionFilter = document.getElementById("regionFilter");
const stageFilter = document.getElementById("stageFilter");
const typeFilter = document.getElementById("typeFilter");
const sortFilter = document.getElementById("sortFilter");
const resetFilters = document.getElementById("resetFilters");
const chips = Array.from(document.querySelectorAll(".chip"));

let chipFilter = "all";

function renderCards(items) {
  if (!results) return;
  results.innerHTML = items.map(item => `
    <article class="funding-card">
      <div class="row-between">
        <div>
          <h4>${item.name}</h4>
          <div class="provider">${item.provider}</div>
        </div>
        <div>
          <div class="amount">${item.displayAmount}</div>
          <div class="provider">${item.cadence}</div>
        </div>
      </div>

      <p>${item.description}</p>

      <div class="meta-row" style="margin-top:16px;">
        <span class="tag">${item.type}</span>
        <span class="tag">${item.stage}</span>
        <span class="tag">${item.region}</span>
        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
      </div>

      <div class="card-foot">
        <div class="card-id">ID: ${item.id}</div>
        <a class="btn btn-secondary" href="#">Click for details ↗</a>
      </div>
    </article>
  `).join("");
  resultsCount.textContent = items.length;
}

function getFilteredData() {
  let filtered = [...fundingData];

  const term = searchInput?.value?.trim().toLowerCase() || "";
  const category = categoryFilter?.value || "";
  const region = regionFilter?.value || "";
  const stage = stageFilter?.value || "";
  const type = typeFilter?.value || "";
  const sort = sortFilter?.value || "relevance";

  if (chipFilter !== "all") {
    filtered = filtered.filter(item =>
      item.category.toLowerCase() === chipFilter ||
      item.tags.some(tag => tag.toLowerCase() === chipFilter)
    );
  }

  if (term) {
    filtered = filtered.filter(item => {
      const hay = [
        item.name,
        item.provider,
        item.category,
        item.region,
        item.stage,
        item.type,
        item.description,
        ...item.tags
      ].join(" ").toLowerCase();
      return hay.includes(term);
    });
  }

  if (category) filtered = filtered.filter(item => item.category === category);
  if (region) filtered = filtered.filter(item => item.region === region);
  if (stage) filtered = filtered.filter(item => item.stage === stage);
  if (type) filtered = filtered.filter(item => item.type === type);

  if (sort === "amount") filtered.sort((a, b) => b.amount - a.amount);
  if (sort === "stage") {
    const rank = { "Idea": 0, "MVP": 1, "Pilot-ready": 2, "Growth": 3 };
    filtered.sort((a, b) => (rank[b.stage] || 0) - (rank[a.stage] || 0));
  }

  return filtered;
}

function update() {
  renderCards(getFilteredData());
}

[searchInput, categoryFilter, regionFilter, stageFilter, typeFilter, sortFilter].forEach(el => {
  if (el) el.addEventListener("input", update);
  if (el) el.addEventListener("change", update);
});

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    chipFilter = chip.dataset.chip || "all";
    update();
  });
});

if (resetFilters) {
  resetFilters.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "";
    if (regionFilter) regionFilter.value = "";
    if (stageFilter) stageFilter.value = "";
    if (typeFilter) typeFilter.value = "";
    if (sortFilter) sortFilter.value = "relevance";
    chipFilter = "all";
    chips.forEach(c => c.classList.remove("active"));
    const first = chips[0];
    if (first) first.classList.add("active");
    update();
  });
}

update();
