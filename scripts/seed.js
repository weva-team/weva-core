require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Team = require('../models/Team');

// 1. Production Guard: abort immediately before opening any DB connection
if ((process.env.NODE_ENV || '').toLowerCase().trim() === 'production') {
  console.error('ABORTED: Seed script cannot run in production environment.');
  process.exit(1);
}
if (!process.env.MONGO_URI) {
  console.error('DB environment change is missing');
  process.exit(1);
}

const demoUsers = [
  {
    fullName: 'Daniel Cohen',
    email: 'daniel@weva.dev',
    githubHandle: 'daniel-cohen',
    avatarUrl: 'https://avatars.githubusercontent.com/u/1000001?v=4',
    status: 'available',
    primaryRole: 'Fullstack',
    skillLevel: 'Builder',
    techStack: ['react', 'node.js', 'mongodb'],
    weeklyHours: 15,
    workStyle: 'Hybrid',
    reputationScore: 140,
  },
  {
    fullName: 'Noa Levi',
    email: 'noa@weva.dev',
    githubHandle: 'noa-levi',
    avatarUrl: 'https://avatars.githubusercontent.com/u/1000002?v=4',
    status: 'available',
    primaryRole: 'Backend',
    skillLevel: 'Advanced',
    techStack: ['node.js', 'express', 'postgresql', 'docker'],
    weeklyHours: 20,
    workStyle: 'Async',
    reputationScore: 210,
  },
  {
    fullName: 'Yael Mizrahi',
    email: 'yael@weva.dev',
    githubHandle: 'yael-mizrahi',
    avatarUrl: 'https://avatars.githubusercontent.com/u/1000003?v=4',
    status: 'available',
    primaryRole: 'Frontend',
    skillLevel: 'Builder',
    techStack: ['react', 'typescript', 'tailwindcss'],
    weeklyHours: 12,
    workStyle: 'Sync',
    reputationScore: 125,
  },
  {
    fullName: 'Omer Shapira',
    email: 'omer@weva.dev',
    githubHandle: 'omer-shapira',
    avatarUrl: 'https://avatars.githubusercontent.com/u/1000004?v=4',
    status: 'available',
    primaryRole: 'QA / Automation',
    skillLevel: 'Novice',
    techStack: ['playwright', 'javascript', 'git'],
    weeklyHours: 10,
    workStyle: 'Hybrid',
    reputationScore: 100,
  },
];

const seedDatabase = async () => {
  try {
    // 2. Connect to MongoDB
    await connectDB();

    // 3. Reset collections in dependency order (teams first, then users)
    await Team.deleteMany({});
    await User.deleteMany({});

    // 4. Insert demo users first so we have real MongoDB _id values
    const users = await User.create(demoUsers);

    // 5. Create demo teams referencing the newly created user IDs
    const demoTeams = [
      {
        name: 'Weva Pulse',
        description: 'Open-source developer reputation & team health dashboard.',
        techStack: ['react', 'node.js', 'mongodb'],
        status: 'recruiting',
        allowDuplicateRoles: false,
        github: {
          repoName: 'weva-pulse',
          repoUrl: 'https://github.com/weva-team/weva-pulse',
        },
        members: [
          { user: users[0]._id, roleInTeam: 'Fullstack', isAdmin: true },
        ],
      },
      {
        name: 'CodeBridge API',
        description: 'Lightweight webhook relay and PR analytics microservice.',
        techStack: ['node.js', 'express', 'docker'],
        status: 'recruiting',
        allowDuplicateRoles: false,
        github: {
          repoName: 'codebridge-api',
          repoUrl: 'https://github.com/weva-team/codebridge-api',
        },
        members: [
          { user: users[1]._id, roleInTeam: 'Backend', isAdmin: true },
          {user: users[2]._id, roleInTeam: 'Frontend', isAdmin: false},
        ],
      },
    ];

    const teams = await Team.create(demoTeams);

    // 6. Sync bidirectional user state (status + currentTeam) for assigned members
    await Promise.all([
      User.findByIdAndUpdate(users[0]._id, { status: 'in_team', currentTeam: teams[0]._id }),
      User.findByIdAndUpdate(users[1]._id, { status: 'in_team', currentTeam: teams[1]._id }),
      User.findByIdAndUpdate(users[2]._id, { status: 'in_team', currentTeam: teams[1]._id }),
    ]);

    console.log(`Seed complete: ${users.length} users, ${teams.length} teams created.`);

    // 7. Close connection cleanly and exit
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
