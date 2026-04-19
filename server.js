const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DATABASE CONNECTION 
const sequelize = new Sequelize ({
    dialect: 'sqlite',
    storage: 'database.sqlite'
});

// USER MODEL
const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    name: {type: DataTypes.STRING, allowNull: false },
    registration_number: {type: DataTypes.STRING, unique: true },
    email: { type: DataTypes.STRING, unique: true},
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('student' , 'staff'), allowNull: false }
});

// REGISTER ENDPOINT
app.post('/api/v1/auth/register', async (req, res) => {
    try {
    console.log('Request body: ', req.body);
        const { name, registration_number, email, password, role} = req.body;

        // STUDENT VALIDATION
        if (role === 'student') {
            if(!registration_number) {
                return res.status(400).json({error: 'Registration number required'});
            }
            const existing = await User.findOne({ where: { registration_number } });
            if(existing) return res.status(400).json({ error: 'Registration number already exists'});
        }
        // STAFF VALIDATION
        else if (role === 'staff') {
            if (!email || !email.endsWith('@unima.staff')) {
                return res.status(400).json(({error: 'Valid @Unima.staff email required' }));
            }
            const existing = await User.findOne({ where: { email } });
            if (existing) return res.status(400).json({ error: 'Email already exists' });
        }
        else {
            return res.status(400).json({ error: 'Role must be student or staff' });
        }
        // HASH PASSWORD & CREATE USER
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            registration_number: role === 'student' ? registration_number : null,
            email: role === 'staff' ? email : null,
            password: hashedPassword,
            role
        });

        // GENERATE TOKEN
        const token = jwt.sign({ id: uStringser.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7days'});

        // RESPONSE
        res.status(201).json({
            success: true,
            message: '${role} registered successfully',
            User: {  
                id: user.id,
                name: user.name,
                registration_number: user.registration_number,
                email: user.email,
                role: user.role
            },
            token
        });
        
        
    }catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// test endpoint
app.get('/'), (req, res) => {
    res.json({ message: 'RAPID SYSTEM API is running!'});
}

// START SERVER
sequelize.sync().then(() => {
    app.listen(5000, () => console.log('server running on http://localhost:5000'));
    console.log('Register endpoint: POST http:??localhost:5000/api/v1/auth/register');
});