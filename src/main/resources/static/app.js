const API = { properties: "/api/properties", enquiries: "/api/enquiries" };
let properties = [],
  enquiries = [];
const $ = (id) => document.getElementById(id);
const money = (n) =>
  n ? `₹${Number(n).toLocaleString("en-IN")}/mo` : "Rent not set";
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2600);
}
async function request(url, options = {}) {
  const r = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!r.ok) throw new Error((await r.text()) || "Request failed");
  return r.status === 204 ? null : r.json();
}
async function load() {
  try {
    [properties, enquiries] = await Promise.all([
      request(API.properties),
      request(API.enquiries),
    ]);
    render();
  } catch (e) {
    toast("Could not load data. Check Spring Boot and MySQL.");
    console.error(e);
  }
}
function render() {
  $("statProperties").textContent = properties.length;
  $("statEnquiries").textContent = enquiries.length;
  $("statNew").textContent = enquiries.filter(
    (e) => e.status === "New Enquiry",
  ).length;
  $("statVisits").textContent = enquiries.filter((e) =>
    ["Ready for Visit", "Visit Scheduled", "Property Visited"].includes(
      e.status,
    ),
  ).length;
  $("recentEnquiries").innerHTML = table(enquiries.slice(-5).reverse(), false);
  let due = enquiries.filter(
    (e) =>
      e.followUpDate && e.followUpDate <= new Date().toISOString().slice(0, 10),
  );
  $("dueList").innerHTML = due.length
    ? due
        .slice(0, 5)
        .map(
          (e) =>
            `<div class="due-row"><b>${esc(e.clientName)}</b><p>${esc(e.requirement || "Property requirement")} · ${esc(e.followUpDate)}</p><span class="pill gold">${esc(e.status)}</span></div>`,
        )
        .join("")
    : '<div class="empty">No follow-ups due. Great work!</div>';
  renderProperties();
  renderEnquiries();
  renderFollowups();
}
function table(items, actions = true) {
  if (!items.length)
    return '<div class="empty">No records yet. Add your first enquiry to get started.</div>';
  return `<table><thead><tr><th>CLIENT</th><th>REQUIREMENT</th><th>LOCATION</th><th>STATUS</th><th>FOLLOW-UP</th>${actions ? "<th>ACTION</th>" : ""}</tr></thead><tbody>${items.map((e) => `<tr><td><b>${esc(e.clientName)}</b><br><small>${esc(e.phone)}</small></td><td>${esc(e.requirement || "—")}<br><small>${esc(e.budget || "Budget not set")}</small></td><td>${esc(e.location || "—")}</td><td><span class="pill ${e.status === "Deal Closed" ? "green" : e.status?.includes("Visit") ? "blue" : "gold"}">${esc(e.status || "New Enquiry")}</span></td><td>${esc(e.followUpDate || "—")}</td>${actions ? `<td><button class="small-btn" onclick="editEnquiry(${e.id})">Edit</button> <button class="small-btn" onclick="deleteEnquiry(${e.id})">Delete</button></td>` : ""}</tr>`).join("")}</tbody></table>`;
}
function renderEnquiries() {
  let q = $("enquirySearch").value.toLowerCase(),
    s = $("statusFilter").value;
  let list = enquiries.filter(
    (e) =>
      `${e.clientName} ${e.phone}`.toLowerCase().includes(q) &&
      (!s || e.status === s),
  );
  $("enquiryTable").innerHTML = table(list);
}
function renderFollowups() {
  let list = enquiries
    .filter((e) => e.followUpDate)
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));
  $("followupTable").innerHTML = table(list);
}
function renderProperties() {
  let q = $("propertySearch").value.toLowerCase(),
    t = $("propertyType").value;
  let list = properties.filter(
    (p) =>
      `${p.title} ${p.location} ${p.bhk}`.toLowerCase().includes(q) &&
      (!t || p.type === t),
  );
  $("propertyGrid").innerHTML = list.length
    ? list
        .map((p) => {
          let img = (p.mediaUrls || "").split(",")[0].trim();
          return `<article class="property-card"><div class="property-photo" style="background-image:linear-gradient(0deg,#12263b66,transparent),url('${esc(img || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80")}')"><span>${esc(p.availability || "Available")}</span></div><div class="property-body"><h3>${esc(p.title)}</h3><p>⌖ ${esc(p.location)} · ${esc(p.bhk || p.type)}</p><p>${esc(p.furnishing)} · ${esc(p.sizeSqft || "—")} sq. ft.</p><div class="price">${money(p.rent)}</div><p>Owner: ${esc(p.ownerName || "Not added")} ${p.ownerPhone ? "· " + esc(p.ownerPhone) : ""}</p><div class="card-actions"><button class="small-btn" onclick="editProperty(${p.id})">Edit</button><button class="small-btn" onclick="deleteProperty(${p.id})">Delete</button>${img ? `<a class="small-btn" href="${esc(img)}" target="_blank">Video</a>` : ""}</div></div></article>`;
        })
        .join("")
    : '<div class="empty">No properties found. Add your first listing.</div>';
}
function show(view) {
  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  $(view).classList.remove("hidden");
  document
    .querySelectorAll(".nav")
    .forEach((n) => n.classList.toggle("active", n.dataset.view === view));
  $("pageTitle").textContent = {
    dashboard: "Good afternoon 👋",
    properties: "Property portfolio",
    enquiries: "Enquiries & clients",
    followups: "Follow-up desk",
  }[view];
}
document
  .querySelectorAll(".nav")
  .forEach((b) => (b.onclick = () => show(b.dataset.view)));
document
  .querySelectorAll("[data-jump]")
  .forEach((b) => (b.onclick = () => show(b.dataset.jump)));
function openDialog(id) {
  $(id).showModal();
}
document
  .querySelectorAll("[data-close]")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
function resetProperty() {
  $("propertyForm").reset();
  $("propertyId").value = "";
}
$("addProperty").onclick = () => {
  resetProperty();
  openDialog("propertyDialog");
};
function editProperty(id) {
  let p = properties.find((x) => x.id === id);
  $("propertyId").value = p.id;
  $("pTitle").value = p.title || "";
  $("pType").value = p.type || "Flat / Apartment";
  $("pFurnishing").value = p.furnishing || "Fully Furnished";
  $("pLocation").value = p.location || "";
  $("pBhk").value = p.bhk || "";
  $("pSize").value = p.sizeSqft || "";
  $("pRent").value = p.rent || "";
  $("pAvailability").value = p.availability || "Available";
  $("pOwner").value = p.ownerName || "";
  $("pOwnerPhone").value = p.ownerPhone || "";
  $("pMedia").value = p.mediaUrls || "";
  $("pDescription").value = p.description || "";
  openDialog("propertyDialog");
}
$("propertyForm").onsubmit = async (ev) => {
  ev.preventDefault();
  let id = $("propertyId").value;
  let p = {
    title: $("pTitle").value,
    type: $("pType").value,
    furnishing: $("pFurnishing").value,
    location: $("pLocation").value,
    bhk: $("pBhk").value,
    sizeSqft: Number($("pSize").value) || null,
    rent: Number($("pRent").value) || null,
    availability: $("pAvailability").value,
    ownerName: $("pOwner").value,
    ownerPhone: $("pOwnerPhone").value,
    mediaUrls: $("pMedia").value,
    description: $("pDescription").value,
  };
  try {
    await request(API.properties + (id ? "/" + id : ""), {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(p),
    });
    $("propertyDialog").close();
    toast("Property saved");
    await load();
  } catch (e) {
    toast("Could not save property");
  }
};
async function deleteProperty(id) {
  if (confirm("Delete this property?")) {
    await request(API.properties + "/" + id, { method: "DELETE" });
    toast("Property deleted");
    load();
  }
}
function resetEnquiry() {
  $("enquiryForm").reset();
  $("enquiryId").value = "";
  $("eStatus").value = "New Enquiry";
}
$("addEnquiry").onclick =
  $("addFollowup").onclick =
  $("topAdd").onclick =
    () => {
      resetEnquiry();
      openDialog("enquiryDialog");
    };
function editEnquiry(id) {
  let e = enquiries.find((x) => x.id === id);
  $("enquiryId").value = e.id;
  $("eName").value = e.clientName || "";
  $("ePhone").value = e.phone || "";
  $("eRequirement").value = e.requirement || "";
  $("eLocation").value = e.location || "";
  $("eBudget").value = e.budget || "";
  $("eFurnishing").value = e.furnishing || "Any";
  $("eStatus").value = e.status || "New Enquiry";
  $("eSource").value = e.source || "Phone Call";
  $("eFollowup").value = e.followUpDate || "";
  $("eVisit").value = e.visitDate || "";
  $("eAgent").value = e.assignedAgent || "";
  $("eNotes").value = e.notes || "";
  openDialog("enquiryDialog");
}
$("enquiryForm").onsubmit = async (ev) => {
  ev.preventDefault();
  let id = $("enquiryId").value;
  let e = {
    clientName: $("eName").value,
    phone: $("ePhone").value,
    requirement: $("eRequirement").value,
    location: $("eLocation").value,
    budget: $("eBudget").value,
    furnishing: $("eFurnishing").value,
    status: $("eStatus").value,
    source: $("eSource").value,
    followUpDate: $("eFollowup").value || null,
    visitDate: $("eVisit").value || null,
    assignedAgent: $("eAgent").value,
    notes: $("eNotes").value,
  };
  try {
    await request(API.enquiries + (id ? "/" + id : ""), {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(e),
    });
    $("enquiryDialog").close();
    toast("Enquiry saved");
    await load();
  } catch (e) {
    toast("Could not save enquiry");
  }
};
async function deleteEnquiry(id) {
  if (confirm("Delete this enquiry?")) {
    await request(API.enquiries + "/" + id, { method: "DELETE" });
    toast("Enquiry deleted");
    load();
  }
}
$("propertySearch").oninput = renderProperties;
$("propertyType").onchange = renderProperties;
$("enquirySearch").oninput = renderEnquiries;
$("statusFilter").onchange = renderEnquiries;
document.querySelectorAll("dialog").forEach((d) =>
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  }),
);
load();
