import React, { Fragment } from "react"

const ReactFragments= () =>{
     let arr =['sundari','sheela','leela','mala']
    return(
        // <div id ='fragments'>
        //     {/* ReactFragments */}
        //     {/* <h1>{arr[0]}</h1> */}

        // </div>
        <>
           {/* <ul>
                 {
                    arr.map((ele)=>{
                        return(
                            <>
                                <li>{ele}</li>
                                <a href = " ">{ele}</a>
                            </>
                        )
                    })
                 }
           </ul> */}
                  <Fragment>
                    <h1>hii</h1>
                  </Fragment>
        </>
    )
}

export default ReactFragments