// Public copy approved in the InnMetric one-page overview, 15 November 2026.
// Keep these words together; editorial notes from the source are not site copy.
export const OVERVIEW = {
  headline: "More bookings. Lower selling costs.",
  intro: "We find and fix where hotels lose bookings and margin.",
  method: "Hotel specialists + AI checks. Hotel-approved fixes. Measured results.",
  hotelLabel: "B2B / Hotel services",
  hotelBody: "Hotels pay for fixes and monitoring subscriptions.",
  tourismLabel: "B2G / Proposed tourism programme",
  fundNote: "InnMetric would set aside 10% of every fee it receives from a participating hotel for approved local supplier work. Nothing accrues during each hotel's free 45 days. Hotels pay nothing extra and the Department contributes nothing.",
  fundTerms: "The Department would hold the fund in a separate account. InnMetric would transfer the balance once the account opens, then each quarter.",
  paidService: "Each hotel's first 45 days are free. After that a hotel pays only if it signs a separate acceptance: a monthly fee by hotel size plus 10% of verified, market-adjusted revenue gain.",
  question: "Could a fund pay for hotel repairs?",
  steps: [
    { title: "10% of InnMetric's fees", detail: "Set aside from every fee a participating hotel pays" },
    { title: "Department-held fund", detail: "Kept in a separate Department account" },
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
