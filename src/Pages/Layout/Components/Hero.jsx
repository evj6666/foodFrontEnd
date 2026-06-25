import {
  HeroContainer,
  HeroContent,
  HeroTitle,
  HeroDescription,
  HeroButton,
  MotionHeroContainer,
  MotionHeroContent,
} from "./Layout.Styled";

import {
  HERO_CONTAINER_ANIMATION,
  HERO_CONTENT_ANIMATION,
} from "../../../Constants/MotionConstant";


export default function Hero() {

  return (
    <MotionHeroContainer {...HERO_CONTAINER_ANIMATION}>
      <HeroContainer>
        <MotionHeroContent {...HERO_CONTENT_ANIMATION}>
          <HeroContent>
            <HeroTitle>
              Order your <br /> favourite food here
            </HeroTitle>

            <HeroDescription>
              Choose from a diverse menu featuring a delectable array of dishes
              crafted with the finest ingredients and culinary expertise.
            </HeroDescription>

            <HeroButton variant="contained">
              View Menu
            </HeroButton>
          </HeroContent>
        </MotionHeroContent>
      </HeroContainer>
    </MotionHeroContainer>
  );
}