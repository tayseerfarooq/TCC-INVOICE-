import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    // ─── Safety guard: never seed in production ───
    if (process.env.NODE_ENV === 'production') {
        console.error('❌ Seeding is disabled in production. Aborting.');
        process.exit(1);
    }

    console.log('🌱 Seeding database...');

    // Create admin user
    const adminPasswordHash = await bcrypt.hash('admin123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@thechecklistco.in' },
        update: {},
        create: {
            email: 'admin@thechecklistco.in',
            passwordHash: adminPasswordHash,
            name: 'Admin',
            role: Role.ADMIN,
            isActive: true,
        },
    });
    console.log('✅ Admin user created:', admin.email);

    // Create a sample client
    const sampleClient = await prisma.client.upsert({
        where: { referenceId: 'CHK-2024-001' },
        update: {},
        create: {
            referenceId: 'CHK-2024-001',
            name: 'Sample Client Ltd.',
            email: 'client@example.com',
            phone: '+91 9876543210',
            isActive: true,
        },
    });
    console.log('✅ Sample client created:', sampleClient.referenceId);

    // Create a client user linked to the sample client
    const clientPasswordHash = await bcrypt.hash('client123', 12);
    const clientUser = await prisma.user.upsert({
        where: { email: 'client@example.com' },
        update: {},
        create: {
            email: 'client@example.com',
            passwordHash: clientPasswordHash,
            name: 'Sample Client User',
            role: Role.CLIENT,
            clientId: sampleClient.id,
            isActive: true,
        },
    });
    console.log('✅ Client user created:', clientUser.email);

    // Create a sample service with timeline tasks
    const service = await prisma.service.create({
        data: {
            clientId: sampleClient.id,
            title: 'Company Registration',
            description: 'Complete company registration process including ROC filing',
            status: 'IN_PROGRESS',
            startDate: new Date('2024-01-15'),
            tasks: {
                create: [
                    { title: 'Document Collection', sortOrder: 1, isCompleted: true, completedAt: new Date('2024-01-20') },
                    { title: 'Name Approval (RUN)', sortOrder: 2, isCompleted: true, completedAt: new Date('2024-01-25') },
                    { title: 'MOA & AOA Drafting', sortOrder: 3, isCompleted: true, completedAt: new Date('2024-02-01') },
                    { title: 'ROC Filing', sortOrder: 4, isCurrent: true },
                    { title: 'Certificate of Incorporation', sortOrder: 5 },
                    { title: 'PAN & TAN Application', sortOrder: 6 },
                ],
            },
        },
    });
    console.log('✅ Sample service with timeline created:', service.title);

    console.log('\n🎉 Seeding complete!');
    console.log('\n📋 Login credentials:');
    console.log('   Admin:  admin@thechecklistco.in / admin123');
    console.log('   Client: client@example.com / client123');
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
