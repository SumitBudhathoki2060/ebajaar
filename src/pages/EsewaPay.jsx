import { useEffect, useState, useRef } from "react";
import CryptoJS from "crypto-js";
import { v4 as uuidv4 } from "uuid";

const EsewaPay = () => {
  const SECRET_KEY = "8gBm/:&EnhH.1/q"; // demo only
  const formRef = useRef(null);

  const [formData, setFormData] = useState(null);

  const generateSignature = (
    total_amount,
    transaction_uuid,
    product_code,
    secret
  ) => {
    const hashString = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
    const hash = CryptoJS.HmacSHA256(hashString, secret);
    return CryptoJS.enc.Base64.stringify(hash);
  };

  useEffect(() => {
    const orderItems = JSON.parse(localStorage.getItem("orderItems")) || [];

    let totalAmount = 0;
    orderItems.forEach((item) => {
      totalAmount += item.price * item.qty;
    });

    const transaction_uuid = uuidv4();
    const product_code = "EPAYTEST";

    const signature = generateSignature(
      totalAmount,
      transaction_uuid,
      product_code,
      SECRET_KEY
    );

    setFormData({
      amount: totalAmount,
      tax_amount: 0,
      total_amount: totalAmount,
      transaction_uuid,
      product_service_charge: 0,
      product_delivery_charge: 0,
      product_code,
      success_url: "http://localhost:5173/payment-success",
      failure_url: "http://localhost:5173/payment-failed",
      signed_field_names: "total_amount,transaction_uuid,product_code",
      signature,
    });
  }, []);

  // 🔥 AUTO SUBMIT FORM
  useEffect(() => {
    if (formData && formRef.current) {
      formRef.current.submit();
    }
  }, [formData]);

  if (!formData) return <p>Preparing payment...</p>;

  return (
    <form
      ref={formRef}
      method="POST"
      action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
    >
      <input type="hidden" name="amount" value={formData.amount} />
      <input type="hidden" name="tax_amount" value={formData.tax_amount} />
      <input type="hidden" name="total_amount" value={formData.total_amount} />
      <input type="hidden" name="transaction_uuid" value={formData.transaction_uuid} />
      <input type="hidden" name="product_service_charge" value={formData.product_service_charge} />
      <input type="hidden" name="product_delivery_charge" value={formData.product_delivery_charge} />
      <input type="hidden" name="product_code" value={formData.product_code} />
      <input type="hidden" name="success_url" value={formData.success_url} />
      <input type="hidden" name="failure_url" value={formData.failure_url} />
      <input type="hidden" name="signed_field_names" value={formData.signed_field_names} />
      <input type="hidden" name="signature" value={formData.signature} />
    </form>
  );
};

export default EsewaPay;
