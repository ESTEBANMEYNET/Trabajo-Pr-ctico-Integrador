import { Asset, AssetProps } from "./types";

export interface AssetDTO {
    symbol: string;
    name: string;
    price: number;
    sector: string;
}

export class AssetFactory {
  public static fromDTO(data: AssetDTO): Asset {
    const props: AssetProps = {
      symbol: data.symbol,
      name: data.name,
      currentPrice: data.price,
      sector: data.sector,
    };
  return new Asset(props);
}

public static createInitialAsset(symbol: string, name: string, sector: string, initialPrice: number): Asset {
    const props: AssetProps = {
      symbol, name, sector,
      currentPrice: initialPrice,
    };
    return new Asset(props);
  }
}