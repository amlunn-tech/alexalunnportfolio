function toggleProfile() {
  var element = document.getElementById("profile");
  if (element.getAttribute("src")== "images/jane-doe.jpg"){
    element.setAttribute("src", "images/profile2.jpg");
  }
  else {
    element.setAttribute("src", "images/jane-doe.jpg");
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
  if (element.getAttribute("src")== "images/meditating.jpg"){
    element.setAttribute("src", "images/meditating2.jpg");
  }
  else {
    element.setAttribute("src", "images/meditating.jpg");
  }
}

function toggleBook() {
  var element = document.getElementById("Book");
  if (element.getAttribute("src")== "images/reading.jpg"){
    element.setAttribute("src", "images/reading2.jpg");
  }
  else {
    element.setAttribute("src", "images/reading.jpg");
  }
}

function toggleSurfing() {
  var element = document.getElementById("surfing");
  if (element.getAttribute("src")== "images/surfing.jpg"){
    element.setAttribute("src", "images/surfing2.jpg");
  }
  else {
    element.setAttribute("src", "images/surfing.jpg");
  }
}

function toggleFood() {
  var element = document.getElementById("food");
  if (element.getAttribute("src")== "images/food.jpg"){
    element.setAttribute("src", "images/food2.jpg");
  }
  else {
    element.setAttribute("src", "images/food.jpg");
  }
}