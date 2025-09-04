// Helper: Convert file to Base64
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = err => reject(err);
  });
}

// Save form data
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("regForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Collect values
      const first = document.getElementById("first").value.trim();
      const last = document.getElementById("last").value.trim();
      const email = document.getElementById("email").value.trim();
      const prog = document.getElementById("prog").value;
      const year = document.querySelector("input[name='year']:checked")?.value;
      const interests = [...document.querySelectorAll("input[name='interests']:checked")].map(i => i.value);

      let photo = document.getElementById("photoUrl").value.trim();
      const photoFile = document.getElementById("photoFile").files[0];
      if (photoFile) {
        photo = await fileToBase64(photoFile);
      }
      if (!photo) {
        photo = "https://placehold.co/200";
      }

      // Validation
      let valid = true;
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      if (!first) { document.getElementById("err-first").textContent = "First name required"; valid = false; }
      if (!last) { document.getElementById("err-last").textContent = "Last name required"; valid = false; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("err-email").textContent = "Valid email required"; valid = false;
      }
      if (!prog) { document.getElementById("err-prog").textContent = "Programme required"; valid = false; }
      if (!year) { document.getElementById("err-year").textContent = "Select a year"; valid = false; }

      if (!valid) return;

      const student = { first, last, email, prog, year, interests, photo };

      let students = JSON.parse(localStorage.getItem("students")) || [];
      const editIndex = localStorage.getItem("editIndex");

      if (editIndex !== null) {
        students[editIndex] = student;
        localStorage.removeItem("editIndex");
      } else {
        students.push(student);
      }

      localStorage.setItem("students", JSON.stringify(students));

      document.getElementById("successMsg").textContent = "✅ Profile saved successfully!";
      setTimeout(() => window.location.href = "cards.html", 1200);
    });
  }
});

// Pre-fill form for editing
function loadEditForm() {
  const editIndex = localStorage.getItem("editIndex");
  if (editIndex === null) return;

  const students = JSON.parse(localStorage.getItem("students")) || [];
  const student = students[editIndex];
  if (!student) return;

  document.getElementById("first").value = student.first;
  document.getElementById("last").value = student.last;
  document.getElementById("email").value = student.email;
  document.getElementById("prog").value = student.prog;
  document.querySelector(`input[name='year'][value='${student.year}']`).checked = true;

  student.interests.forEach(interest => {
    const checkbox = document.querySelector(`input[name='interests'][value='${interest}']`);
    if (checkbox) checkbox.checked = true;
  });

  if (student.photo.startsWith("http")) {
    document.getElementById("photoUrl").value = student.photo;
  }
}

// Cards & Table functions stay same as before
