const test = require("node:test");
const assert = require("node:assert/strict");

const {
  acquireInitiationLease,
  classifyProviderError,
  inspectInquiry,
  paymentBelongsToUser,
  releaseInitiationLease,
  safeInquiryRecord,
  transitionableStatuses,
} = require("../src/utils/easypaisaSafety.cjs");

const payment = {
  _id: "payment-1",
  userId: "user-1",
  method: "easypaisa",
  providerOrderId: "order-1",
  amount: 10,
  currency: "PKR",
};

function inquiry(overrides = {}) {
  return {
    ok: true,
    status: 200,
    responseBody: {
      orderId: "order-1",
      storeId: "store-1",
      accountNum: "account-1",
      responseCode: "0000",
      transactionStatus: "PENDING",
      transactionAmount: 10,
      paymentMode: "MA",
      ...overrides,
    },
  };
}

function makeCollection() {
  const documents = new Map();
  return {
    documents,
    async updateOne(filter, update) {
      const doc = documents.get(String(filter._id)) || { _id: filter._id };
      if (update.$unset) {
        if (doc.easypaisaInitiationLockId !== filter.easypaisaInitiationLockId) {
          return { matchedCount: 0, modifiedCount: 0 };
        }
        for (const key of Object.keys(update.$unset)) delete doc[key];
        documents.set(String(filter._id), doc);
        return { matchedCount: 1, modifiedCount: 1 };
      }
      const currentLease = doc.easypaisaInitiationLockUntil;
      const canAcquire = currentLease === undefined || currentLease === null || currentLease <= new Date();
      if (!canAcquire) return { matchedCount: 0, modifiedCount: 0 };

      if (update.$set) Object.assign(doc, update.$set);
      documents.set(String(filter._id), doc);
      return { matchedCount: 1, modifiedCount: 1 };
    },
  };
}

test("reuses a provider-confirmed pending order without treating it as failure", () => {
  assert.equal(inspectInquiry(inquiry(), payment, "store-1", "account-1"), "pending");
});

test("accepts only a paid inquiry matching the local order, merchant, mode, and amount", () => {
  assert.equal(
    inspectInquiry(inquiry({ transactionStatus: "PAID" }), payment, "store-1", "account-1"),
    "paid"
  );
  assert.equal(
    inspectInquiry(inquiry({ transactionAmount: 9.99, transactionStatus: "PAID" }), payment, "store-1", "account-1"),
    "unknown"
  );
  assert.equal(
    inspectInquiry(inquiry({ orderId: "other-order", transactionStatus: "PAID" }), payment, "store-1", "account-1"),
    "unknown"
  );
  assert.equal(
    inspectInquiry(inquiry({ storeId: "other-store", transactionStatus: "PAID" }), payment, "store-1", "account-1"),
    "unknown"
  );
  assert.equal(
    inspectInquiry(inquiry({ accountNum: "other-account", transactionStatus: "PAID" }), payment, "store-1", "account-1"),
    "unknown"
  );
});

test("marks only a verified provider expiry as terminal", () => {
  assert.equal(
    inspectInquiry(inquiry({ transactionStatus: "EXPIRED" }), payment, "store-1", "account-1"),
    "failed"
  );
  assert.equal(
    inspectInquiry({ ok: false, responseBody: { transactionStatus: "EXPIRED" } }, payment, "store-1", "account-1"),
    "unknown"
  );
});

test("atomic per-user lease allows only one simultaneous initiator", async () => {
  const collection = makeCollection();
  const results = await Promise.all([
    acquireInitiationLease(collection, "user-1", "lease-a"),
    acquireInitiationLease(collection, "user-1", "lease-b"),
  ]);
  assert.equal(results.filter(Boolean).length, 1);
});

test("released lease permits a later request to reconcile and continue", async () => {
  const collection = makeCollection();
  assert.equal(await acquireInitiationLease(collection, "user-1", "lease-a"), true);
  assert.equal(await acquireInitiationLease(collection, "user-1", "lease-b"), false);
  await releaseInitiationLease(collection, "user-1", "lease-a");
  assert.equal(await acquireInitiationLease(collection, "user-1", "lease-b"), true);
});

test("payment ownership is matched against the stored payment owner", () => {
  assert.equal(paymentBelongsToUser(payment, "user-1"), true);
  assert.equal(paymentBelongsToUser(payment, "attacker-user"), false);
});

test("a paid payment cannot transition back to rejected on a repeated late IPN", () => {
  assert.deepEqual(transitionableStatuses("rejected"), ["pending"]);
  assert.deepEqual(transitionableStatuses("paid"), ["pending", "rejected"]);
  assert.equal(transitionableStatuses("paid").includes("paid"), false);
});

test("provider diagnostics classify network phases without exposing error messages", () => {
  assert.deepEqual(
    classifyProviderError({ cause: { code: "UND_ERR_CONNECT_TIMEOUT" }, message: "contains private URL" }),
    { phase: "connect_timeout", code: "UND_ERR_CONNECT_TIMEOUT" }
  );
  assert.deepEqual(classifyProviderError({ cause: { code: "ENOTFOUND" } }), { phase: "dns", code: "ENOTFOUND" });
  assert.deepEqual(classifyProviderError({ cause: { code: "ERR_TLS_CERT_ALTNAME_INVALID" } }), {
    phase: "tls",
    code: "ERR_TLS_CERT_ALTNAME_INVALID",
  });
  assert.deepEqual(classifyProviderError({ cause: { code: "UND_ERR_HEADERS_TIMEOUT" } }), {
    phase: "http_headers",
    code: "UND_ERR_HEADERS_TIMEOUT",
  });
});

test("persisted provider details are allowlisted", () => {
  assert.deepEqual(
    safeInquiryRecord({
      orderId: "order-1",
      storeId: "store-1",
      accountNum: "secret-account",
      responseCode: "0000",
      transactionStatus: "PAID",
      transactionAmount: 10,
      msisdn: "03000000000",
      paymentToken: "secret-token",
    }),
    {
      orderId: "order-1",
      storeId: "store-1",
      responseCode: "0000",
      transactionStatus: "PAID",
      transactionAmount: 10,
      transactionId: "",
    }
  );
});
