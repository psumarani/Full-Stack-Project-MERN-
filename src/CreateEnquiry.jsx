import React from 'react'
import{ useEffect,useState } from 'react';

function CreateEnquiry() {
    const [enquiry,setEnquiry]=useState({userName:" ",password:" ", age :"0", Father:" "});

    function handleChange(e)
    {
        const {name,value}=e.target;
        setEnquiry((oldvalue)=>({...oldvalue,[name]:value}));
    }
    console.log("enquiry", enquiry);
    return (
        <div>
            Create Enquiry
            <form>
                <input type="text" name="userName" id="" placeholder='userName' onChange={handleChange}/>
                <input type="password" name="password" id="" placeholder='password' onChange={handleChange}/>
                <input type="number" name="age" id="" placeholder='age' onChange={handleChange} />
                <input type="text" name="Father" id="" placeholder="FatherName" onChange={handleChange} />
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default CreateEnquiry
