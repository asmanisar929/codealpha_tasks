document.getElementById("calcBtn").addEventListener("click", calculateAge);

function calculateAge() {
  const day = document.getElementById("day").value;
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;
  const resultBox = document.getElementById("resultBox");

  // Reset styles
  resultBox.classList.remove("glow");
  resultBox.style.color = "#fff";

  // Input validation
  if (!day || !month || !year) {
    resultBox.value = " Please enter a valid date of birth!";
    resultBox.style.color = "#ff8080";
    return;
  }

  const today = new Date();
  const birthDate = new Date(year, month - 1, day);

  if (birthDate > today) {
    resultBox.value = " Date of birth cannot be in the future!";
    resultBox.style.color = "#ff8080";
    return;
  }

  let ageYears = today.getFullYear() - birthDate.getFullYear();
  let ageMonths = today.getMonth() - birthDate.getMonth();
  let ageDays = today.getDate() - birthDate.getDate();

  if (ageDays < 0) {
    ageMonths--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageDays += prevMonth.getDate();
  }

  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  resultBox.value = ` ${ageYears} years, ${ageMonths} months, ${ageDays} days `;
  resultBox.classList.add("glow");
}
