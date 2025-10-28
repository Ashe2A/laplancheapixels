/// <reference types="node" />
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    // users
    const alice = await prisma.user.upsert({
        where: { email: 'alice@example.com' },
        update: {},
        create: {
            username: 'alice',
            email: 'alice@example.com',
            password: '$2b$10$examplehashedpassword' // replace with bcrypt hash or create later
        }
    });

    const bob = await prisma.user.upsert({
        where: { email: 'bob@example.com' },
        update: {},
        create: {
            username: 'bob',
            email: 'bob@example.com',
            password: '$2b$10$examplehashedpassword'
        }
    });

    // tags
    const tags = ['illustration', 'concept-art', 'fanart', 'portrait'];
    const tagRecords = [];
    for (const t of tags) {
        tagRecords.push(await prisma.tag.upsert({
            where: { name: t },
            update: {},
            create: { name: t }
        }));
    }

    // sample post
    await prisma.post.create({
        data: {
            title: 'Exemple - paysage',
            description: 'Sample description',
            imageUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            authorId: alice.id,
            tags: {
                create: tagRecords.slice(0, 2).map(tr => ({ tagId: tr.id }))
            }
        }
    });

    console.log('Seed finished.');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
