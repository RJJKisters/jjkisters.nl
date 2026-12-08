(function () {
  var koppelingen = document.querySelectorAll("[data-lightbox]");
  if (!koppelingen.length) return;

  var venster = document.createElement("dialog");
  venster.className = "lightbox";
  venster.setAttribute("aria-label", "Vergrote prent");
  venster.innerHTML =
    '<img alt="">' +
    '<form method="dialog"><button type="submit" class="lightbox-sluit">Sluiten</button></form>';
  document.body.appendChild(venster);

  var beeld = venster.querySelector("img");

  koppelingen.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      beeld.src = link.getAttribute("href");
      beeld.alt = link.getAttribute("data-alt") || "";
      if (typeof venster.showModal === "function") {
        venster.showModal();
      } else {
        window.location.href = link.getAttribute("href");
      }
    });
  });

  venster.addEventListener("click", function (e) {
    if (e.target === venster) venster.close();
  });
})();
