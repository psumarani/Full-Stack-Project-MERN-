import React from 'react'

function Subcompo({CallFunSum}) {
    return (
        <div>
            <h1>This is subcomponent</h1>
            <button onClick={CallFunSum}>Call func sum</button>
        </div>
    )
}

export default Subcompo
