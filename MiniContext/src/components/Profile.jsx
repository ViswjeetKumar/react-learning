import React, {useContext} from "react";
import UserContext from "../context/UserContext";


export default function Profile(){
    const {user} = useContext(UserContext)    

    if(!user) return <div>Please login First</div>

    return <>
   <div>User : {user.username}</div>
   <div>Password : {user.password}</div>
   </>

}