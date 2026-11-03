export interface expensesByCategory {
    salaries: number;
    supplies: number;
    services: number;
}

export interface Month {
    id: string;
    month: string;
    allProd: number;
    expenses: number;
    nonOperationalexpenses: number;
    operationalexpenses: number;
}

export interface Day {
    id: string;
    date: string;
    allProd: number;
    expenses: number;
}

export interface GetKpisResponse {
    id: string;
    _id: string;
    __v: number;
    totalProfit: number;
    totalallProd:number;
    totalexpenses:number;
    expensesByCategory: expensesByCategory;
    monthlyData: Array<Month>;
    dailyData: Array<Day>; 
}

export interface GetProductsResponse {
    id: string;
    _id: string;
    __v: number;
    price: number;
    expense:number;
    transactions: Array<string>;
    createdAt: string;
    updatedAt: string;
}

export interface GetTransactionsResponse {
    id: string;
    _id: string;
    __v: number;
    buyer: string;
    amount:number;
    productIds: Array<string>;
    createdAt: string;
    updatedAt: string;
}