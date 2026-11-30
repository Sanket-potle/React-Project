import { useFormik } from "formik";
import { Fields } from "./Fields";
const initalstate = {
  username: "",
  password: "",
  fname: "",
  city: "",
  gender: "",
};
const LearnFormik = () => {
  const formik = useFormik({
    initialValues: initalstate,
  });
  const readhandler = (field) => {
    switch (field.type) {
      case "radio":
        return field.options.map((option) => {
          return field.options.map((option) => {
            return (
              <>
                <input
                  type="radio"
                  value={option}
                  name={field.name}
                  onChange={formik.handleChange}
                />
                <label>{option}</label>
              </>
            );
          });
        });

      case "select":
        return (
          <select {...formik.getFieldProps(field.name)}>
            <option>Select Your City</option>
            {field.options.map((option) => {
              return <option>{option}</option>;
            })}
          </select>
        );
      default:
        return (
          <input
            type="text"
            {...formik.getFieldProps("field.name")}
            placeholder={field.placeholder}
          />
        );
    }
  };
  return (
    <>
      {console.log("Form Values", formik.values)}
      <h3>Learn Formik</h3>
      {Fields.map((field) => {
        return readhandler(field);
      })}

      {/* <input type="text" value={formik.values.username} name="username" onChange={formik.handleChange} onBlur={formik.handleBlur}/>
        <input type="text" {...formik.getFieldProps("password")}/>
        <select value={formik.values.city} {...formik.getFieldProps("city")}>
            <option>Select City</option>
            <option>City 1</option>
            <option>City 2</option>
            <option>City 3</option>
            <option>City 4</option>
        </select> */}
    </>
  );
};

export default LearnFormik;
