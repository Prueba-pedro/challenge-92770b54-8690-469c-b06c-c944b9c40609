import { Router } from 'express';
import { createAccount, getAccount, updateAccount, deleteAccount } from '../services/accountService';

const router = Router();

router.post('/', createAccount);
router.get('/:id', getAccount);
router.put('/:id', updateAccount);
router.delete('/:id', deleteAccount);

export default router;