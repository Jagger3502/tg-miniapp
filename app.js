const tg = window.Telegram.WebApp;
let direction = null;

function setStatus(text) {
  document.getElementById("status").textContent = text;
}

function setActive(id) {
  document.getElementById("upBtn").classList.remove("active");
  document.getElementById("downBtn").classList.remove("active");
  document.getElementById(id).classList.add("active");
}

window.onload = () => {
  tg.ready();
  tg.expand();

  const user = tg.initDataUnsafe?.user;
  document.getElementById("who").textContent =
    user ? `User: @${user.username || user.first_name}` : "User: unknown";

  document.getElementById("upBtn").onclick = () => {
    direction = "up";
    setActive("upBtn");
    setStatus("Selected UP");
  };

  document.getElementById("downBtn").onclick = () => {
    direction = "down";
    setActive("downBtn");
    setStatus("Selected DOWN");
  };

  document.getElementById("sendBtn").onclick = () => {
    const stake = Number(document.getElementById("stake").value);
    const leverage = Number(document.getElementById("lev").value);

    if (!direction) return setStatus("Pick UP or DOWN");
    if (!stake || stake <= 0) return setStatus("Invalid stake");

    const payload = {
      type: "trade",
      stake,
      leverage,
      direction,
      ts: Date.now()
    };

    tg.sendData(JSON.stringify(payload));
    setStatus("Sent ✅");
  };
};
