import React from "react";
import Navbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
export default function Refund() {
  return (
    <>
      <Navbar transparent />
      <section className="pt-20 pb-20">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <div className="mt-5">
                <p style={{textAlign:"justify"}}>
                  <i>This Refund Policy was last updated on July 1, 2021.</i>
                </p>
                <h3 className="text-2xl font-semibold mt-6">1. Refund Policy</h3>
                <blockquote className="blockquote">
                  <p style={{textAlign:"justify"}}>
                    We deal in digital goods and services. Please make sure that
                    you check quality of our free samples and products before
                    buying anything. We are not a market place. We control
                    quality very strictly as everything is designed inhouse.
                  </p>
                </blockquote>
                <h3 className="text-2xl font-semibold mt-6">2. Returns</h3>
                <p style={{textAlign:"justify"}}>
                  Since we deal in online video courses and it's a digital
                  service, we don't offer a refund. We request you to watch our
                  sample free videos, available in almost every course. You can
                  also watch our youtube channel videos to get to know about the
                  quality of our videos. In simple terms, WE DON'T ACCEPT REFUND
                  AT roadtocode.org
                </p>
                <p style={{textAlign:"justify"}}>Digital products once taken are considered as consumed</p>
                <h3 className="text-2xl font-semibold mt-6">3. Refunds (if applicable)</h3>
                <p style={{textAlign:"justify"}}>
                  We don't accept refund request, Late or missing refunds (if
                  applicable) Because of digital goods and services, we don't
                  accept refund requests, please contact us at
                  team@roadtocode.org.
                </p>
                <h3 className="text-2xl font-semibold mt-6">4. Sold Courses (if applicable)</h3>
                <p style={{textAlign:"justify"}}>Unfortunately, sale items cannot be refunded.</p>
                <h3>5. Exchanges (if applicable)</h3>
                <p style={{textAlign:"justify"}}>
                  Since every course is in itself a valuable property, we don't
                  take exchange requests too.
                </p>
                <h3 className="text-2xl font-semibold mt-6">6. Gifts</h3>
                <p style={{textAlign:"justify"}}>
                  As of now, we don't have any feature of gifting a course. We
                  are looking forward to bring this feature in near future
                </p>
                <h3 className="text-2xl font-semibold mt-6">7. Shipping</h3>
                <p style={{textAlign:"justify"}}>
                  On our website, everything is online. We don't provide a CD or
                  DVD.
                </p>
                <h3 className="text-2xl font-semibold mt-6">8. Double Purchase</h3>
                <p style={{textAlign:"justify"}}>
                  In case of double payment, due to any reason, you will get
                  your 100% money back. Usually our system automatically detects
                  such transactions and refunds them. But if due to any reasons
                  mentioned actions are not triggered, please reach us out at
                  team@roadtocode.org
                </p>
                <p style={{textAlign:"justify"}}>We keep our pricing very transparent and honest.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
