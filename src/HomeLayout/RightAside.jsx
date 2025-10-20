import React from "react";
import SocialLogin from "../Components/HomeLayout/SocialLogin";
import FindUs from "../Components/HomeLayout/FindUs";
import Qzone from "../Components/HomeLayout/Qzone";

const RightAside = () => {
  return (
    <div className="space-y-8">
      <SocialLogin></SocialLogin>
      <FindUs></FindUs>
      <Qzone></Qzone>
    </div>
  );
};

export default RightAside;
