var btncalculate = document.getElementById("calculate-btn");
var salaryInput = document.getElementById("salary");
var commissionInput = document.getElementById("commission");
var spanTotal = document.getElementById("total");
var toggle_1=document.getElementById("toggle");
var toggle_2=document.getElementById("toggleper");
var togglepercent =document.getElementById("toggleper");

// format Currency USD dollar
var USDdollar = new Intl.NumberFormat("en-us",{
    style: "currency",
    currency: "USD",
});

// Create function calculate_salary
function calculate_salary (){
    var salary= salaryInput.value;
    var commission=commissionInput.value;
    var total_salary = salary * (1 + commission / 100);
    spanTotal.innerText=USDdollar.format(total_salary);
}
// Creat function changeIcon
function changeIcon(){
    if(salaryInput.type=="number"){
        salaryInput.type="password";
        toggle_1.classList.remove("fa-dollar-sign");
        toggle_1.classList.add("fa-money-bill");
        toggle_1.style.color="blue";
        spanTotal.style.display="none";
        
        commissionInput.type="password";
        togglepercent.classList.remove("fa-percent");
        togglepercent.classList.add("fa-check");
        togglepercent.style.color="blue";
    }
    else{
        salaryInput.type="number";
        toggle_1.classList.remove("fa-money-bill");
        toggle_1.classList.add("fa-dollar-sign");
        toggle_1.style.color="green";
        spanTotal.style.display="inline"


        commissionInput.type="number";
        togglepercent.classList.remove("fa-check");
        togglepercent.classList.add("fa-percent");
        togglepercent.style.color="green";

    }
}

// Create event or action on button get id
btncalculate.addEventListener("click",calculate_salary);

// Create event or action on icon 
toggle_1.addEventListener("click",changeIcon);
