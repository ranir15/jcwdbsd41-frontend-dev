import style from './login.module.css'
import { Link } from "react-router";

export default function LogIn(){
    return(
        <>
            <h1 className={`${style.first}`}>Log In Page</h1>
            {/* more than one class {`${style.first} ${style.second}`}*/}
            <h2><Link to="/">Return</Link></h2>
        </>
    )
};