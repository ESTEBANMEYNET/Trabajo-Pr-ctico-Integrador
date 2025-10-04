import { Transaction, Order, TransactionProps } from "./types";

export class TransactionFactory {
  private static calculateFees(amount: number): number {
    return amount * 0.001;
  }

  public static createFromOrder(order: Order): Transaction {
    const amount = order.price! * order.quantity;
    const fees = TransactionFactory.calculateFees(amount);
    const props: TransactionProps = {
      id: `TX-${order.id}`, // Generación de un ID de transacción
      userId: order.userId,
      type: order.action,
      symbol: order.symbol,
      quantity: order.quantity,
      price: order.price!,
      fees: fees,
    };
    return new Transaction(props); 
  }
}