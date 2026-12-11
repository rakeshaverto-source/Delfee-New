import { defineRouteConfig } from "@medusajs/admin-sdk"
import { ArrowUturnLeft } from "@medusajs/icons"
import { Container, Heading, Badge, Text, Button, Select, toast } from "@medusajs/ui"
import { useEffect, useState } from "react"

/**
 * Admin screen for customer return / exchange requests. Wraps the existing
 * /admin/return-requests endpoints (approve, reject, mark-received,
 * create-replacement), which need the returns.write permission.
 */

type Status = "pending" | "approved" | "rejected" | "received" | "completed" | "canceled"

type ReturnRequest = {
  id: string
  order_id: string
  order_display_id: number | null
  order_email: string | null
  type: "refund" | "exchange"
  status: Status
  reason: string
  message: string | null
  rejected_reason: string | null
  refund_amount: number | null
  replacement_order_id: string | null
  currency_code: string
  created_at: string
  items?: { id: string; title: string; quantity: number; reason: string | null }[]
}

const STATUS_COLOR: Record<Status, "orange" | "blue" | "red" | "purple" | "green" | "grey"> = {
  pending: "orange",
  approved: "blue",
  rejected: "red",
  received: "purple",
  completed: "green",
  canceled: "grey",
}

const FILTERS: { value: string; label: string }[] = [
  { value: "pending", label: "Pending (needs action)" },
  { value: "approved", label: "Approved (awaiting parcel)" },
  { value: "received", label: "Received" },
  { value: "completed", label: "Completed" },
  { value: "rejected", label: "Rejected" },
  { value: "all", label: "All" },
]

const money = (amount: number | null, cc: string) =>
  amount == null
    ? "—"
    : `${cc?.toLowerCase() === "inr" ? "₹" : ""}${Number(amount).toLocaleString("en-IN")}`

const ReturnsPage = () => {
  const [rows, setRows] = useState<ReturnRequest[]>([])
  const [filter, setFilter] = useState("pending")
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    setError(null)
    const qs = filter === "all" ? "" : `?status=${filter}`
    fetch(`/admin/return-requests${qs}`, { credentials: "include" })
      .then(async (r) => {
        const body = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(body?.message || `HTTP ${r.status}`)
        setRows(body.return_requests || [])
      })
      .catch((e) => setError(e?.message || "Failed to load return requests"))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [filter])

  const act = async (
    rr: ReturnRequest,
    action: "approve" | "reject" | "mark-received" | "create-replacement",
    confirmText: string,
    body?: Record<string, unknown>
  ) => {
    if (!window.confirm(confirmText)) return
    setBusy(rr.id)
    try {
      const r = await fetch(`/admin/return-requests/${rr.id}/${action}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body || {}),
      })
      const res = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(res?.message || `HTTP ${r.status}`)
      toast.success(
        action === "approve"
          ? "Approved — customer has been emailed."
          : action === "reject"
            ? "Rejected — customer has been emailed."
            : action === "mark-received"
              ? rr.type === "exchange"
                ? "Received and restocked. Now create the replacement order."
                : "Received — refund processed and stock updated."
              : "Replacement order created."
      )
      load()
    } catch (e: any) {
      toast.error(e?.message || "Action failed")
    } finally {
      setBusy(null)
    }
  }

  const reject = (rr: ReturnRequest) => {
    const reason = window.prompt("Reason for rejecting (the customer will see this):", "")
    if (reason === null) return
    act(rr, "reject", "Reject this request? The customer will be emailed.", { reason })
  }

  return (
    <Container className="p-0">
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
          <div>
            <Heading level="h1">Returns</Heading>
            <Text size="small" style={{ color: "#9ca3af" }}>
              Customer return and exchange requests. Approve or reject new ones, then mark the parcel
              received when it arrives — refunds and restocking happen automatically.
            </Text>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ minWidth: 220 }}>
              <Select value={filter} onValueChange={setFilter}>
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  {FILTERS.map((f) => (
                    <Select.Item key={f.value} value={f.value}>
                      {f.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select>
            </div>
            <Button size="small" variant="secondary" onClick={load} disabled={loading}>
              Refresh
            </Button>
          </div>
        </div>

        {error && <Text size="small" style={{ color: "#b91c1c" }}>{error}</Text>}
        {loading && <Text size="small">Loading…</Text>}
        {!loading && !error && rows.length === 0 && (
          <div style={{ padding: 16, borderRadius: 8, background: "rgba(16,185,129,.12)", color: "#10b981", textAlign: "center", fontWeight: 600 }}>
            ✓ No {filter === "all" ? "" : `${filter} `}return requests.
          </div>
        )}

        {rows.map((rr) => (
          <div key={rr.id} style={{ border: "1px solid var(--border-base, #333)", borderRadius: 8, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <Text weight="plus">
                  Order #{rr.order_display_id ?? "?"}
                  {rr.order_email ? ` · ${rr.order_email}` : ""}
                </Text>
                <Badge color={rr.type === "exchange" ? "purple" : "blue"}>
                  {rr.type === "exchange" ? "Exchange" : "Refund"}
                </Badge>
                <Badge color={STATUS_COLOR[rr.status]}>{rr.status}</Badge>
              </div>
              <Text size="small" style={{ color: "#9ca3af" }}>
                {new Date(rr.created_at).toLocaleString("en-IN")}
              </Text>
            </div>

            <Text size="small">
              <strong>Reason:</strong> {rr.reason}
              {rr.message ? ` — “${rr.message}”` : ""}
            </Text>
            {!!rr.items?.length && (
              <Text size="small">
                <strong>Items:</strong>{" "}
                {rr.items.map((i) => `${i.title} ×${i.quantity}`).join(", ")}
              </Text>
            )}
            {rr.type === "refund" && (
              <Text size="small">
                <strong>Refund:</strong> {money(rr.refund_amount, rr.currency_code)}
              </Text>
            )}
            {rr.rejected_reason && (
              <Text size="small"><strong>Rejected because:</strong> {rr.rejected_reason}</Text>
            )}

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
              <Button size="small" variant="secondary" onClick={() => (window.location.href = `/app/orders/${rr.order_id}`)}>
                Open order
              </Button>
              {rr.status === "pending" && (
                <>
                  <Button
                    size="small"
                    disabled={busy === rr.id}
                    onClick={() => act(rr, "approve", "Approve this request? The customer will be emailed to send the parcel back.")}
                  >
                    Approve
                  </Button>
                  <Button size="small" variant="danger" disabled={busy === rr.id} onClick={() => reject(rr)}>
                    Reject
                  </Button>
                </>
              )}
              {rr.status === "approved" && (
                <Button
                  size="small"
                  disabled={busy === rr.id}
                  onClick={() =>
                    act(
                      rr,
                      "mark-received",
                      rr.type === "exchange"
                        ? "Mark the returned parcel as received? Items go back into stock."
                        : "Mark the returned parcel as received? This REFUNDS the customer and puts the items back into stock."
                    )
                  }
                >
                  Mark received
                </Button>
              )}
              {rr.status === "received" && rr.type === "exchange" && !rr.replacement_order_id && (
                <Button
                  size="small"
                  disabled={busy === rr.id}
                  onClick={() => act(rr, "create-replacement", "Create the replacement order (free of charge) for this exchange?")}
                >
                  Create replacement order
                </Button>
              )}
              {rr.replacement_order_id && (
                <Button size="small" variant="secondary" onClick={() => (window.location.href = `/app/orders/${rr.replacement_order_id}`)}>
                  Open replacement order
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Returns",
  icon: ArrowUturnLeft,
})

export default ReturnsPage
