export type Plan = {
    id: string;
    name: string;
    price: number;
    from: boolean;
    details: string[];
};

export const PLANS: Plan[] = [
    {
        id: 'starter',
        name: 'Starter',
        price: 49,
        from: false,
        details: ['Daily pulse dashboard for one store', 'Up to 50 tracked SKUs'],
    },
    {
        id: 'growth',
        name: 'Growth',
        price: 99,
        from: true,
        details: [
            'Up to $50k monthly revenue — $99/mo',
            '$50k–150k — $149/mo',
            '$150k–300k — $199/mo',
        ],
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 199,
        from: true,
        details: [
            'Growth plan plus a dedicated analyst',
            'Up to $50k monthly revenue — $199/mo',
            '$50k–150k — $299/mo',
            '$150k–300k — $399/mo',
        ],
    },
];
