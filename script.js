let prize = 7;

function Draw() {
  let r = Math.trunc(10 * Math.random());
  document.getElementById("b").innerHTML =
    " Your Number: <strong>" + r + "</strong>";

  if (r === prize) {
    document.getElementById("a").innerHTML =
      "*** CONGRATULATIONS! You won the prize!***";
  } else {
    document.getElementById("a").innerHTML = " Better luck next time...";
  }

  document.getElementById("name").innerHTML = " Designed by Asad Ullah ";
}
