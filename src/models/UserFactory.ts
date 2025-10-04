import { User, UserProps, RiskLevel } from "./types";

export interface UserDTO {
  id: string;
  username: string;
  email: string;
  api_key: string;
  balance: number;
  risk_tolerance: string;
  created_at: string;
}

// Implementamos el patrón Factory para la clase User
export class UserFactory {
    
  public static fromDTO(data: UserDTO): User {
    const props: UserProps = {
      id: data.id,
      username: data.username,
      email: data.email,
      apiKey: data.api_key,
      balance: data.balance,
      riskTolerance: data.risk_tolerance as RiskLevel,
      createdAt: new Date(data.created_at),
    };

    return new User(props);
  }

  public static createNewUser(
    id: string,
    username: string,
    email: string,
    apiKey: string,
    riskTolerance: RiskLevel
  ): User {
    const props: UserProps = {
        id, username, email, apiKey, riskTolerance, 
        balance: 0,
        createdAt: new Date(),
    };
    return new User(props);
  }
}