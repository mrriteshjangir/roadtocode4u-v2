import React from "react";
import Navbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import { Link } from "react-router-dom";
export default function AboutUs() {
  return (
    <>
      <Navbar transparent />
      <section className="pt-20 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center text-center">
            <div className="w-full lg:w-8/12 px-4">
              <h2 className="text-4xl font-semibold mt-6">
                About Our RTC Team 
              </h2>
              <p style={{textAlign:"justify"}} className="text-lg leading-relaxed m-4 text-blueGray-500">
              Our mission is to empower young Students to be the inventors and creators.
              </p>
            </div>
         
            <div className="w-full md:w-12/12 lg:w-12/12 lg:mb-0 mb-12 px-1">
              <div className="px-12 mb-5">
              
              <p style={{textAlign:"justify"}} className="text-left mb-2">
                In a world where so much is being done for technology and so little for the environment, 
                  education is not even a part of most discussions.
              </p>

              <p style={{textAlign:"justify"}} className="text-left mb-2">
                We at Road To Code believe that by widening the reach of education, by making it freely available, so much can be achieved.
              </p>

              <p style={{textAlign:"justify"}} className="text-left mb-2">
                And this journey started in 2021 when a young boy thought "wouldn't it be great, to have a website, with simple tutorials for programming languages, just like a friend would teach you!", and Road To Code was born.</p>
              
              </div>
            </div>
            <br/>
            <div className="w-full md:w-6/12 lg:w-4/12 lg:mb-0 mb-12 px-4">
              <div className="px-6">
                <img
                  alt="..."
                  src="https://media-exp1.licdn.com/dms/image/C5603AQEdjoFKrvfxfQ/profile-displayphoto-shrink_400_400/0/1594909939602?e=1626912000&v=beta&t=FoWBSxD1GQrP7zK5KbY-UcUEVCgwDWLbtAvxHOydF5E"
                  className="shadow-lg rounded-full mx-auto max-w-120-px"
                />

                <div className="pt-6 text-center">
                  <h5 className="text-xl font-bold">Kalyani Lanjewar</h5>
                  <p style={{textAlign:"justify"}} className="mt-1 text-sm text-blueGray-400 uppercase font-semibold">
                    Instructor
                  </p>
                  <div className="mt-6">
                    <Link to="/kalyani">
                      <button
                        className="bg-lightBlue-500 text-white active:bg-lightBlue-600 font-bold  text-sm px-6 py-3 rounded-full shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                        type="button"
                      >
                        Know More
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-6/12 lg:w-4/12 lg:mb-0 mb-12 px-4">
              <div className="px-6">
                <img
                  alt="..."
                  src="https://media-exp1.licdn.com/dms/image/C5603AQH2XECl0MO_tw/profile-displayphoto-shrink_400_400/0/1616208579473?e=1626912000&v=beta&t=4Uo7WpaR8mcOSxUsNfigY5GIUC7NjZoMfEUoVE7Hu58"
                  className="shadow-lg rounded-full mx-auto max-w-120-px"
                />
                <div className="pt-6 text-center">
                  <h5 className="text-xl font-bold">Ritesh Jangir</h5>
                  <p style={{textAlign:"justify"}} className="mt-1 text-sm text-blueGray-400 uppercase font-semibold">
                    Instructor
                  </p>
                  <div className="mt-6">
                    <Link to="/ritesh">
                      <button
                        className="bg-lightBlue-500 text-white active:bg-lightBlue-600 font-bold  text-sm px-6 py-3 rounded-full shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                        type="button"
                      >
                        Know More
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-6/12 lg:w-4/12 lg:mb-0 mb-12 px-4">
              <div className="px-6">
                <img
                  alt="..."
                  src="https://media-exp1.licdn.com/dms/image/C4E03AQEa-u8c3Qi1tQ/profile-displayphoto-shrink_400_400/0/1615730011709?e=1626912000&v=beta&t=w0QvpuL8QHaWglFgEcAtZiNLG6HoE7ARWZL9dQolmEI"
                  className="shadow-lg rounded-full mx-auto max-w-120-px"
                />
                <div className="pt-6 text-center">
                  <h5 className="text-xl font-bold">Suraj Shende</h5>
                  <p style={{textAlign:"justify"}} className="mt-1 text-sm text-blueGray-400 uppercase font-semibold">
                    Instructor
                  </p>
                  <div className="mt-6">
                    <Link to="/suraj">
                      <button
                        className="bg-lightBlue-500 text-white active:bg-lightBlue-600 font-bold  text-sm px-6 py-3 rounded-full shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                        type="button"
                      >
                        Know More
                      </button>
                    </Link>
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
