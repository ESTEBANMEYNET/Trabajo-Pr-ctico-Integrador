// Importar clases de dominio y Enums
import {
  User,
  Asset,
  Transaction,
  Order,
  Portfolio,
  MarketData,
  RiskLevel,
} from "../models/types";
import { UserFactory } from "../models/UserFactory";
import { AssetFactory } from "../models/AssetFactory";
import { PortfolioFactory } from "../models/PortfolioFactory";
import { config } from "../config/config";

// Base de datos simulada en memoria
export class InMemoryStorage {
  private users: Map<string, User> = new Map();
  private assets: Map<string, Asset> = new Map();
  private transactions: Transaction[] = [];
  private orders: Order[] = [];
  private portfolios: Map<string, Portfolio> = new Map();
  private marketData: Map<string, MarketData> = new Map();

  constructor() {
    this.initializeDefaultData();
  }

  // Inicializar datos por defecto
  private initializeDefaultData() {
    const usersData = [
        { id: "demo_user", username: "demo_user", email: "demo@example.com", apiKey: "demo-key-123", balance: 10000.0, risk: RiskLevel.MEDIUM },
        { id: "admin_user", username: "admin_user", email: "admin@example.com", apiKey: "admin-key-456", balance: 50000.0, risk: RiskLevel.HIGH },
        { id: "trader_user", username: "trader_user", email: "trader@example.com", apiKey: "trader-key-789", balance: 25000.0, risk: RiskLevel.LOW },
    ];
    
    const defaultUsers: User[] = usersData.map(data => {
        // Usamos Factory para crear el objeto User
        const user = UserFactory.createNewUser(data.id, data.username, data.email, data.apiKey, data.risk);
        user.balance = data.balance; 
        return user;
    });

    defaultUsers.forEach((user) => this.users.set(user.id, user));

    config.market.baseAssets.forEach((baseAsset) => {
      // Usamos Factory para crear el objeto Asset
      const asset = AssetFactory.createInitialAsset(
        baseAsset.symbol,
        baseAsset.name,
        baseAsset.sector,
        baseAsset.basePrice
      );
      this.assets.set(baseAsset.symbol, asset);
      const marketData = new MarketData(baseAsset.symbol, baseAsset.basePrice);
      this.marketData.set(baseAsset.symbol, marketData);
    });

    defaultUsers.forEach((user) => {
      // Usamos Factory para crear el objeto Portfolio
      const portfolio = PortfolioFactory.createNewPortfolio(user.id);
      this.portfolios.set(user.id, portfolio);
    });
  }

  getUserByApiKey(apiKey: string): User | undefined {
    return Array.from(this.users.values()).find(
      (user) => user.apiKey === apiKey
    );
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  updateUser(user: User): void {
    this.users.set(user.id, user);
  }

  getAllAssets(): Asset[] {
    return Array.from(this.assets.values());
  }

  getAssetBySymbol(symbol: string): Asset | undefined {
    return this.assets.get(symbol);
  }

  updateAsset(asset: Asset): void {
    this.assets.set(asset.symbol, asset);
  }

  addTransaction(transaction: Transaction): void {
    this.transactions.push(transaction);
  }

  getTransactionsByUserId(userId: string): Transaction[] {
    return this.transactions.filter((t) => t.userId === userId);
  }

  getAllTransactions(): Transaction[] {
    return [...this.transactions];
  }

  addOrder(order: Order): void {
    this.orders.push(order);
  }

  getOrdersByUserId(userId: string): Order[] {
    return this.orders.filter((o) => o.userId === userId);
  }

  updateOrder(order: Order): void {
    const index = this.orders.findIndex((o) => o.id === order.id);
    if (index !== -1) {
      this.orders[index] = order;
    }
  }

  getPortfolioByUserId(userId: string): Portfolio | undefined {
    return this.portfolios.get(userId);
  }

  updatePortfolio(portfolio: Portfolio): void {
    this.portfolios.set(portfolio.userId, portfolio);
  }

  getAllMarketData(): MarketData[] {
    return Array.from(this.marketData.values());
  }

  getMarketDataBySymbol(symbol: string): MarketData | undefined {
    return this.marketData.get(symbol);
  }

  updateMarketData(data: MarketData): void {
    this.marketData.set(data.symbol, data);
  }
}

export const storage = new InMemoryStorage();