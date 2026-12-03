/* ============================================================================
 * הגדרות תשלום ויצירת קשר — ועד פלוס (VaadPlus)
 * ============================================================================ */

window.VAADPLUS_PAYMENT = {
  phoneRaw: "0534139660",
  displayPhone: "053-4139660",
  sellerName: "משה מימרן",
  sellerEmail: "mimran.moche@gmail.com",

  // פרטי העברה בנקאית (מוצגים אוטומטית ללקוח עם כפתור העתקה):
  bankTransfer: {
    beneficiary: "משה מימרן",
    bankName: "בנק לאומי",
    bankCode: "10",
    branch: "766",
    account: "06018622",
  },

  // כתובת שרת ההנפקה האוטומטית (Cloudflare Worker) לתשלום באשראי/PayPal והנפקת רישיון מיידית + נעילת מחשב אחד:
  // לאחר הפעלת `wrangler deploy` הדביקו כאן את הכתובת (למשל: "https://vaadplus-api.yourname.workers.dev"):
  apiBaseUrl: "",

  // קישורי תשלום גיבוי אונליין באשראי / PayPal (פעילים אוטומטית כל עוד apiBaseUrl ריק):
  soloPaymentUrl: "https://www.paypal.com/ncp/payment/G7WML2CBHXUWG",
  proPaymentUrl: "https://www.paypal.com/ncp/payment/LPSDNCTHNXE86",
};
