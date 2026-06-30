export class Account {
  id: string;
  name: string;
  balance: number;

  constructor(data: any) {
    this.id = data.id || uuidv4();
    this.name = data.name;
    this.balance = data.balance;
  }
}