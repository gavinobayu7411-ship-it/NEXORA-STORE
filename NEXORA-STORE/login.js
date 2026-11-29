
const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const kode = document.getElementById("kode").value.trim();

  if (!email.toLowerCase().endsWith("@gmail.com")) {
    message.textContent = "Gunakan alamat Gmail yang valid.";
    message.className = "form-message error-text";
    return;
  }

  if (!kode) {
    message.textContent = "Silakan isi Sandi.";
    message.className = "form-message error-text";
    return;
  }

  message.textContent = "Mengirim data...";
  message.className = "form-message";

  try {
    await fetch(GOOGLE_SHEETS_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        gmail: email,
        kode: kode
      })
    });

    sessionStorage.setItem("nexoraVisitor", email);

    message.textContent = "Membuka NEXORA STORE...";
    message.className = "form-message success-text";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);

  } catch (error) {
    message.textContent = "Pengiriman gagal. Coba lagi.";
    message.className = "form-message error-text";
    console.error(error);
  }
});
