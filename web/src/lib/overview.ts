// Public copy approved in the InnMetric one-page overview, 15 November 2026.
// Keep these words together; editorial notes from the source are not site copy.
export const OVERVIEW = {
  headline: "More bookings. Lower selling costs.",
  intro: "We find and fix where hotels lose bookings and margin.",
  method: "Hotel specialists + AI checks. Hotel-approved fixes. Measured results.",
  hotelLabel: "B2B / Hotel services",
  hotelBody: "Hotels pay for fixes and monitoring subscriptions.",
  tourismLabel: "B2G / Proposed tourism programme",
  fundNote: "The voluntary pilot collects no funds. In a separately approved phase, InnMetric could contribute a share of its own cleared service and performance fee receipts to approved local supplier work. Hotels pay nothing extra and the Department contributes nothing.",
  fundTerms: "Fund holder (the Department or a neutral custodian), contribution share and timing: TBD (InnMetric finance and Department finance and legal).",
  paidService: "After the free pilot and evidence review, recurring billing requires the hotel's separate signed acceptance. Any later performance agreement uses separate fee lines for independently verified cost savings and attributable revenue gain, without double counting. Monthly price, rates and AED cap: TBD (InnMetric commercial lead).",
  question: "Could a fund pay for hotel repairs?",
  steps: [
    { title: "Cleared InnMetric receipts", detail: "An agreed share could fund local work after separate approval" },
    { title: "Approved fund holder", detail: "The Department or a neutral custodian" },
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
