import { Account } from '../models/accountModel';
import { v4 as uuidv4 } from 'uuid';
import idempotency from '../utils/idempotency';

const accounts: Account[] = [];

export const createAccount = async (req: any, res: any) => {
  const idempotencyKey = req.headers['idempotency-key'];
  if (idempotency.check(idempotencyKey)) {
    return res.status(200).send('Request already processed');
  }
  idempotency.save(idempotencyKey);
  const account = new Account(req.body);
  accounts.push(account);
  res.status(201).send(account);
}

export const getAccount = (req: any, res: any) => {
  const account = accounts.find((a) => a.id === req.params.id);
  if (!account) {
    return res.status(404).send('Account not found');
  }
  res.status(200).send(account);
}

export const updateAccount = (req: any, res: any) => {
  const account = accounts.find((a) => a.id === req.params.id);
  if (!account) {
    return res.status(404).send('Account not found');
  }
  Object.assign(account, req.body);
  res.status(200).send(account);
}

export const deleteAccount = (req: any, res: any) => {
  const index = accounts.findIndex((a) => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).send('Account not found');
  }
  accounts.splice(index, 1);
  res.status(204).send();
}