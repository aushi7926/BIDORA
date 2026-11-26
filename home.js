const auctionGrid = document.getElementById("auctionGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function renderAuctions() {
  const auctions = getAuctions();
  const query = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = auctions.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(query);
    const matchesCategory = category === "All" || item.category === category;
    return matchesSearch && matchesCategory;
  });

  auctionGrid.innerHTML = "";

  if (filtered.length === 0) {
    auctionGrid.innerHTML = "<p>No matching auctions found.</p>";
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "auction-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="card-body">
        <div>
          <span class="badge">${item.category}</span>
          <h3>${item.title}</h3>
          <p class="price-tag">Current Bid: ${formatINR(item.currentBid)}</p>
        </div>
        <button class="btn primary" onclick="openAuction(${item.id})">Place Bid</button>
      </div>
    `;
    auctionGrid.appendChild(card);
  });
}

function openAuction(id) {
  localStorage.setItem("selected_auction_id", id);
  window.location.href = "../member2/auction.html";
}

searchInput.addEventListener("input", renderAuctions);
categoryFilter.addEventListener("change", renderAuctions);

// Initial load
renderAuctions();