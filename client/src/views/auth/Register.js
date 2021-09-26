import React, { Component } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2"; 
import validator from 'validator';
var md5 = require('md5');

export default class Register extends Component {
  constructor(props) {
    super(props);

    this.onChangeFirstName = this.onChangeFirstName.bind(this);
    this.onChangeLastName = this.onChangeLastName.bind(this);
    this.onChangeContact = this.onChangeContact.bind(this);
    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangeDOB = this.onChangeDOB.bind(this);
    this.onChangeInstitute = this.onChangeInstitute.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.onSubmit = this.onSubmit.bind(this);

    this.state = {
      first_name: "",
      last_name: "",
      contact: "",
      email: "",
      dob: "",
      institute: "",
      password: "",
      formErrors: {}    
    };
    this.initialState = this.state;
  }
  handleFormValidation() {
    const { first_name, last_name, contact, email, dob, institute,password } = this.state;

    let formErrors = {};
    let formIsValid = true;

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

    //Student Fisrt name
    if (!first_name) {
      formIsValid = false;
      formErrors["fNameErr"] = "First Name is required.";
    }

    // Student Last Name
    if (!last_name) {
      formIsValid = false;
      formErrors["lNameErr"] = "Last Name is required.";
    }

    //contact number
    if (!contact) {
      formIsValid = false;
      formErrors["contactErr"] = "Contact number is required.";
    } else {
      var mobPattern = /^(?:(?:\\+|0{0,2})91(\s*[\\-]\s*)?|[0]?)?[789]\d{9}$/;
      if (!mobPattern.test(contact)) {
        formIsValid = false;
        formErrors["contactErr"] = "Invalid Contact number.";
      }
    }

    //Email
    if (!email) {
      formIsValid = false;
      formErrors["emailErr"] = "Email id is required.";
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      formIsValid = false;
      formErrors["emailErr"] = "Invalid email id.";
    }

    //DOB
    if (!dob) {
      formIsValid = false;
      formErrors["dobErr"] = "Date of birth is required.";
    } else {
      var pattern =
        /^(0[1-9]|1[0-9]|2[0-9]|3[0-1])\/(0[1-9]|1[0-2])\/([0-9]{4})$/;
      if (!pattern.test(dob)) {
        formIsValid = false;
        formErrors["dobErr"] = "Invalid date of birth";
      }
    }

    // Student institute name
    if (!institute) {
      formIsValid = false;
      formErrors["instiErr"] = "Institute Name is required.";
    }

    this.setState({ formErrors: formErrors });
    return formIsValid;
  }
  onChangeFirstName(e) {
    this.setState({
      first_name: e.target.value
    });
  }

  onChangeLastName(e) {
    this.setState({
      last_name: e.target.value
    });
  }

  onChangeContact(e) {
    this.setState({
      contact: e.target.value
    });
  }

  onChangeEmail(e) {
    this.setState({
      email: e.target.value
    });
  }

  onChangeDOB(e) {
    this.setState({
      dob: e.target.value
    });
  }

  onChangeInstitute(e) {
    this.setState({
      institute: e.target.value
    });
  }

  onChangePassword(e) {
    this.setState({
      password: e.target.value
    });
  }
  onSubmit(e) {
    e.preventDefault();
    
    console.log(`Form submitted:`);
    console.log(`First Name: ${this.state.first_name}`);
    console.log(`Last Name: ${this.state.last_name}`);
    console.log(`Contact: ${this.state.contact}`);
    console.log(`Email : ${this.state.email}`);
    console.log(`DOB : ${this.state.dob}`);
    console.log(`Institute : ${this.state.institute}`);
    console.log(`Pasword : ${ md5(this.state.password)}`);

    const newStudent = {
      first_name: this.state.first_name,
      last_name: this.state.last_name,
      contact: this.state.contact,
      email: this.state.email,
      dob: this.state.dob,
      institute: this.state.institute,
      password: md5(this.state.password),
    };

    if (this.handleFormValidation()) {
      axios
        .post("http://localhost:4000/student/add", newStudent)
        .then((res) =>{ 
        Swal.fire({  
          title: 'Success',  
          type: 'success',  
          text: 'Your account created successfully.',  
        }).then(function() {
          window.location = "/auth/login";
      });
            
      });
      this.setState(this.initialState);
    }
  }
  render() {
    
    const { fNameErr, lNameErr, contactErr, emailErr, dobErr, instiErr,passErr } =this.state.formErrors;
    return (
      <>
        <div className="container mx-auto px-4 h-full">
          <div className="flex content-center items-center justify-center h-full">
            <div className="w-full lg:w-6/12 px-4">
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
                  <div className="text-blueGray-400 text-center mb-3 font-bold">
                    <small>Sign up at Road To Code </small>
                  </div>
                  <form onSubmit={this.onSubmit}>
                    <div className="relative w-full mb-3">
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="grid-password"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 {fNameErr ? ' showError' : ''}"
                        placeholder="Enter First Name"
                        value={this.state.first_name}
                        onChange={this.onChangeFirstName}
                      />
                      <span class="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-300 absolute bg-transparent rounded text-base items-center justify-center w-8 right-0 pr-3 py-3">
                        <i class="fas fa-user-tie"></i>
                      </span>
                      {fNameErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {fNameErr}
                        </div>
                      )}
                    </div>
                    <div className="relative w-full mb-3">
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="grid-password"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 {lNameErr ? ' lError' : ''}"
                        placeholder="Enter Last Name"
                        value={this.state.last_name}
                        onChange={this.onChangeLastName}
                      />
                      <span class="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-300 absolute bg-transparent rounded text-base items-center justify-center w-8 right-0 pr-3 py-3">
                        <i class="fas fa-user-tag"></i>
                      </span>
                      {lNameErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {lNameErr}
                        </div>
                      )}
                    </div>
                    <div className="relative w-full mb-3">
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="grid-password"
                      >
                        Contact
                      </label>
                      <input
                        type="text"
                        className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 {contactErr ? ' showError' : ''}"
                        placeholder="Enter Contact Number"
                        value={this.state.contact}
                        onChange={this.onChangeContact}
                      />
                      <span class="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-300 absolute bg-transparent rounded text-base items-center justify-center w-8 right-0 pr-3 py-3">
                        <i class="fas fa-mobile"></i>
                      </span>
                      {contactErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {contactErr}
                        </div>
                      )}
                    </div>
                    <div className="relative w-full mb-3">
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="grid-password"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 {emailErr ? ' showError' : ''}"
                        placeholder="Enter Email"
                        value={this.state.email}
                        onChange={this.onChangeEmail}
                      />
                      <span class="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-300 absolute bg-transparent rounded text-base items-center justify-center w-8 right-0 pr-3 py-3">
                        <i class="fas fa-at"></i>
                      </span>
                      {emailErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {emailErr}
                        </div>
                      )}
                    </div>

                    <div className="relative w-full mb-3">
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="grid-password"
                      >
                        Date Of Birth
                      </label>
                      <input
                        type="text"
                        className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 {dobErr ? ' showError' : ''}"
                        value={this.state.dob}
                        onChange={this.onChangeDOB}
                        placeholder="DD/MM/YYYY"
                      />
                      <span class="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-300 absolute bg-transparent rounded text-base items-center justify-center w-8 right-0 pr-3 py-3">
                        <i class="fas fa-calendar"></i>
                      </span>
                      {dobErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {dobErr}
                        </div>
                      )}
                    </div>

                    <div className="relative w-full mb-3">
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="grid-password"
                      >
                        Institute
                      </label>
                      <input
                        type="text"
                        className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 {instiErr ? ' showError' : ''}"
                        placeholder="Enter Insitutute Name"
                        value={this.state.institute}
                        onChange={this.onChangeInstitute}
                      />
                      <span class="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-300 absolute bg-transparent rounded text-base items-center justify-center w-8 right-0 pr-3 py-3">
                        <i class="fas fa-university"></i>
                      </span>
                      {instiErr && (
                        <div style={{ color: "red", paddingBottom: 10 }}>
                          {instiErr}
                        </div>
                      )}
                    </div>

                    <div className="relative w-full mb-3">
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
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
                      <span class="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-300 absolute bg-transparent rounded text-base items-center justify-center w-8 right-0 pr-3 py-3">
                        <i class="fas fa-key"></i>
                      </span>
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
                        required
                        />
                        <span className="ml-2 text-sm font-semibold text-blueGray-600">
                          I agree with the{" "}
                          <a
                            href="#pablo"
                            className="text-lightBlue-500"
                            onClick={(e) => e.preventDefault()}
                          >
                            Privacy Policy
                          </a>
                        </span>
                      </label>
                    </div>

                    <div className="text-center mt-6">
                      <button
                        className="bg-blueGray-800 text-white active:bg-blueGray-600 text-sm font-bold uppercase px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 w-full ease-linear transition-all duration-150"
                        type="submit"
                      >
                        Create Account
                      </button>
                    </div>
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
                      <Link to="/auth/login" className="text-black">
                        <small>Already a member ? Login Here</small>
                      </Link>
                    </div>
                  </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
