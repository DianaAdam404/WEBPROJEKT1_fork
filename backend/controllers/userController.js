import userModel from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const UserController = {
    // Összes felhasználó lekérése
    async getAll(req, res) {
        try {
            const users = await userModel.getAll(); 
            res.json(users);
        } catch (error) {
            console.error('Error fetching users:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    // Felhasználó lekérése ID alapján
    async getById(req, res) {
        const { id } = req.params;
        try {
            const user = await userModel.getById(id);
            if (user) {
                res.json(user);
            } else {
                res.status(404).json({ error: 'Nincs ilyen felhasználó' });
            }
        } catch (error) {
            console.error('Error fetching user:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    // Új felhasználó regisztrálása
    async create(req, res) {
        const { email, password, name, phone, profileimage } = req.body;
        if (
            typeof email !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            email.length > 50 ||
            typeof password !== 'string' || password.length < 8 ||
            typeof name !== 'string' || !name.trim() || name.trim().length > 50
        ) {
            return res.status(400).json({ error: 'Érvényes email cím, legalább 8 karakteres jelszó és legfeljebb 50 karakteres név szükséges' });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = await userModel.create({
                email: email.trim(),
                password: hashedPassword,
                name: name.trim(),
                phone,
                profileimage
            });
            res.status(201).json(newUser);
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                res.status(400).json({ error: 'Ez az email cím már létezik' });
                return;
            }
            console.error('Error creating user:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    // Login
    async login(req, res) {
        const { email, password } = req.body;
        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ error: 'Az email és a jelszó megadása kötelező' });
        }

        try {
            const user = await userModel.getByEmail(email.trim());
            if (!user || !(await bcrypt.compare(password, user.password))) {
                return res.status(401).json({ error: 'Hibás email cím vagy jelszó' });
            }

            await userModel.updateLastLogin(user.id);
            const tokenPayload = { id: user.id, email: user.email, role: user.role };
            const accessToken = jwt.sign(tokenPayload, process.env.JWT_ACCESS_SECRET, { expiresIn: '10m' });
            const refreshToken = jwt.sign(tokenPayload, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });

            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            const { password: _password, ...publicUser } = user;
            res.json({ accessToken, refreshToken, user: publicUser });
        } catch (error) {
            console.error('Error during login:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async refreshToken(req, res) {
        const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
        if (!refreshToken) {
            return res.status(401).json({ error: 'Nincs frissítő token' });
        }

        try {
            const user = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
            const tokenPayload = { id: user.id, email: user.email, role: user.role };
            const accessToken = jwt.sign(tokenPayload, process.env.JWT_ACCESS_SECRET, { expiresIn: '10m' });
            const newRefreshToken = jwt.sign(tokenPayload, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });

            res.cookie('refreshToken', newRefreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            return res.json({ accessToken, refreshToken: newRefreshToken });
        } catch (error) {
            if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
                return res.status(401).json({ error: 'Érvénytelen frissítő token' });
            }
            console.error('Error refreshing token:', error);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    },
    async logout(req, res) {
        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });
        res.json({ message: 'Sikeres kijelentkezés' });
    },

    async profile(req, res) {
        try {
            const user = await userModel.getById(req.user.id);
            if (!user) {
                return res.status(404).json({ error: 'Nincs ilyen felhasználó' });
            }
            return res.json(user);
        } catch (error) {
            console.error('Error fetching profile:', error);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async test(req, res) {
        res.json({ message: 'Test endpoint is working!' });
    }
}

export default UserController;