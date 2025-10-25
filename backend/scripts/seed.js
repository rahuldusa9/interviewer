import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Problem from '../models/Problem.js';
import Session from '../models/Session.js';

dotenv.config();

/**
 * Seed Script
 * Populates the database with sample data
 */

const users = [
  {
    name: 'John Interviewer',
    email: 'interviewer@example.com',
    role: 'interviewer',
  },
  {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'interviewee',
    completedInterviews: 5,
    averageScore: 85,
    skills: ['JavaScript', 'React', 'Node.js'],
  },
  {
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'interviewee',
    completedInterviews: 3,
    averageScore: 78,
    skills: ['Python', 'Django', 'SQL'],
  },
  {
    name: 'Carol Williams',
    email: 'carol@example.com',
    role: 'interviewee',
    completedInterviews: 7,
    averageScore: 92,
    skills: ['Java', 'Spring Boot', 'MongoDB'],
  },
];

const problems = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    difficulty: 'easy',
    topic: 'Arrays',
    isPredefined: true,
    testcases: [
      {
        input: '[2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
        isHidden: false,
      },
      {
        input: '[3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].',
        isHidden: false,
      },
    ],
    timeLimit: 20,
    memoryLimit: 256,
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order.',
    difficulty: 'easy',
    topic: 'Stack',
    isPredefined: true,
    testcases: [
      {
        input: '"()"',
        output: 'true',
        explanation: 'The string is valid',
        isHidden: false,
      },
      {
        input: '"()[]}"',
        output: 'true',
        explanation: 'All brackets are properly matched',
        isHidden: false,
      },
      {
        input: '"(]"',
        output: 'false',
        explanation: 'Mismatched bracket types',
        isHidden: false,
      },
    ],
    timeLimit: 15,
    memoryLimit: 256,
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    difficulty: 'medium',
    topic: 'Sliding Window',
    isPredefined: true,
    testcases: [
      {
        input: '"abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.',
        isHidden: false,
      },
      {
        input: '"bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.',
        isHidden: false,
      },
    ],
    timeLimit: 30,
    memoryLimit: 256,
  },
  {
    title: 'Merge K Sorted Lists',
    description: 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.',
    difficulty: 'hard',
    topic: 'Linked Lists',
    isPredefined: true,
    testcases: [
      {
        input: '[[1,4,5],[1,3,4],[2,6]]',
        output: '[1,1,2,3,4,4,5,6]',
        explanation: 'The linked-lists are merged into one sorted list',
        isHidden: false,
      },
    ],
    timeLimit: 45,
    memoryLimit: 512,
  },
  {
    title: 'Binary Tree Level Order Traversal',
    description: 'Given the root of a binary tree, return the level order traversal of its nodes\' values. (i.e., from left to right, level by level).',
    difficulty: 'medium',
    topic: 'Trees',
    isPredefined: true,
    testcases: [
      {
        input: '[3,9,20,null,null,15,7]',
        output: '[[3],[9,20],[15,7]]',
        explanation: 'Level by level traversal',
        isHidden: false,
      },
    ],
    timeLimit: 30,
    memoryLimit: 256,
  },
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Problem.deleteMany({});
    await Session.deleteMany({});

    // Insert users
    console.log('👥 Creating users...');
    const createdUsers = await User.insertMany(users);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Insert problems
    console.log('📝 Creating problems...');
    const createdProblems = await Problem.insertMany(problems);
    console.log(`✅ Created ${createdProblems.length} problems`);

    // Create sample sessions
    console.log('📅 Creating sample sessions...');
    const interviewer = createdUsers.find(u => u.role === 'interviewer');
    const interviewees = createdUsers.filter(u => u.role === 'interviewee');

    const sessions = [
      {
        title: 'Frontend Developer Interview',
        description: 'Technical interview for senior frontend position',
        status: 'completed',
        questions: [createdProblems[0]._id, createdProblems[1]._id],
        assignedInterviewees: [interviewees[0]._id],
        createdBy: interviewer._id,
        isFinalized: true,
      },
      {
        title: 'Backend Developer Screening',
        description: 'Initial technical screening',
        status: 'scheduled',
        questions: [createdProblems[2]._id, createdProblems[4]._id],
        assignedInterviewees: [interviewees[1]._id],
        createdBy: interviewer._id,
        isFinalized: true,
      },
      {
        title: 'Algorithm Expert Round',
        description: 'Advanced algorithm round',
        status: 'pending',
        questions: [createdProblems[3]._id],
        assignedInterviewees: [interviewees[2]._id],
        createdBy: interviewer._id,
        isFinalized: false,
      },
    ];

    const createdSessions = await Session.insertMany(sessions);
    console.log(`✅ Created ${createdSessions.length} sessions`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Users: ${createdUsers.length}`);
    console.log(`   Problems: ${createdProblems.length}`);
    console.log(`   Sessions: ${createdSessions.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
