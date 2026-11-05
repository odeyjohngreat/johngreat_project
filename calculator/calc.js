//GENERATE PROGRAM

const bar = document.getElementById("bar");


function appendToBar(input) {
  bar.value += input
}

function calculateResult() {
  try{
    bar.value = eval(bar.value);
  }
  
  catch(error)
  {
    bar.value = "Error";
  }
}

function clearBar() {
  bar.value = ""
}