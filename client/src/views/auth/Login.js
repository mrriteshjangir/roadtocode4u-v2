import React, { Component } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2"; 
import validator from 'validator';
var md5 = require('md5');

export default class Login extends Component{

  constructor(props) {
    super(props);
    if(localStorage.getItem('email')){
      window.location = "/dashboard";
    }
    
    console.log(localStorage.getItem('email'));

    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.onSubmit = this.onSubmit.bind(this);

    this.state = {
      email: "",
      password: "",
      formErrors: {}    
    };
    this.initialState = this.state;
  }
  handleFormValidation() {
    const {  email,password } = this.state;

    let formErrors = {};
    let formIsValid = true;

       //Email
       if (!email) {
        formIsValid = false;
        formErrors["emailErr"] = "Email id is required.";
      } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
        formIsValid = false;
        formErrors["emailErr"] = "Invalid email id.";
      }
  

    if(!password){
      formIsValid = false;
      formErrors["passErr"] = "Password is required.";
    }
    else{
        if (validator.isStrongPassword(password, {
          minLength: 8, minLowercase: 1,
          minUppercase: 1, minNumbers: 1, minSymbols: 1
        })) {
        } else {
          formIsValid = false;
          formErrors["passErr"] = "Not Strong Password.";
        }
    } 

    this.setState({ formErrors: formErrors });
    return formIsValid;
  }


  onChangeEmail(e) {
    this.setState({
      email: e.target.value
    });
  }

  onChangePassword(e) {
    this.setState({
      password: e.target.value
    });
  }
  onSubmit(e) {
    e.preventDefault();
    const newStudent = {
      email: this.state.email,
      password: this.state.password
    };

    if (this.handleFormValidation()) {
      console.log(newStudent)
      axios
        .post("http://localhost:4000/student/login", newStudent)
        .then((res) =>{ 
        Swal.fire({  
          title: 'Success',  
          type: 'success',  
          text: 'Logged in successfully.',  
        }).then(function() {   
        localStorage.setItem("email", newStudent.email);
        window.location = "/dashboard";
      
      });
            
      });
      this.setState(this.initialState);
    }
  }

  render(){
    const{passErr,emailErr}=this.state.formErrors;
  return (
      <div className="container mx-auto px-4 h-full">
        <div className="flex content-center items-center justify-center h-full">
          <div className="w-full lg:w-4/12 px-4">
            <div className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-blueGray-200 border-0">
              <div className="rounded-t mb-0 px-6 py-6">
                
                <center className="btn-wrapper">
                    <img
                      alt="..."
                      className="w-12"
                      src={require("assets/img/logo.png").default}
                    />
                </center>
                  
                <hr className="mt-6 border-b-1 border-blueGray-300" />
              </div>
              <div className="flex-auto px-4 lg:px-10 py-10 pt-0">
                
                <form onSubmit={this.onSubmit} method="POST">
                  <div className="relative w-full mb-3">
                    <label
                      className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                      htmlFor="grid-password"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                      placeholder="Email"
                      value={this.state.email}
                      onChange={this.onChangeEmail}
                    />
                    {emailErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {emailErr}
                        </div>
                      )}
                  </div>

                  <div className="relative w-full mb-3">
                    <label
                      className="block uppercase text-blueGray-600 text-xs font-bold mb-2 "
                      htmlFor="grid-password"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                      placeholder="Password"
                      value={this.state.password}
                      onChange={this.onChangePassword}
                    />
                    {passErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {passErr}
                        </div>
                      )}
                  </div>
                  <div>
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        id="customCheckLogin"
                        type="checkbox"
                        className="form-checkbox border-0 rounded text-blueGray-700 ml-1 w-5 h-5 ease-linear transition-all duration-150"
                      />
                      <span className="ml-2 text-sm font-semibold text-blueGray-600">
                        Remember me
                      </span>
                    </label>
                  </div>

                  <div className="text-center mt-6">
                    <button
                      className="bg-blueGray-800 text-white active:bg-blueGray-600 text-sm font-bold uppercase px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 w-full ease-linear transition-all duration-150"
                      type="submit"
                    >
                      Sign In
                    </button>
                  </div>
                </form>
                <div className="flex flex-wrap mt-6 relative color-dark">
              <div className="w-1/2">
                {/* <a
                  href="#pablo"
                  onClick={(e) => e.preventDefault()}
                  className="text-black"
                >
                  <small>Forgot password?</small>
                </a> */}
              </div>
              <div className="w-1/2 text-right">
                <Link to="/auth/register" className="text-black">
                  <small>Create new account</small>
                </Link>
              </div>
            </div>
              </div>
              
            </div>
            
          </div>
        </div>
      </div>
  );
}
}