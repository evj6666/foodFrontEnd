import { useState } from "react";
import { useForm } from "react-hook-form";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import {
  AddItemContainer,
  UploadWrapper,
  UploadLabel,
  UploadBox,
  UploadImage,
  HiddenInput,
  FormRow,
  CategoryPriceWrapper,
  SelectWrapper,
  CategorySelect,
  SubmitButton,
} from "./Admin.Styled";

import FormInput from "../../../Common/FormInput";
import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";

const AddItem = () => {
  const {
    control,
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm();
  const [image, setImage] = useState(null);

  const addFoodApi = useApi();

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("category", data.category);
    formData.append("image", image);

    const response = await addFoodApi.request({
      url: API_PATHS.FOOD.ADD_FOOD,
      method: "POST",
      body: formData,
      successMessage: "Food added successfully",
      errorMessage: "Unable to add food",
    });

    if (response?.success) {
      reset();
      setImage(null);
    }
  };

  return (
    <AddItemContainer>
      <form onSubmit={handleSubmit(onSubmit)}>
        <UploadWrapper>
          <UploadLabel>Upload Image</UploadLabel>

          <UploadBox>
            <label htmlFor="image">
              {image ? (
                <UploadImage src={URL.createObjectURL(image)} alt="Upload" />
              ) : (
                <CloudUploadIcon
                  sx={{
                    fontSize: 80,
                    color: "#999",
                    cursor: "pointer",
                  }}
                />
              )}
            </label>

            <HiddenInput
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </UploadBox>
        </UploadWrapper>

        <FormRow>
          <UploadLabel>Product Name</UploadLabel>

          <FormInput
            control={control}
            name="name"
            placeholder="Type here"
            inputSize="xsmall"
            rules={{
              required: "Product name is required",
            }}
          />
        </FormRow>

        <FormRow>
          <UploadLabel>Product Description</UploadLabel>

          <FormInput
            control={control}
            name="description"
            placeholder="Write content here"
            multiline
            rows={5}
            rules={{
              required: "Description is required",
            }}
          />
        </FormRow>

        <CategoryPriceWrapper>
          <SelectWrapper>
            <UploadLabel>Product Category</UploadLabel>

            <CategorySelect
              {...register("category", {
                required: "Category is required",
              })}
            >
              <option value="">Select</option>
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </CategorySelect>

            {errors.category && (
              <p
                style={{
                  color: "red",
                  fontSize: "12px",
                  marginTop: "4px",
                  marginLeft: "10px",
                }}
              >
                {errors.category.message}
              </p>
            )}
          </SelectWrapper>

          <SelectWrapper>
            <UploadLabel>Product Price</UploadLabel>

            <FormInput
              control={control}
              name="price"
              placeholder="$20"
              inputSize="xsmall"
              rules={{
                required: "Price is required",
              }}
            />
          </SelectWrapper>
        </CategoryPriceWrapper>

        <SubmitButton type="submit" variant="contained" size="small">
          ADD
        </SubmitButton>
      </form>
    </AddItemContainer>
  );
};

export default AddItem;
