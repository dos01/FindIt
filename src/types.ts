export interface Item {
    id: number;
    title: string;
    category: string;
    status: 'Lost' | 'Found';
    date: string;
    location: string;
    image: string;
    description?: string;
}

export type Category = 'All' | 'Electronics' | 'Pets' | 'Keys' | 'Wallets' | 'Clothing' | 'Other';
