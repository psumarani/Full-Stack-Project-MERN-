import React from 'react'

function Section({userName,phonNumber}) {
    console.log("value of userName is",userName);
    return (
        
        <div>
            {/* conditional rendering in react */}
            {
                userName==="Prasad" ? <h1>conditional rendering </h1> : <i>Invalid prop passed</i>
            }
             This is section component used to understand Props
            <p>userName transfered from home component is : {userName}</p>
            <h1>Phone Number: {phonNumber}</h1>
        </div>
        
    )
}

export default Section
