document.getElementById("viewBtn").onclick = () => {
  document.getElementById("home").scrollIntoView({ behavior: "smooth" });
};

document.getElementById("subBtn").onclick = () => {
  const email = document.getElementById("email").value;
  if (email === "") {
    alert("Email kiriting!");
  } else {
    alert("Rahmat! Siz obuna bo‘ldingiz ✅");
    document.getElementById("email").value = "";
  }
};
