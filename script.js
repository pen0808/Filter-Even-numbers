let num1 = [2, 3, 5, 8, 7, 9, 12, 4, 19];
let num2 = [];
 num1.filter(function(value){
   if(value % 2 === 0){
      num2.push(value);
   }
   return num2;
})

console.log(num2);