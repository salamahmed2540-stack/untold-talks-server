require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const users = await User.create([
      {
        realName: 'Shaib Aktar Ahmed',
        username: 'soul_ai_author',
        penName: 'Soul AI',
        email: 'shaib@example.com',
        password: 'password123',
        bio: 'Author of "Mahiya The Hijab Girl". A voice for untold stories.',
        showRealName: true,
      },
      {
        realName: 'Alice Johnson',
        username: 'alice_dreams',
        penName: 'Dreamer',
        email: 'alice@example.com',
        password: 'password123',
        bio: 'Poet and writer. Sharing untold feelings through words.',
        showRealName: false,
      },
      {
        realName: 'Bob Williams',
        username: 'bob_stories',
        penName: 'Storyteller',
        email: 'bob@example.com',
        password: 'password123',
        bio: 'Crafting narratives that touch the soul.',
        showRealName: false,
      },
    ]);

    console.log(`Created ${users.length} users`);

    // Create posts
    const posts = await Post.create([
      {
        title: 'Whispers in the Dark',
        body: "Sometimes I wonder if anyone feels the same emptiness that I do. It's not sadness, it's a void that words can't fill. But today, I found solace in knowing that maybe, just maybe, someone out there understands this silence.",
        author: users[0]._id,
        tags: ['poetry', 'emotions'],
        emotionTags: ['melancholy', 'hopeful'],
        isAnonymous: false,
      },
      {
        title: 'The Weight of Unsaid Words',
        body: "I rehearsed this conversation a thousand times in my head. But when the moment came, silence felt safer than the truth. Now I'm left wondering—was I protecting them or myself?",
        author: users[1]._id,
        tags: ['confession', 'heartfelt'],
        emotionTags: ['sad', 'lost'],
        isAnonymous: false,
      },
      {
        title: 'Rays of Hope',
        body: "After the darkest night comes the brightest morning. I used to believe this was just a cliché, but today I truly felt it. The weight lifted, not because the problem disappeared, but because I found strength I didn't know I had. To anyone struggling: your sunrise is coming.",
        author: users[2]._id,
        tags: ['inspiration', 'growth'],
        emotionTags: ['hopeful', 'inspired'],
        isAnonymous: false,
      },
      {
        title: 'Nostalgia in October',
        body: "There's something about autumn that brings old memories rushing back. The golden leaves remind me of simpler times, of laughter that felt endless. I miss those days, but I'm grateful for the lessons they taught me.",
        author: users[0]._id,
        tags: ['memories', 'season'],
        emotionTags: ['nostalgic', 'grateful'],
        isAnonymous: true,
      },
      {
        title: 'A Letter to My Younger Self',
        body: "Dear younger me, stop trying to be perfect. Your scars will become your greatest strengths. The failures you fear? They're just plot twists in your story. Trust the journey, even when the path isn't clear.",
        author: users[1]._id,
        tags: ['letter', 'advice'],
        emotionTags: ['peaceful', 'inspired'],
        isAnonymous: false,
      },
      {
        title: 'Untold Anger',
        body: "I'm tired of swallowing my words. I'm tired of being the one who's always calm. Sometimes anger is valid, and sometimes silence is betrayal. Today, I choose my voice.",
        author: users[2]._id,
        tags: ['emotions', 'voice'],
        emotionTags: ['angry', 'hopeful'],
        isAnonymous: false,
      },
    ]);

    console.log(`Created ${posts.length} posts`);

    // Set up follow relationships
    users[1].following.push(users[0]._id);
    users[1].following.push(users[2]._id);
    users[0].followers.push(users[1]._id);
    users[2].followers.push(users[1]._id);

    await users[1].save();
    await users[0].save();
    await users[2].save();

    console.log('Set up follow relationships');

    // Add some likes
    posts[0].likes.push(users[1]._id, users[2]._id);
    posts[0].likesCount = 2;
    await posts[0].save();

    posts[2].likes.push(users[0]._id, users[1]._id);
    posts[2].likesCount = 2;
    await posts[2].save();

    console.log('Added likes to posts');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
