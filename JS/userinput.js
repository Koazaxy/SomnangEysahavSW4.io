// create varialbe to user input
var studentid =prompt ("1. Enter your studentid: ");
var studentname =prompt ("2. Enter your fullname: ");
var gender =prompt ("3. Enter your gender: ");
var subject =prompt ("4. Enter your subject: ");
var payment =prompt ("5. Enter your payment: ");
// Formate studnetid : user input 1=>0001
var formatid =studentid.toString().padStart(3,0);
// Format payment => currency $1,200.00
var currency =new Intl.NumberFormat("en-us",{
style :"currency",
currency :"USD"
});
// 1. output result on console HTML
console.log("My personal id is " +formatid);
console.log("My personal Fullname is " +studentname);
console.log("My personal Gender is " +gender);
console.log("My personal Subject is " +subject);
console.log("My personal Payment is " +currency.format(payment));
// 2. output result on HMTL
document.writeln("1. My personal id is :"+formatid +"<br>");
document.writeln("2. My Fullname is : "+studentname +"<br>");
document.writeln("3. My Gender is :"+gender +"<br>");
document.writeln("4. My Sublect is :"+subject +"<br>");
document.writeln("5. I will booking payment with : "+currency.format(payment));
alert(
    "1. My personal id is : "+formatid+"\n"+
    "2. My Fullname is :"+studentid+"\n"+
    "3. My Gender is :"+gender+"\n"+
    "4. My Sublect is :"+subject+"\n"+
    "5. I will booking payment with : "+currency.format(payment)
);