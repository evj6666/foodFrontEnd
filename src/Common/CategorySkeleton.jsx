import {
  CategorySkeletonWrapper,
  CategorySkeletonItem,
  CategorySkeletonCircle,
  CategorySkeletonText,
} from "./Common.Styled";

const CategorySkeleton = ({ count = 6 }) => {
  return (
    <CategorySkeletonWrapper>
      {[...Array(count)].map((_, index) => (
        <CategorySkeletonItem key={index}>
          <CategorySkeletonCircle variant="circular" animation="wave" />
          <CategorySkeletonText variant="text" animation="wave" />
        </CategorySkeletonItem>
      ))}
    </CategorySkeletonWrapper>
  );
};

export default CategorySkeleton;