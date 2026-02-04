
import './App.css'
import Example from './Lab4'
import Lab2 from './assets/Lab2'
import Greet from './assets/Lab5T1'
import Task2 from './assets/Lab5T2'
import sqr from './assets/Lab6T1'
import bool from './assets/Lab6T2'
import det from './assets/Lab8'
import move from './assets/Lab9T1'
import Narrow from './assets/Lab9T2'
import Greetuser from './assets/Lab7T1'
import add7T2 from './assets/Lab7T2'
import Lab10T1 from './assets/Lab10T1'
import numb from './assets/Lab10T2'
import Students from './assets/Lab11T1'
import printPoint from './assets/Lab11T2'
import Lab13t1 from './assets/Lab13T1'
import Lab13T2 from './assets/Lab13T2'
import Lab14T1 from './assets/Lab14T1'
import Lab14T2 from './assets/Lab14T2'


console.log(Greet({ wish: "hello" }));
Lab10T1({id: 1,name: "siva",age: 20});
console.log(sqr(5))
console.log(bool(4))
console.log(move("up"))
Narrow("hello");
Narrow(20);
console.log(Greetuser({ wish: "hello", title:"mister" }));
console.log(add7T2(4,5))
console.log(numb.add(10, 5));     
console.log(numb.multiply(10, 5));
console.log(Students.map(s => s.name));
console.log(Students.map(s => s.marks));
printPoint({ x: 10, y: 20 });
printPoint({ x: 5, y: 15 });
Lab13t1()
Lab13T2()
Lab14T1()
Lab14T2()

function App() {
  Lab2()
  Task2()
  det({num: 9888, age:20})
  return (
    <>
      <div>
        <Example/>
      </div>
    </>
  )
}

export default App
