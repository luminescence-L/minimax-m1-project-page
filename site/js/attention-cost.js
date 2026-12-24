(function () {
  var canvas = document.getElementById("attention-cost-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var W = canvas.width, H = canvas.height;
  var lens = [1, 4, 16, 64, 256, 1024];
  var padL = 54, padB = 34, padT = 18, padR = 18;
  var plotW = W - padL - padR, plotH = H - padT - padB;
  var maxY = lens[lens.length - 1] * lens[lens.length - 1];
  function x(i) { return padL + plotW * i / (lens.length - 1); }
  function y(v) { return padT + plotH * (1 - v / maxY); }
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();
  // softmax N^2 normalized
  ctx.strokeStyle = "#93c5fd"; ctx.lineWidth = 2.5; ctx.beginPath();
  lens.forEach(function (n, i) { var v = n * n; if (i === 0) ctx.moveTo(x(i), y(v)); else ctx.lineTo(x(i), y(v)); });
  ctx.stroke();
  // lightning N (scaled)
  ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.5; ctx.beginPath();
  lens.forEach(function (n, i) { var v = n * 8; if (i === 0) ctx.moveTo(x(i), y(v)); else ctx.lineTo(x(i), y(v)); });
  ctx.stroke();
  ctx.fillStyle = "#64748b"; ctx.font = "12px sans-serif";
  ctx.fillText("softmax ~ N²", W - 130, 24);
  ctx.fillStyle = "#2563eb"; ctx.fillText("lightning ~ N (示意)", W - 170, 42);
  lens.forEach(function (n, i) { ctx.fillStyle = "#64748b"; ctx.fillText(n + "K", x(i) - 10, H - 12); });
  ctx.save(); ctx.translate(14, H / 2); ctx.rotate(-Math.PI / 2); ctx.fillStyle = "#64748b"; ctx.fillText("相对计算量", -30, 0); ctx.restore();
})();
