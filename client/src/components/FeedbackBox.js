import React, { Component } from "react";
import swal from "sweetalert";
import axios from "axios";

export default class FeedbackBox extends Component {
  constructor() {
    super();
    this.state = {
      showModal:false,

      stud_name: "",
      stud_email: "",
      stud_college: "",
      stud_feedback: "",
      stud_city: "",
      photo: "",
    };
  }
  onChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  onFileChange = (e) => {
    this.setState({ [e.target.name]: e.target.files[0] });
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

    axios
      .post("http://localhost:5000/student/feedback/", formData)
      .then((res) => {
        this.setState({
          showModal:false,

          stud_name: "",
          stud_email: "",
          stud_college: "",
          stud_feedback: "",
          stud_city: "",
          photo: "",
        });

        swal({
          title: "Success",
          text: "Feedback Sussessfully!",
          icon: "success",
          button: "Done",
        });

        this.props.history.push("/");
      })
      .catch((er) => {
        swal({
          title: "Error",
          text: "Error while adding feedback",
          icon: "error",
          button: "Done",
        });
      });
  };
  render() {
    let { showModal} = this.state;
    return (
      <>
        <button
          className="bg-yellow-500 text-white active:bg-yellow-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
          type="button"
          onClick={
            () =>
            this.setState({
             showModal: (this.state.showModal =true),
            })
          }
        >
          Feedback
        </button>
        {showModal ? (
          <>
            <div
              className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
              onClick={
                () =>
                this.setState({
                 showModal: (this.state.showModal =false),
                })
              }
            >
              <div className="relative w-auto my-6 mx-auto max-w-3xl">
                {/*content*/}
                <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                  {/*header*/}
                  <div className="flex items-start justify-between p-5 border-b border-solid border-blueGray-200 rounded-t">
                    <h3 className="text-3xl font-semibold">Add Feedback</h3>
                    <button
                      className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                      onClick={
                        () =>
                        this.setState({
                         showModal: (this.state.showModal =false),
                        })
                      }
                    >
                      <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                        ×
                      </span>
                    </button>
                  </div>
                  {/*body*/}
                  <div className="relative p-6 flex-auto">
                    <form>
                    <div class="mb-3 pt-0">
                        <input 
                            accept=".png, .jpg, .jpeg"
                            name="photo"
                            onChange={this.onFileChange} 
                            class="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                        />
                    </div>
                    <div class="mb-3 pt-0">
                        <input 
                            type="text"
                            placeholder="Your full name"
                            name="stud_name"
                            autoComplete="off"
                            value={this.state.stud_name}
                            onChange={this.onChange} 
                            class="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                        />
                    </div>
                    <div class="mb-3 pt-0">
                        <input 
                            type="email"
                            placeholder="name@example.com"
                            name="stud_email"
                            autoComplete="off"
                            value={this.state.stud_email}
                            onChange={this.onChange}
                            class="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                        />
                    </div>
                    <div class="mb-3 pt-0">
                        <input 
                            type="text"
                            placeholder="Your city name"
                            name="stud_city"
                            autoComplete="off"
                            value={this.state.stud_city}
                            onChange={this.onChange} 
                            class="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                        />
                    </div>
                    <div class="mb-3 pt-0">
                        <input
                            type="text"
                            placeholder="Your college name"
                            name="stud_college"
                            autoComplete="off"
                            value={this.state.stud_college}
                            onChange={this.onChange} 
                            type="text" 
                            placeholder="Regular Input" 
                            class="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                        />
                    </div>
                    <div class="mb-3 pt-0">
                        <textarea
                            type="text"
                            placeholder="Enter your feedback here"
                            name="stud_feedback"
                            autoComplete="off"
                            value={this.state.stud_feedback}
                            onChange={this.onChange} 
                            class="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                        >
                        </textarea>
                    </div>
                    </form>
                  </div>
                  {/*footer*/}
                  <div className="flex items-center justify-end p-6 border-t border-solid border-blueGray-200 rounded-b">
                    <button
                      className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      type="button"
                      onClick={
                        () =>
                        this.setState({
                            showModal: (this.state.showModal =false),
                        })
                      }
                    >
                      Close
                    </button>
                    <button
                      className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      type="submit" name="submit"
                      onClick={
                        () =>
                        this.setState({
                         showModal: (this.state.showModal =false),
                        })
                      }
                    >
                      Submit Feedback
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
          </>
        ) : null}
      </>
    );
  }
}
