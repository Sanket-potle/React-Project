const Fields = [
  {
    type: "text",
    name: "username",
    placeholder: "Enter your name",
  },
  {
    type: "text",
    name: "fname",
    placeholder: "Enter your father name",
  },
  {
    type: "password",
    name: "password",
    placeholder: "Enter your password",
  },
  {
    type: "select",
    name: "city",
    placeholder: "Select your city",
    options: ["Delhi", "Ambala", "Kerala"],
  },
  {
    type: "radio",
    name: "gender",
    options: ["Male", "Female", "Others"],
  },
];

export default Fields;