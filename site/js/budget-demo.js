(function () {
  var root = document.getElementById("budget-root");
  if (!root) return;
  var data = {
    "40k": {
      note: "40K：对应 80K 训练过程中的中间阶段（Abstract）。",
      rows: [["AIME 2024", "83.3"], ["LiveCodeBench", "62.3"], ["SWE-bench Verified", "55.6"], ["OpenAI-MRCR (128K)", "76.1"]]
    },
    "80k": {
      note: "80K：完整训练版本，多数推理指标更高，但成本也更高。",
      rows: [["AIME 2024", "86.0"], ["LiveCodeBench", "65.0"], ["SWE-bench Verified", "56.0"], ["OpenAI-MRCR (128K)", "73.4"]]
    }
  };
  var buttons = root.querySelectorAll("button[data-budget]");
  var note = document.getElementById("budget-note");
  var tbody = document.getElementById("budget-table-body");
  function show(k) {
    root.setAttribute("data-budget", k);
    note.textContent = data[k].note;
    tbody.innerHTML = "";
    data[k].rows.forEach(function (r) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + r[0] + "</td><td>" + r[1] + "</td>";
      tbody.appendChild(tr);
    });
    buttons.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-budget") === k); });
  }
  buttons.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-budget")); }); });
  show("80k");
})();
