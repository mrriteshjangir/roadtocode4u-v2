/*eslint-disable*/
import React from "react";
import { Link } from "react-router-dom";
import logo from '../../assets/img/logo.png';
// components

export default function IndexNavbar(props) {
  const [navbarOpen, setNavbarOpen] = React.useState(false);

  function GoToCourse(){
    window.open('https://learn.roadtocode.org/', '_blank');
  }
  return (
    <>
      <nav className="top-0 fixed z-50 w-full flex flex-wrap items-center justify-between px-2 py-3 navbar-expand-lg bg-white shadow">
        <div className="container px-4 mx-auto flex flex-wrap items-center justify-between">
        <img src={logo} alt="..." style={{height:'40px'}} />
          <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
            <Link
              to="/"
              className="text-blueGray-700 text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-nowrap uppercase"
            >
              &nbsp; Road To Code
            </Link>
            
            <button
              className="cursor-pointer text-xl leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none"
              type="button"
              onClick={() => setNavbarOpen(!navbarOpen)}
            >
              <i className="fas fa-bars"></i>
            </button>            
          </div>
          <div
            className={
              "lg:flex flex-grow items-center bg-white lg:bg-opacity-0 lg:shadow-none" +
              (navbarOpen ? " block" : " hidden")
            }
            id="example-navbar-warning"
          >
            <ul className="flex flex-col lg:flex-row list-none mr-auto nav-menu">
              <li className={`flex items-center ${props.active==='home'?"active":""}`}>
                <Link
                  className="hover:text-blueGray-600 text-blueGray-600 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  to="/"
                >
                  <i className="text-blueGray-600 far fa fa-home text-lg leading-lg mr-2" />{" "}
              
                  Home 
                </Link>
              </li>

              <li className="flex items-center">
                <Link
                  className="hover:text-blueGray-600 text-blueGray-600 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  onClick={GoToCourse} target="_blank"
                >
                  <i className="text-blueGray-600 far fa fa-graduation-cap text-lg leading-lg mr-2" />{" "}
                  Courses
                  <span className="text-xs  inline-block py-1 px-2 rounded-full  text-red-600 bg-red-200">
                    new
                  </span>
                </Link>
              </li>

              <li className="flex items-center">
                <Link
                  className="hover:text-blueGray-600 text-blueGray-600 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  to="#"
                >
                  <i className="text-blueGray-600 far fa fa-book text-lg leading-lg mr-2" />{" "}
                  Blog
                </Link>
              </li>
              <li className={`flex items-center ${props.active==='getFeedbacks'?"active":""}`}>
                <Link
                  className="hover:text-blueGray-600 text-blueGray-600 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  to="/get/feedbacks"
                >
                  <i className="text-blueGray-600 far fa fa-user-secret text-lg leading-lg mr-2" />{" "}
                  Admin
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col lg:flex-row list-none lg:ml-auto">
                         <li className="flex items-center">
                <Link
                  className="hover:text-blueGray-500 text-blueGray-700 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  to="https://www.facebook.com/roadtocode4u/"
                  target="_blank"
                >
                  <i className="text-blueGray-400 fab fa-facebook text-lg leading-lg " />
                  <span className="lg:hidden inline-block ml-2">Share</span>
                </Link>
              </li>

              <li className="flex items-center">
                <Link
                  className="hover:text-blueGray-500 text-blueGray-700 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  to="https://www.linkedin.com/company/roadtocode4u/"
                  target="_blank"
                >
                  <i className="text-blueGray-400 fab fa-linkedin text-lg leading-lg " />
                  <span className="lg:hidden inline-block ml-2">linkedin</span>
                </Link>
              </li>

              <li className="flex items-center">
                <Link
                  className="hover:text-blueGray-500 text-blueGray-700 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  to="https://github.com/roadtocode-org/"
                  target="_blank"
                >
                  <i className="text-blueGray-400 fab fa-github text-lg leading-lg " />
                  <span className="lg:hidden inline-block ml-2">Star</span>
                </Link>
              </li>

              
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
