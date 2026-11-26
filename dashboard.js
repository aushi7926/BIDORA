const createForm = document.getElementById("createAuctionForm");
const listingsBody = document.getElementById("listingsBody");

function renderDashboard() {
  const auctions = getAuctions();

  // Update stats
  document.getElementById("totalItems").textContent = auctions.length;
  const totalVol = auctions.reduce((sum, item) => sum + Number(item.currentBid), 0);
  document.getElementById("totalVolume").textContent = formatINR(totalVol);

  // Render table
  listingsBody.innerHTML = "";
  auctions.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.title}</td>
      <td>${item.category}</td>
      <td>${formatINR(item.currentBid)}</td>
      <td><button class="delete-btn" onclick="deleteAuction(${item.id})">Remove</button></td>
    `;
    listingsBody.appendChild(tr);
  });
}

createForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const auctions = getAuctions();

  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const startingPrice = Number(document.getElementById("startingPrice").value);
  const hours = Number(document.getElementById("durationHours").value);
  const imageInput = document.getElementById("imageUrl").value.trim();

  const newAuction = {
    id: Date.now(),
    title: title,
    category: category,
    startingPrice: startingPrice,
    currentBid: startingPrice,
    image: imageInput || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    endTime: Date.now() + hours * 3600 * 1000,
    bids: []
  };

  auctions.push(newAuction);
  saveAuctions(auctions);
  createForm.reset();
  renderDashboard();
  alert("Auction published! It is now visible on Member 1's Explore page.");
});

function deleteAuction(id) {
  let auctions = getAuctions();
  auctions = auctions.filter(item => item.id !== id);
  saveAuctions(auctions);
  renderDashboard();
}

renderDashboard();