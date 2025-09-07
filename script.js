function total(){
    let totalmath = Number(document.getElementById("totalmath").value);
    let obtainedmath = Number(document.getElementById("obtainedmath").value);
    let totalphysics = Number(document.getElementById("totalphysics").value);
    let obtainedphysics = Number(document.getElementById("obtainedphysics").value);
    let totalchemistry = Number(document.getElementById("totalchemistry").value);
    let obtainedchemistry = Number(document.getElementById("obtainedchemistry").value);

   let totalmarks = totalmath + totalphysics + totalchemistry;
   let obtainedmarks = obtainedmath + obtainedphysics + obtainedchemistry;


   let percentage = (obtainedmarks / totalmarks) * 100;
     let grade = "";
    if (percentage >= 80) {
        grade = "A+";
    } else if (percentage >= 70) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    } 
    
 alert(
        `Total Marks: ${totalmarks}\n Obtained Marks: ${obtainedmarks}\n Percentage: ${percentage}% \n Grade: ${grade}`
    );

}
