const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");

const ROUTE_PATH = "../src/routes/easypaisaRoutes.js";

function response(body, status = 200) {
  return { ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(body) };
}

function matches(actual, expected) {
  if (expected && typeof expected === "object" && !Array.isArray(expected)) {
    if ("$in" in expected) return expected.$in.includes(actual);
    if ("$ne" in expected) return actual !== expected.$ne;
    if ("$exists" in expected) return expected.$exists ? actual !== undefined : actual === undefined;
    if ("$lte" in expected) return actual != null && actual <= expected.$lte;
  }
  return String(actual) === String(expected);
}

function createFixture() {
  const records = [];
  const users = new Map([["user-1", { _id: "user-1", email: "test@example.invalid", accessCount: 0 }],
    ["user-2", { _id: "user-2", email: "other@example.invalid", accessCount: 0 }]]);
  const locks = new Map();

  const User = {
    collection: {
      async updateOne(filter, update) {
        const id = String(filter._id);
        const current = locks.get(id) || { _id: id };
        if (update.$unset) {
          if (current.easypaisaInitiationLockId !== filter.easypaisaInitiationLockId) {
            return { matchedCount: 0, modifiedCount: 0 };
          }
          delete current.easypaisaInitiationLockId;
          delete current.easypaisaInitiationLockUntil;
          locks.set(id, current);
          return { matchedCount: 1, modifiedCount: 1 };
        }
        const until = current.easypaisaInitiationLockUntil;
        if (until && until > new Date()) return { matchedCount: 0, modifiedCount: 0 };
        Object.assign(current, update.$set);
        locks.set(id, current);
        return { matchedCount: 1, modifiedCount: 1 };
      },
    },
    findById(id) {
      const query = {
        session() { return query; },
        then(resolve, reject) { return Promise.resolve(users.get(String(id)) || null).then(resolve, reject); },
      };
      return query;
    },
  };

  const Payment = {
    records,
    async create(data) {
      const record = {
        ...data,
        _id: `payment-${records.length + 1}`,
        async save() { return this; },
      };
      records.push(record);
      return record;
    },
    findOne(criteria) {
      const query = {
        sort() { return query; },
        session() { return query; },
        then(resolve, reject) {
          const value = records.find((record) => Object.entries(criteria).every(([key, expected]) => matches(record[key], expected))) || null;
          return Promise.resolve(value).then(resolve, reject);
        },
      };
      return query;
    },
    findById(id) {
      const query = {
        session() { return query; },
        then(resolve, reject) {
          return Promise.resolve(records.find((record) => String(record._id) === String(id)) || null).then(resolve, reject);
        },
      };
      return query;
    },
    async updateOne(criteria, update) {
      const record = records.find((item) => Object.entries(criteria).every(([key, expected]) => matches(item[key], expected)));
      if (!record) return { matchedCount: 0, modifiedCount: 0 };
      Object.assign(record, update.$set || {});
      return { matchedCount: 1, modifiedCount: 1 };
    },
  };

  let transactionTail = Promise.resolve();
  const mongoose = {
    Types: { ObjectId: { isValid: () => true } },
    async startSession() {
      return {
        async withTransaction(callback) {
          const previous = transactionTail;
          let release;
          transactionTail = new Promise((resolve) => { release = resolve; });
          await previous;
          try { await callback(); } finally { release(); }
        },
        async endSession() {},
      };
    },
  };

  const routes = new Map();
  const express = {
    Router() {
      return {
        post(path, ...handlers) { routes.set(`POST ${path}`, handlers.at(-1)); },
        get(path, ...handlers) { routes.set(`GET ${path}`, handlers.at(-1)); },
      };
    },
  };
  const originalLoad = Module._load;
  Module._load = function (request, parent, isMain) {
    if (request === "express") return express;
    if (request === "mongoose") return mongoose;
    if (request === "../middleware/auth") return Object.assign(() => {}, { requireAdmin: () => {} });
    if (request === "../models/payment.cjs") return Payment;
    if (request === "../models/User") return User;
    if (request === "../utils/activatePro") return {
      async activateMonthlyPro(user) { user.accessCount += 1; user.accessUntil = "test-access"; },
    };
    return originalLoad.call(this, request, parent, isMain);
  };

  let router;
  try {
    delete require.cache[require.resolve(ROUTE_PATH)];
    router = require(ROUTE_PATH);
  } finally {
    Module._load = originalLoad;
  }

  return { Payment, User, users, routes, router };
}

function makeReq({ userId = "user-1", body = {}, query = {}, method = "POST" } = {}) {
  return {
    user: { _id: userId, id: userId, email: `${userId}@example.invalid` },
    body,
    query,
    method,
    get() { return undefined; },
  };
}

function makeRes() {
  return {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(data) { this.data = data; return this; },
  };
}

async function invoke(handler, req) {
  const res = makeRes();
  await handler(req, res);
  return res;
}

async function withFakeConfig(run) {
  const original = {
    env: process.env.EASYPAISA_ENV,
    store: process.env.EASYPAISA_STORE_ID,
    username: process.env.EASYPAISA_USERNAME,
    password: process.env.EASYPAISA_PASSWORD,
    account: process.env.EASYPAISA_ACCOUNT_NUM,
    amount: process.env.EASYPAISA_PREMIUM_AMOUNT,
  };
  Object.assign(process.env, {
    EASYPAISA_ENV: "sandbox",
    EASYPAISA_STORE_ID: "store-1",
    EASYPAISA_USERNAME: "test-user",
    EASYPAISA_PASSWORD: "test-password",
    EASYPAISA_ACCOUNT_NUM: "account-1",
    EASYPAISA_PREMIUM_AMOUNT: "10",
  });
  try { await run(); } finally {
    for (const [key, value] of Object.entries({
      EASYPAISA_ENV: original.env,
      EASYPAISA_STORE_ID: original.store,
      EASYPAISA_USERNAME: original.username,
      EASYPAISA_PASSWORD: original.password,
      EASYPAISA_ACCOUNT_NUM: original.account,
      EASYPAISA_PREMIUM_AMOUNT: original.amount,
    })) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test("sequential duplicate initiation reuses the same provider-pending order", async () => {
  await withFakeConfig(async () => {
    const fixture = createFixture();
    let initiationCount = 0;
    global.fetch = async (url, options) => {
      if (String(url).endsWith("/initiate-ma-transaction")) {
        initiationCount += 1;
        const requestBody = JSON.parse(options.body);
        return response({ responseCode: "0000", orderId: requestBody.orderId, storeId: "store-1", transactionId: "provider-1" });
      }
      return response({ orderId: fixture.Payment.records[0].providerOrderId, storeId: "store-1", accountNum: "account-1", responseCode: "0000", transactionStatus: "PENDING", transactionAmount: 10, paymentMode: "MA" });
    };
    const handler = fixture.routes.get("POST /create-payment");
    const first = await invoke(handler, makeReq({ body: { mobileAccountNo: "03000000000", amount: 10 } }));
    const second = await invoke(handler, makeReq({ body: { mobileAccountNo: "03000000000", amount: 10 } }));
    assert.equal(first.statusCode, 201);
    assert.equal(second.statusCode, 200);
    assert.equal(second.data.existingOrder, true);
    assert.equal(second.data.orderId, first.data.orderId);
    assert.equal(fixture.Payment.records.length, 1);
    assert.equal(initiationCount, 1);
  });
});

test("simultaneous requests across handlers create one record and one initiation", async () => {
  await withFakeConfig(async () => {
    const fixture = createFixture();
    let initiationCount = 0;
    let releaseInitiation;
    let initiationStarted;
    const started = new Promise((resolve) => { initiationStarted = resolve; });
    const waitForRelease = new Promise((resolve) => { releaseInitiation = resolve; });
    global.fetch = async (url) => {
      if (String(url).endsWith("/initiate-ma-transaction")) {
        initiationCount += 1;
        initiationStarted();
        await waitForRelease;
        return response({ responseCode: "0000", orderId: fixture.Payment.records[0].providerOrderId, storeId: "store-1", transactionId: "provider-1" });
      }
      const orderId = JSON.parse(globalThis.__lastInquiryBody || "{}").orderId || fixture.Payment.records[0].providerOrderId;
      return response({ orderId, storeId: "store-1", accountNum: "account-1", responseCode: "0000", transactionStatus: "PENDING", transactionAmount: 10, paymentMode: "MA" });
    };
    const originalFetch = global.fetch;
    global.fetch = async (url, options) => {
      if (String(url).endsWith("/inquire-transaction")) globalThis.__lastInquiryBody = options.body;
      return originalFetch(url, options);
    };
    const handler = fixture.routes.get("POST /create-payment");
    const firstPromise = invoke(handler, makeReq({ body: { mobileAccountNo: "03000000000", amount: 10 } }));
    await started;
    const second = await invoke(handler, makeReq({ body: { mobileAccountNo: "03000000000", amount: 10 } }));
    releaseInitiation();
    const first = await firstPromise;
    delete globalThis.__lastInquiryBody;
    assert.equal(first.statusCode, 201);
    assert.equal(second.statusCode, 200);
    assert.equal(fixture.Payment.records.length, 1);
    assert.equal(initiationCount, 1);
  });
});

test("uncertain connection timeout remains pending and retry does not initiate again", async () => {
  await withFakeConfig(async () => {
    const fixture = createFixture();
    let initiationCount = 0;
    global.fetch = async (url) => {
      if (String(url).endsWith("/initiate-ma-transaction")) {
        initiationCount += 1;
        const error = new TypeError("fetch failed");
        error.cause = Object.assign(new Error("timeout"), { code: "UND_ERR_CONNECT_TIMEOUT" });
        throw error;
      }
      return response({ responseCode: "0003", responseDesc: "Invalid order", orderId: fixture.Payment.records[0].providerOrderId });
    };
    const handler = fixture.routes.get("POST /create-payment");
    const first = await invoke(handler, makeReq({ body: { mobileAccountNo: "03000000000", amount: 10 } }));
    const retry = await invoke(handler, makeReq({ body: { mobileAccountNo: "03000000000", amount: 10 } }));
    assert.equal(first.data.providerPending, true);
    assert.equal(retry.data.existingOrder, true);
    assert.equal(fixture.Payment.records[0].status, "pending");
    assert.equal(fixture.Payment.records.length, 1);
    assert.equal(initiationCount, 1);
  });
});

test("duplicate successful IPNs reconcile with Easypaisa and activate the stored owner once", async () => {
  await withFakeConfig(async () => {
    const fixture = createFixture();
    const payment = await fixture.Payment.create({ userId: "user-1", amount: 10, currency: "PKR", method: "easypaisa", transactionId: "order-owned", providerOrderId: "order-owned", status: "pending" });
    let inquiryCount = 0;
    global.fetch = async () => {
      inquiryCount += 1;
      return response({ orderId: "order-owned", storeId: "store-1", accountNum: "account-1", responseCode: "0000", transactionStatus: "PAID", transactionAmount: 10, paymentMode: "MA", transactionId: "provider-1" });
    };
    const handler = fixture.routes.get("POST /ipn");
    const req = makeReq({ body: { orderId: "order-owned", userId: "user-2", amount: 999, status: "FAILED" } });
    const responses = await Promise.all([invoke(handler, req), invoke(handler, req)]);
    assert.ok(responses.every((res) => res.statusCode === 200));
    assert.equal(payment.userId, "user-1");
    assert.equal(payment.amount, 10);
    assert.equal(payment.status, "paid");
    assert.equal(fixture.users.get("user-1").accessCount, 1);
    assert.equal(fixture.users.get("user-2").accessCount, 0);
    assert.equal(inquiryCount, 2);
  });
});

test("status inquiry expires a pending order, but wrong-owner checks do not query it", async () => {
  await withFakeConfig(async () => {
    const fixture = createFixture();
    const payment = await fixture.Payment.create({ userId: "user-1", amount: 10, currency: "PKR", method: "easypaisa", transactionId: "order-expired", providerOrderId: "order-expired", status: "pending" });
    let inquiryCount = 0;
    global.fetch = async () => {
      inquiryCount += 1;
      return response({ orderId: "order-expired", storeId: "store-1", accountNum: "account-1", responseCode: "0000", transactionStatus: "EXPIRED", transactionAmount: 10, paymentMode: "MA" });
    };
    await fixture.router.reconcilePendingEasypaisaPayment({ _id: "user-2" });
    assert.equal(inquiryCount, 0);
    assert.equal(await fixture.router.reconcilePendingEasypaisaPayment({ _id: "user-1" }), false);
    assert.equal(payment.status, "rejected");
    assert.equal(fixture.users.get("user-1").accessCount, 0);
    assert.equal(inquiryCount, 1);
  });
});

test("payment status inquiry grants access only after a matching paid result", async () => {
  await withFakeConfig(async () => {
    const fixture = createFixture();
    const payment = await fixture.Payment.create({ userId: "user-1", amount: 10, currency: "PKR", method: "easypaisa", transactionId: "order-paid", providerOrderId: "order-paid", status: "pending" });
    global.fetch = async () => response({ orderId: "order-paid", storeId: "store-1", accountNum: "account-1", responseCode: "0000", transactionStatus: "PAID", transactionAmount: 10, paymentMode: "MA", transactionId: "provider-paid" });
    assert.equal(await fixture.router.reconcilePendingEasypaisaPayment({ _id: "user-1" }), true);
    assert.equal(payment.status, "paid");
    assert.equal(payment.providerTransactionId, "provider-paid");
    assert.equal(fixture.users.get("user-1").accessCount, 1);
  });
});

test("expired orders are rejected before a new user-requested attempt gets a new reference", async () => {
  await withFakeConfig(async () => {
    const fixture = createFixture();
    const expired = await fixture.Payment.create({ userId: "user-1", amount: 10, currency: "PKR", method: "easypaisa", transactionId: "old-order", providerOrderId: "old-order", status: "pending" });
    let initiationOrderId;
    global.fetch = async (url, options) => {
      if (String(url).endsWith("/inquire-transaction")) {
        return response({ orderId: "old-order", storeId: "store-1", accountNum: "account-1", responseCode: "0000", transactionStatus: "EXPIRED", transactionAmount: 10, paymentMode: "MA" });
      }
      const body = JSON.parse(options.body);
      initiationOrderId = body.orderId;
      return response({ orderId: body.orderId, storeId: "store-1", responseCode: "0000", transactionId: "provider-new" });
    };
    const result = await invoke(fixture.routes.get("POST /create-payment"), makeReq({ body: { mobileAccountNo: "03000000000", amount: 10 } }));
    assert.equal(expired.status, "rejected");
    assert.notEqual(initiationOrderId, "old-order");
    assert.equal(result.data.orderId, initiationOrderId);
    assert.equal(result.data.providerPending, undefined);
  });
});
