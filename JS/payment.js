
function getPayment(){

    var payment= document.getElementById("payment").value;

//format payment => currency 
var currency=Number(payment).toLocaleString("en-Us", {
    style:"currency",
    currency:"USD",
})
if(payment ===""){
alert("Please input payment!");
}else {
alert("You are get payment with: "+ currency);
}
}