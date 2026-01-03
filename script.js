let current = "bmi";

function toggleMode() {
  document.body.classList.toggle("dark");
}

function switchTool(e, tool) {
  current = tool;
  document.querySelectorAll(".tabs button")
    .forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");

  const inputs = document.getElementById("inputs");
  const title = document.getElementById("title");
  const desc = document.getElementById("desc");
  document.getElementById("result").textContent = "";

  if (tool === "bmi") {
    title.textContent = "BMI Calculator";
    desc.textContent = "Check your body mass index";
    inputs.innerHTML = `
      <input id="weight" placeholder="Weight (kg)" type="number">
      <input id="height" placeholder="Height (cm)" type="number">
    `;
  }

  if (tool === "water") {
    title.textContent = "Water Intake";
    desc.textContent = "Daily hydration recommendation";
    inputs.innerHTML = `<input id="weight" placeholder="Weight (kg)" type="number">`;
  }

  if (tool === "ideal") {
    title.textContent = "Ideal Weight";
    desc.textContent = "Height based estimation";
    inputs.innerHTML = `<input id="height" placeholder="Height (cm)" type="number">`;
  }

  if (tool === "calorie") {
    title.textContent = "Calorie Intake";
    desc.textContent = "Daily calorie needs";
    inputs.innerHTML = `
      <input id="age" placeholder="Age" type="number">
      <input id="weight" placeholder="Weight (kg)" type="number">
      <input id="height" placeholder="Height (cm)" type="number">
    `;
  }

  if (tool === "fat") {
    title.textContent = "Body Fat Percentage";
    desc.textContent = "Estimated body fat";
    inputs.innerHTML = `
      <input id="age" placeholder="Age" type="number">
      <input id="weight" placeholder="Weight (kg)" type="number">
      <input id="height" placeholder="Height (cm)" type="number">
    `;
  }
}

function calculate() {
  let r = "";

  if (current === "bmi")
    r = `Your BMI: ${(weight.value / ((height.value/100)**2)).toFixed(1)}`;

  if (current === "water")
    r = `Water Needed: ${(weight.value*0.035).toFixed(2)} L/day`;

  if (current === "ideal")
    r = `Ideal Weight: ${height.value-100} kg`;

  if (current === "calorie")
    r = `Calories Needed: ${Math.round(
      10*weight.value + 6.25*height.value - 5*age.value + 5
    )} kcal/day`;

  if (current === "fat") {
    const bmi = weight.value / ((height.value/100)**2);
    r = `Body Fat: ${(1.2*bmi + 0.23*age.value - 16.2).toFixed(1)}%`;
  }

  document.getElementById("result").textContent = r;
}

function toggleEmail() {
  document.getElementById("emailText").classList.toggle("show");
}
