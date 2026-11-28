import {useFormik} from "formik";

const LearnFormik = ()=> {
const initalstate = {
    username:"",
    password:"",
    fname:"",
    city:"",
    gender:""
}
    const formik = useFormik({
    initialValues: initalstate,
    })
    return(
        <>
        {console.log("Form Values",formik.values)}
        <h3>Learn Formik</h3>
        <input type="text" value={formik.values.username} name="username" onChange={formik.handleChange} onBlur={formik.handleBlur}/>
        </>
    )
}

export default LearnFormik;