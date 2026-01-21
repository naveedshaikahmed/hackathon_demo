function analyzeData() {
    let soil = document.getElementById("soil").value;
    let temp = parseFloat(document.getElementById("temp").value);
    let humidity = parseFloat(document.getElementById("humidity").value);
    let moisture = parseFloat(document.getElementById("moisture").value);

    let crop = "";
    let pest = "";
    let irrigation = "";

    // 🌱 Crop Recommendation Logic
    if (soil === "black" && temp >= 25 && temp <= 35) {
        crop = "Cotton or Soybean";
    } else if (soil === "red" && temp >= 20 && temp <= 30) {
        crop = "Groundnut or Millets";
    } else if (soil === "sandy") {
        crop = "Watermelon or Peanut";
    } else {
        crop = "Mixed Crops Recommended";
    }

    // 🐛 Pest Alert Logic
    if (humidity > 70 && temp > 28) {
        pest = "⚠ High risk of pest attack (Aphids / Whiteflies)";
    } else {
        pest = "✅ Low pest risk";
    }

    // 💧 Irrigation Scheduling Logic
    if (moisture < 30) {
        irrigation = "Immediate irrigation required";
    } else if (moisture >= 30 && moisture <= 60) {
        irrigation = "Irrigate after 2 days";
    } else {
        irrigation = "No irrigation needed";
    }

    document.getElementById("cropResult").innerText = crop;
    document.getElementById("pestResult").innerText = pest;
    document.getElementById("irrigationResult").innerText = irrigation;
}
