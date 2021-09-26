import React from "react";
import Navbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
export default function Pricing() {
  return (
    <>
      <Navbar transparent />
      <section className="pt-20 pb-20">
        <div className="container mx-auto px-4">
          <div class="row">
            <div class="col-lg-8 col-md-12">
              <div class="mt-5">
                <p style={{textAlign:"justify"}}>
                  <i>This Pricing Policy was last updated on July 1, 2021.</i>
                </p>
                <h3 className="text-2xl font-semibold mt-6">
                  1. Pricing Policy
                </h3>
                <blockquote class="blockquote">
                  <p style={{textAlign:"justify"}}>
                    At Road To Code, , we have customised pricing according
                    to the services rendered by us. The details are provided to
                    you beforehand according to the effort, efficiency and the
                    output of the service. Typically the range of transactions
                    on our website varies from INR 99 INR to 1000 INR
                  </p>
                </blockquote>
                <h3 className="text-2xl font-semibold mt-6">2. Price Range</h3>
                <p style={{textAlign:"justify"}}>
                  At Road To Code, we have customised pricing according to
                  the services rendered by us. The details are provided to you
                  beforehand according to the effort, efficiency and the output
                  of the service. Typically the range of transactions on our
                  website varies from INR 99 INR to 1000 INR.
                </p>
                <h3 className="text-2xl font-semibold mt-6">
                  3. Schedule of payment
                </h3>
                <p style={{textAlign:"justify"}}>
                  Some of our services can be utilised for fixed durations. In
                  such cases, it is clearly mentioned within the description of
                  these services. The period of usage in these cases vary from 1
                  month to 1 year.
                </p>
                <h3 className="text-2xl font-semibold mt-6">
                  4. Price Matching
                </h3>
                <p style={{textAlign:"justify"}}>
                  At Road To Code, we are committed to offering you the
                  best possible prices. We will be glad to meet our competitor's
                  pricing if you ever find an item that we offer, in the same
                  quality, content and technology, available from a similar
                  retailer. NOTE: These pricing will not be matched for discount
                  coupons offered by other sites. We are unable to match prices
                  from auction and outlet stores or websites, as well as other
                  retailers' discount promotions, shipping offers and gift card
                  offers.
                </p>
                <h3 className="text-2xl font-semibold mt-6">
                  5. Sale Adjustment
                </h3>
                <p style={{textAlign:"justify"}}>
                  If an item you have purchased is reduced in price within two
                  days of your order date, we will happily adjust the sale price
                  for you. Please note that we can only make one sale adjustment
                  per item and special limited time deal on courses originally
                  purchased on sale are excluded. NOTE: These pricing will not
                  be matched for discount coupons offered by other sites.
                </p>
                <h3 className="text-2xl font-semibold mt-6">
                  6. Pricing Errors
                </h3>
                <p style={{textAlign:"justify"}}>
                  We work hard to ensure the accuracy of pricing. Despite our
                  efforts, pricing errors may still occur. If an item's price is
                  higher than the price displayed, we will cancel your order of
                  that item and notify you of the cancellation.
                </p>
                <h3 className="text-2xl font-semibold mt-6">
                  8. Shopping Cart
                </h3>
                <p style={{textAlign:"justify"}}>
                  Items in your Shopping Cart reflect the current price
                  displayed on the item's product details page. Please note:
                  This price may differ from the price displayed when the item
                  was first placed in your Shopping Cart. Our
                  merchandise/service/courses is offered for sale by Road To
                  Code,  for your personal enjoyment/Learning and not for
                  resale. Therefore, we reserve the right to refuse to sell to
                  any person whom we believe may be purchasing for resale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
