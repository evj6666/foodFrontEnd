import React from "react";
import { useForm } from "react-hook-form";
import Grid from "@mui/material/Grid";

import {
  CheckoutContainer,
  SectionTitle,
  CartWrapper,
  CartRow,
  CartLabel,
  CartValue,
  DividerLine,
  TotalLabel,
  TotalValue,
  PaymentButton,
} from "./Customer.Styled";
import FormInput from "../../../Common/FormInput";
import { useSelector } from "react-redux";
import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";

const Checkout = () => {
  const rows = useSelector((state) => state.customer.cartItems) || [];
  const placeOrderApi = useApi();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
      phone: "",
    },
  });

  const subtotal = rows.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const deliveryFee = 2;
  const total = subtotal + deliveryFee;
  const onSubmit = async (data) => {
    const payload = {
      items: rows.map((item) => ({
        _id: item.id,
        name: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
      amount: total,
      address: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        street: data.street,
        city: data.city,
        state: data.state,
        country: data.country,
        zipcode: data.zipCode,
        phone: data.phone,
      },
    };

    const response = await placeOrderApi.request({
      url: API_PATHS.ORDER.PLACE_ORDER,
      method: "POST",
      body: payload,
      showToast: false,
    });

    if (response?.success) {
      window.location.assign(response.data.url);
    }
  };

  return (
    <CheckoutContainer>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={8}>
          {/* Left Side */}
          <Grid size={{ xs: 12, md: 7 }}>
            <SectionTitle>Delivery Information</SectionTitle>

            <Grid container spacing={1}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormInput
                  control={control}
                  name="firstName"
                  placeholder="First name"
                  inputSize="xsmall"
                  rules={{
                    required: "First name is required",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormInput
                  control={control}
                  name="lastName"
                  placeholder="Last name"
                  inputSize="xsmall"
                  rules={{
                    required: "Last name is required",
                  }}
                />
              </Grid>

              <Grid size={12}>
                <FormInput
                  control={control}
                  name="email"
                  placeholder="Email address"
                  inputSize="xsmall"
                  rules={{
                    required: "Email is required",
                  }}
                />
              </Grid>

              <Grid size={12}>
                <FormInput
                  control={control}
                  name="street"
                  placeholder="Street"
                  inputSize="xsmall"
                  rules={{
                    required: "Street is required",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormInput
                  control={control}
                  name="city"
                  placeholder="City"
                  inputSize="xsmall"
                  rules={{
                    required: "City is required",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormInput
                  control={control}
                  name="state"
                  placeholder="State"
                  inputSize="xsmall"
                  rules={{
                    required: "State is required",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormInput
                  control={control}
                  name="zipCode"
                  placeholder="Zip code"
                  inputSize="xsmall"
                  rules={{
                    required: "Zip code is required",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormInput
                  control={control}
                  name="country"
                  placeholder="Country"
                  inputSize="xsmall"
                  rules={{
                    required: "Country is required",
                  }}
                />
              </Grid>

              <Grid size={12}>
                <FormInput
                  control={control}
                  name="phone"
                  placeholder="Phone"
                  inputSize="xsmall"
                  rules={{
                    required: "Phone is required",
                  }}
                />
              </Grid>
            </Grid>
          </Grid>

          {/* Right Side */}
          <Grid size={{ xs: 12, md: 5 }}>
            <SectionTitle>Cart Totals</SectionTitle>

            <CartWrapper>
              <CartRow>
                <CartLabel>Subtotal</CartLabel>
                <CartValue>${subtotal.toFixed(2)}</CartValue>
              </CartRow>

              <DividerLine />

              <CartRow>
                <CartLabel>Delivery Fee</CartLabel>
                <CartValue>${deliveryFee.toFixed(2)}</CartValue>
              </CartRow>

              <DividerLine />

              <CartRow>
                <TotalLabel>Total</TotalLabel>
                <TotalValue>${total.toFixed(2)}</TotalValue>
              </CartRow>

              <PaymentButton type="submit" variant="contained">
                PROCEED TO PAYMENT
              </PaymentButton>
            </CartWrapper>
          </Grid>
        </Grid>
      </form>
    </CheckoutContainer>
  );
};

export default Checkout;
