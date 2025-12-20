import React, { useEffect } from "react";
import { useState } from "react";
import { useLoaderData } from "react-router";

export default function GitHub(){
    const data = useLoaderData()


    // const [data, setData] = useState([])

    // useEffect(()=>{
    //     fetch('https://api.github.com/users/hiteshchoudhary')
    //     .then(res=>res.json())
    //     .then(data=>{setData(data)|| {}})
    // },[])
    return (
        <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
        GitHub Followers: {data.followers} 
        <img src={data.avatar_url} alt="Git Image" width={300}/>
        </div>
    )
}

export const GitHubInfo = async()=>{
    const responce = await fetch('https://api.github.com/users/hiteshchoudhary')
    return responce.json()
}