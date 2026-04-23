const categorizeTransaction = (name = "") => {
  const text = name.toLowerCase();

  if (text.includes("zomato") || text.includes("swiggy") || text.includes("restaurant")) {
    return "Food & Dining";
  }

  if (text.includes("uber") || text.includes("ola") || text.includes("fuel") || text.includes("petrol")) {
    return "Transport";
  }

  if (text.includes("amazon") || text.includes("flipkart") || text.includes("shopping")) {
    return "Shopping";
  }

  if (text.includes("netflix") || text.includes("spotify") || text.includes("movie")) {
    return "Entertainment";
  }

  if (text.includes("hospital") || text.includes("medical")) {
    return "Health";
  }

  if (text.includes("salary") || text.includes("income")) {
    return "Income";
  }

  if (text.includes("electricity") || text.includes("water") || text.includes("bill")) {
    return "Utilities";
  }

  return "Other";
};

module.exports = categorize;