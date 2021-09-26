import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "./assets/styles/index.css";
import "./assets/styles/tailwind.css";
import "./assets/styles/style.css";

import Index from "views/Index";
import AboutUs from "views/pages/AboutUs";
import ContactUs from "views/pages/ContactUs";
import Terms from "views/pages/Terms";
import Privacy from "views/pages/Privacy";
import Refund from "views/pages/Refund";
import Pricing from "views/pages/Pricing";
import GetFeedbacks from "views/admin/GetFeedbacks";

ReactDOM.render(
  <BrowserRouter>
    <Switch>
      <Route path="/" exact component={Index} />
      <Route path="/aboutus" component={AboutUs} />
      <Route path="/contactus" component={ContactUs} />
      <Route path="/refund-policies" component={Refund} />
      <Route path="/privacy-policy" component={Privacy} />
      <Route path="/terms-and-conditions" component={Terms} />
      <Route path="/pricing-policy" component={Pricing} />   

      <Route path="/get/feedbacks" component={GetFeedbacks} />        
      <Redirect from="*" to="/" />
    </Switch>
  </BrowserRouter>,
  document.getElementById("root")
);