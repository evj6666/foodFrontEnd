import React from "react";
import { assets } from "../../../Assets/assets";

import {
  AppSection,
  AppTitle,
  StoreButtons,
  StoreImage,
} from "./Layout.Styled";

const AppDownload = () => {
  return (
    <AppSection>
      <AppTitle>
        For Better Experience Download <br />
        Tomato App
      </AppTitle>

      <StoreButtons>
        <StoreImage
          src={assets.play_store}
          alt="Google Play"
        />
        <StoreImage
          src={assets.app_store}
          alt="App Store"
        />
      </StoreButtons>
    </AppSection>
  );
};

export default AppDownload;