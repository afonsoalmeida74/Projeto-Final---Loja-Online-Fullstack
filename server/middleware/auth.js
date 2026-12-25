import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { db } from '../db/database.js';

export function requireAuth(req,_res,next) {
  try {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i,'');
    if (!token) throw Object.assign(new Error('Inicie sessão para continuar.'),{status:401});
    const payload = jwt.verify(token,config.jwtSecret);
    const user = db.prepare('SELECT id,name,email,role FROM users WHERE id=?').get(payload.sub);
    if (!user) throw Object.assign(new Error('A conta não existe.'),{status:401});
    req.user = user; next();
  } catch (error) { next(error.status ? error : Object.assign(new Error('Sessão inválida ou expirada.'),{status:401})); }
}
export const requireRole = (role) => (req,_res,next) => req.user?.role === role ? next() : next(Object.assign(new Error('Não tem autorização para esta acção.'),{status:403}));
