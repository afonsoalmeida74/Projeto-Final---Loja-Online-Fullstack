import { z } from 'zod';
import { db } from './db/database.js';
import { authService, orderService, productService, schemas } from './services.js';
import { productsRepo } from './repositories.js';
const idSchema=z.coerce.number().int().positive();
export const authController={
  register:async(req,res)=>res.status(201).json(await authService.register(schemas.register.parse(req.body))),
  login:async(req,res)=>res.json(await authService.login(schemas.login.parse(req.body))),
  me:(req,res)=>res.json({user:req.user}),
  update:(req,res)=>res.json({user:authService.updateProfile(req.user.id,schemas.profile.parse(req.body).name)})
};
export const productController={
  list:(req,res)=>res.json(productService.list(schemas.query.parse(req.query))),
  categories:(_req,res)=>res.json({categories:productsRepo.categories()}),
  detail:(req,res)=>{const id=idSchema.parse(req.params.id);const product=productsRepo.get(id);if(!product)throw Object.assign(new Error('Artigo não encontrado.'),{status:404});res.json({product});},
  mine:(req,res)=>res.json({products:productsRepo.mine(req.user.id)}),
  uploadImage:(req,res)=>res.status(201).json({imageUrl:productService.uploadImage(schemas.uploadImage.parse(req.body).dataUrl)}),
  create:(req,res)=>res.status(201).json({product:productService.create(req.user.id,schemas.product.parse(req.body))}),
  update:(req,res)=>res.json({product:productService.update(req.user.id,idSchema.parse(req.params.id),schemas.product.parse(req.body))}),
  remove:(req,res)=>{productService.remove(req.user.id,idSchema.parse(req.params.id));res.status(204).end();}
};
export const orderController={
  checkout:(req,res)=>res.status(201).json({order:orderService.checkout(req.user.id,schemas.checkout.parse(req.body))}),
  buyerHistory:(req,res)=>res.json({orders:orderService.buyerHistory(req.user.id)}),
  sellerHistory:(req,res)=>res.json({orders:orderService.sellerHistory(req.user.id)}),
  updateStatus:(req,res)=>res.json({order:orderService.updateSellerStatus(req.user.id,idSchema.parse(req.params.id),schemas.orderStatus.parse(req.body).status)})
};
export const userController={
  profile:authController.me,
  update:authController.update,
  favorites:(req,res)=>res.json({favorites:db.prepare('SELECT p.id,p.name,p.description,p.price_cents priceCents,p.stock,p.image_url imageUrl,c.name category,u.name sellerName FROM favorites f JOIN products p ON p.id=f.product_id JOIN categories c ON c.id=p.category_id JOIN users u ON u.id=p.seller_id WHERE f.user_id=? ORDER BY f.created_at DESC').all(req.user.id)}),
  addFavorite:(req,res)=>{const id=idSchema.parse(req.params.id);if(!productsRepo.get(id))throw Object.assign(new Error('Artigo não encontrado.'),{status:404});db.prepare('INSERT OR IGNORE INTO favorites(user_id,product_id) VALUES(?,?)').run(req.user.id,id);res.status(201).json({message:'Adicionado aos favoritos.'});},
  removeFavorite:(req,res)=>{db.prepare('DELETE FROM favorites WHERE user_id=? AND product_id=?').run(req.user.id,idSchema.parse(req.params.id));res.status(204).end();},
  myProducts:productController.mine
};
