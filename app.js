// CHAPTER NO#01
function Alerts (){
alert ("Error please enter a valid password");
alert ("Welcome to js Land \n Happy coding!");
alert ("Welcome to js Land");
alert ("Happy coding");
alert ("Hello! I can run JS through my web browser's console");
}
// // CHAPTER NO#02 //
function variables(){


var userName = "Saud hussain";
var Age = "20 years old";
var Course = "Certified Mobile Application Development";

alert (userName);
alert (Age);
alert (Course);

alert ("                                                   pizza          \n                                                   pizz           \n                                                   piz          \n                                                   pi             \n                                                   p")


var Email = "example23@gmail.com";

alert ("MY email address is " + Email);

var Book = "A smarter way to learn javascript ";

alert ("I am trying to learn from the book "+ Book);

document.writeln(" <h1>Yah! I can write HTML content through javascript</h1>")

alert ("         “▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬”       ");
}

// // CHAPTER NO#03 //

function variablesForNumbers(){

var age = 21;
alert("i am "+ age +" years old");

var counter = "23";
alert ("You have visited this site "+  counter +" times")

var birthYear = 2004;

document.writeln("My birth year is "+birthYear+" <br> Data type of my declared variable is " + typeof(birthYear));

var CustomerName = "Ahmed";
var quantity = 23;
var shop = "www.sindhClothing.com";

document.writeln("<br> "+CustomerName+" ordered "+quantity+" T shirts(s) on "+ shop);

}
// // CHAPTER NO#04 //

// // Legal variable names //
 
function variablesLegalAndIllegal() {

var legal1 = "myVar";
var legal2 = "_counter";
var legal3 = "_!"
var legal4 = "$dollar"

document.writeln("  <h1>Rules for naming variables </h1> <h2>legal variable names</h2> <br> Variables names can only contain. "+legal1 + " , "+ legal2+ " , " + legal3 + " and " + legal4 +" <br> for example $my_1stVariable <br> Variables names are case sensitive <br> Variables names should not be JS keywords");

// illegal variable names //
document.writeln(" <h2>illegal variable names</h2>")
var illegal1 = "my-var";
var illegal2 = "@counter";
var illegal3 = "true"
var illegal4 = "null"

document.writeln(" <br>  variables can't Declare . "+illegal1 + " , "+ illegal2+ " , " + illegal3 + " and " + illegal4 +" <br> for example my-var_1stVariable <br> Variables names are case sensitive <br> Variables names should not be JS keywords");
}
// // CHAPTER NO#05 //

function mathExpression(){
var a = 8;
var b = 6;
var c = a+b;
document.writeln(" <h1> Addition <br> Sum of "+a+" and "+b+" is "+c+"</h1>")

var a = 8;
var b = 6;
var c = a-b;
document.writeln(" <h1> Subtraction <br> subtraction of "+a+" and "+b+" is "+c+"</h1>")

var a = 8;
var b = 6;
var c = a*b;
document.writeln(" <h1> Multiplication <br> Multiple of "+a+" and "+b+" is "+c+"</h1>")

var a = 8;
var b = 6;
var c = a/b;
document.writeln(" <h1> Division <br> Division of "+a+" and "+b+" is "+c+"</h1>")

var a = 8;
var b = 6;
var c = a%b;
document.writeln(" <h1> Modulus <br> Modulus of "+a+" and "+b+" is "+c+"</h1>")

var ticketPrice = 600;
var ticketcount = prompt("enter quantity to buy tickets");
var total = ticketPrice*ticketcount;
document.writeln(" <h2> Total Cost to buy "+ticketcount+" tickets to a movie is "+total+"</h2>");

for( i = 1; i<=10; i++){
    document.writeln("4 * "+i+" = "+i*4+"<br>");
} 

var item1 = "Black T shirt";
var item2 = "White T shirt";
var shippingCarges = 150;
var itemprice1 = 650;
var itemprice2 = 750;
var orderQuantity1 = prompt("Enter quantity of "+item1);
if(isNaN(orderQuantity1=="")){
    alert("kindly enter quantity")
}else{
    orderQuantity2;
}
var orderQuantity2 = +prompt("Enter quantity of "+item2);
if(isNaN(orderQuantity2=="")){
   alert("kindly enter quantity");
}else{
// document.writeln("price of "+item1+" is "+itemprice1+"<br>");
// document.writeln("price of "+item2+" is "+itemprice2+"<br>");
var item1tota1 = itemprice1*orderQuantity1;
var item1tota2 = itemprice2*orderQuantity2;
// document.writeln("Total quantity of "+item1+ " is " +orderQuantity1+" and their amount is "+item1tota1+"<br>")
// document.writeln("Total quantity of "+item2+" is " +orderQuantity2+" and their amount is "+item1tota2 +"<br>")
// document.writeln("shipping charges = "+shippingCarges);
var grandTotal = item1tota1+item1tota2+shippingCarges;
// document.writeln(" <h1> Total cost of your order "+grandTotal+". </h1>")
}
document.writeln(`
    <center>
        <div class="card" style="width: 18rem;">
  <div class="card-body">
    <h5 class="card-title">Reciept card</h5>
   <p class="B-tshirt"> price of ${item1} is ${itemprice1}</p>
<p class="W-tshirt">price of ${item2} is ${itemprice2}</p>
<p class="quan-b-shirt">Total quantity of ${item1} is ${orderQuantity1} and their amount is ${item1tota1}</p>
<p class="quan-w-shirt">Total quantity of ${item2} is ${orderQuantity2} and their amount is ${item1tota2}</p>
<p class="charges">shipping charges = ${shippingCarges}</p>
<h2 class="total">Total cost of your order ${grandTotal} Rs.</h2>

  </div>
</div>
</center>
    `)
var  PKR = +prompt("Enter US DOLARS in numbers i calculate how much pakistani rupees total");
if(isNaN(PKR)){
alert("please enter currencey in number formate");
}else{
  var US$ = 282;
var calculate = 282*PKR;
document.writeln( "<h1>"+PKR+" US DOLLARS = "+calculate+" of pakistani rupees </h1>");  
}
// var US$ = 282;
// var calculate = 282*PKR
// document.writeln(calculate);

var  PKR = +prompt("Enter SAUDIA RIYAAL in numbers i calculate how much in pakistani rupees total");
if (isNaN(PKR) || PKR==""){
alert("please enter currencey in number formate");
}else{
var SAUDIRIYAAL = 85;
var calculate = 85*PKR;
document.writeln( "<h1>"+PKR+" SAUDI RIYAAL = " + calculate +" of pakistani rupess </h1>"); 
}
var inputValue = +prompt("Enter any random number then i will multiply this number and then divide");
if (isNaN(inputValue) || inputValue==""){
   alert("i accept just numbers so please enter number");
}else{
var mulplicationNumber = +prompt("which number you want to  multiply with "+inputValue);
 if (isNaN(mulplicationNumber) || mulplicationNumber==""){
 alert("i accept just numbers so please enter number for multiplication");
 }else{
var divisionNumber = +prompt("which number you want to  divide with "+inputValue);
if (isNaN(divisionNumber) || divisionNumber==""){
   alert("i accept just numbers so please enter number for division");
}else {
var finalCaculation = inputValue*mulplicationNumber/divisionNumber;
document.writeln("<h1> you can see your gave number is "+inputValue+" after calculation = "+finalCaculation +"</h1>");
}
 }
}

var birthyear = prompt("enter your birth year")
var currentyear = new Date().getFullYear();
var age = currentyear-birthyear;
document.writeln( " <h1>your age "+age+" years old </h1>")
}
// chapter NO#6 
  // Q:NO#01 //
  function MathExpression2(){
var a = 10;
document.writeln("The value of a is "+a +"<br> __________________________");

document.writeln(" <br>The value of ++a is "+ ++a +"<br>");
document.writeln(" Now the value of is "+ a++);

document.writeln(" <br>The value of a++ is "+ --a +"<br>");
document.writeln(" Now the value of is "+ ++a);

document.writeln(" <br>The value of --a is "+ --a +"<br>");
document.writeln(" Now the value of is "+ a++);

document.writeln(" <br>The value of --a is "+ --a +"<br>");
document.writeln(" Now the value of is "+ --a + "<br>");

//  Q:NO#02 //

 var b = 3 
 var c = 4
var result1  = --b;
var result2 = --b - --c;
var result3 = --b - --c + ++c;
var result4 = --b - --c + ++c + c--
document.writeln( "--b: "+result1 + " <br> --b - --c :"+result2 + " <br> --b --c + ++c :" + result3+" <br> --b - --c + ++c + c-- "+result4)

var table = prompt("enter number i will write their table")
var tableUserCount = prompt("enter how many time you run "+table+" number table")
for(i=0; i<=tableUserCount; i++){
  if(isNaN(table,tableUserCount)&&table,tableUserCount==""){
    alert("enter number for display table not other formate")
  }else{
    document.writeln("<h2>"+table+" * "+i+" = "+table*i+"<br> </h1>");
  }
}

var usersubject1 = prompt("enter your 1st subject");
var usersubject2 = prompt("enter your 2nd subject");
var usersubject3 = prompt("enter your 3rd subject");
var fullMarks = 100;

var obtainedMarks1 = +prompt("enter obtained marks of "+usersubject1+" out of "+fullMarks)
var obtainedMarks2 = +prompt("enter obtained marks of "+usersubject2+" out of "+fullMarks)
var obtainedMarks3 = +prompt("enter obtained marks of "+usersubject3+" out of "+fullMarks)

// var total = obtainedMarks1 + obtainedMarks2 + obtainedMarks3;
// var percentage = (obtainedMarks1/300)*100;
var total = obtainedMarks1 + obtainedMarks2 + obtainedMarks3;
var percentage = (total / 300) * 100;

document.writeln(`

  <table class="table">
  <thead>
    <tr>
        <th scope="col">SN0#</th>
      <th scope="col">subjects</th>
      <th scope="col">Total</th>
      <th scope="col">obtained</th>
      <th scope="col">percentage</th>
    </tr>
  </thead>
  <tbody>
    <tr>
     <th scope="row">1</th>
      <td>${usersubject1}</td>
      <td>${fullMarks}</td>
      <td>${obtainedMarks1}</td>
       <td>${obtainedMarks1}%</td>
    </tr>
    <tr>
    <th scope="row">2</th>
      <td>${usersubject2}</td>
      <td>${fullMarks}</td>
      <td>${obtainedMarks2}</td>
       <td>${obtainedMarks2}%</td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td>${usersubject3}</td>
      <td>${fullMarks}</td>
      <td>${obtainedMarks3}</td>
       <td>${obtainedMarks3}%</td>
    </tr>
     <tr>
      
      <td></td>
      <td></td>
      <td>300</td>
      <td>${total}</td>
       <td>${percentage}%</td>
    </tr>
  </tbody>
</table>
  `)
  }
//  

//  chapter No# 9-10 //
function conditionalStatement(){

var $1st = "must stop";
var $2nd = "ready to move";
var $3rd = "move now";



var userInput = prompt("enter traffic light color any one then i return you there means")
if (userInput == "red" ) {
document.writeln(
  `<table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Signal color</th>
      <th scope="col">Massage</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>red</td>
      <td>${$1st}</td>
    </tr>
    </tbody>
    </table>
`
  )  
}
if (userInput == "yellow" ) {
document.writeln(
  `<table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Signal color</th>
      <th scope="col">Massage</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>yellow</td>
      <td>${$2nd}</td>
    </tr>
    </tbody>
    </table>
`
  )  
}
if (userInput == "green" ) {
document.writeln(
  `<table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Signal color</th>
      <th scope="col">Massage</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>green</td>
      <td>${$3rd}</td>
    </tr>
    </tbody>
    </table>
`
  )  
}

var gender1st = "Good morning Ma'am";
var gender2nd = "Good morning Sir";

var genderInput = prompt("enter your gender male or female")
if (genderInput=="female") {
  document.writeln(`
   <h1>${gender1st}</h1>
    `)
}if (genderInput == "male") {
    document.writeln(`
   <h1>${gender2nd}</h1>
    `)
}

var userInputForFuel = prompt ("enter your remainig fuel in car")

if (isNaN(userInputForFuel) || userInputForFuel=="") {
  alert("kindly enter your remaing fuel in car")
}else if (userInputForFuel <= 0.25){
  alert("kindly refil fuel in your car")
}

var secretNumber = 7;
var userEnterNumber = prompt("enter a number for guess is this correct or not which given")

if (userEnterNumber == secretNumber) {
  alert("WOW you won")
}else if (userEnterNumber == secretNumber+1){
  alert("You just near your winning number")
}else if (userEnterNumber == secretNumber-1){
    alert("You just near your winning number")
}else{
  alert("YOU FAIL")
}

var divideNumber = prompt("enter a number for divide")
if (isNaN(divideNumber) || divideNumber=="") {
  alert("kindly enter a number")
}else if (divideNumber % 3 ===0){
alert(`${divideNumber} this number can divide by 3`)
}else{
  alert(`${divideNumber} its not divisible by 3`)
}

var CheckerNumber = prompt("enter a number for chack even or odd")
if (isNaN(CheckerNumber) || CheckerNumber=="") {
  alert("kindly enter a number")
}else if (CheckerNumber % 2 === 0 ){
alert(`${CheckerNumber} this is even number`)
}else if (CheckerNumber % 2 !==0){
  alert(`${CheckerNumber} this is odd number`)
}
}





