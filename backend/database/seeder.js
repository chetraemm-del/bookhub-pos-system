
const dotenv = require('dotenv');
dotenv.config();

const bcryptjs = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/user.model');
const connectDB = require('./db');

const seedSuperUser = async () => {
    try {
        await connectDB();

        const existingUser = await User.findOne({
            email: process.env.SUPER_EMAIL
        });

        if (existingUser) {
            console.log('Super user already exists');
            return;
        }

        const hashedPassword = await bcryptjs.hash(
            process.env.SUPER_PASSWORD,
            10
        );

        const newSuperUser = new User({
            username: process.env.SUPER_USERNAME,
            email: process.env.SUPER_EMAIL,
            password: hashedPassword,
            role: 'super'
        });

        await newSuperUser.save();

        console.log('Super user created successfully');
    } catch (error) {
        console.error('Error occurred while seeding:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedSuperUser();
