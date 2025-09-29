let res = "";
num1;
num2;
operador;

function calculo(num1,operador,num2){

    num1 = parseFloat(num1);
    num2 = parseFloat(num2);


   switch (operador) {
       case "+":
           return (num1 + num2);
           break;
       case "-":
           return (num1 - num2);
           break;
       case "*":
           return (num1 * num2);
           break;
       case "/":
           return (num1 / num2);
           break;
       default:
           break;
   }
}
function pulsar(micipote){
   if (res == 0) {
       res = "";
   }
   switch (micipote) {
       case "boton1":
           res += "1";
           break;
       case "boton2":
           res += "2";
           break;
       case "boton3":
           res += "3";
           break;
       case "boton4":
           res += "4";
           break;
       case "boton5":
           res += "5";
           break;
       case "boton6":
           res += "6";
           break;
       case "boton7":
           res += "7";
           break;
       case "boton8":
           res += "8";
           break;
       case "boton9":
           res += "9";
           break;  
       case "botonmas":
           res += "+";
           operador = "+";
           num1 = res;
           res = "";
           break;
       case "botonmenos":
           res += "-";
           operador = "-";
           num1 = res;
           res = "";
           break;
       case "botonmulti":
           res += "*";
           operador = "*";
           num1 = res;
           res = "";
           break;
       case "botondividir":
           res += "/";
           operador = "/";
           num1 = res;
           res = "";
           break;
       case "AC":
           res = "0";
           num1 = "0";
           num2 = "0";
           break;
       case "C":
           res = "0";
           num1 = "0";
           num2 = "0";
           break;
       case "igual":
           num2 = res;
           res = calculo(num1,operador,num2);
           break;
  
       default:
           res += "error";
           break;
  
}
   document.getElementById("res").textContent = res;
}
