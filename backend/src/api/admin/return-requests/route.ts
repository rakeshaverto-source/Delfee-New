import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"

import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

import { RETURN_REQUEST_MODULE } from "../../../modules/return_request"

/**
 * GET /admin/return-requests — list all return requests (optionally filtered).
 */
export async function GET(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  const returnModule: any = req.scope.resolve(RETURN_REQUEST_MODULE)
  const status = req.query.status as string | undefined

  const filters: any = {}
  if (status) filters.status = status

  const requests = await returnModule.listReturnRequests(filters, {
    relations: ["items"],
  })
  requests.sort(
    (a: any, b: any) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  // Attach the order number and customer email so the admin Returns page can
  // show "#12 · name@example.com" instead of a raw order id.
  const orderIds = [...new Set(requests.map((r: any) => r.order_id).filter(Boolean))]
  if (orderIds.length) {
    const query: any = req.scope.resolve(ContainerRegistrationKeys.QUERY)
    const { data: orders } = await query.graph({
      entity: "order",
      filters: { id: orderIds },
      fields: ["id", "display_id", "email"],
    })
    const byId = new Map((orders as any[]).map((o) => [o.id, o]))
    for (const r of requests as any[]) {
      const o: any = byId.get(r.order_id)
      r.order_display_id = o?.display_id ?? null
      r.order_email = o?.email ?? null
    }
  }

  return res.json({ return_requests: requests, count: requests.length })
}
