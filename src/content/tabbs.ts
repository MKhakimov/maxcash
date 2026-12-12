import type { ImageMetadata } from 'astro';
import dataImportImg from '@assets/features/data-import.webp';
import pnlImg from '@assets/features/pnl.webp';
import weeklyReportImg from '@assets/features/weekly-report.webp';
import cashFlowImg from '@assets/features/cash-flow.webp';
import netWorthImg from '@assets/features/net-worth.webp';
import dailyPulseImg from '@assets/features/daily-pulse.webp';
import skuMarginImg from '@assets/features/sku-margin.webp';
import adAnalyticsImg from '@assets/features/ad-analytics.webp';
import planActualImg from '@assets/features/plan-actual.webp';
import oddChargesImg from '@assets/features/odd-charges.webp';

export type FeatureTab = {
    tab: string;
    header: string;
    content: string;
    image: ImageMetadata;
    imageAlt: string;
};

const tabs: FeatureTab[] = [
    {
        tab: 'Data import',
        header: 'Data import — everything in one place, automatically',
        content: `
            <p>
                Connect your seller accounts once and maxcash pulls in orders, sales,
                returns, fees and payouts through official marketplace APIs.
            </p>
            <ul>
                <li><strong>Supplies and stock</strong> — cost of goods tracked per shipment.</li>
                <li><strong>Operations journal</strong> — bank and card expenses in a single ledger.</li>
                <li><strong>Manual entries</strong> — only for what no API can know.</li>
            </ul>
        `,
        image: dataImportImg,
        imageAlt: 'Laptop showing a revenue page while someone works at a desk',
    },
    {
        tab: 'P&L',
        header: 'P&L — the full picture of profit and expenses',
        content: `
            <p>
                The <strong>P&L</strong> report shows your business as it is: from revenue
                to net profit, including every variable and fixed cost.
            </p>
            <ul>
                <li><strong>Revenue</strong> — at sale price and before marketplace commission.</li>
                <li><strong>Cost of goods</strong> — calculated per shipment, write-offs linked to batches.</li>
                <li><strong>Marketplace costs</strong> — commission, acquiring, logistics, storage, penalties.</li>
                <li><strong>Three key numbers</strong> — gross, operating and net profit.</li>
            </ul>
        `,
        image: pnlImg,
        imageAlt: 'Financial documents and a calculator on a desk',
    },
    {
        tab: 'Weekly report',
        header: 'Weekly report — track momentum week by week',
        content: `
            <p>
                Key metrics broken down by week, Monday to Sunday. Same logic as the P&L,
                with a focus on trends.
            </p>
            <ul>
                <li>Revenue and its dynamics.</li>
                <li>Variable costs and marketplace deductions.</li>
                <li>Gross and net profit.</li>
                <li>Instant alerts on drops in logistics or ad efficiency.</li>
            </ul>
        `,
        image: weeklyReportImg,
        imageAlt: 'Hand-drawn growth chart on paper next to pens and a ruler',
    },
    {
        tab: 'Cash flow',
        header: 'Cash flow — where the money actually goes',
        content: `
            <p>
                The <strong>cash flow</strong> report shows real money movement: what came in,
                what went out and what is left.
            </p>
            <ul>
                <li><strong>Inflows</strong> from marketplaces and other sources.</li>
                <li><strong>Actual expenses</strong>, itemised by category.</li>
                <li><strong>Cash gaps</strong> and how they were covered: loans, credit, own funds.</li>
                <li><strong>Balances</strong> at the start and end of every period.</li>
            </ul>
        `,
        image: cashFlowImg,
        imageAlt: 'Hands counting a stack of dollar bills',
    },
    {
        tab: 'Net worth',
        header: 'Net worth — the real value of your business',
        content: `
            <p>
                See whether your business grows or stalls in money terms, taking assets and
                liabilities into account.
            </p>
            <ul>
                <li>Track <strong>assets</strong>: stock, cash, receivables.</li>
                <li>Subtract <strong>liabilities</strong> to see real equity.</li>
                <li>Compare equity month over month.</li>
                <li>Check that equity growth matches net profit minus dividends.</li>
            </ul>
        `,
        image: netWorthImg,
        imageAlt: 'Person stacking coins into growing piles',
    },
    {
        tab: 'Daily pulse',
        header: 'Daily pulse — the metrics that move your margin',
        content: `
            <p>
                A daily dashboard for the numbers that directly affect gross profit.
            </p>
            <ul>
                <li>Monitor up to <strong>50 SKUs</strong> at once.</li>
                <li>Log <strong>tests and hypotheses</strong> next to the results.</li>
                <li>Orders and sales by day.</li>
                <li>Ad spend and <strong>ACoS</strong>.</li>
            </ul>
        `,
        image: dailyPulseImg,
        imageAlt: 'Monitor showing analytics charts and key metrics',
    },
    {
        tab: 'SKU margin',
        header: 'SKU margin — profit on every single product',
        content: `
            <p>
                See how much you really earn on each SKU and each size variant.
            </p>
            <ul>
                <li>Revenue, orders and buyout rate.</li>
                <li>Ad cost of sales per order and per sale.</li>
                <li>Unit economics: profit per item.</li>
                <li>Stock turnover and projected sell-out date.</li>
            </ul>
        `,
        image: skuMarginImg,
        imageAlt: 'Close-up of a line chart on a screen',
    },
    {
        tab: 'Ad analytics',
        header: 'Ad analytics — campaigns that pay for themselves',
        content: `
            <p>
                Daily analysis of auction and automatic ad campaigns.
            </p>
            <ul>
                <li>CTR and funnel conversion.</li>
                <li>Cost per click and per order.</li>
                <li>Organic vs paid dynamics.</li>
                <li>Impact of ads on the bottom line.</li>
            </ul>
        `,
        image: adAnalyticsImg,
        imageAlt: 'Phone and laptop displaying campaign charts',
    },
    {
        tab: 'Plan vs actual',
        header: 'Plan vs actual — hit the targets you set',
        content: `
            <p>
                Plan orders, sales and profit per SKU, then compare against reality.
            </p>
            <ul>
                <li>Monthly and multi-period goals.</li>
                <li>Side-by-side plan and actual numbers.</li>
                <li>Root causes of every deviation.</li>
            </ul>
        `,
        image: planActualImg,
        imageAlt: 'Team meeting around a table with a presentation',
    },
    {
        tab: 'Odd charges',
        header: 'Odd charges — catch disputed deductions',
        content: `
            <p>
                A dedicated view for unusual marketplace deductions you may want to dispute.
            </p>
            <ul>
                <li>Penalties with a full breakdown.</li>
                <li>Damage compensations.</li>
                <li>Abnormal logistics charges.</li>
            </ul>
        `,
        image: oddChargesImg,
        imageAlt: 'Pile of statements and receipts with a pen',
    },
];

export default tabs;
