const Group = require('../models/Group');

const seedCommunities = async () => {
  try {
    const generalGroup = await Group.findOne({ name: 'General' });
    
    if (!generalGroup) {
      const newGeneral = new Group({
        name: 'General',
        description: 'A global space for thoughtful discussion on any topic.',
        creator: null, // System created
        members: []
      });
      await newGeneral.save();
      console.log('✅ Default "General" community created.');
    }
  } catch (err) {
    console.error('❌ Error seeding communities:', err.message);
  }
};

module.exports = seedCommunities;
