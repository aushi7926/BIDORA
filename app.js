// Shared Data Layer using localStorage so all 3 members' pages stay synced
const defaultAuctions = [
  {
    id: 101,
    title: "Vintage Mechanical Watch",
    category: "Collectibles",
    startingPrice: 4500,
    currentBid: 5200,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
    endTime: Date.now() + 3600 * 1000 * 5, // 5 hours from now
    bids: [
      { bidder: "Aarav Sharma", amount: 5000, time: "10:15 AM" },
      { bidder: "Priya Verma", amount: 5200, time: "11:02 AM" }
    ]
  },
  {
    id: 102,
    title: "Sony WH-1000XM5 Headphones",
    category: "Electronics",
    startingPrice: 12000,
    currentBid: 14500,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
    endTime: Date.now() + 3600 * 1000 * 12,
    bids: [
      { bidder: "Rohan Das", amount: 14500, time: "01:30 PM" }
    ]
  },
  {
    id: 103,
    title: "Signed Cricket Bat (2011 Edition)",
    category: "Sports",
    startingPrice: 15000,
    currentBid: 15000,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400",
    endTime: Date.now() + 3600 * 1000 * 24,
    bids: []
  }
];

function getAuctions() {
  const data = localStorage.getItem("bidora_auctions");
  if (!data) {
    localStorage.setItem("bidora_auctions", JSON.stringify(defaultAuctions));
    return defaultAuctions;
  }
  return JSON.parse(data);
}

function saveAuctions(auctions) {
  localStorage.setItem("bidora_auctions", JSON.stringify(auctions));
}

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}