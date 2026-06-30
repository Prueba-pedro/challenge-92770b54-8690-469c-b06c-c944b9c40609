import { createAccount, getAccount, updateAccount, deleteAccount } from '../src/services/accountService';
import { Account } from '../src/models/accountModel';

describe('Account Service', () => {
  test('createAccount should create a new account', async () => {
    const req = { body: { name: 'John Doe', balance: 100 } };
    const res = { status: jest.fn().mockReturnThis(), send: jest.fn() };
    await createAccount(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
  });

  test('getAccount should return an existing account', () => {
    const req = { params: { id: '1' } };
    const res = { status: jest.fn().mockReturnThis(), send: jest.fn() };
    getAccount(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test('updateAccount should update an existing account', () => {
    const req = { params: { id: '1' }, body: { name: 'Jane Doe', balance: 200 } };
    const res = { status: jest.fn().mockReturnThis(), send: jest.fn() };
    updateAccount(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test('deleteAccount should delete an existing account', () => {
    const req = { params: { id: '1' } };
    const res = { status: jest.fn().mockReturnThis(), send: jest.fn() };
    deleteAccount(req, res);
    expect(res.status).toHaveBeenCalledWith(204);
  });
});