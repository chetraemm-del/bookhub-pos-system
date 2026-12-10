const dotenv = require('dotenv');
dotenv.config();
const bcryptjs = require('bcryptjs');
const User = require('../models/user.model');
const connectDB = require('./db');

const seeSuperUser = async () => {
    try {
        await connectDB();
        const superUser = await User.findOne({email: process.env.SUPER_EMAIL});
        const hashedPassword = await bcryptjs.hash(process.env.SUPER_PASSWORD, 10);

        if(!superUser){
            const newSuperUser = new User({
                username: process.env.SUPER_USERNAME,
                email: process.env.SUPER_EMAIL,
                password: hashedPassword,
                role: 'super'
            });
            await newSuperUser.save();
            console.log('Super user created successfully');
        }
    } catch (error) {
        console.error('Error occurred while seeding super user:', error);
    }
}
seeSuperUser();