import React from "react";
import Navbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";

export default function ContactUs() {
  return (
    <>
      <Navbar transparent />
      <section className="pt-20 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center text-center">
            <div className="w-full lg:w-12/12 px-4">
              <h2 className="text-4xl font-semibold mt-6">Contect Us</h2>
              <p className="text-lg leading-relaxed m-4 text-blueGray-500">
                This Is The Place Where You Can Find Us Writing Code
              </p>
            </div>

            {/* <div className="w-full md:w-12/12 lg:w-12/12 lg:mb-0 mb-12 px-1">
              <div className="px-12 mb-5">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d232.59401656700658!2d79.1208463!3d21.1323213!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c72f6cfd177b%3A0x89fad83f168449e1!2sRoad%20To%20Code!5e0!3m2!1sen!2sin!4v1625574834151!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={({ border: 0 }, { borderRadius: 5 + "px" })}
                  allowfullscreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div> */}
            
            <div className="w-full md:w-6/12 lg:w-4/12 lg:mb-0 mb-12 px-4">
              <div className="px-6">
                <div className="pt-6 text-center">
                  <h5 className="text-xl font-bold">Address</h5>
                  <p className="mt-1 text-sm text-blueGray-400  font-semibold">
                    <p>Road To Code</p>
                    {/* <address>1288/567, New Nandanvan Colony,<br/> Nandanvan, Nagpur, Maharashtra <br/> 440024</address> */}
                    <address>Mandhal, Bhandara,<br/> Maharashtra, India 441803</address>
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-6/12 lg:w-4/12 lg:mb-0 mb-12 px-4">
              <div className="px-6">
                <div className="pt-6 text-center">
                  <h5 className="text-xl font-bold">Email</h5>
                  <p className="mt-1 text-sm text-blueGray-400  font-semibold">
                    team@roadtocode.org
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-6/12 lg:w-4/12 lg:mb-0 mb-12 px-4">
              <div className="px-6">
                <div className="pt-6 text-center">
                  <h5 className="text-xl font-bold">Mobile</h5>
                  <p className="mt-1 text-sm text-blueGray-400  font-semibold">
                    +91 88058 03087<br/>
                    +91 72495 28935<br/>
                    +91 75881 23306
                  </p>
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
