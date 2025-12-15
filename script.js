let currentStep = 1;
const totalSteps = 4;

function updateValue(slider) {
  slider.nextElementSibling.textContent = slider.value;
}

function changeStep(direction) {
  const prev = document.getElementById(`step${currentStep}`);
  prev.style.display = "none";
  currentStep += direction;
  const next = document.getElementById(`step${currentStep}`);
  next.style.display = "block";

  document.getElementById("prevBtn").style.display = currentStep === 1 ? "none" : "inline-block";
  document.getElementById("nextBtn").style.display = currentStep === totalSteps ? "none" : "inline-block";

  document.getElementById("progress").style.width = `${(currentStep / totalSteps) * 100}%`;

  if (currentStep === totalSteps) {
    showResults();
  }
}

function showResults() {
  const form = document.getElementById("surveyForm");
  const data = {
    bottles: parseInt(form.bottles.value) * 7, // per week
    coffee: parseInt(form.coffee.value),
    foodBoxes: parseInt(form.foodBoxes.value),
    bags: parseInt(form.bags.value) * 7,
    toothbrush: 52 / parseInt(form.toothbrush.value) // per year -> per week
  };

  const total = Object.values(data).reduce((a, b) => a + b, 0);
  document.getElementById("resultText").textContent = `Bạn tiêu thụ khoảng ${Math.round(total)} món đồ nhựa mỗi tuần.`;

  const ctx = document.getElementById("resultChart").getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Chai nước", "Cà phê", "Hộp thức ăn", "Túi nilon", "Bàn chải"],
      datasets: [{
        data: [data.bottles, data.coffee, data.foodBoxes, data.bags, data.toothbrush],
        backgroundColor: ["#4caf50", "#8bc34a", "#cddc39", "#ffeb3b", "#ffc107"]
      }]
    }
  });

  const tips = [];
  if (data.bottles > 7) tips.push("Dùng chai nước cá nhân để tái sử dụng.");
  if (data.bags > 7) tips.push("Mang theo túi vải khi đi chợ.");
  if (data.foodBoxes > 5) tips.push("Mang hộp đựng thức ăn từ nhà.");
  if (data.coffee > 5) tips.push("Dùng ly cà phê tái sử dụng.");
  if (tips.length === 0) tips.push("Bạn đang làm tốt! Tiếp tục duy trì nhé.");
  document.getElementById("tips").innerHTML = "<h3>Mẹo giảm thiểu:</h3><ul>" + tips.map(t => `<li>${t}</li>`).join("") + "</ul>";
}