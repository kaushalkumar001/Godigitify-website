import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Godigitify database seeding...');

  // 1. Seed Users
  const salt = 10;
  const adminPassword = await bcrypt.hash(
    process.env.ADMIN_SEED_PASSWORD || 'G0d!g!t!fy#Pr0d_9842$KxM@2026',
    salt,
  );
  const clientPassword = await bcrypt.hash(
    process.env.CLIENT_SEED_PASSWORD || 'G0d!g!t!fy#Client_5129$NxP@2026',
    salt,
  );

  const adminEmail = process.env.ADMIN_SEED_EMAIL || 'admin@godigitify.com';

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      password: adminPassword,
    },
    create: {
      email: adminEmail,
      password: adminPassword,
      firstName: 'Godigitify',
      lastName: 'Admin',
      company: 'Godigitify HQ',
      role: 'ADMIN',
    },
  });

  const client = await prisma.user.upsert({
    where: { email: 'client@godigitify.com' },
    update: {},
    create: {
      email: 'client@godigitify.com',
      password: clientPassword,
      firstName: 'Sarah',
      lastName: 'Jenkins',
      company: 'Apex Media',
      role: 'CLIENT',
    },
  });

  console.log(`✅ Users seeded: Admin (${admin.email}), Client (${client.email})`);

  // 2. Seed Job Openings
  const jobs = [
    {
      title: 'Senior AI & Full-Stack Engineer',
      slug: 'sr-ai-engineer',
      categoryId: 'software-engineering',
      categoryName: 'Software Engineering / AI',
      location: 'Remote / Hybrid',
      type: 'Full-Time',
      experience: '5+ Years',
      summary:
        'Architect and deploy LLM agents, vector retrieval pipelines, and Next.js applications serving enterprise clients.',
      responsibilities: JSON.stringify([
        'Design and maintain high-throughput TypeScript microservices and Next.js web applications.',
        'Integrate LangChain, OpenAI, and vector databases into production workflows.',
        'Collaborate with product designers to ship responsive, pixel-perfect user experiences.',
      ]),
      requirements: JSON.stringify([
        '5+ years of experience with React, Next.js, TypeScript, and Node.js.',
        'Proven track record building and deploying AI/LLM applications.',
        'Strong understanding of REST APIs and database optimization.',
      ]),
    },
    {
      title: 'Lead Cloud DevOps & Infrastructure Architect',
      slug: 'lead-devops-cloud',
      categoryId: 'devops-cloud',
      categoryName: 'DevOps & Cloud',
      location: 'Remote',
      type: 'Full-Time',
      experience: '6+ Years',
      summary:
        'Lead multi-cloud infrastructure strategy across AWS/GCP, Kubernetes clusters, and automated Terraform workflows.',
      responsibilities: JSON.stringify([
        'Architect scalable, zero-downtime Kubernetes deployments for multi-tenant applications.',
        'Maintain infrastructure-as-code via Terraform and CI/CD automation via GitHub Actions.',
        'Enforce cloud security standards, SOC2 compliance, and cost optimization.',
      ]),
      requirements: JSON.stringify([
        '6+ years in DevOps/SRE with extensive AWS/GCP and Kubernetes expertise.',
        'Deep experience with Terraform, Docker, Prometheus, and Grafana.',
        'Strong security mindset and experience with zero-trust network configurations.',
      ]),
    },
    {
      title: 'Principal UI/UX & Design Systems Lead',
      slug: 'principal-uiux-designer',
      categoryId: 'ui-ux',
      categoryName: 'UI/UX & Experience Design',
      location: 'Hybrid / On-site',
      type: 'Full-Time',
      experience: '4+ Years',
      summary:
        'Craft iconic user interfaces, fluid micro-interactions, and design systems for next-generation digital products.',
      responsibilities: JSON.stringify([
        'Lead interface aesthetics and interaction design across client web and mobile platforms.',
        'Define high-conversion design systems in Figma translated into Tailwind CSS tokens.',
        'Partner with front-end engineers to ensure design fidelity and responsive execution.',
      ]),
      requirements: JSON.stringify([
        '4+ years designing high-impact web and mobile experiences.',
        'Mastery of Figma, component libraries, typography, and animation principles.',
        'Portfolio demonstrating luxury aesthetic and modern typography execution.',
      ]),
    },
  ];

  for (const job of jobs) {
    await prisma.jobOpening.upsert({
      where: { slug: job.slug },
      update: {},
      create: job,
    });
  }
  console.log(`✅ ${jobs.length} Job openings seeded.`);

  // 3. Seed Catalog Offerings
  const catalog = [
    {
      title: 'Website Builder',
      slug: 'builder',
      category: 'Creation & Design',
      description: 'Award-winning templates & intuitive drag-and-drop designer',
      badge: 'Popular',
      icon: 'Layout',
      features: JSON.stringify(['Pixel-perfect canvas', 'Responsive layouts', 'Custom CSS variables', 'Speed optimized']),
    },
    {
      title: 'AI Website Generator',
      slug: 'ai',
      category: 'Creation & Design',
      description: 'Generate tailored full websites and copy in seconds with AI',
      badge: 'New',
      icon: 'Sparkles',
      features: JSON.stringify(['Autonomous layout synthesis', 'Contextual copy generation', 'Instant design tokens']),
    },
    {
      title: 'Online Store',
      slug: 'store',
      category: 'Commerce & Business',
      description: 'Sell physical & digital products with unified checkout',
      badge: 'Growth',
      icon: 'ShoppingBag',
      features: JSON.stringify(['Multi-currency support', 'Inventory automation', 'Stripe & Apple Pay', 'Tax compliance']),
    },
    {
      title: 'Appointments & Bookings',
      slug: 'bookings',
      category: 'Commerce & Business',
      description: 'Integrated scheduling, calendar sync, and client management',
      icon: 'Calendar',
      features: JSON.stringify(['Two-way Google Calendar sync', 'Intake forms', 'Automated reminders', 'Payment capture']),
    },
    {
      title: 'AI & Agentic Solutions',
      slug: 'ai-agentic-solutions',
      category: 'Technology & Engineering',
      description: 'Custom autonomous LLM agents and multi-agent coordination pipelines',
      badge: 'Enterprise',
      icon: 'Cpu',
      features: JSON.stringify(['RAG vector knowledge retrieval', 'Autonomous workflow executors', 'Enterprise API connectors']),
    },
  ];

  for (const item of catalog) {
    await prisma.catalogItem.upsert({
      where: { slug: item.slug },
      update: {},
      create: item,
    });
  }
  console.log(`✅ ${catalog.length} Catalog items seeded.`);

  // 4. Seed Sample Project
  await prisma.project.upsert({
    where: { subdomain: 'apexwellness' },
    update: {},
    create: {
      name: 'Apex Balance & Wellness',
      slug: 'apex-wellness',
      goal: 'Bookings & Appointments',
      template: 'balance-wellness',
      subdomain: 'apexwellness',
      status: 'DEPLOYED',
      ownerId: client.id,
      config: JSON.stringify({
        primaryColor: '#47216B',
        accentColor: '#C084FC',
        fontFamily: 'Clarkson',
      }),
    },
  });
  console.log('✅ Demo project seeded.');

  console.log('✨ Godigitify Database Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

