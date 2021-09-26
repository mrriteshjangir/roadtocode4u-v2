import React, { Component } from "react";
import IndexNavbar from "components/Navbars/IndexNavbar";

export default class GetFeedbacks extends Component {
    constructor() {
        super();
        this.state = {
          showModal: false,
    
          adm_username:'',
          adm_password:'',
          showMe:false
        };
    }

    onChange= (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    
    
  render() {
      let {showMe}=this.state;

    return (
      <>
        <IndexNavbar fixed active="getFeedbacks"/>

        <div
              className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
              style={{ width: "100%" }}
            >
              <div
                className="relative w-auto my-6 mx-auto max-w-3xl feedbackBox"
              >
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
                    <div className="relative p-6 flex-auto" style={{padding:"20px"}}>
                      
                      <div className="mb-3 pt-0">
                        <input
                          type="email"
                          placeholder="name@example.com"
                          name="adm_username"
                          autoComplete="off"
                          value={this.state.adm_username}
                          onChange={this.onChange}
                          className="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          style={{border:"none"}}
                          required
                        />
                        
                      </div>
                      <div className="mb-3 pt-0">
                        <input
                          type="password"
                          placeholder="*********"
                          name="adm_password"
                          autoComplete="off"
                          value={this.state.adm_password}
                          onChange={this.onChange}
                          className="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm shadow outline-none focus:outline-none focus:shadow-outline w-full"
                          style={{border:"none"}}
                          required
                        />
                        
                      </div>
                      
                    </div>
                    {/*footer*/}
                    <div className="flex items-center justify-end p-6 border-t border-solid border-blueGray-200 rounded-b">
                      <button
                        className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                        type="submit"
                        name="submit"
                      >
                        Login
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            

        {showMe?(
        <>
        <div className="container-feed" >
        <h2 class="font-semibold text-4xl text-blueGray-600" style={{textAlign:"center",marginBottom:"2%"}}>Feedback List</h2>
        <hr/>
        <table className="table-auto table" style={{width:"100%",marginTop:"2%"}}>
          
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Views</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Intro to CSS</td>
              <td>Adam</td>
              <td>858</td>
            </tr>
            <tr className="bg-emerald-200">
              <td>
                A Long and Winding Tour of the History of UI Frameworks and
                Tools and the Impact on Design
              </td>
              <td>Adam</td>
              <td>112</td>
            </tr>
            <tr>
              <td>Intro to JavaScript</td>
              <td>Chris</td>
              <td>1,280</td>
            </tr>
          </tbody>
        </table>
      
        </div>
        </>
        ):null}
    </>
    );
  }
}
