import type { Plan } from "./plan";

/** A made-up call between two made-up companies. The sample plan below is written by hand from it. */
export const SAMPLE_TRANSCRIPT = `Alex (CSM, Orbit Desk): Thanks for making time. Before we talk features, what does a good year look like for you with Orbit Desk?

Dana (Head of Operations, Fernhill Logistics): Honestly, reply times. Our average first reply is around nine hours. We need it under two hours by the end of June.

Alex: What happens if it stays where it is?

Dana: Our largest client has complained twice this quarter. They're worth about $400,000 a year to us, and I don't want a third complaint.

Alex: Understood. And how is the team finding it so far?

Dana: The people who use it like it. But only 14 of our 60 people have logged in this month. The warehouse team hasn't started.

Ravi (IT Manager, Fernhill Logistics): That's partly on us. We can't roll it out wider until single sign-on is live, and that needs a security review. Those usually take about three weeks.

Alex: I can send you our security documents by Friday. Would that get the review moving?

Ravi: Yes, send them to me and I'll open the review the same day.

Dana: One date to keep in mind. October is our peak season. The warehouse team has to be trained before then or it won't happen this year.

Alex: Got it. Who signs off the renewal on your side?

Dana: Our CFO, Marcus. He hasn't seen the product yet. Last week he asked me what we're paying for.

Alex: That's a fair question. Let's make sure he has an answer well before renewal.

Ravi: Later on I'd like to look at the reporting add-on. But only once the basics are working.

Alex: Makes sense. Shall we speak again in two weeks? I'll bring a written plan.

Dana: Two weeks works. Send me something I can show my team.`;

export const SAMPLE_PLAN: Plan = {
  usable: true,
  problem: "",
  customer: "Fernhill Logistics",
  goal: "Cut the average first reply from nine hours to under two hours by the end of June.",
  why: "Their largest client, worth about $400,000 a year, has complained twice this quarter.",
  outcomes: [
    {
      title: "Faster first replies",
      baseline: "About 9 hours",
      target: "Under 2 hours",
      due: "End of June",
      source: "call",
      quote: "We need it under two hours by the end of June.",
    },
    {
      title: "The whole team using Orbit Desk",
      baseline: "14 of 60 people",
      target: "Not agreed yet",
      due: "No date yet",
      source: "call",
      quote: "only 14 of our 60 people have logged in this month",
    },
    {
      title: "Warehouse team trained",
      baseline: "Not started",
      target: "Everyone trained",
      due: "Before October",
      source: "call",
      quote: "The warehouse team has to be trained before then or it won't happen this year.",
    },
  ],
  actions: [
    {
      task: "Send the security documents to Ravi",
      owner: "Alex",
      due: "Friday",
      source: "call",
      quote: "I can send you our security documents by Friday.",
    },
    {
      task: "Open the security review for single sign-on",
      owner: "Ravi",
      due: "Same day the documents arrive",
      source: "call",
      quote: "send them to me and I'll open the review the same day",
    },
    {
      task: "Send Dana a written plan to share with the team",
      owner: "Alex",
      due: "Before the next call, in two weeks",
      source: "call",
      quote: "Send me something I can show my team.",
    },
    {
      task: "Book 20 minutes with Marcus to show reply times before and after",
      owner: "Alex, with Dana",
      due: "No date yet",
      source: "suggested",
      quote: "",
    },
    {
      task: "Pick warehouse training dates that finish by mid September",
      owner: "Dana",
      due: "No date yet",
      source: "suggested",
      quote: "",
    },
  ],
  people: [
    { name: "Dana", role: "Head of Operations", stance: "champion", note: "Wants faster replies and no third complaint from the largest client." },
    { name: "Ravi", role: "IT Manager", stance: "supportive", note: "Needs the security review done first. Interested in reporting later." },
    { name: "Marcus", role: "CFO, signs the renewal", stance: "not met yet", note: "Has asked what the company is paying for." },
  ],
  risks: [
    {
      title: "The person who signs the renewal has not seen the product",
      level: "high",
      detail: "Marcus is already asking what the money buys, and nobody has shown him a result.",
      next: "Get Marcus on a short call as soon as reply times start to fall.",
      quote: "He hasn't seen the product yet. Last week he asked me what we're paying for.",
    },
    {
      title: "Rollout is stuck behind the security review",
      level: "medium",
      detail: "46 people cannot start until single sign-on is live, and the review takes about three weeks.",
      next: "Send the documents by Friday and ask Ravi for a target finish date.",
      quote: "We can't roll it out wider until single sign-on is live",
    },
    {
      title: "Training could slip into peak season",
      level: "medium",
      detail: "If the review runs late, warehouse training lands in October, when it will not happen.",
      next: "Agree a last safe start date for training now.",
      quote: "October is our peak season.",
    },
  ],
  questions: [
    { ask: "When is the renewal date, and when does Marcus start looking at it?", why: "Renewal date was never said" },
    { ask: "What would Marcus need to see to call this money well spent?", why: "No success measure from the CFO" },
    { ask: "How many of the 60 people need to be active for this to work, and by when?", why: "No target for adoption" },
    { ask: "Which questions take up most of the nine hours today?", why: "Shows where to start" },
    { ask: "What has to be true for you to say the basics are working?", why: "Opens the reporting add-on" },
  ],
  email: {
    subject: "Our plan to get replies under two hours",
    body: `Hi Dana and Ravi,

Thanks for today. Here is what I took away.

The goal: average first reply down from nine hours to under two by the end of June, so your largest client has no reason to complain again.

What happens next:
- I send Ravi our security documents by Friday.
- Ravi opens the security review the same day, so single sign-on can go live.
- We train the warehouse team before October.

Two things I'd like to settle on our next call: how many of the 60 people should be active and by when, and a short session with Marcus so he can see what you're getting.

Did I miss anything? If not, let's speak again in two weeks.

Alex`,
  },
};
