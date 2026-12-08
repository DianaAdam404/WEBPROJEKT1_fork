import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import multer from "multer";
import { unlink } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/images/"); // A fájlok a public/images mappába kerüljenek
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname); // A fájl neve az aktuális timestamp + eredeti fájlnév lesz
    },
});

const upload = multer({ storage: storage });

function runSingleUpload(req, res, fieldName) {
    return new Promise((resolve, reject) => {
        upload.single(fieldName)(req, res, (err) => {
            if (err) {
                return reject(err);
            }
            resolve(req.file || null);
        });
    });
}

const UserController = {
    // Összes felhasználó lekérése
    async getAll(req, res) {
        try {
            const users = await userModel.getAll();
            res.json(users);
        } catch (error) {
            console.error("Error fetching users:", error);
            res.status(500).json({ error: "Internal Server Error" });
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
                res.status(404).json({ error: "Nincs ilyen felhasználó" });
            }
        } catch (error) {
            console.error("Error fetching user:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    async getProfile(req, res) {
        try {
            const user = await userModel.getProfileById(req.user.id);
            if (!user) {
                return res.status(404).json({ error: "Nincs ilyen felhasználó" });
            }
            return res.json(user);
        } catch (error) {
            console.error("Error fetching profile:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    },

    async updateProfile(req, res) {
        const { id } = req.user;
        const { name, phone } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({ error: "A név megadása kötelező" });
        }

        try {
            const currentUser = await userModel.getProfileById(id);
            if (!currentUser) {
                return res.status(404).json({ error: "Nincs ilyen felhasználó" });
            }

            const updatedUser = await userModel.updateProfile(id, {
                name: name.trim(),
                phone: phone ?? currentUser.phone,
                profileimage: req.file?.filename ?? currentUser.profileimage
            });
            if (!updatedUser) {
                return res.status(404).json({ error: "Nincs ilyen felhasználó" });
            }

            if (
                req.file &&
                currentUser.profileimage &&
                currentUser.profileimage !== updatedUser.profileimage
            ) {
                const oldImagePath = path.join(
                    __dirname,
                    "..",
                    "public",
                    "images",
                    path.basename(currentUser.profileimage)
                );
                try {
                    await unlink(oldImagePath);
                } catch (error) {
                    console.error("Error removing old profile image:", error);
                }
            }

            return res.status(200).json(updatedUser);
        } catch (error) {
            console.error("Error updating profile:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    },

    // Új felhasználó hozzáadása
    async create(req, res) {
        //multer middleware használata a profilkép feltöltéséhez
        console.log(req.file);

        const { email, password, name, phone } = req.body;
        const profileimage = req.file ? req.file.filename : null; // Ha van feltöltött fájl, akkor a fájl neve, különben null

        console.log("Creating user with data:", {
            email,
            password,
            name,
            phone,
            profileimage,
        }); // Debugging log
        if (!email || !password || !name) {
            return res.status(400).json({ error: "Hiányzó mezők" });
        }
        const hashedPassword = await bcrypt.hash(password, 10); // Jelszó hash-elése 60 charakter hosszúra
        try {
            const newUser = await userModel.create({
                email,
                password: hashedPassword,
                name,
                phone,
                profileimage,
            });
            res.status(201).json(newUser);
        } catch (error) {
            if (error.code === "ER_DUP_ENTRY") {
                return res
                    .status(400)
                    .json({ error: "Ez az email cím már létezik" });
            }
            console.error("Error creating user:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    },

    // Login
    async login(req, res) {
        const { email, password } = req.body;
        console.log(req.body);
        try {
            const user = await userModel.getByEmail(email);
            if (!user) {
                res.status(404).json({ error: "Nincs ilyen felhasználó" });
                return;
            }
            console.log("User found:", user); // Debugging log
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                res.status(401).json({ error: "Hibás jelszó" });
                return;
            }
            await userModel.updateLastLogin(user.id); // lastlogin frissítése

            const accessToken = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                process.env.JWT_ACCESS_SECRET,
                { expiresIn: "10m" },
            );
            const refreshToken = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                process.env.JWT_REFRESH_SECRET,
                { expiresIn: "7d" },
            );

            res.cookie("refreshToken", refreshToken, {
                httpOnly: true, // Csak a szerver férhet hozzá, nem a kliens oldali JavaScript
                secure: false, // Csak HTTPS-en keresztül küldhető
                //  sameSite: 'strict', // CSRF elleni védelem (Cross-Site Request Forgery)
                sameSite: "lax", // A cookie-t a böngésző minden kérésekor elküldi, de a harmadik fél oldalakról érkező kérések esetén nem
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 nap
            });

            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 10 * 60 * 1000, // 10 perc
            });

            res.json({ message: "Sikeres bejelentkezés" });
        } catch (error) {
            console.error("Error during login:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    async refreshToken(req, res) {
        console.log("Refresh token request received", req.cookies);
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            return res.status(401).json({ error: "Nincs frissítő token" }); //401 Unauthorized
        }

        jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET,
            (err, user) => {
                if (err) {
                    return res
                        .status(401)
                        .json({ error: "Érvénytelen frissítő token" }); //401 Unauthorized
                }
                const newAccessToken = jwt.sign(
                    { id: user.id, email: user.email, role: user.role },
                    process.env.JWT_ACCESS_SECRET,
                    { expiresIn: "10m" },
                );

                res.cookie("accessToken", newAccessToken, {
                    httpOnly: true,
                    secure: false,
                    sameSite: "strict",
                    maxAge: 10 * 60 * 1000, // 10 perc
                });
                res.json({ message: "Sikeres token frissítés" });
            },
        );
    },
    async logout(req, res) {
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
        });
        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
        });
        res.json({ message: "Sikeres kijelentkezés" });
    },

    async test(req, res) {
        res.json({ message: "Test endpoint is working!" });
    },
};

export default UserController;
