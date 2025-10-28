import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const router = Router();

const mockPosts = [
  { id: 1, title: 'Hello', author: 'Ashe', tags: ['art'] },
  { id: 2, title: 'World', author: 'Alice', tags: ['illustration'] },
];

router.get('/', async (req, res) => {
  /* const posts = await prisma.post.findMany({
    include: { author: true, tags: { include: { tag: true } }, votes: true }
  });
  res.json(posts); */

  res.json(mockPosts);
});

export default router;
