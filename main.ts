import inquirer from "inquirer";


// let input = await inquirer.prompt([
//     {
//         type: 'list',
//         name: 'calculator',
//         message: 'choose the  Arithmetic operation',
//         choices: ["Addition", "Substraction", "multiplication", "Division"],

//     },

//     {
//         type: 'number',
//         name: 'num1',
//         message: 'Enter your first number',
//     }
//     ,
//     {
//         type: 'number',
//         name: 'num2',
//         message: 'Enter your Second number',
//     },
// ])
// if (input.calculator === "Addition") {
//     console.log(`your number is ${input.num1 + input.num2}`);

// }

// else if (input.calculator === "Substraction") {
//     console.log(`your number is ${input.num1 - input.num2}`);

// }
// else if (input.calculator === "multiplication") {
//     console.log(`your number is ${input.num1 * input.num2}`);

// }
// else if (input.calculator === "Division") {
//     console.log(`your number is ${input.num1 / input.num2}`);

// }



// let complete = false;
// let prom = new Promise(function(resolve , reject){
//     if(complete){
//         resolve("i am successful");
//     }else{
//          reject( "i am failed");
//     }
// }) ;
// console.log(prom);

// function prom(complete:any){
//     return new Promise(function(resolve , reject){
//         if(complete){
//             resolve("i am successful");
//         }else{
//              reject( "i am failed");
//         }
//     }) ;

// }

// let passed = (result :any)=>{
// console.log(result);

// }



// let fail = (error:any)=>{
//     console.log(error);

//     }



//     prom(true).then(fail)
//     prom(false).catch(fail)




// function prom(complete:any){
//     return new Promise(function(resolve , reject){
//         console.log("please wait");
//         setTimeout(() => {
//             if(complete){
//                 resolve("i am successful");
//             }

//             else{
//                  reject( "i am failed");
//             }
//         }, 3000);


//     }) ;

// }

//         prom(false).then( (result :any)=>{
//             console.log(result);

//             }).catch((error:any)=>{
//                 console.log(error);

//                 })





// function prom(complete:any){
//     return new Promise(function(resolve , reject){
//       if(complete){  
//         resolve("FIRST TIME: 'i am successful '")
//         resolve 
//         ("SIXTH TIME: 'i am successful '")

//       }else{  
//             reject("i am failed");
//       }

//     }) ;
// }
// prom(true).then((result) =>{
//     console.log(result);

// }).then(()=>{
//     console.log( "SECOND TIME: 'i am successful '"  );

// }).then(()=>{
//     console.log( "THIRD TIME: 'i am successful '"  );

// }).then(()=>{
//     console.log( "FOURTH TIME: 'i am successful '"  );

// }).then(()=>{
//     console.log( "FIFTH TIME: 'i am successful '"  );

// }).catch((error) =>{
//     console.log(error);

// });










// var x = 0;
// function prom(complete:any){
//     return new Promise(function(resolve , reject){
//         setTimeout(() => {
//             if(complete){  
//                 resolve("FIRST TIME: 'i am successful '")

//               }else{  
//                     reject("i am failed");
//               }

//         },1000);


//     }) ;
// }
// prom(true).then((result) =>{
//     console.log(result);

// }).then(()=>{
//     console.log( "SECOND TIME: 'i am successful '"  );

// }).then(()=>{
//     console.log( "THIRD TIME: 'i am successful '"  );

// }).then(()=>{
//     console.log( "FOURTH TIME: 'i am successful '"  );

// }).then(()=>{
//     console.log( "FIFTH TIME: 'i am successful '"  );

// }).catch((error) =>{
//     console.log(error);

// });





// let obj:{
//     name : string,
//     age : number,
//     address :string,
// } = {
//     name : "hammad",
//     age : 21,
//     address : "House no : 297 sheedhi mohallah kotri",
// }

// console.log(obj);
// let a = ["hammad","sajjad","naeem","ali"];
// let b = a.map((x)=>{
//     return x;
// });
// let n = b;
// console.log(n);









// let input = await inquirer.prompt([
//     {
//         type: 'number',
//         name: 'calculator',
//         message: 'Enter your age',
        

//     },

//     {
//         type: 'number',
//         name: 'num1',
//         message: 'Enter your driving test score ',
//     }
//     ,
//     {
//         type: 'list',
//         name: 'num2',
//         message: 'You are medically fit',
//         choices:["yes","No"],
//     },
// ])

// // let age: number = 18;
// // let drivingtestscore: number = 40;
// // let medically: string = "fit";

// if (input.calculator >= 18) {
//     if (input.num1 >= 50) {
//         if (input.num2 === "yes") {
//             console.log("issued");

//         } else {
//             console.log("medically unfit");
//         }
//     } else {
//         console.log("invalid driving test score");

//     }
// } else {
//     console.log("invalid age");

// }



// // -------------------- Nested if statement ------------------ //


// let input = await inquirer.prompt([
//     {
//         type: 'confirm',
//         name: 'calculate',
//         message: 'Do you have passport',
        
        

//     },

//     {
//         type: 'confirm',
//         name: 'num1',
//         message: 'Do you have Vissa',
        
//     }
   
// ])


// if(input.calculate === true){
//     if(input.num1 === true){
//         console.log("Congratulations you can visit abroad !");
        
//     }else{
//         console.log("sorry you do not have vissa");
        
//     }
    
    
// }else{
//     console.log("Sorry you do not have passport");
    
// }

// ---------------------- Question 2 ----------------- //


// let input = await inquirer.prompt([
//     {
//         type: 'number',
//         name: 'program',
//         message: 'Enter your age',
        

//     },

//     {
//         type: 'string',
//         name: 'domicile',
//         message: 'From where your domicile is ? ',
//     }
//     ,
//     {
//         type: 'number',
//         name: 'num1',
//         message: 'what is your score in GAT?',
        
//     },
// ])
// if(input.program < 30){
//     if(input.domicile === "sindh"){
//         if(input.num1 > 60){
//             console.log("Congratulation you are selected");
            
//         }else{
//             console.log("the criteria is not fulfill");
            
//         }
//     }else{
//         console.log("the criteria is not fulfill")
        
//     }
    

// }else{
//     console.log("the criteria is not fulfill")
// }






// let obj: any = {
    
//     name : "hammad",
//     id : 1234,
//     is_married : false,

// }  
// let myanswer: string = "";
// for(const x in obj){
    
//     myanswer = `${obj[x]}: ${x}`;
    
//     console.log(myanswer);
    
// }
// console.log(myanswer);



// let a:[string , string , string , number]= ["admin","manager","user" , 10 , ];

// console.log(a);







// enum role {

//     a ,b, c
// }
// console.log(role.b); //output?

// let a : number| string| boolean =10;
// let b : number| string| boolean =20;
// let c : number| string| boolean ="string";

// type hammad = number| string| boolean;


// let a : hammad =10;
// let b : hammad=20;
// let c : hammad="string";

// function hellotype(a:hammad,b:hammad){
//   console.log(a,b);
  
// }
// hellotype(20 , "hello")

// let num = 5;
// num += num++;
// console.log(num
//);



// var x = 0;
// for(let i = 0 ; i <5 ; i++){
  
//     x++;
//     console.log(x);
//     // console.log();
    
  
//}

// interface objtype {
//     name : string,
//     age : number,
    
// }

// let obl:objtype ={
//     name :"hammad",
//     age :23,
// }
// console.log(obl);
    
// let arr :{
//     name :string,
//     fname:string,
//     email:string,
//     password:number,
//     address:{
//         houseno :number,
//         ilaqa:string,
//         city:string,
//     }
// }={
//     name :"hammad",
//     fname:"m naeem",
//      email:"hammadabbasi17002gmail.com",
//      password:1234 ,
//     address:{houseno:297,ilaqa:"sheedi mohallah",city :"kotri"}
    
//     }

// for(let key in arr){
//     console.log();
    
// }

// --------- OPTIONAL PARAMETER ---------------//

// function setaddress(street:string, city?:string, country?:string){
//     let address = street;
//     if (city){
//         address+= city;
//     }
//     if(country){
//         address+=country;
//     }else{
//         console.log( address );
        
//     }
    
    

// }

// setaddress("burn road");
// setaddress("burn road ", "karachi");
// setaddress("burn road ", "karachi","pakistan")



//setaddress( "karachi");


// ----------------- DEFAULT PARAMETER  -------------------------//

// function greeting(personname:string, greet : string="hello"){
//     console.log(greet , personname);
    
// }


// greeting("ali"  );


//Option parameter

// async function example() {
//   console.log("start");
//   await new Promise (resolve => setTimeout(resolve, 1000));
//   console.log("end");
  
  
  
// }
// example();
// console.log("done");


// function add(...rest:number[]){
//   let a = rest[1];
//   let b = rest[3];
//   console.log(a+b);
  
// }
// add(1, 2,3,4)

// ------------------------- QUESTION --------------------//



// optional parameters
// function greeting(personName:string, greet?:string){
//     if(greet){
//         console.log(greet, personName)
//     } else{
//         console.log('Good Morning', personName)
//     }
// }
// greeting('Ali');

// function greetingAgain(personName:string, greet?:string){
//     console.log(greet||'Hello' , personName);
// }
// greetingAgain('Shahid', 'Good evening');

// function getAddress(street:string, city?:string, country?:string){
//     let address = street;
//     if(city){
//         address += city;
//     }
//     if(country){
//         address+=country;
//     }
//     console.log(address)
// }
// getAddress('Burns Road')
// getAddress('Burns Road,', ' Karachi')
// getAddress('Burns Road,', ' Karachi,', 'Pakistan')


// default parameters

// function greeting(personName:string, greet:string='hello'){
//     console.log(greet, personName)
// }
// greeting('ali', 'salaam')

// function greeting(greet:string='hello', personName:string){  // default parameter accepts two data types the defined and undefined
//     console.log(greet, personName)
// }
// greeting(undefined, 'ali')


// rest parameter

// function getArray(...nums: number[]){
//     console.log(nums);
// }
// getArray(1,2,3,4,5)

// function getArrayNames(...personNames: string[]){
//     console.log(personNames)
//     for(let name of personNames){
//         console.log(personNames.indexOf(name),name);
//     }
// }
// getArrayNames('ali','shahid','daniyal','zia')


// function getArray(separator:string, ...fruits:string[]){
//     console.log(fruits.join(separator));
// }
// getArray("",'lichi','berries','apples')



// call back hell
// function fetchApi(url:string){
//     const delay = Math.random()*5000;
//     setTimeout(() => {
//         if(delay>4000){
//             console.log('error! sorry');
//         } else{
//             console.log('resolved. Success');
//         }
//     }, delay);
// }
// fetchApi('books.com')

// function fetchApi(url: string, callBack?: () => void) {

//     const delay = Math.random() * 5000;
//     setTimeout(() => {
//         if (delay > 4000) {
//             console.log('error! sorry');
//         } else {
//             console.log('here is your data:', url);
//             callBack && callBack();
//         }
//     }, delay);
// }

// fetchApi('books.com/page1', () => {
//     console.log('books.com/page2')
//     fetchApi('books.com/page3', () => {
//         console.log('books.com/page4')
//         fetchApi('books.com/page5', () => {
//             console.log('books.com/page6')
//             fetchApi('books.com/page7', () => {
//                 console.log('books.com/page8')
//             });
//         });
//     });
// })


// // promise
// // example-1
// let promiseVar = new Promise((resolve, reject)=>{
//      resolve('Success');
//     reject('Error')
// })
// promiseVar.then(()=>{
//     console.log('it is resolved')
// })
// .catch(()=>{
//     console.log('sorry time out :(')
// })



// example-2
// function fetchApi(url: string) {
//     return new Promise((resolve, reject) => {
//         const delay = Math.random() * 5000;
//         setTimeout(() => {
//             if (delay > 4000) {
//                 reject('error')
//             } else {
//                 resolve(url);
//             }
//         }, delay);
//     })
// }
// fetchApi('books.com/page1')
//     .then((x) => {
//         console.log('it is resolved', x)
//         return fetchApi('books.com/page2')
//     })
//     .then((x) => {
//         console.log('it is resolved', x)
//         return fetchApi('books.com/page3')
//     })
//     .then((x) => {
//         console.log('it is resolved', x)
//         return fetchApi('books.com/page4')
//     })
//     .then((x) => {
//         console.log('it is resolved', x)
//         return fetchApi('books.com/page5')
//     })
//     .then((x) => {
//         console.log('it is resolved', x)
//         return fetchApi('books.com/page6')
//     })
//     .catch((err) => {
//         console.log('sorry time out :(', err)
//     })


// // example-3
// function fetchApi2(url: string) {
//     return new Promise((resolve, reject) => {
//         const delay = Math.random() * 5000;
//         setTimeout(() => {
//             if (delay > 4000) {
//                 reject('error')
//                 console.log('Error, connection time out :(')
//             } else {
//                 resolve(url);
//                 console.log('here is', url)
//             }
//         }, delay);
//     })
// }
// fetchApi2('books.com/page1')
//     .then((x) => fetchApi2('books.com/page2'))
//     .then((x) => fetchApi2('books.com/page3'))
//     .then((x) => fetchApi2('books.com/page4'))
//     .then((x) =>fetchApi2('books.com/page5'))
//     .then((x) => fetchApi2('books.com/page6'))
//     .catch((err) => 'error')





//  CALLSTACK  //

// function mult(a :number,b : number):number{
//     return a*b
// }

// function square(x:number):number{
// return mult(x, x)
// }
// console.log(square(11));


//  ------------------------- QUESTION 46 --------------------------- //

// let laptopobject ={
//     make :"HP",
//     model:"core I5",
//     year: 2009,
//     describe :function(){
//         console.log(`this laptop is a ${this.make} ${this.model} ${this.year}`);
        
//     }
// };
// laptopobject.describe()

//  ------------------------- QUESTION 47 --------------------------- //

// let destructingarray = [
//     {make: "dell",model:"xps 15", year: 2021},
//     {make: "hp",model:"epectre  x360", year: 2020},
//     {make: "apple",model:"mac book pro", year: 2021},
    
// ]
// let  [laptop1 , laptop2] = destructingarray;
// console.log(laptop1);
// console.log(laptop2);


//  ------------------------- QUESTION 48 --------------------------- //

// let price1 = [1200, 1500 , 110];
// let price2 = [1000, 1300, 1600];
// let combine = [...price1,...price2].sort((a,b)=>a-b);


// console.log(combine);
 

// function greeting( set : (input: string,callback:string ) => void ) {

    
    
    
//       set("abbasi" ,)

// }
// function cube(name:string){
//     console.log(`hello benish ${name}`);

// }
// greeting(cube )





// function factorial(n:number):number {
//     if(n===0){
//         return 1;
//     }
//     return n * factorial(n-1);
    
// }
// let response = factorial(5);
// console.log(response);

// function washing(callBack:()=>void){
//     console.log(" washing started");
//     setTimeout(()=>{
//         console.log("clothes are washing");
// callBack();
//     } , 5000);
// }
// function soaking(callBack:()=>void){
//     console.log("soaking started");
//     setTimeout(()=>{
//         console.log("clothes are soaking");
//         callBack();
//     },3000);
// }
// function drying(){
//     console.log("drying started");
//     setTimeout(() => {
//         console.log("clothes are drying");
//     }, 2000);
// }
// washing(()=>{
//     soaking(()=>{
//         drying()
//     })
// })

 
// function greeting(callBack:(name2:string,output:number)=>void){
    
// callBack("hammad" , 65)
// }
// let name = (name1:string,inout:number)=>{
// console.log(`hello ${name1}`);
// console.log(`your age is ${inout}`)

// }
// greeting(name)





// let promise = new Promise ((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("error")
//     } , 2000)
// })
// promise.then(()=>{console.log("resolve");  
// }).catch(()=>console.log("is it will be run 1?")).
// catch(()=>console.log("is it will be run 2?")
// ).then(()=>console.log("is it will be run 3")
// ).catch(()=>console.log("is it will be run 4?")
// ).then(()=>console.log("is it will be run 5?")
//)




function fetchData(callbackresolve:(data:string)=>string,callbackreject:(data:string)=>string){
    return new Promise((resolve,reject)=>{
        let val = 0;
for(let i = 0; i<5; i++){
    let value = i;
    val += value;   
}
if(val === 10){
    resolve(callbackresolve("DATA HAS SUCCESSFULLY RESOLVED,"));
}else{
reject(callbackreject("DATA HAS  REJECTED,"));
}
 });

}

let resolve = (data:string):string=>{
    return data
};

let reject = (data:string):string=>{
    return data
};

fetchData(resolve,reject).then((data)=>{
    console.log(data);
    
}).catch((data)=>{
    console.log(data);
    
})




let answer = await inquirer.prompt({
    name:"name",
    type:"checkbox",
    choices:["yes" ,"no"]
   
})

console.log(`hello ${answer.name}`);









