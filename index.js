// fetch("allHeader.html")
// .then(res=>res.tesk())
// .then(data=>{
    // document.getElementById("header").innerHTML=data;
// })

// let form = document.getElementById("form");
// form.addEventListener("sumbit",(N) => {
    // not to reload
//   N.preventDefault();
// 
//   let loginemail=document.getElementById("email").value;
//   let loginpassword= document.getElementById("password").value;
// 
//   
    // if (loginemail == "") {
    // document.getElementById("emailErrMsg").innerText = "email is empty"
    // document.getElementById("emailErrMsg").style.display = "block"
// }
// else {
    // document.getElementById("emailErrMsg").style.display = "none"
// }
//  if (loginpassword == "") {
    //  document.getElementById("passErrMsg").innerText = "password is empty"
    //  document.getElementById("passErrMsg").style.display = "block"
//  }
//  else {
    //  document.getElementById("passErrMsg").style.display = "none"
//  }
// 
// })


document.getElementById("submitBtn").addEventListener("click", function(event){
    event.preventDefault(); // stop page from refreshing

    let name = document.getElementById("name").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let gender = document.getElementById("gender").value;
    let country = document.getElementById("country").value;
    let message = document.getElementById("message").value;

    let passErrMsg = document.getElementById("passErrMsg");
    let emailErrMsg = document.getElementById("emailErrMsg");

    let isValid = true; 


    if(name.length < 3){
        alert("Name must be at least 3 characters");
        isValid = false;
    }


    if(password.length < 6){
        passErrMsg.style.display = "block";
        passErrMsg.innerHTML = "Password must be at least 6 characters";
        isValid = false;
    } else {
        passErrMsg.style.display = "none";
    }

   
   
    if(phone.length < 11){
        alert("Phone number must be 11 long");
        isValid = false;
    }

    
    if(gender === ""){
        alert("Please select a gender");
        isValid = false;
    }

    if(country === ""){
        alert("Please select a country");
        isValid = false;
    }


    if(message.length < 5){
        alert("Message must be at least 5 characters");
        isValid = false;
    }

    
    if(isValid){
        alert("Form Submitted Successfully!");
        document.getElementById("form").reset();
    }
});

