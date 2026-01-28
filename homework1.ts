/* A callback function is a function passed as a parameter to another function and then invoked by that function */
// Test
/*
type GlassCallback = (smak: string) => void;

function beställGlass(leverera: GlassCallback) {
    leverera("choklad");
}

function äterGlass(smak: string) {
    console.log("Jag äter " + smak + "glass!");
}

// beställGlass(äterGlass);

beställGlass(äterGlass)
     ↓
     Inne i beställGlass:
     leverera("Vanilj")
     ↓
     leverera = äterGlass, så det blir:
     äterGlass("Vanilj")
     ↓
     Inne i äterGlass:
     smak = "Vanilj"
     ↓
     console.log("Jag äter Vanilj glass!")
*/

// Test
const deliverPackage = () => {
    console.log("Waiting")
    setTimeout(() => {
        console.log("Delivering package");
    }, 2000);
}
// deliverPackage();

/*
// 1) Hello Callback
type printStringType = (data: string) => void;

function printMessage(message: printStringType){
    message("Hello from callback!");
}
// Callback
function messageFromCallback(data: string) {
    console.log(data);
}

// printMessage(messageFromCallback);

// 2) Delayed Greeting 
type Greeting = (data: string) => void;

function sayHelloLater(hello: Greeting){
    setTimeout(() => {
        hello("Hi, I am late!");
    }, 2000)
}
//Callback
function messageFromCallback(data: string) {
    console.log(data);
}

sayHelloLater(messageFromCallback);
*/
/*
// 3) Math Callback 
type Add = (result: number) => void;

function sum (callback: Add, x: number, y: number){
    let result = x + y;
    callback(result);
}

function displaySum(result: number){
    console.log(result)
}

sum(displaySum, 1 , 7);

// 4) Uppercase Callback 
type Word = (input: string) => string;

function MakeUpperCase (text: string, transform: Word) {
    let result = transform(text)
    console.log(result)
}

function toUpper(input: string): string{
 return input.toUpperCase()
 
}

MakeUpperCase("this is written in lowercase but is transformed into uppercase.", toUpper)
*/

// 5) Pizza Order 
type Order = (input: string) => void;

function OrderPizza(order: Order){
    setTimeout(() =>{
        order("Your order has been confirmed.")
    }, 3000)
}

function deliverMessage(data: string){
    console.log(data)
}
OrderPizza(deliverMessage)