import React, { Component } from "react";
import { Link } from "react-router-dom";
import swal from "sweetalert";
import axios from "axios";

import ReactPattern from "../assets/img/pattern_react.png";

import IndexNavbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";

import "../assets/styles/file.css";

import ImageCropper from "components/ImageCropper";

export default class Index extends Component {
  constructor() {
    super();
    this.state = {
      showModal: false,

      stud_name: "",
      stud_email: "",
      stud_college: "",
      stud_feedback: "",
      stud_city: "",
      photo: "",
      formErrors: {},
      imgPreview: false,
      image: "",
      originalImg: "",
    };
    this.initialState = this.state;
  }

  handleFormValidation = (e) => {
    const { stud_name, stud_email, stud_college, stud_city } = this.state;

    let formErrors = {};
    let formIsValid = true;

    //Student file
    if (!/^[A-Za-z ]+$/.test(stud_name)) {
      formIsValid = false;
      formErrors["nameErr"] = "Name is not valid.";
    }

    //Email
    if (!/^\w+([ -]?\w+)*@\w+([ -]?\w+)*(\.\w{2,3})+$/.test(stud_email)) {
      formIsValid = false;
      formErrors["emailErr"] = "Invalid email id.";
    }

    //Student college
    if (!/^[A-Za-z .)(]+$/.test(stud_college)) {
      formIsValid = false;
      formErrors["collegeErr"] = "College name is not valid.";
    }

    //Student college
    if (!/^[A-Za-z )(]+$/.test(stud_city)) {
      formIsValid = false;
      formErrors["cityErr"] = "City name is not valid.";
    }

    this.setState({ formErrors: formErrors });
    return formIsValid;
  };

  onChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleCroppedImg = (croppedImg, closeIt) => {
    this.setState({ photo: croppedImg, imgPreview: closeIt });
  };

  onFileChange = (e) => {
    this.setState({ [e.target.name]: e.target.files[0] });

    var abc = document.getElementById("myFileLabel");

    if (!e.target.files[0]) {
      abc.innerHTML = "Select Profile Picture";
      this.setState({ imgPreview: false });
    } else {
      abc.innerHTML = "Photo : " + e.target.files[0].name;
      this.setState({
        image: URL.createObjectURL(e.target.files[0]),
      });
      this.setState({ imgPreview: true });
    }
  };

  onBoxHide = () => {
    this.setState({ showModal: false });
  };

  onBoxShow = () => {
    this.setState({ showModal: true });
  };

  onImgPreview = () => {
    this.setState({ imgPreview: false });
  };

  onSubmit = (a) => {
    a.preventDefault();

    const formData = new FormData();

    formData.append("stud_name", this.state.stud_name);
    formData.append("stud_email", this.state.stud_email);
    formData.append("stud_college", this.state.stud_college);
    formData.append("stud_feedback", this.state.stud_feedback);
    formData.append("stud_city", this.state.stud_city);
    formData.append("photo", this.state.photo);

    if (this.handleFormValidation()) {
      axios
        .post("/student/feedback", formData)
        .then((res) => {
          this.setState({
            stud_name: "",
            stud_email: "",
            stud_college: "",
            stud_feedback: "",
            stud_city: "",
            photo: "",
          });

          swal({
            title: "Success",
            text: "Feedback added sussessfully!",
            icon: "success",
            button: "Done",
          });
        })
        .catch((er) => {
          swal({
            title: "Error",
            text: "Error while adding feedback",
            icon: "error",
            button: "Done",
          });
        });
      this.setState(this.initialState);
    }
  };
  render() {
    let { showModal, imgPreview } = this.state;
    const { nameErr, emailErr, collegeErr, cityErr } = this.state.formErrors;
    return (
      <>
        <IndexNavbar fixed active="home" />
        {showModal ? (
          <>
            <div
              className={`model justify-center items-center flex overflow-x-hidden overflow-y-auto stickyBox inset-0 z-50 outline-none focus:outline-none ${
                imgPreview ? "supremecontainer" : ""
              }`}
              style={{ width: "100%" }}
            >
              <div className="relative w-auto my-6 mx-auto max-w-3xl feedbackBox">
                {/*content*/}

                <form onSubmit={this.onSubmit} encType="multipart/form-data">
                  <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                    {/*header*/}
                    <div
                      className="flex items-start justify-between p-5 border-b border-solid border-blueGray-200 rounded-t"
                      style={{ backgroundColor: "skyblue" }}
                    >
                      <h3 className="text-3xl font-semibold">Add Feedback</h3>
                      <button
                        className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                        onClick={this.onBoxHide}
                      >
                        <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                          ×
                        </span>
                      </button>
                    </div>
                    {/*body*/}
                    <div
                      className="relative p-6 flex-auto"
                      style={{ padding: "20px" }}
                    >
                      <div className="mb-3 pt-0">
                        <label
                          className="px-3 py-3 placeholder-blueGray-rtc text-blueGray-600 relative  bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          htmlFor="myPhoto"
                          style={{ display: "inline-block", cursor: "pointer" }}
                          id="myFileLabel"
                        >
                          {" "}
                          Select Profile Picture{" "}
                        </label>
                        <input
                          id="myPhoto"
                          type="file"
                          accept=".png, .jpg, .jpeg"
                          name="originalImg"
                          onChange={this.onFileChange}
                          required
                        />
                      </div>
                      <div className="mb-3 pt-0">
                        <input
                          type="text"
                          placeholder="John Deo"
                          name="stud_name"
                          autoComplete="off"
                          value={this.state.stud_name}
                          onChange={this.onChange}
                          className="px-3 py-3 placeholder-blueGray-rtc text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          style={{ border: "none" }}
                          required
                        />
                        {nameErr && (
                          <div style={{ color: "red", paddingTop: 5 }}>
                            {nameErr}
                          </div>
                        )}
                      </div>
                      <div className="mb-3 pt-0">
                        <input
                          type="email"
                          placeholder="name@example.com"
                          name="stud_email"
                          autoComplete="off"
                          value={this.state.stud_email}
                          onChange={this.onChange}
                          className="px-3 py-3 placeholder-blueGray-rtc text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          style={{ border: "none" }}
                          required
                        />
                        {emailErr && (
                          <div style={{ color: "red", paddingTop: 5 }}>
                            {emailErr}
                          </div>
                        )}
                      </div>
                      <div className="mb-3 pt-0">
                        <input
                          type="text"
                          placeholder="City"
                          name="stud_city"
                          autoComplete="off"
                          value={this.state.stud_city}
                          onChange={this.onChange}
                          className="px-3 py-3 placeholder-blueGray-rtc text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          style={{ border: "none" }}
                          required
                        />
                        {cityErr && (
                          <div style={{ color: "red", paddingTop: 5 }}>
                            {cityErr}
                          </div>
                        )}
                      </div>
                      <div className="mb-3 pt-0">
                        <input
                          type="text"
                          placeholder="College"
                          name="stud_college"
                          autoComplete="off"
                          value={this.state.stud_college}
                          onChange={this.onChange}
                          className="px-3 py-3 placeholder-blueGray-rtc text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          style={{ border: "none" }}
                          required
                        />
                        {collegeErr && (
                          <div style={{ color: "red", paddingTop: 5 }}>
                            {collegeErr}
                          </div>
                        )}
                      </div>
                      <div className="mb-3 pt-0">
                        <textarea
                          type="text"
                          placeholder="Feedback"
                          name="stud_feedback"
                          autoComplete="off"
                          value={this.state.stud_feedback}
                          onChange={this.onChange}
                          className="px-3 py-3 placeholder-blueGray-rtc text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          style={{ border: "none" }}
                          rows="4"
                          required
                        ></textarea>
                      </div>
                    </div>
                    {/*footer*/}
                    <div className="flex items-center justify-end p-6 border-t border-solid border-blueGray-200 rounded-b py-1 px-1 ">
                      <button
                        className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none ease-linear transition-all duration-150"
                        type="button"
                        onClick={this.onBoxHide}
                      >
                        Close
                      </button>
                      <button
                        className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg mr-1 outline-none focus:outline-none ease-linear transition-all duration-150"
                        type="submit"
                        name="submit"
                      >
                        Submit Feedback
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
          </>
        ) : null}

        {imgPreview ? (
          <>
            <div
              className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none vertical-center"
              style={{ width: "100%" }}
            >
              <div className="relative w-auto my-6 mx-auto max-w-3xl">
                {/*content*/}

                <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                  {/*header*/}
                  <div
                    className="flex items-start justify-between p-2 border-b border-solid border-blueGray-200 rounded-t"
                    style={{ backgroundColor: "skyblue" }}
                  >
                    <h3 className="text-1xl font-semibold">Crop Image</h3>
                    <button
                      className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                      onClick={this.onImgPreview}
                    >
                      <span className="bg-transparent text-black opacity-5 h-6 w-6 text-1xl block outline-none focus:outline-none">
                        ×
                      </span>
                    </button>
                  </div>
                  {/*body*/}

                  <ImageCropper
                    src={this.state.image}
                    OnImageCropper={this.handleCroppedImg}
                  />
                </div>
              </div>
            </div>
            <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
          </>
        ) : null}

        <section
          className={`header relative items-center flex h-screen max-h-300-px supreme-container ${
            showModal || imgPreview ? "supremecontainer" : ""
          }`}
        >
          <div className="container mx-auto items-center flex flex-wrap">
            <div className="w-full md:w-8/12 lg:w-6/12 xl:w-6/12 px-4">
              <div className="">
                <h2 className="font-semibold text-4xl text-blueGray-600">
                  Quality courses at affordable pricing, trusted by 1300+
                  students.
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-blueGray-500">
                  Our aim is to provide affordable computer science education
                  for everyone.{" "}
                </p>
                <div className="mt-10">
                  <Link
                    to="http://learn.roadtocode.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="get-started text-white font-bold px-6 py-3 rounded outline-none focus:outline-none mr-1 mb-1 bg-lightBlue-500 active:bg-lightBlue-600 uppercase text-sm shadow hover:shadow-lg ease-linear transition-all duration-150"
                  >
                    Explore Courses
                  </Link>
                  <Link
                    to="tel:+918805803087"
                    className="github-star ml-1 text-white font-bold px-6 py-3 rounded outline-none focus:outline-none mr-1 mb-1 bg-blueGray-700 active:bg-blueGray-600 uppercase text-sm shadow hover:shadow-lg ease-linear transition-all duration-150"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Call Us &nbsp;{" "}
                    <i className="fa fa-headphones" aria-hidden="true"></i>
                  </Link>
                  <Link
                    className="get-started text-white font-bold px-6 py-3 rounded outline-none focus:outline-none mr-1 mb-1 bg-yellow-500 active:bg-yellow-600 uppercase text-sm shadow hover:shadow-lg ease-linear transition-all duration-150 boxBtn"
                    type="button"
                    onClick={this.onBoxShow}
                  >
                    Feedback
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <img
            className="absolute top-0 b-auto right-0 pt-16 sm:w-6/12 -mt-48 sm:mt-0 w-10/12 max-h-300px"
            src={ReactPattern}
            alt="..."
          />
        </section>

        <section
          className={`pb-20 bg-blueGray-200 -mt-24 ${
            showModal || imgPreview ? "supremecontainer" : ""
          }`}
        >
          <div className="pt-6 text-center">
            <h2 className="font-semibold text-4xl">
              What Our Students are Saying?
            </h2>
          </div>

          <div className="container mx-auto px-4">
            <div className="flex flex-wrap">
              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-red-400">
                      <img
                        alt="..."
                        src={require("assets/img/manish.jpeg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Manish Sakharwade</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        MIET, Shahapur.
                      </span>
                      <br />
                      Great course to gain a foundation in C programming ! The
                      video lectures, coding examples, and peer reviewing of
                      assignments allows one to learn quick and in real time.
                      Would definitely recommend it{" "}
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-lightBlue-400">
                      <img
                        alt="..."
                        src={require("assets/img/ashlesha.jpeg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Ashlesha Warkhade</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        Rashtrasant Tukadoji Maharaj University, Nagpur
                      </span>
                      <br />I really enjoyed this class and the format it was
                      presented in. For me, I learn and retain much more through
                      an online class.The way teacher interacting with students,
                      way of teaching, making learning so interesting and
                      explaining everything was outstanding. I wanted to thank
                      you for being such an amazing Teacher. However, I've
                      acquired the necessary skills to understand the basics of
                      it.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-emerald-400">
                      <img
                        alt="..."
                        src={require("assets/img/divya.jpeg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Divya Bhatiyaaa</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        Kendriya vidyalaya (airforce station), Jaisalmer.
                      </span>
                      <br />
                      My experience with course given by Road to code is very
                      good. All the faculty is very nice and supporting. I think
                      all the courses are value for money. Thank you😊
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap">
              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-red-400">
                      <img
                        alt="..."
                        src={require("assets/img/pratik.jpeg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Pratik Satdeve</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        Priyadarshini College of Engineering, Nagpur
                      </span>
                      <br />
                      It was a great experience while learning with the teaching
                      staff of road to code, As for different courses they have
                      different teachers , who are specialized in there code, i
                      have successfully completed python form there , and the
                      way sir have taught the subject in dept, with every
                      practical example possible for better understanding was
                      actually remarkable. And the way they give assignment and
                      in class questions helps in pushing own limit
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-lightBlue-400">
                      <img
                        alt="..."
                        src={require("assets/img/sejal.jpeg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Sejal Shendre</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        Government Institute of Science, Nagpur.
                      </span>
                      <br />
                      Rode to Code is one of the best platform that I have
                      joined and I am truly satisfied with it...I am learning
                      python programming at such a great platform.😃 The way of
                      explanation in the lecture is really awesome..as sir clear
                      concepts in python programming by giving very interesting
                      examples..so learning becomes very easy and interesting ☺️
                      This is the great opportunity for me....One of the
                      important thing I must say here ,Sir clears all the doubts
                      in lectures...also special 1:1 doubt session is
                      advantageous for us... It was my first experience of
                      learning Python and I enjoyed it very much!
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-emerald-400">
                      <img
                        alt="..."
                        src={require("assets/img/chitrarekha.jpg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">
                      Chitrarekha Kursunge
                    </h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        Govt. Engineering College, Chandrapur
                      </span>
                      <br />
                      Firstly,thank you so much to you and your faculty for
                      arranging online courses in this pandemic situation. And
                      the classroom arrangement was also good & your teaching
                      techniques was also good... Got a lot of learning and have
                      to take more knowledge ahead. And as much as we have
                      learned so far it's going to be very useful . And I would
                      like to go ahead and join cources with you again and take
                      more knowledge & want to learn more skills ... Thank you
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap">
              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-lightBlue-400">
                      <img
                        alt="..."
                        src={require("assets/img/nomesh.jpeg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Nomesh Tighre</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>{" "}
                        Shatayu College, Nagpur
                      </span>
                      <br />
                      Sir I really want to thank you and all the teachers of
                      Road To Code family.All the PPTs, videos and Assignments
                      sent by the teachers are so good and informative. Teach
                      are properly & I understand very properly if I don't
                      understand properly you clear my doubt at right time
                      always. Sir are taking 1-1 doubt classes at every
                      saturday. it is very useful for us. These is a golden
                      opportunity for Students for learn new IT things.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-red-400">
                      <img
                        alt="..."
                        src={require("assets/img/aniket.jpg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Aniket Vairagade</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        DBACER (YCC Campus) College, Nagpur.
                      </span>
                      <br />
                      Sir you teach very properly & I understand very properly
                      if I don't understand properly you clearing my doubt at
                      right time always . Sir you are taking 1-1 doubt classes
                      at every saturday it is very useful for us. & Sir you
                      never levae any doubt in mind of students . Sir much more
                      thanks your team to organize all the classes in very
                      little ammount of money , for student these is very golden
                      opportunity to learn new things. Your classes have been
                      very useful for my future life.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                  <div className="px-4 py-5 flex-auto">
                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-emerald-400">
                      <img
                        alt="..."
                        src={require("assets/img/pranjali.jpeg").default}
                        className="shadow-lg rounded-full mx-auto max-w-120-px"
                      />
                    </div>
                    <h6 className="text-xl font-semibold">Pranjali Gabhane</h6>
                    <p className="mt-2 mb-4 text-blueGray-500">
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-lightBlue-600 bg-lightBlue-200 uppercase last:mr-0 mr-1">
                        <i className="fa fa-university" aria-hidden="true"></i>{" "}
                        Rajiv Gandhi College of Engineering & Research, Nagpur
                      </span>
                      <br />
                      Road to code is the best and affordable learning platform
                      for every student. Teaching is very good. Teachers are
                      friendly and always available to solve the doubts. They
                      give regular assignments so that student can do practice
                      and learn accordingly.. Weekly doubt sessions has been
                      conducted. You get the certificate on the basis of your
                      performance throughout the course period
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`bg-blueGray-100 ${
            showModal || imgPreview ? "supremecontainer" : ""
          }`}
        >
          <div
            className="top-0 bottom-auto left-0 right-0 w-full absolute h-20"
            style={{ transform: "translateZ(0)" }}
          ></div>
          <div className="container mx-auto">
            <div className="flex flex-wrap items-center">
              <div className="w-10/12 md:w-6/12 lg:w-4/12 px-12 md:px-4 mr-auto ml-auto -mt-32">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded-lg bg-lightBlue-500">
                  <img
                    alt="..."
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=700&q=80"
                    className="w-full align-middle rounded-t-lg"
                  />
                  <blockquote className="relative p-8 mb-4">
                    <svg
                      preserveAspectRatio="none"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 583 95"
                      className="absolute left-0 w-full block h-95-px -top-94-px"
                    >
                      <polygon
                        points="-30,95 583,95 583,65"
                        className="text-lightBlue-500 fill-current"
                      ></polygon>
                    </svg>
                    <h4 className="text-xl font-bold text-white">
                      Great for your programming journey
                    </h4>
                    <p className="text-md font-light mt-2 text-white">
                      We are here to boost your Programming journey by providing
                      knowledge, guidance, experiance & a lot more...
                      <br />
                      <b>
                        "Our Aim Is To Provide Affordable Computer Programming
                        For Everyone."
                      </b>
                    </p>
                  </blockquote>
                </div>
              </div>

              <div className="w-full md:w-6/12 px-4">
                <div className="flex flex-wrap">
                  <div className="w-full md:w-6/12 px-4">
                    <div className="relative flex flex-col mt-4">
                      <div className="px-4 py-5 flex-auto">
                        <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-red-400">
                          <i className="fas fa-desktop"></i>
                        </div>
                        <h6 className="text-xl mb-1 font-semibold">
                          30 Live Lectures
                        </h6>
                        <p className="mb-4 text-blueGray-500">
                          3o Live lectures with the in-depth knowledge of course
                          & 100+ practical examples.
                        </p>
                      </div>
                    </div>
                    <div className="relative flex flex-col min-w-0">
                      <div className="px-4 py-5 flex-auto">
                        <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-lightBlue-400">
                          <i className="fa fa-bicycle"></i>
                        </div>
                        <h6 className="text-xl mb-1 font-semibold">
                          Beginner Friendly
                        </h6>
                        <p className="mb-4 text-blueGray-500">
                          Our passionate teachers are here to help you to starts
                          your programming journey.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full md:w-6/12 px-4">
                    <div className="relative flex flex-col min-w-0 mt-4">
                      <div className="px-4 py-5 flex-auto">
                        <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-emerald-400">
                          <i className="fa fa-users"></i>
                        </div>
                        <h6 className="text-xl mb-1 font-semibold">
                          1:1 Doubt Sessions
                        </h6>
                        <p className="mb-4 text-blueGray-500">
                          Personal attention from the expert teachers to clear
                          all your doubt weekly.
                        </p>
                      </div>
                    </div>
                    <div className="relative flex flex-col min-w-0">
                      <div className="px-4 py-5 flex-auto">
                        <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-red-400">
                          <i className="fa fa-cubes"></i>
                        </div>
                        <h6 className="text-xl mb-1 font-semibold">
                          2 Projects Included
                        </h6>
                        <p className="mb-4 text-blueGray-500">
                          To showcase you learning we will cover 2 projects & It
                          will add a extra badge into your resume.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className={`pt-20 pb-48 ${
            showModal || imgPreview ? "supremecontainer" : ""
          }`}
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center text-center mb-24">
              <div className="w-full lg:w-6/12 px-4">
                <h2 className="text-4xl font-semibold">
                  Here are our awesome teachers 🏆
                </h2>
                <p className="text-lg leading-relaxed m-4 text-blueGray-500">
                  We don't just know the write program; we know how to connect
                  with you, explain complicated ideas, and be patient and
                  motivating guides for you throughout your programming journey.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap">
              <div className="w-full md:w-4/12 lg:w-3/12 lg:mb-0 mb-12 px-4">
                <div className="px-6">
                  <img
                    alt="..."
                    src="https://learn.roadtocode.org/team/suraj.png"
                    className="shadow-lg rounded-full mx-auto max-w-120-px"
                  />
                  <div className="pt-6 text-center">
                    <h5 className="text-xl font-bold">Suraj Shende</h5>
                    <p className="mt-1 text-sm text-blueGray-400 uppercase font-semibold">
                      Instructor
                    </p>
                    <div className="mt-6">
                      <a href="https://www.linkedin.com/in/surajshende247/">
                        <button
                          className="bg-lightBlue-500 text-white active:bg-lightBlue-600 font-bold  text-sm px-6 py-3 rounded-full shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                          type="button"
                        >
                          Know More <i className="fab fa-linkedin"></i>
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-4/12 lg:w-3/12 lg:mb-0 mb-12 px-4">
                <div className="px-6">
                  <img
                    alt="..."
                    src="https://learn.roadtocode.org/team/ritesh.png"
                    className="shadow-lg rounded-full mx-auto max-w-120-px"
                  />
                  <div className="pt-6 text-center">
                    <h5 className="text-xl font-bold">Ritesh Jangir</h5>
                    <p className="mt-1 text-sm text-blueGray-400 uppercase font-semibold">
                      Instructor
                    </p>
                    <div className="mt-6">
                      <a href="https://www.linkedin.com/in/ritesh-jangir-a6089a1b6/">
                        <button
                          className="bg-lightBlue-500 text-white active:bg-lightBlue-600 font-bold  text-sm px-6 py-3 rounded-full shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                          type="button"
                        >
                          Know More <i className="fab fa-linkedin"></i>
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-4/12 lg:w-3/12 lg:mb-0 mb-12 px-4">
                <div className="px-6">
                  <img
                    alt="..."
                    src="https://learn.roadtocode.org/team/kalyani.png"
                    className="shadow-lg rounded-full mx-auto max-w-120-px"
                  />

                  <div className="pt-6 text-center">
                    <h5 className="text-xl font-bold">Kalyani Lanjewar</h5>
                    <p className="mt-1 text-sm text-blueGray-400 uppercase font-semibold">
                      Instructor
                    </p>
                    <div className="mt-6">
                      <a href="https://www.linkedin.com/in/kalyanilanjewar24/">
                        <button
                          className="bg-lightBlue-500 text-white active:bg-lightBlue-600 font-bold  text-sm px-6 py-3 rounded-full shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                          type="button"
                        >
                          Know More <i className="fab fa-linkedin"></i>
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-4/12 lg:w-3/12 lg:mb-0 mb-12 px-4">
                <div className="px-6">
                  <img
                    alt="..."
                    src="https://learn.roadtocode.org/team/yash.png"
                    className="shadow-lg rounded-full mx-auto max-w-120-px"
                  />
                  <div className="pt-6 text-center">
                    <h5 className="text-xl font-bold">Yash Naravade</h5>
                    <p className="mt-1 text-sm text-blueGray-400 uppercase font-semibold">
                      Instructor
                    </p>
                    <div className="mt-6">
                      <a href="https://www.linkedin.com/in/yash-naravade-76a36bb8/">
                        <button
                          className="bg-lightBlue-500 text-white active:bg-lightBlue-600 font-bold  text-sm px-6 py-3 rounded-full shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                          type="button"
                        >
                          Know More <i className="fab fa-linkedin"></i>
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </>
    );
  }
}