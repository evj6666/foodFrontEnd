import React from "react";
import {
  Wrapper,
  TotalsBox,
  Title,
  Row,
  TotalRow,
  CheckoutButton,
  PromoBox,
  PromoText,
  PromoInputWrapper,
  PromoInput,
  PromoButton,
} from "./Customer.Styled";
import { useNavigate } from "react-router-dom";

const CartSummary = ({ rows = [] }) => {
  const navigate = useNavigate();
  const subtotal = rows.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const deliveryFee = 2;
  const total = subtotal + deliveryFee;

  return (
    <Wrapper>
      {/* LEFT SIDE */}
      <TotalsBox>
        <Title>Cart Totals</Title>

        <Row>
          <span>Subtotal</span>
          <span>${subtotal}</span>
        </Row>

        <Row>
          <span>Delivery Fee</span>
          <span>${deliveryFee}</span>
        </Row>

        <TotalRow>
          <span>Total</span>
          <span>${total}</span>
        </TotalRow>

        <CheckoutButton fullWidth onClick={() => navigate("/customer/checkout")}>
          PROCEED TO CHECKOUT
        </CheckoutButton>
      </TotalsBox>

      {/* RIGHT SIDE */}
      <PromoBox>
        <PromoText>
          If you have a promo code, Enter it here
        </PromoText>

        <PromoInputWrapper>
          <PromoInput placeholder="promo code" size="small" />
          <PromoButton>Submit</PromoButton>
        </PromoInputWrapper>
      </PromoBox>
    </Wrapper>
  );
};

export default CartSummary;