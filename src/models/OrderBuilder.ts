import { Order, OrderProps, OrderAction, OrderType } from "./types";

//implementamos el patron builder para la clase Order
export class OrderBuilder {
  private _props: Partial<OrderProps> = { type: OrderType.MARKET };

  constructor(id: string, userId: string, action: OrderAction) {
    this._props.id = id;
    this._props.userId = userId;
    this._props.action = action;
  }
  
  withSymbol(symbol: string): OrderBuilder {
    if (!symbol || symbol.length === 0) {
      throw new Error("El símbolo del activo es requerido.");
    }
    this._props.symbol = symbol;
    return this;
  }

  withQuantity(quantity: number): OrderBuilder {
    if (quantity <= 0) {
      throw new Error("La cantidad debe ser un número positivo.");
    }
    this._props.quantity = quantity;
    return this;
  }

  atPrice(price: number): OrderBuilder {
    if (price <= 0) {
        throw new Error("El precio debe ser positivo.");
    }
    this._props.price = price;
    return this;
  }

  build(): Order {
    if (!this._props.symbol || !this._props.quantity) {
      throw new Error("ERROR de Builder: Faltan el símbolo o la cantidad para construir la orden.");
    }

    return new Order(this._props as OrderProps);
  }
}