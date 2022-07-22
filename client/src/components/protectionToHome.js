import { Navigate } from "react-router-dom"

export default function Protection(props) {
    if (localStorage.getItem('access_token')) {
        return <Navigate to={'/'} />
    } else {
        return props.children
    }
}