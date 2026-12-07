import argon from "argon2";
import { NotFoundError } from "../utils/error.js";
import JWT from "jsonwebtoken";
import pool from "../config/db.js";

class AuthService {
  async login(req, next) {
    const { phone, password } = req.body;

    let existUser = await pool.query("select * from admins where phone = $1", [
      phone,
    ]);

    if (!existUser.rows.length) {
      existUser = await pool.query("select * from teachers where phone = $1", [
        phone,
      ]);

      if (!existUser.rows.length) {
        return next(new NotFoundError(404, "User is not found, try again"));
      }
    }

    const isMatch = await argon.verify(existUser.rows[0].password, password);
    if (!isMatch) {
      return next(new NotFoundError(404, "Phone or password is incorrect"));
    }

    let user = existUser.rows[0];

    return {
      status: 201,
      message: "You are seccesfully login!",
      role: user.role,
      accessToken: JWT.sign(
        { id: user.id, phone: user.phone, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "30m" },
      ),
      refreshToken: JWT.sign(
        { id: user.id, phone: user.phone, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "24h" },
      ),
    };
  }
}

const authService = new AuthService();
export default authService;