function detectAdulteration() {
  const sample = document.getElementById("sample").value;
  const result = document.getElementById("result");

  switch (sample) {
    case "milk":
      result.textContent = "Test: Add iodine. Blue color = Starch is present (adulterated).";
      break;
    case "salt":
      result.textContent = "Test: Add lemon juice. Bubbling = Washing soda is present (adulterated).";
      break;
    case "chili":
      result.textContent = "Test: Add water. Brick powder settles down (adulterated).";
      break;
    default:
      result.textContent = "Please select a food sample.";
  }
}

function submitReport(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const product = document.getElementById("product").value;
  const details = document.getElementById("details").value;

  // Simulate report submission
  document.getElementById("report-msg").textContent =
    `Thank you, ${name}. Your report on "${product}" has been submitted.`;

  // Reset form
  event.target.reset();
}