import { Route } from "react-router";
import { useParams } from "react-router-dom";

export default function User(){
    const {ParamID} = useParams()
    return(
        <div>User:{ParamID}</div>
    )
}