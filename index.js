let ColorsDetermined = [1, 2, 3, 4];
let round = 1;

function RandomizeColor() {

  round = 1;
  for (let o = 1; o < 8; o++) {
    /**
     * Es basically unlesbar welche HTML Elemente du hier ran holst
    */
    document.getElementById("r" + o + "c").textContent = '';
    document.getElementById("r" + o + "0").style.backgroundColor = "black";
    document.getElementById("r" + o + "1").style.backgroundColor = "black";
    document.getElementById("r" + o + "2").style.backgroundColor = "black";
    document.getElementById("r" + o + "3").style.backgroundColor = "black";
  }

  for (let i = 0; i < 4; i++) {


    ColorsDetermined[i] = getRndInteger(1, 4)

  }


}
/** 
 * Nutze für sowas multi line Comments
 * jede Programmiersprache supportet sowas in irgendeiner Art
*/
// blau ist 1         grün ist 2        rot ist 3         gelb ist 4

function myFunction() {

  let correctAmount = 0;
  let ColorsInp = [];




  ColorsInp[0] = Number(document.querySelector("input[name= color1]:checked").value);
  ColorsInp[1] = Number(document.querySelector("input[name= color2]:checked").value);
  ColorsInp[2] = Number(document.querySelector("input[name= color3]:checked").value);
  ColorsInp[3] = Number(document.querySelector("input[name= color4]:checked").value);






  console.log("------");
  for (let i = 0; i < 4; i++) {
    console.log(ColorsInp[i] + ", " + ColorsDetermined[i]);
    if (ColorsInp[i] === ColorsDetermined[i]) {
      correctAmount = correctAmount + 1;
    }
  }
  console.log("------");
  console.log(correctAmount);
  console.log("------");



  // deine naming convenction macht es extrem schwer zu verstehen was passiert

  for (let i = 0; i < 4; i++) {


    if (Number(ColorsInp[i]) === 1) {
      document.getElementById("r" + round + i + "").style.backgroundColor = "blue";
    }
    else if (Number(ColorsInp[i]) === 2) {
      document.getElementById("r" + round + i).style.backgroundColor = "green";
    }
    else if (Number(ColorsInp[i]) === 3) {
      document.getElementById("r" + round + i).style.backgroundColor = "red";
    }
    else if (Number(ColorsInp[i]) === 4) {
      document.getElementById("r" + round + i).style.backgroundColor = "purple";
    }

    console.log(ColorsInp[i]);
  }



  document.getElementById("r" + round + "c").textContent = correctAmount;

  round = round + 1;




}


function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function changecolor(item, col) {
  document.getElementById(String(item)).style.backgroundColor = String(col);
  console.log(item + "+" + col);

}



