(function () {
  var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav a[href]").forEach(function (a) {
    var href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path || (path === "" && href === "index.html")) {
      a.setAttribute("aria-current", "page");
    }
  });

  var foot = document.querySelector(".footer-inner");
  if (!foot || foot.getAttribute("data-eco") === "1") return;
  foot.setAttribute("data-eco", "1");
  if (foot.querySelector(".footer-grid")) return;
  var eco = document.createElement("div");
  eco.className = "footer-grid";
  eco.innerHTML =
    "<div><h4>Docs</h4><ul>" +
    '<li><a href="index.html">About</a></li>' +
    '<li><a href="craft.html">Craft</a></li>' +
    '<li><a href="product.html">Product</a></li>' +
    '<li><a href="architecture.html">Architecture</a></li>' +
    '<li><a href="honesty.html">Honesty</a></li>' +
    '<li><a href="usage.html">Usage</a></li>' +
    '<li><a href="accessibility.html">Accessibility</a></li>' +
    "</ul></div>" +
    "<div><h4>Product</h4><ul>" +
    '<li><a href="https://lexis.revold.us/" rel="noopener">Landing</a></li>' +
    '<li><a href="https://lexis.revold.us/social" rel="noopener">Social</a></li>' +
    '<li><a href="https://lexis-dashboard.revold.us/" rel="noopener">Matter Workspace</a></li>' +
    '<li><a href="https://lexis.revold.us/open-source" rel="noopener">Open Source hub</a></li>' +
    "</ul></div>" +
    "<div><h4>Network</h4><ul>" +
    '<li><a href="https://airriseinc.com/" rel="noopener">AIR RISE INC</a></li>' +
    '<li><a href="https://revold.us/" rel="noopener">REVOLD AI / Club</a></li>' +
    '<li><a href="https://blog.revold.us/" rel="noopener">REVOLD Blog</a></li>' +
    "</ul></div>" +
    "<div><h4>GitHub</h4><ul>" +
    '<li><a href="https://github.com/Lenin1937/revold-legal-ai" rel="noopener">revold-legal-ai</a></li>' +
    '<li><a href="https://github.com/Lenin1937/revold-blog" rel="noopener">revold-blog</a></li>' +
    '<li><a href="mailto:roman@revold.us">roman@revold.us</a></li>' +
    "</ul></div>";
  var honesty = foot.querySelector(".honesty");
  if (honesty) foot.insertBefore(eco, honesty);
  else foot.appendChild(eco);
})();
