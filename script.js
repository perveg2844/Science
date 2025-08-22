// this code for live date & time
setInterval(() => {
  document.getElementById("clock").textContent = new Date().toLocaleString();
}, 1000);

function validateForm() {
  let isValid = true;
  if (isValid) {
    alert("Form submitted successfully!");
    return true;
  }
   else {
    return false;
  }
}
