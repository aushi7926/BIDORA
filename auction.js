const itemSwitcher = document.getElementById("itemSwitcher");
const bidForm = document.getElementById("bidForm");
const bidMessage = document.getElementById("bidMessage");
let timerInterval;

function loadAuctionDropdown() {
  const auctions = getAuctions();
  itemSwitcher.innerHTML = "";

  auctions.forEach(item => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.title} (${formatINR(item.currentBid)})`;
    itemSwitcher.appendChild(option);
  });

  const savedId = localStorage.getItem("selected_auction_id");
  if (savedId && auctions.some(a => a.id == savedId)) {
    itemSwitcher.value = savedId;
  }
  renderSelectedAuction();
}

function renderSelectedAuction() {
  const auctions = getAuctions();
  const currentId = Number(itemSwitcher.value);
  const item = auctions.find(a => a.id === currentId);
  if (!item) return;

  localStorage.setItem("selected_auction_id", item.id);

  document.getElementById("itemImage").src = item.image;
  document.getElementById("itemCategory").textContent = item.category;
  document.getElementById("itemTitle").textContent = item.title;
  document.getElementById("currentBidAmount").textContent = formatINR(item.currentBid);

  const historyList = document.getElementById("bidHistoryList");
  historyList.innerHTML = "";

  if (item.bids.length === 0) {
    historyList.innerHTML = "<li>No bids placed yet. Be the first!</li>";
  } else {
    [...item.bids].reverse().forEach(bid => {
      const li = document.createElement("li");
      li.innerHTML = `<span><strong>${bid.bidder}</strong> (${bid.time})</span> <span>${formatINR(bid.amount)}</span>`;
      historyList.appendChild(li);
    });
  }

  startCountdown(item.endTime);
}

function startCountdown(endTime) {
  clearInterval(timerInterval);
  const countdownEl = document.getElementById("countdown");

  function update() {
    const diff = endTime - Date.now();
    if (diff <= 0) {
      countdownEl.textContent = "Auction Ended";
      clearInterval(timerInterval);
      return;
    }
    const hrs = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    countdownEl.textContent = `${hrs}h ${mins}m ${secs}s`;
  }
  update();
  timerInterval = setInterval(update, 1000);
}

bidForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const auctions = getAuctions();
  const currentId = Number(itemSwitcher.value);
  const itemIndex = auctions.findIndex(a => a.id === currentId);

  const bidderName = document.getElementById("bidderName").value.trim();
  const bidAmount = Number(document.getElementById("bidAmount").value);

  if (bidAmount <= auctions[itemIndex].currentBid) {
    bidMessage.style.color = "#dc2626";
    bidMessage.textContent = `Bid must be higher than ${formatINR(auctions[itemIndex].currentBid)}!`;
    return;
  }

  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  auctions[itemIndex].currentBid = bidAmount;
  auctions[itemIndex].bids.push({ bidder: bidderName, amount: bidAmount, time: now });

  saveAuctions(auctions);
  bidMessage.style.color = "#16a34a";
  bidMessage.textContent = "Bid placed successfully!";
  bidForm.reset();
  loadAuctionDropdown();
});

itemSwitcher.addEventListener("change", renderSelectedAuction);
loadAuctionDropdown();