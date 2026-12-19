import React, { useEffect, useState , } from "react";
import { useLoaderData } from "react-router";


export default function Github(){
    const data = useLoaderData();

    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch('https://api.github.com/users/SanjayCodes045')
    //     .then(response => response.json())
    //     .then(data => {
    //         console.log(data)
    //         setData(data);
    //     })
    // }, [])
    return( 
        <div className="bg-gray-800 text-3xl text-gray-200  text-center">
            Github Followers : {data.followers}
            <img src={data.avatar_url} alt="Git Image" width={300} />
        </div>
    )
}


export const githubInfoLoder = async () => {
    const respons = await fetch('https://api.github.com/users/SanjayCodes045')
    return respons.json();
}