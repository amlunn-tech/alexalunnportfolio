function toggleProfile() {
  var element = document.getElementById("profile");
  if (element.getAttribute("src")== "jane-doe.jpg"){
    element.setAttribute("src", "profile2.jpg");
  }
  else {
    element.setAttribute("src", "jane-doe.jpg");
  }
  setTimeout(toggleProfile, 2000);
}

function toggleQuote() {
  var element = document.getElementById("quote");
  if (element.getAttribute("class")== "hidden"){
    element.setAttribute("class", "answer");
  }
  else {
    element.setAttribute("class", "hidden");
  }
}

function toggleMeditating() {
  var element = document.getElementById("meditating");
  if (element.getAttribute("src")== "meditating.jpg"){
    element.setAttribute("src", "meditating2.jpg");
  }
  else {
    element.setAttribute("src", "meditating.jpg");
  }
}

function toggleBook() {
  var element = document.getElementById("Book");
  if (element.getAttribute("src")== "reading.jpg"){
    element.setAttribute("src", "reading2.jpg");
  }
  else {
    element.setAttribute("src", "reading.jpg");
  }
}

function toggleSurfing() {
  var element = document.getElementById("surfing");
  if (element.getAttribute("src")== "surfing.jpg"){
    element.setAttribute("src", "surfing2.jpg");
  }
  else {
    element.setAttribute("src", "surfing.jpg");
  }
}

function toggleFood() {
  var element = document.getElementById("food");
  if (element.getAttribute("src")== "food.jpg"){
    element.setAttribute("src", "food2.jpg");
  }
  else {
    element.setAttribute("src", "food.jpg");
  }
}