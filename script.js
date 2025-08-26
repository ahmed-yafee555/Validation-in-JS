document.getElementById("myForm").addEventListener("submit", function(event){
    const password = document.getElementById("pass").value.trim();

    if(password.length < 8){
        document.getElementById("res").textContent = `Password must be atleast 8 characters long`;
        event.preventDefault();
    }
});
function myFunct(){
    let input = document.getElementById("inp");
    if(!input.checkValidity()){
        document.getElementById("result").textContent = input.validationMessage;
    }else{
        document.getElementById("result").textContent = `Input is OK`
    }
}