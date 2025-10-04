import { Portfolio, PortfolioProps, PortfolioHolding } from "./types";

export interface PortfolioDTO {
    user_id: string;
    holdings: { symbol: string, quantity: number, avg_price: number }[];
    total_value: number;
    last_updated: string;
}

//implementamos el patron factory para la clase Portfolio
export class PortfolioFactory {
  public static fromDTO(data: PortfolioDTO): Portfolio {
    const holdings: PortfolioHolding[] = data.holdings.map(h => {
      return new PortfolioHolding(h.symbol, h.quantity, h.avg_price);
    });

    const props: PortfolioProps = {
      userId: data.user_id,
      holdings: holdings,
      totalValue: data.total_value,
      lastUpdated: new Date(data.last_updated),
    };
    return new Portfolio(props);
  }

  public static createNewPortfolio(userId: string): Portfolio {
    const props: PortfolioProps = {
      userId: userId,
    };
    return new Portfolio(props);
  }
}