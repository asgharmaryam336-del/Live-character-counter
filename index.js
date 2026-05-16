function countCharacters(){

  let text = document.getElementById("textInput").value;

  let count = text.length;

  document.getElementById("count").innerText = count;
}