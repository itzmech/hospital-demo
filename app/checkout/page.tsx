import { CheckoutPage } from "@/components/checkout-page"

type SearchParams = Promise<Record<string, string | string[] | undefined>>

function getValue(
  params: Record<string, string | string[] | undefined>,
  key: string,
  fallback: string
) {
  const value = params[key]

  if (typeof value === "string") {
    return value
  }

  if (Array.isArray(value) && value.length > 0) {
    return value[0]
  }

  return fallback
}

export default async function Checkout({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams

  const details = {
    name: getValue(params, "name", "Patient"),
    email: getValue(params, "email", "Not provided"),
    phone: getValue(params, "phone", "Not provided"),
    branch: getValue(params, "branch", "Not selected"),
    doctor: getValue(params, "doctor", "Not assigned"),
    specialization: getValue(params, "specialization", "Not assigned"),
    problem: getValue(params, "problem", "Not provided"),
    notes: getValue(params, "notes", "Not provided"),
    date: getValue(params, "date", "Not selected"),
    time: getValue(params, "time", "Not selected"),
  }

  return <CheckoutPage details={details} />
}
