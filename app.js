
function demoId() {
  const part = Math.random().toString(36).slice(2, 7).toUpperCase();
  const ts = Date.now().toString().slice(-6);
  return `DEMO-${part}-${ts}`;
}
document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("certForm");
     const cert = document.getElementById("certificate");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const gender = document.getElementById("gender").value;
       const yob = document.getElementById("yob").value;
  
        const vaccine = document.getElementById("vaccine").value;
     const dose = document.getElementById("dose").value;
        const date = document.getElementById("date").value;
      const center = document.getElementById("center").value.trim();
       document.getElementById("cName").textContent = name || "-";

          document.getElementById("cYob").textContent = yob || "-";
    document.getElementById("cVaccine").textContent = vaccine || "-";
    document.getElementById("cDose").textContent = dose || "-";
       document.getElementById("cDate").textContent = date || "-";
     document.getElementById("cCenter").textContent = center || "-";
        document.getElementById("cId").textContent = demoId();
       cert.hidden = false;
    cert.scrollIntoView({ behavior: "smooth" });
  });
     document.getElementById("printBtn").addEventListener("click", () => {
             window.print();
  });
});
