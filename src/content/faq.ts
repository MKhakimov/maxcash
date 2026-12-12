export type FaqItem = {
    title: string;
    content: string;
};

const faq: FaqItem[] = [
    {
        title: 'How is maxcash different from other tools?',
        content: `
            <p>
                We don't compete for the title of "the best". We build a product we'd
                want to use ourselves.
            </p>
            <p><strong>What that means for you:</strong></p>
            <ul>
                <li>
                    <strong>Real bookkeeping, not just dashboards</strong> — precise cost
                    of goods and every expense: commissions, ads, storage, inbound fees.
                </li>
                <li>
                    <strong>Personal onboarding</strong> — we double-check every setting
                    and adapt the system to your store.
                </li>
                <li>
                    <strong>Automatic updates</strong> — always fresh data with zero manual work.
                </li>
                <li>
                    <strong>Strong analyst team</strong> — plus fast support that can handle
                    even tricky cases.
                </li>
            </ul>
        `,
    },
    {
        title: 'How long does setup take?',
        content: '<p>1–2 business days once we have all the data. We set things up quickly and stay with you through onboarding.</p>',
    },
    {
        title: 'What do I need to enter manually?',
        content: `
            <p><strong>Only three things:</strong></p>
            <ul>
                <li>Cost of goods per shipment.</li>
                <li>Expenses paid from your card or bank account.</li>
                <li>Test purchases.</li>
            </ul>
            <p>
                Everything else is imported automatically: sales, orders, returns,
                logistics, commissions and more.
            </p>
        `,
    },
    {
        title: 'What does a dedicated analyst do?',
        content: `
            <p>
                An analyst helps you manage money based on numbers, not guesses. It's
                ongoing support, not a one-off consultation.
            </p>
            <ul>
                <li>Audits your seller account and analytics.</li>
                <li>Checks that the operations journal is complete and every expense is recorded.</li>
                <li>Prepares materials for monthly calls: planning, penalty reviews, cost breakdowns.</li>
                <li>Walks you through the balance sheet and helps interpret the numbers.</li>
                <li>Highlights weak spots and suggests ways to increase profit.</li>
            </ul>
        `,
    },
    {
        title: 'How many seller accounts can I connect?',
        content: '<p>As many as you need. All accounts are billed together on a single invoice, with volume discounts applied.</p>',
    },
    {
        title: 'Can you customise the product for me?',
        content: `
            <p>Yes.</p>
            <ul>
                <li>
                    If a feature is useful for everyone, we add it to the roadmap and ship it
                    for free — usually within a quarter.
                </li>
                <li>
                    If it's specific to your business, we can build it as a paid custom project.
                </li>
            </ul>
        `,
    },
    {
        title: 'Do you support multiple currencies?',
        content: '<p>Yes. maxcash converts every transaction automatically and lets you choose the reporting currency, so your numbers stay accurate no matter where you sell.</p>',
    },
];

export default faq;
