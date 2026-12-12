import type { ImageMetadata } from 'astro';
import img1 from '@assets/cases/warehouse.webp';
import img2 from '@assets/cases/falling-chart.webp';
import img3 from '@assets/cases/piggy-bank.webp';

export type CaseStudy = {
    title: string;
    image: ImageMetadata;
    background: string[];
    task: string;
    actions: string[];
    results: string[];
};

export const CASES: CaseStudy[] = [
    {
        title: 'Lost inventory',
        image: img1,
        background: [
            'The account balance kept melting away and the cause was hard to find. Together with the seller’s team we audited their bookkeeping and stock across bank accounts, the accounting system, fulfilment costs and marketplace warehouses.',
        ],
        task: 'Find the source of the losses, reconcile the balance and surface the discrepancies affecting the bottom line.',
        actions: [
            'Reconciled every account and bank statement.',
            'Recalculated fulfilment costs and stock levels.',
            'Checked inventory and lost items over the entire life of the account.',
        ],
        results: [
            'Found more than $40,000 worth of stock lost in marketplace warehouses.',
            'Identified the root cause: fulfilment costs were missing from the cost of goods.',
            'Filed a formal claim with the marketplace.',
        ],
    },
    {
        title: 'Unprofitable SKU and runaway ad spend',
        image: img2,
        background: [
            'An ad campaign audit revealed a problem product: advertising was eating all the profit without delivering results.',
        ],
        task: 'Cut ad spend, bring the SKU back into profit and grow orders.',
        actions: [
            'Analysed competitor pricing: the product was priced above the market.',
            'Found inflated bids with cost per click far above category average.',
            'Lowered the price to the competitive level.',
            'Optimised bids and removed unnecessary costs.',
        ],
        results: [
            'The product started ranking and getting impressions.',
            'Orders grew while cost per click went down.',
            'Ad spend dropped and the margin turned positive again.',
        ],
    },
    {
        title: 'Cash gap',
        image: img3,
        background: [
            'Revenue kept coming in, but the seller couldn’t pay suppliers on time or cover running costs: mismatched payment cycles kept pushing the balance below zero.',
        ],
        task: 'Understand cash movement, find the cause of the gap and build a payment schedule that keeps the business stable.',
        actions: [
            'Built a plan-vs-actual cash flow for inflows and outflows.',
            'Pinpointed leaks: prepayments, supplier debt and misaligned payment dates.',
            'Selected products that could speed up revenue and cash turnover.',
            'Deliberately traded some margin for faster inventory turnover.',
            'Created a payment calendar and inflow forecast.',
        ],
        results: [
            'A transparent view of every dollar moving through the business.',
            'Higher inflows created a reserve to close outstanding debts.',
            'The cash gap closed, with payments prioritised.',
            'A liquidity plan for the months ahead.',
        ],
    },
];
