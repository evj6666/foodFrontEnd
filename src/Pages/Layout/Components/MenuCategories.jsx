import {
  Section,
  Title,
  Subtitle,
  CategoriesWrapper,
  CategoryItem,
  CategoryImage,
  CategoryLabel
} from "./Layout.Styled";
import { menu_list } from "../../../Assets/assets";
import CategorySkeleton from "../../../Common/CategorySkeleton";

const MenuCategories = ({ active, setActive, loading }) => {
  
  return (
    <Section>
      <Title>Explore our menu</Title>

      <Subtitle>
        Choose from a diverse menu featuring a delectable array of dishes
              crafted with the finest ingredients and culinary expertise.
      </Subtitle>

      { loading ? (
        <CategorySkeleton />
      ) : (
        <CategoriesWrapper>
          {menu_list.map((item) => (
            <CategoryItem
              key={item.id}
              onClick={() => setActive(item.name)}
            >
              <CategoryImage
                src={item.image}
                alt={item.name}
                active={active === item.name}
              />
              <CategoryLabel active={active === item.name}>
                {item.name}
              </CategoryLabel>
            </CategoryItem>
          ))}
        </CategoriesWrapper>
      )}
    </Section>
  );
};

export default MenuCategories;