import { Grid } from "@mui/material";
import {
  FoodCard,
  FoodInfo,
  FoodHeader,
} from "../Pages/Layout/Components/Layout.Styled";

import {
  FoodImageSkeleton,
  FoodTitleSkeleton,
  FoodDescSkeleton,
  FoodPriceSkeleton,
} from "./Common.Styled";

const FoodSkeleton = ({ count = 8 }) => {
  return (
    <Grid container spacing={3}>
      {[...Array(count)].map((_, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
          <FoodCard>
            <FoodImageSkeleton variant="rectangular" />

            <FoodInfo>
              <FoodHeader>
                <FoodTitleSkeleton variant="text" />
                <FoodTitleSkeleton variant="text" width={60} />
              </FoodHeader>

              <FoodDescSkeleton variant="text" />
              <FoodDescSkeleton variant="text" width="80%" />

              <FoodPriceSkeleton variant="text" />
            </FoodInfo>
          </FoodCard>
        </Grid>
      ))}
    </Grid>
  );
};

export default FoodSkeleton;