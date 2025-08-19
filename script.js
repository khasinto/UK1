function toggleMenu() {
  var menu = document.getElementById("overlayMenu");
  if (menu.style.width === "100%") {
    menu.style.width = "0";
  } else {
    menu.style.width = "100%";
  }
}

function toggleQuote() {
  var popup = document.getElementById("quotePopup");
  if (popup.style.display === "block") {
    popup.style.display = "none";
  } else {
    popup.style.display = "block";
  }
}
