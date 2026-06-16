import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, Team, Activity, Workout, Leaderboard } from '../models';

dotenv.config();

/**
 * Seed the octofit_db database with test data
 *
 * This script:
 * - Clears all existing data from collections
 * - Inserts realistic sample data for users, teams, activities, workouts, and leaderboards
 * - Creates relationships between documents
 *
 * Usage: npm run seed
 */

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit';

interface UserDoc {
  _id: mongoose.Types.ObjectId;
  username: string;
  email: string;
}

interface TeamDoc {
  _id: mongoose.Types.ObjectId;
  owner: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];
}

interface WorkoutDoc {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
}

const seedDatabase = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log(`✓ Connected to ${MONGODB_URI}`);

    // Clear existing data
    console.log('\n🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Workout.deleteMany({}),
      Leaderboard.deleteMany({}),
    ]);
    console.log('✓ Data cleared');

    // Seed users
    console.log('\n👥 Seeding users...');
    const users: UserDoc[] = await User.insertMany([
      {
        username: 'alex_runner',
        email: 'alex@fitness.com',
        password: 'hashed_password_1',
        firstName: 'Alex',
        lastName: 'Runner',
        profile: {
          bio: 'Marathon runner and fitness enthusiast',
          goals: ['Complete a half marathon', 'Improve 5K time'],
        },
        isActive: true,
      },
      {
        username: 'jordan_cyclist',
        email: 'jordan@fitness.com',
        password: 'hashed_password_2',
        firstName: 'Jordan',
        lastName: 'Cyclist',
        profile: {
          bio: 'Road cycling lover',
          goals: ['Cycle 100km in one day', 'Join a cycling club'],
        },
        isActive: true,
      },
      {
        username: 'morgan_gym',
        email: 'morgan@fitness.com',
        password: 'hashed_password_3',
        firstName: 'Morgan',
        lastName: 'Gym',
        profile: {
          bio: 'Strength training focused',
          goals: ['Bench press 100kg', 'Build lean muscle'],
        },
        isActive: true,
      },
      {
        username: 'casey_swimmer',
        email: 'casey@fitness.com',
        password: 'hashed_password_4',
        firstName: 'Casey',
        lastName: 'Swimmer',
        profile: {
          bio: 'Triathlon training',
          goals: ['Complete a triathlon', 'Improve swimming technique'],
        },
        isActive: true,
      },
      {
        username: 'taylor_yogi',
        email: 'taylor@fitness.com',
        password: 'hashed_password_5',
        firstName: 'Taylor',
        lastName: 'Yogi',
        profile: {
          bio: 'Yoga and wellness instructor',
          goals: ['Master advanced poses', 'Help others find peace'],
        },
        isActive: true,
      },
    ]);
    console.log(`✓ Created ${users.length} users`);

    // Seed teams
    console.log('\n🏆 Seeding teams...');
    const teams: TeamDoc[] = await Team.insertMany([
      {
        name: 'Morning Runners',
        description: 'Early morning running group for 5K and 10K enthusiasts',
        owner: users[0]._id,
        members: [users[0]._id, users[1]._id, users[2]._id],
        isPublic: true,
      },
      {
        name: 'Cycling Crew',
        description: 'Weekend bike rides on scenic routes',
        owner: users[1]._id,
        members: [users[1]._id, users[0]._id, users[3]._id],
        isPublic: true,
      },
      {
        name: 'Gym Warriors',
        description: 'Strength training and muscle building community',
        owner: users[2]._id,
        members: [users[2]._id, users[3]._id, users[4]._id],
        isPublic: false,
      },
      {
        name: 'Triathlon Squad',
        description: 'Training together for triathlons',
        owner: users[3]._id,
        members: [users[3]._id, users[0]._id, users[1]._id],
        isPublic: true,
      },
    ]);
    console.log(`✓ Created ${teams.length} teams`);

    // Update users with team references
    await User.updateMany(
      { _id: users[0]._id },
      { teams: [teams[0]._id, teams[1]._id, teams[3]._id] }
    );
    await User.updateMany(
      { _id: users[1]._id },
      { teams: [teams[0]._id, teams[1]._id, teams[3]._id] }
    );
    await User.updateMany(
      { _id: users[2]._id },
      { teams: [teams[0]._id, teams[2]._id] }
    );
    await User.updateMany(
      { _id: users[3]._id },
      { teams: [teams[1]._id, teams[2]._id, teams[3]._id] }
    );
    await User.updateMany(
      { _id: users[4]._id },
      { teams: [teams[2]._id] }
    );

    // Seed activities
    console.log('\n🏃 Seeding activities...');
    const now = new Date();
    const activities = await Activity.insertMany([
      {
        user: users[0]._id,
        type: 'running',
        duration: 45,
        distance: 7.5,
        calories: 450,
        intensity: 'high',
        date: new Date(now.getTime() - 0 * 24 * 60 * 60 * 1000),
        notes: 'Great morning run, felt energetic',
        team: teams[0]._id,
      },
      {
        user: users[0]._id,
        type: 'running',
        duration: 60,
        distance: 10,
        calories: 650,
        intensity: 'high',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        notes: 'Long run, maintained steady pace',
        team: teams[0]._id,
      },
      {
        user: users[1]._id,
        type: 'cycling',
        duration: 90,
        distance: 45,
        calories: 800,
        intensity: 'high',
        date: new Date(now.getTime() - 0 * 24 * 60 * 60 * 1000),
        notes: 'Weekend ride with beautiful views',
        team: teams[1]._id,
      },
      {
        user: users[1]._id,
        type: 'cycling',
        duration: 120,
        distance: 65,
        calories: 1200,
        intensity: 'high',
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        notes: 'Challenging route, great workout',
        team: teams[1]._id,
      },
      {
        user: users[2]._id,
        type: 'gym',
        duration: 75,
        distance: 0,
        calories: 500,
        intensity: 'high',
        date: new Date(now.getTime() - 0 * 24 * 60 * 60 * 1000),
        notes: 'Upper body strength training',
        team: teams[2]._id,
      },
      {
        user: users[2]._id,
        type: 'gym',
        duration: 60,
        distance: 0,
        calories: 450,
        intensity: 'moderate',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        notes: 'Core and leg workout',
        team: teams[2]._id,
      },
      {
        user: users[3]._id,
        type: 'swimming',
        duration: 50,
        distance: 2,
        calories: 600,
        intensity: 'high',
        date: new Date(now.getTime() - 0 * 24 * 60 * 60 * 1000),
        notes: 'Triathlon prep swim',
        team: teams[3]._id,
      },
      {
        user: users[3]._id,
        type: 'running',
        duration: 40,
        distance: 6,
        calories: 400,
        intensity: 'moderate',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        notes: 'Easy recovery run',
        team: teams[3]._id,
      },
      {
        user: users[4]._id,
        type: 'yoga',
        duration: 60,
        distance: 0,
        calories: 200,
        intensity: 'low',
        date: new Date(now.getTime() - 0 * 24 * 60 * 60 * 1000),
        notes: 'Vinyasa flow session',
        team: teams[2]._id,
      },
      {
        user: users[4]._id,
        type: 'yoga',
        duration: 45,
        distance: 0,
        calories: 150,
        intensity: 'low',
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        notes: 'Relaxing yoga for flexibility',
        team: teams[2]._id,
      },
    ]);
    console.log(`✓ Created ${activities.length} activities`);

    // Seed workouts
    console.log('\n💪 Seeding workouts...');
    const workouts: WorkoutDoc[] = await Workout.insertMany([
      {
        user: users[2]._id,
        name: 'Full Body Strength',
        description: 'Complete workout routine for all major muscle groups',
        exercises: [
          {
            name: 'Squats',
            sets: 4,
            reps: 8,
            notes: 'Heavy weight, controlled movements',
          },
          {
            name: 'Bench Press',
            sets: 4,
            reps: 6,
            notes: 'Power and strength focus',
          },
          {
            name: 'Deadlifts',
            sets: 3,
            reps: 5,
            notes: 'Form is critical',
          },
          {
            name: 'Pull-ups',
            sets: 3,
            reps: 10,
            notes: 'Or assisted if needed',
          },
        ],
        difficulty: 'advanced',
        category: 'strength',
        estimatedDuration: 90,
        isPublic: true,
        likes: [users[0]._id, users[3]._id],
      },
      {
        user: users[0]._id,
        name: 'HIIT Cardio Blast',
        description: 'High intensity interval training for maximum calorie burn',
        exercises: [
          {
            name: 'Burpees',
            sets: 4,
            reps: 15,
            notes: 'Full body explosive movement',
          },
          {
            name: 'Mountain Climbers',
            sets: 4,
            reps: 30,
            notes: 'Keep core tight',
          },
          {
            name: 'Jump Squats',
            sets: 3,
            reps: 20,
            notes: 'Explosive power',
          },
          {
            name: 'High Knees',
            sets: 3,
            duration: 45,
            notes: 'Sprint in place',
          },
        ],
        difficulty: 'intermediate',
        category: 'cardio',
        estimatedDuration: 30,
        isPublic: true,
        likes: [users[1]._id, users[3]._id, users[4]._id],
      },
      {
        user: users[4]._id,
        name: 'Yoga Flow for Flexibility',
        description: 'Gentle yoga routine to improve flexibility and balance',
        exercises: [
          {
            name: 'Sun Salutation',
            sets: 5,
            notes: 'Warm up the body',
          },
          {
            name: 'Downward Dog',
            sets: 1,
            duration: 60,
            notes: 'Hold for 1 minute',
          },
          {
            name: 'Warrior Poses',
            sets: 2,
            duration: 45,
            notes: 'Build strength and balance',
          },
          {
            name: 'Pigeon Pose',
            sets: 2,
            duration: 90,
            notes: 'Deep hip stretch',
          },
        ],
        difficulty: 'beginner',
        category: 'flexibility',
        estimatedDuration: 60,
        isPublic: true,
        likes: [users[3]._id],
      },
      {
        user: users[1]._id,
        name: 'Cycling Endurance Training',
        description: 'Long distance cycling for building stamina',
        exercises: [
          {
            name: 'Steady State Ride',
            duration: 120,
            notes: 'Maintain consistent pace for 2 hours',
          },
          {
            name: 'Hill Repeats',
            sets: 5,
            duration: 300,
            notes: '5 minutes climbing, 5 minutes recovery',
          },
          {
            name: 'Sprint Intervals',
            sets: 8,
            duration: 60,
            notes: '1 minute hard, 2 minutes easy',
          },
        ],
        difficulty: 'intermediate',
        category: 'cardio',
        estimatedDuration: 180,
        isPublic: true,
        likes: [users[0]._id, users[3]._id],
      },
    ]);
    console.log(`✓ Created ${workouts.length} workouts`);

    // Seed leaderboard
    console.log('\n📊 Seeding leaderboard...');
    const leaderboardData = await Leaderboard.insertMany([
      {
        team: teams[0]._id,
        user: users[0]._id,
        rank: 1,
        totalActivities: 5,
        totalDuration: 180,
        totalDistance: 27.5,
        totalCalories: 2100,
        points: 500,
        streak: 5,
        lastActivityDate: new Date(),
        period: 'weekly',
      },
      {
        team: teams[0]._id,
        user: users[1]._id,
        rank: 2,
        totalActivities: 4,
        totalDuration: 210,
        totalDistance: 110,
        totalCalories: 2000,
        points: 450,
        streak: 3,
        lastActivityDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        period: 'weekly',
      },
      {
        team: teams[1]._id,
        user: users[1]._id,
        rank: 1,
        totalActivities: 4,
        totalDuration: 210,
        totalDistance: 110,
        totalCalories: 2000,
        points: 480,
        streak: 4,
        lastActivityDate: new Date(),
        period: 'weekly',
      },
      {
        team: teams[2]._id,
        user: users[2]._id,
        rank: 1,
        totalActivities: 3,
        totalDuration: 135,
        totalDistance: 0,
        totalCalories: 950,
        points: 420,
        streak: 2,
        lastActivityDate: new Date(),
        period: 'weekly',
      },
      {
        team: teams[2]._id,
        user: users[4]._id,
        rank: 2,
        totalActivities: 2,
        totalDuration: 105,
        totalDistance: 0,
        totalCalories: 350,
        points: 280,
        streak: 1,
        lastActivityDate: new Date(),
        period: 'weekly',
      },
      {
        team: teams[3]._id,
        user: users[3]._id,
        rank: 1,
        totalActivities: 2,
        totalDuration: 90,
        totalDistance: 8,
        totalCalories: 1000,
        points: 390,
        streak: 2,
        lastActivityDate: new Date(),
        period: 'weekly',
      },
      {
        team: teams[3]._id,
        user: users[0]._id,
        rank: 2,
        totalActivities: 3,
        totalDuration: 105,
        totalDistance: 17.5,
        totalCalories: 1050,
        points: 380,
        streak: 2,
        lastActivityDate: new Date(),
        period: 'weekly',
      },
    ]);
    console.log(`✓ Created ${leaderboardData.length} leaderboard entries`);

    // Summary statistics
    console.log('\n📈 Database Seeding Summary');
    console.log('═══════════════════════════════════════');
    console.log(`✓ Users: ${users.length}`);
    console.log(`✓ Teams: ${teams.length}`);
    console.log(`✓ Activities: ${activities.length}`);
    console.log(`✓ Workouts: ${workouts.length}`);
    console.log(`✓ Leaderboard Entries: ${leaderboardData.length}`);
    console.log('═══════════════════════════════════════');
    console.log('\n✅ Database seeding completed successfully!');
    console.log('\nTest data ready. You can now:');
    console.log('  - Start the backend: npm run dev');
    console.log('  - Query the API endpoints (see API.md)');
    console.log('  - Test with MongoDB Compass or mongosh');

    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  } catch (error) {
    console.error('\n❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
