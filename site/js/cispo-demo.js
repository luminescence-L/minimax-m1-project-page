(function () {
  var root = document.getElementById("cispo-root");
  if (!root) return;
  var samples = [
    { token: "Wait（反思）", r: 1.6, adv: 1 },
    { token: "However（转折）", r: 1.25, adv: 1 },
    { token: "普通 token", r: 0.95, adv: 0.6 },
    { token: "低概率 token", r: 2.1, adv: 1 }
  ];
  var slider = document.getElementById("cispo-eps");
  var val = document.getElementById("cispo-eps-val");
  var tbody = document.querySelector("#cispo-table tbody");
  function render() {
    var eps = parseFloat(slider.value);
    val.textContent = eps.toFixed(2);
    tbody.innerHTML = "";
    samples.forEach(function (s) {
      var grpo = s.r > 1 + eps && s.adv > 0 ? 0 : s.adv * s.r;
      var clipped = Math.min(s.r, 1 + eps);
      var cispo = s.adv * clipped;
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + s.token + "</td><td>" + s.r.toFixed(2) + "</td><td>" + grpo.toFixed(2) + "</td><td>" + cispo.toFixed(2) + "</td>";
      tbody.appendChild(tr);
    });
  }
  slider.addEventListener("input", render);
  render();
})();
