import React from "react"

const JsxExpression = () => {
    //jsx expression is used to access the js variables or functions inside the jsx | html
    //syntax ---->{}

    //!Note:Inside the jsx expression is not possible to declare a variable but intialization is possible.

    //!how to use js function || how to call js functions.

    //!If a function is returning a jsx element then only we called as a component,if it's not returning any jsx element then it is a js function.
    
    //!inside the jsx Expression,if we want to use conditional statement then we need to use ternary operator.If we want to use loop,then map method.
    let username ="sundari";

    let demo=()=>{
        console.log("demo function")
    }

    let is_active=true
      if(is_active===true){
        console.log("true block")
      }
        else{
            console.log("false block")
        }

    let arr =['sundari','sheela','leela','mala']

    return(
        <div>
        {/* JsxExpression */}
        {/* <h1>{username}</h1>
        {username="leela"}
        <br />
        {username} */}
         {/* { 
           // let val=20;
            } */}
        <button onClick={demo}>Click</button>
        {
            is_active?<h1>I am safe</h1> : <h1>I am dead</h1>
        }
        {/* {
            arr.map((user)=>{
                return(
                    <h1>{user}</h1>
            )
            })
        } */}
        {/* <h1>{arr[0]}</h1>
        <h1>{arr[1]}</h1>
        <h1>{arr[3]}</h1> */}
       
        <hr/>

        {
            arr.map((ele)=>{
                return <h1>{ele}</h1>
            })
        }
        </div>
    )
}

export default JsxExpression