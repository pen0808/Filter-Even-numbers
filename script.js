let fruits = ['Orange', 'Apple', 'Guava', 'Apple', 'Banana', 'Orange', 'Apple' ];

function occurMore(fruit, value){
  let count = 0;
  for(let i = 0; i<fruit.length; i++){
    if(fruit[i] === value){
      count++;
    }
  }

  return count;
}

let result = occurMore(fruits, 'Apple');

console.log(`Apple appeared ${result} times`);

let result1 = occurMore(fruits, 'Orange');

console.log(`Orange appeared ${result1} times`);