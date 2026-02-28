
//Declear variable in Javascript
let studentid=4,age=19,payment =400200;
var studentname="hav",gender ="Male";
subject ="Web Development II";
//format student =1=>format =001
let formatid=studentid.toString().padStart(3, "0");
//format payment =1000 =>currency :1,000.00$
let paymentformat =payment.toLocaleString("de-DE",{
style: "currency",
    currency: "KHR",
});
//Output On console javascript
    console.log("1. My Personal Studentid ",formatid);
    console.log("2. My Full Name is  "+studentname);
console.log("3. The gender : ",gender);
console.log("4. I'm ",age,"year old");
console.log("5. I'm studying with subject :",subject);
console.log("6. I will booking payment with :",paymentformat);
alert(
    "1. My Personal studentid: "+formatid+"\n"+
    "2. My Fullname is : "+studentname+"\n"+
    "3. The gender : "+gender+"\n"+
    "4. I'm "+age+" Year old. "+"\n"+
    "5. I'm studying with subject : "+subject+"\n"+
    "6. I'm will payment with : "+paymentformat

);
