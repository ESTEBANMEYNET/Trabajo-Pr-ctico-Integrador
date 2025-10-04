export enum RiskLevel {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
}

export enum OrderAction {
  BUY = "buy",
  SELL = "sell",
}

export enum OrderType {
  MARKET = "market",
}

export enum TransactionStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  FAILED = "failed",
}

export interface UserProps {
  id: string;
  username: string;
  email: string;
  apiKey: string;
  balance: number;
  riskTolerance: RiskLevel;
  createdAt?: Date;
}

export interface AssetProps {
  symbol: string;
  name: string;
  currentPrice: number;
  sector: string;
}

export interface PortfolioProps {
  userId: string;
  holdings?: PortfolioHolding[];
  totalValue?: number;
  totalInvested?: number;
  totalReturn?: number;
  percentageReturn?: number;
  lastUpdated?: Date;
}

export interface OrderProps {
  id: string;
  userId: string;
  type: OrderType;
  action: OrderAction;
  symbol: string;
  quantity: number;
  price?: number;
}

export interface TransactionProps {
  id: string;
  userId: string;
  type: OrderAction;
  symbol: string;
  quantity: number;
  price: number;
  fees: number;
  status?: TransactionStatus;
  timestamp?: Date;
}

export class User {
  public id: string;
  public username: string;
  public email: string;
  public apiKey: string;
  public balance: number;
  public riskTolerance: RiskLevel;
  public createdAt: Date;

  constructor(props: UserProps) {
    this.id = props.id;
    this.username = props.username;
    this.email = props.email;
    this.apiKey = props.apiKey;
    this.balance = props.balance;
    this.riskTolerance = props.riskTolerance;
    this.createdAt = props.createdAt || new Date();
  }

  public canAfford(amount: number): boolean {
    return this.balance >= amount;
  }
  
  public deductBalance(amount: number): void {
    if (amount > this.balance) { throw new Error("Saldo insuficiente."); }
    this.balance -= amount;
  }
  
  public addBalance(amount: number): void {
    this.balance += amount;
  }
}

export class Asset {
  public symbol: string;
  public name: string;
  public currentPrice: number;
  public sector: string;
  public lastUpdated: Date;

  constructor(props: AssetProps) {
    this.symbol = props.symbol;
    this.name = props.name;
    this.currentPrice = props.currentPrice;
    this.sector = props.sector;
    this.lastUpdated = new Date();
  }

  public updatePrice(newPrice: number): void {
    this.currentPrice = newPrice;
    this.lastUpdated = new Date();
  }
}

export class Transaction {
  public id: string;
  public userId: string;
  public type: OrderAction;
  public symbol: string;
  public quantity: number;
  public price: number;
  public timestamp: Date;
  public fees: number;
  public status: TransactionStatus;

  constructor(props: TransactionProps) {
    this.id = props.id;
    this.userId = props.userId;
    this.type = props.type;
    this.symbol = props.symbol;
    this.quantity = props.quantity;
    this.price = props.price;
    this.fees = props.fees;
    this.timestamp = props.timestamp || new Date();
    this.status = props.status || TransactionStatus.PENDING;
  }

  public complete(): void {
    this.status = TransactionStatus.COMPLETED;
  }

  public fail(): void {
    this.status = TransactionStatus.FAILED;
  }

  public getTotalAmount(): number {
    return this.quantity * this.price + this.fees;
  }
}

export class Order {
  public id: string;
  public userId: string;
  public type: OrderType;
  public action: OrderAction;
  public symbol: string;
  public quantity: number;
  public price?: number;
  public status: TransactionStatus;
  public createdAt: Date;
  public executedAt?: Date;

  constructor(props: OrderProps) {
    this.id = props.id;
    this.userId = props.userId;
    this.type = props.type;
    this.action = props.action;
    this.symbol = props.symbol;
    this.quantity = props.quantity;
    this.price = props.price;
    this.status = TransactionStatus.PENDING;
    this.createdAt = new Date();
  }

  public execute(): void {
    this.status = TransactionStatus.COMPLETED;
    this.executedAt = new Date();
  }

  public cancel(): void {
    this.status = TransactionStatus.FAILED;
  }
}

export class PortfolioHolding {
  public symbol: string;
  public quantity: number;
  public averagePrice: number;
  public currentValue: number;
  public totalReturn: number;
  public percentageReturn: number;

  constructor(symbol: string, quantity: number, averagePrice: number) {
    this.symbol = symbol;
    this.quantity = quantity;
    this.averagePrice = averagePrice;
    this.currentValue = 0;
    this.totalReturn = 0;
    this.percentageReturn = 0;
  }

  public updateCurrentValue(currentPrice: number): void {
    this.currentValue = this.quantity * currentPrice;
    const invested = this.quantity * this.averagePrice;
    this.totalReturn = this.currentValue - invested;
    this.percentageReturn =
      invested > 0 ? (this.totalReturn / invested) * 100 : 0;
  }

  public addShares(quantity: number, price: number): void {
    const totalQuantity = this.quantity + quantity;
    const totalCost = this.quantity * this.averagePrice + quantity * price;
    this.quantity = totalQuantity;
    this.averagePrice = totalCost / totalQuantity;
  }

  public removeShares(quantity: number): void {
    if (this.quantity < quantity) { throw new Error("No hay suficientes acciones para remover."); }
    this.quantity -= quantity;
  }
}

export class Portfolio {
  public userId: string;
  public holdings: PortfolioHolding[];
  public totalValue: number;
  public totalInvested: number;
  public totalReturn: number;
  public percentageReturn: number;
  public lastUpdated: Date;

  constructor(props: PortfolioProps) {
    this.userId = props.userId;
    this.holdings = props.holdings || [];
    this.totalValue = props.totalValue || 0;
    this.totalInvested = props.totalInvested || 0;
    this.totalReturn = props.totalReturn || 0;
    this.percentageReturn = props.percentageReturn || 0;
    this.lastUpdated = props.lastUpdated || new Date();
  }

  public addHolding(symbol: string, quantity: number, price: number): void { }
  public removeHolding(symbol: string, quantity: number): boolean { return true; }
  public calculateTotals(): void { }
}

export class RiskAnalysis {
  public userId: string;
  public portfolioRisk: RiskLevel;
  public diversificationScore: number;
  public recommendations: string[];
  public calculatedAt: Date;

  constructor(userId: string) {
    this.userId = userId;
    this.portfolioRisk = RiskLevel.MEDIUM;
    this.diversificationScore = 0;
    this.recommendations = [];
    this.calculatedAt = new Date();
  }

  public updateRisk(
    risk: RiskLevel,
    diversificationScore: number,
    recommendations: string[]
  ): void {
    this.portfolioRisk = risk;
    this.diversificationScore = diversificationScore;
    this.recommendations = recommendations;
    this.calculatedAt = new Date();
  }
}

export class MarketData {
  public symbol: string;
  public price: number;
  public change: number;
  public changePercent: number;
  public volume: number;
  public timestamp: Date;

  constructor(symbol: string, price: number) {
    this.symbol = symbol;
    this.price = price;
    this.change = 0;
    this.changePercent = 0;
    this.volume = 0;
    this.timestamp = new Date();
  }

  public updatePrice(newPrice: number): void {
    this.change = newPrice - this.price;
    this.changePercent = this.price > 0 ? (this.change / this.price) * 100 : 0;
    this.price = newPrice;
    this.timestamp = new Date();
  }
}