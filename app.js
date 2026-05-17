// var userName = "smit hyderabad"
// console.log(userName.toUpperCase())
// console.log(username.toLowerCase())



//male,MaLE,Male,malE
// var userInput = prompt("Enter your gender").toLowerCase()

// if(userInput=="male"){
//     alert("Good morning Sir")
// }
// else if(userinput=="female"){
//     alert("Good morning Ma'am")
// }
// else{
//     alert("Enter Correct")
// }






// Strong password : Abc123!@$


// var userInput = prompt("Enter One letter for check ")

// var asciiValue = userInput.charCodeAt(0) //return ascii value

// if(asciiValue>=65 && asciiValue<=90){
//     alert("Your Enter Capital Letter")
// }
// else if(asciiValue>=97 && asciiValue<=122){
//     alert("you Enter small letter")
// }
// else if(asciiValue>=48 && asciiValue<=57){
//     alert("you Enter Number")
// }
// else if(asciiValue>=33 && asciiValue<=47){
//     alert("you Enter small letter")
// }
// else{
//     alert("Enter Correct data")
// }





// fdkgjhkjKjKJLKJlkDSJKDSAJFkdjlkgfa


// check Ascii value?


// var userPassword = prompt("Enter your password")
// var captialCheck = false;


// for (var i = 0; i < userPassword.length; i++) {
//     document.write("Value is : " + userPassword[i] + "  Asscii value :  " + userPassword.charCodeAt(i) + "</br>")
// }











// check small letter

// var userPassword = prompt("Enter your password")
// var captialCheck = false;


// for (var i = 0; i < userPassword.length; i++) {
//     document.write(
//     `value is : ${userPassword[i]}
//     ascii value : ${userPassword.charCodeAt(i)}
//     <br/>
//       `

// )
// }




// check capital letter is not 




// var userPassword = prompt("Enter Your Password");
// var captialCheck = false;
// var smallCheck = false;
// var checkNumber = false;
// var checkSpecial = false;


// for (var i = 0; i < userPassword.length; i++) {
//   var checkAscii = userPassword.charCodeAt(i);
//   if(checkAscii>=65 && checkAscii<=90){
//    captialCheck = true
//   } 
//   else if(checkAscii>=97 && checkAscii<=122){
//     smallCheck=true;
//   }
//    else if(checkAscii>=48 && checkAscii<=57){
//     checkNumber=true;
//   }
// }
// if(captialCheck==true && smallCheck==true){
//     document.write("password ma captial or small  letter hn")
// }
// else if(captialCheck==true && smallCheck==true && checkNumber==true){
//     document.write("password ma captial or small  letter hn or bei ho")
// }
// else{
//     document.write("password check small or capital letter add")
// }





// check strong password



var userPassword = prompt("Enter Your Password");
var captialCheck = false;
var smallCheck = false;
var checkNumber = false;
var checkSpecial = false;
var checkCapital =0;
var checkSmall =0;


if (userPassword.length < 8) {
  alert("password must be greater then 7");
} else {
  for (var i = 0; i < userPassword.length; i++) {
    var checkAscii = userPassword.charCodeAt(i);
    if (checkAscii >= 65 && checkAscii <= 90) {
      captialCheck = true;
      checkCapital = ++checkCapital

    } else if (checkAscii >= 97 && checkAscii <= 122) {
      smallCheck = true;
      checkSmall=++checkSmall

    } else if (checkAscii >= 48 && checkAscii <= 57) {
      checkNumber = true;
    } else if (checkAscii >= 33 && checkAscii <= 47) {
      checkSpecial = true;
    }
  }
  console.log(checkCapital)

  if (
    captialCheck == true &&
    smallCheck == true &&
    checkNumber == true &&
    checkSpecial == true &&
    checkCapital >=2 &&
    checkSmall>=2
  ) {
    document.write("your password is strong");
  } else {
    if (captialCheck == false) {
      document.write("bhai password ma capital letter bei ho ga<br/>");
    }
    if(captialCheck ==true && checkCapital <2){
        document.write("password ma 2 letter captial must hn<br/>")

    }
    if (smallCheck == false) {
      document.write("bhai password ma small letter bei ho ga<br/>");
    }
     if(smallCheck ==true && checkSmall <2){
        document.write("password ma 2 letter small must hn<br/>")

    }
    if (checkNumber == false) {
      document.write("bhai password ma number  bei ho ga<br/>");
    }
    if (checkSpecial == false) {
      document.write("bhai password ma special letter bei ho ga <br/>");
    }
  }
}