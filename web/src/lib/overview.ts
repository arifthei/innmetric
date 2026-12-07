// Public copy approved in the InnMetric one-page overview, 15 November 2026.
// Keep these words together; editorial notes from the source are not site copy.
export const OVERVIEW = {
  headline: "More bookings. Lower selling costs.",
  intro: "We find and fix where hotels lose bookings and margin.",
  method: "Hotel specialists + AI checks. Hotel-approved fixes. Measured results.",
  hotelLabel: "B2B / Hotel services",
  hotelBody: "Hotels pay for fixes and monitoring subscriptions.",
  tourismLabel: "B2G / Proposed tourism programme",
  fundNote: "InnMetric would set aside 10% of collected subscription, RevOps-only onboarding and RevOps performance fees for approved local supplier work. Only cleared receipts excluding VAT count, net of credits and refunds. Nothing accrues during the free pilot. Hotels pay nothing extra and the Department contributes nothing.",
  fundTerms: "The proposal calls for the Department to hold the fund in a separate account. Once an authorised account opens, InnMetric would transfer the cleared balance and then transfer allocations quarterly.",
  paidService: "The Department starts one free 45-day programme for all participating hotels. Afterwards, hotels may choose a subscription, revenue optimisation (RevOps), both or neither. Paid services require separate written acceptance. RevOps has an uncapped fee of 10% of eligible additional room revenue from the agreed work, adjusted for market change. RevOps-only has a three-month minimum and a one-off onboarding fee equal to half the monthly subscription for the hotel's room band, credited against later RevOps performance fees. InnMetric takes no fee on verified commission savings.",
  question: "Could a fund pay for hotel repairs?",
  steps: [
    { title: "10% of eligible receipts", detail: "From collected subscription, RevOps-only onboarding and performance fees" },
    { title: "Proposed Department custody", detail: "Held in a separate account if agreed" },
    { title: "Local suppliers", detail: "The Department would approve payments for eligible work after delivery is confirmed" },
  ],
} as const;

export const BOOKING_PROBLEMS = [
  {
    name: "Search",
    problem: "Guests find resellers first.",
    fix: "Improve visibility and direct links.",
    aim: "More guests reach the hotel.",
  },
  {
    name: "Booking",
    problem: "Guests hit booking failures.",
    fix: "Fix availability, connections and checkout.",
    aim: "More bookings completed.",
  },
  {
    name: "Pricing",
    problem: "Other sites undercut the hotel.",
    fix: "Compare equivalent offers. Trace and correct errors.",
    aim: "Fewer pricing errors. Better margin control.",
  },
] as const;
