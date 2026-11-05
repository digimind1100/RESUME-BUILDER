const TERMINAL_FAILURE_STATUSES = new Set([
  "failed",
  "failure",
  "rejected",
  "cancelled",
  "canceled",
  "expired",
  "blocked",
  "reversed",
]);

function normalized(value) {
  return String(value ?? "").trim().toLowerCase();
}

function equalAmount(left, right) {
  const leftAmount = Number(left);
  const rightAmount = Number(right);
  return Number.isFinite(leftAmount) && Number.isFinite(rightAmount) &&
    Math.round(leftAmount * 100) === Math.round(rightAmount * 100);
}

function inspectInquiry(inquiry, payment, storeId, accountNum) {
  if (!inquiry?.ok || !payment?.providerOrderId) return "unknown";

  const body = inquiry.responseBody;
  if (!body || typeof body !== "object" || Array.isArray(body)) return "unknown";

  if (
    String(body.orderId ?? "") !== String(payment.providerOrderId) ||
    String(body.storeId ?? "") !== String(storeId) ||
    String(body.accountNum ?? "") !== String(accountNum) ||
    String(payment.currency ?? "PKR").toUpperCase() !== "PKR" ||
    (body.paymentMode && String(body.paymentMode).toUpperCase() !== "MA") ||
    String(body.responseCode ?? "") !== "0000" ||
    !equalAmount(body.transactionAmount, payment.amount)
  ) {
    return "unknown";
  }

  const status = normalized(body.transactionStatus);
  if (status === "paid") return "paid";
  if (TERMINAL_FAILURE_STATUSES.has(status)) return "failed";
  if (["pending", "initiated", "processing"].includes(status)) return "pending";
  return "unknown";
}

function safeInquiryRecord(body = {}) {
  return {
    orderId: String(body.orderId ?? ""),
    storeId: String(body.storeId ?? ""),
    responseCode: String(body.responseCode ?? ""),
    transactionStatus: String(body.transactionStatus ?? ""),
    transactionAmount: Number(body.transactionAmount),
    transactionId: String(body.transactionId ?? ""),
  };
}

function paymentBelongsToUser(payment, userId) {
  return Boolean(payment && userId && String(payment.userId) === String(userId));
}

function transitionableStatuses(nextStatus) {
  if (nextStatus === "paid") return ["pending", "rejected"];
  if (nextStatus === "rejected") return ["pending"];
  return [];
}

function classifyProviderError(error) {
  let code = "";
  let current = error;
  while (!code && current) {
    code = current.code || "";
    current = current.cause;
  }

  const value = String(code).toUpperCase();
  if (["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL"].includes(value)) {
    return { phase: "dns", code: value };
  }
  if (value === "UND_ERR_CONNECT_TIMEOUT") {
    return { phase: "connect_timeout", code: value };
  }
  if (["UND_ERR_HEADERS_TIMEOUT", "UND_ERR_BODY_TIMEOUT"].includes(value)) {
    return { phase: value === "UND_ERR_HEADERS_TIMEOUT" ? "http_headers" : "http_body", code: value };
  }
  if (["ECONNREFUSED", "ECONNRESET", "ENETUNREACH", "EHOSTUNREACH"].includes(value)) {
    return { phase: "tcp", code: value };
  }
  if (value === "ETIMEDOUT") return { phase: "network_timeout_unknown", code: value };
  if (/TLS|CERT|SSL|ERR_TLS/i.test(value)) {
    return { phase: "tls", code: value };
  }
  if (value === "ABORT_ERR" || error?.name === "TimeoutError") {
    return { phase: "request_timeout_unknown", code: value || "ABORT_ERR" };
  }
  return { phase: "provider_request", code: value || "UNKNOWN" };
}

async function acquireInitiationLease(usersCollection, userId, leaseId, now = new Date(), leaseMs = 120000) {
  const result = await usersCollection.updateOne(
    {
      _id: userId,
      $or: [
        { easypaisaInitiationLockUntil: { $exists: false } },
        { easypaisaInitiationLockUntil: null },
        { easypaisaInitiationLockUntil: { $lte: now } },
      ],
    },
    {
      $set: {
        easypaisaInitiationLockId: leaseId,
        easypaisaInitiationLockUntil: new Date(now.getTime() + leaseMs),
      },
    }
  );

  return result.modifiedCount === 1 || result.nModified === 1;
}

async function releaseInitiationLease(usersCollection, userId, leaseId) {
  await usersCollection.updateOne(
    { _id: userId, easypaisaInitiationLockId: leaseId },
    {
      $unset: {
        easypaisaInitiationLockId: "",
        easypaisaInitiationLockUntil: "",
      },
    }
  );
}

module.exports = {
  acquireInitiationLease,
  classifyProviderError,
  equalAmount,
  inspectInquiry,
  paymentBelongsToUser,
  releaseInitiationLease,
  safeInquiryRecord,
  transitionableStatuses,
};
