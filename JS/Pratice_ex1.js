function getPayment() {
    var userPayment = prompt("Please input your payment :");
    var inputBox = document.getElementById("payment");

    inputBox.style.border = "2px solid #ccc"

    var payment = Number(userPayment);

    if (payment <= 0) {
        alert(" Invalid payment input!");
        inputBox.style.border = "2px solid Red";
        return;
    }

    else if (isNaN(payment)) {
        alert(" Input payment only number!");
        inputBox.style.border = "2px solid Red";
    }

    var formatPayment = Number(userPayment).toLocaleString("de-DE",
        {
            style: "currency", currency: "USD"
        });

    document.getElementById("payment").value = formatPayment;
}
    function getPayment() {
    var userPayment = prompt("Please input your payment :");
    var inputBox = document.getElementById("payment");

    inputBox.style.border = "2px solid #ccc"

    var payment = Number(userPayment);

    if (payment <= 0) {
        alert(" Invalid payment input!");
        inputBox.style.border = "2px solid Red";
        return;
    }

    else if (isNaN(payment)) {
        alert(" Input payment only number!");
        inputBox.style.border = "2px solid Red";
    }

    var formatPayment = Number(userPayment).toLocaleString("de-DE",
        {
            style: "currency", currency: "USD"
        });

    document.getElementById("payment").value = formatPayment;
}
function toggleIcon(){
    var inputpayment =document.getElementById("payment");
    var toggle=document.getElementById("toggle");
    if(inputpayment.type== "text"){
        inputpayment.type ="password";
        toggle.classList.remove("fa-eye")
        toggle.classList.add("fa-eye-slash")
        toggle.style.color="blue";
    }else {
        inputpayment.type="text";
        toggle.classList.remove("fa-eye-slash")
        toggle.classList.add("fa-eye")
        toggle.style.color="green";

    }
}


function actionbutton(){

    var container=document.getElementById("container");
    var button=document.getElementById("btn-show")
    container.classList.toggle("show");
    if (container.classList.toggle("shpw")){
        button.value="CLOSE";
        button.style.backgroundColor="red";
        
    }else
    {
      button.value="OPEN";
        button.style.backgroundColor="green";  
    }
}
