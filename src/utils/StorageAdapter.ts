import {
  User,
  Asset,
  Transaction,
  Order,
  Portfolio,
  MarketData,
} from "../models/types";
import { storage } from "./storage";

export interface IStorageAdapter {
  getUserByApiKey(apiKey: string): Promise<User | undefined>;
  getUserById(id: string): Promise<User | undefined>;
  updateUser(user: User): Promise<void>;

  getAllAssets(): Promise<Asset[]>;
  getAssetBySymbol(symbol: string): Promise<Asset | undefined>;
  updateAsset(asset: Asset): Promise<void>;

  addTransaction(transaction: Transaction): Promise<void>;
  getTransactionsByUserId(userId: string): Promise<Transaction[]>;
  getAllTransactions(): Promise<Transaction[]>;

  addOrder(order: Order): Promise<void>;
  getOrdersByUserId(userId: string): Promise<Order[]>;
  updateOrder(order: Order): Promise<void>;

  getPortfolioByUserId(userId: string): Promise<Portfolio | undefined>;
  updatePortfolio(portfolio: Portfolio): Promise<void>;

  getAllMarketData(): Promise<MarketData[]>;
  getMarketDataBySymbol(symbol: string): Promise<MarketData | undefined>;
  updateMarketData(data: MarketData): Promise<void>;
}

let storageAdapterInstance: IStorageAdapter;

export class InMemoryStorageAdapter implements IStorageAdapter {
  private constructor() { }

  public static getInstance(): IStorageAdapter {
      if (!storageAdapterInstance) {
          storageAdapterInstance = new InMemoryStorageAdapter();
      }
      return storageAdapterInstance;
  }

  private wrap<T>(methodCall: () => T): Promise<T> {
    return Promise.resolve(methodCall());
  }

  private wrapVoid(methodCall: () => void): Promise<void> {
    methodCall();
    return Promise.resolve();
  }

  async getUserByApiKey(apiKey: string): Promise<User | undefined> {
    return this.wrap(() => storage.getUserByApiKey(apiKey));
  }

  async getUserById(id: string): Promise<User | undefined> {
    return this.wrap(() => storage.getUserById(id));
  }

  async updateUser(user: User): Promise<void> {
    return this.wrapVoid(() => storage.updateUser(user));
  }

  async getAllAssets(): Promise<Asset[]> {
    return this.wrap(() => storage.getAllAssets());
  }

  async getAssetBySymbol(symbol: string): Promise<Asset | undefined> {
    return this.wrap(() => storage.getAssetBySymbol(symbol));
  }

  async updateAsset(asset: Asset): Promise<void> {
    return this.wrapVoid(() => storage.updateAsset(asset));
  }

  async addTransaction(transaction: Transaction): Promise<void> {
    return this.wrapVoid(() => storage.addTransaction(transaction));
  }

  async getTransactionsByUserId(userId: string): Promise<Transaction[]> {
    return this.wrap(() => storage.getTransactionsByUserId(userId));
  }

  async getAllTransactions(): Promise<Transaction[]> {
    return this.wrap(() => storage.getAllTransactions());
  }

  async addOrder(order: Order): Promise<void> {
    return this.wrapVoid(() => storage.addOrder(order));
  }

  async getOrdersByUserId(userId: string): Promise<Order[]> {
    return this.wrap(() => storage.getOrdersByUserId(userId));
  }

  async updateOrder(order: Order): Promise<void> {
    return this.wrapVoid(() => storage.updateOrder(order));
  }

  async getPortfolioByUserId(userId: string): Promise<Portfolio | undefined> {
    return this.wrap(() => storage.getPortfolioByUserId(userId));
  }

  async updatePortfolio(portfolio: Portfolio): Promise<void> {
    return this.wrapVoid(() => storage.updatePortfolio(portfolio));
  }

  async getAllMarketData(): Promise<MarketData[]> {
    return this.wrap(() => storage.getAllMarketData());
  }

  async getMarketDataBySymbol(symbol: string): Promise<MarketData | undefined> {
    return this.wrap(() => storage.getMarketDataBySymbol(symbol));
  }

  async updateMarketData(data: MarketData): Promise<void> {
    return this.wrapVoid(() => storage.updateMarketData(data));
  }
}

export const storageAdapter: IStorageAdapter = InMemoryStorageAdapter.getInstance();