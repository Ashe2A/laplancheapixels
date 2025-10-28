import { Router } from 'express';
import users from './users';
import posts from './posts';

const router = Router();
router.use('/users', users);
router.use('/posts', posts);

router.get('/', (req, res) => res.json({ name: 'LPAPI' }));

export default router;
