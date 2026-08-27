# Easypaisa Backend Integration

The attached Easypaisa guide describes Mobile Account payments as REST API transactions plus IPN. The frontend now calls:

- `POST /api/easypaisa/create-payment`
- `GET /api/payments/check`

## Required Environment Variables

```env
EASYPAISA_ENV=production
EASYPAISA_STORE_ID=your_store_id
EASYPAISA_ACCOUNT_NUM=your_ewp_account_number
EASYPAISA_USERNAME=your_partner_username
EASYPAISA_PASSWORD=your_partner_password
```

Use `EASYPAISA_ENV=sandbox` while testing.

## Easypaisa URLs

```js
const EASYPAISA_URLS = {
  sandbox: {
    initiateMa: "https://easypaystg.easypaisa.com.pk/easypay-service/rest/v4/initiate-ma-transaction",
    inquire: "https://easypaystg.easypaisa.com.pk/easypay-service/rest/v4/inquire-transaction",
  },
  production: {
    initiateMa: "https://easypay.easypaisa.com.pk/easypay-service/rest/v4/initiate-ma-transaction",
    inquire: "https://easypay.easypaisa.com.pk/easypay-service/rest/v4/inquire-transaction",
  },
};
```

## Create Payment Route

```js
router.post("/easypaisa/create-payment", auth, async (req, res) => {
  const { mobileAccountNo, amount } = req.body;

  if (!/^03\d{9}$/.test(String(mobileAccountNo || ""))) {
    return res.status(400).json({ success: false, message: "Invalid Easypaisa mobile number" });
  }

  const orderId = `EP-${Date.now()}-${req.user._id.toString().slice(-6)}`;
  const transactionAmount = Number(amount || 299).toFixed(2);
  const env = process.env.EASYPAISA_ENV === "sandbox" ? "sandbox" : "production";

  const response = await fetch(EASYPAISA_URLS[env].initiateMa, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Credentials: Buffer.from(`${process.env.EASYPAISA_USERNAME}:${process.env.EASYPAISA_PASSWORD}`).toString("base64"),
    },
    body: JSON.stringify({
      orderId,
      storeId: process.env.EASYPAISA_STORE_ID,
      transactionAmount,
      transactionType: "MA",
      mobileAccountNo,
      emailAddress: req.user.email,
    }),
  });

  const data = await response.json();

  await Payment.create({
    user: req.user._id,
    method: "easypaisa",
    amount: transactionAmount,
    currency: "PKR",
    transactionId: data.transactionId || orderId,
    orderId,
    status: data.responseCode === "0000" ? "pending" : "failed",
    gatewayResponse: data,
  });

  if (data.responseCode !== "0000") {
    return res.status(400).json({
      success: false,
      message: data.responseDesc || "Easypaisa payment initiation failed",
      easypaisa: data,
    });
  }

  res.json({ success: true, orderId, easypaisa: data });
});
```

## IPN Listener

Configure the merchant portal IPN Handler URL to:

```text
https://your-backend-domain.com/api/easypaisa/ipn
```

The guide says Easypaisa calls this URL with a GET query parameter named `url`. Fetch that URL, find the `orderId` / order reference and `transactionStatus`, then unlock the user when status is `PAID`.

```js
router.get("/easypaisa/ipn", async (req, res) => {
  const statusUrl = req.query.url || req.query.URL;
  if (!statusUrl) return res.status(400).send("Missing Easypaisa status URL");

  const response = await fetch(statusUrl);
  const data = await response.json();

  const orderId = data.orderId || data.orderRefNumber || data.orderRefNum;
  const isPaid = data.transactionStatus === "PAID" || data.responseCode === "0000";

  const payment = await Payment.findOne({ orderId });
  if (!payment) return res.status(404).send("Payment not found");

  payment.gatewayResponse = data;
  payment.status = isPaid ? "approved" : String(data.transactionStatus || "pending").toLowerCase();
  await payment.save();

  if (isPaid) {
    const accessUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await User.findByIdAndUpdate(payment.user, {
      isPaid: true,
      canAccessPremium: true,
      accessUntil,
    });
  }

  res.send("OK");
});
```

## Testing Checklist

1. Set `EASYPAISA_ENV=sandbox` and sandbox credentials.
2. Configure IPN attributes in the Easypaisa merchant portal, including `orderId`, `transactionStatus`, `responseCode`, and `transactionAmount`.
3. Start payment from the frontend with a valid `03XXXXXXXXX` Easypaisa mobile account number.
4. Approve/pay the sandbox transaction.
5. Confirm `GET /api/payments/check` returns `isPaid: true` or `canAccessPremium: true`.
