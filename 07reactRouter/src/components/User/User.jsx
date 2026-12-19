import React from "react";
import { useParams } from "react-router";

export default function User (){

    const {userid} = useParams();
    return (
        <div className="bg-gray-800 text-3xl text-gray-200 p-2 text-center">User : {userid}</div>
    )
}