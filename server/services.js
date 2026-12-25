import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { db } from './db/database.js';
import { config } from './config.js';
import { ordersRepo, productsRepo, usersRepo } from './repositories.js';

const fail=(status,message)=>Object.assign(new Error(message),{status});
const token=(user)=>jwt.sign({sub:user.id,role:user.role},config.jwtSecret,{expiresIn:'8h'});
const uploadDirectory=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public/uploads/products');
export const authService={
  async register(data){if(usersRepo.byEmail(data.email))throw fail(409,'Já existe uma conta com este endereço de e-mail.');const passwordHash=await bcrypt.hash(data.password,12);const user=usersRepo.byId(usersRepo.create({...data,passwordHash}));return {token:token(user),user};},
  async login({email,password}){const row=usersRepo.byEmail(email);if(!row||!(await bcrypt.compare(password,row.password_hash)))throw fail(401,'E-mail ou palavra-passe incorrectos.');const user=usersRepo.byId(row.id);return {token:token(user),user};},
  updateProfile(id,name){usersRepo.rename(id,name);return usersRepo.byId(id);}
};

export const productService={
  list(query){const {rows,total}=productsRepo.list(query);return {products:rows,pagination:{page:query.page,limit:query.limit,total,pages:Math.ceil(total/query.limit)}};},
  uploadImage(dataUrl){
    const match=/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(dataUrl);
    if(!match)throw fail(400,'Escolha uma imagem JPEG, PNG ou WebP válida.');
    const [,mime,encoded]=match,buffer=Buffer.from(encoded,'base64');
    if(buffer.length>5*1024*1024)throw fail(413,'A imagem não pode exceder 5 MB.');
    const valid=mime==='image/png'?buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):mime==='image/jpeg'?buffer[0]===255&&buffer[1]===216&&buffer[2]===255:buffer.toString('ascii',0,4)==='RIFF'&&buffer.toString('ascii',8,12)==='WEBP';
    if(!valid)throw fail(400,'O conteúdo do ficheiro não corresponde ao formato da imagem.');
    const extension={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[mime];
    const filename=`${randomUUID()}.${extension}`;
    fs.mkdirSync(uploadDirectory,{recursive:true});
    fs.writeFileSync(path.join(uploadDirectory,filename),buffer,{flag:'wx'});
    return `/uploads/products/${filename}`;
  },
  create(sellerId,data){if(!productsRepo.categories().some((c)=>c.id===data.categoryId))throw fail(400,'Categoria inválida.');return productsRepo.get(productsRepo.create(sellerId,data));},
  update(sellerId,id,data){if(!productsRepo.owned(id,sellerId))throw fail(404,'Artigo não encontrado na sua loja.');if(!productsRepo.categories().some((c)=>c.id===data.categoryId))throw fail(400,'Categoria inválida.');productsRepo.update(id,data);return productsRepo.get(id);},
  remove(sellerId,id){if(!productsRepo.owned(id,sellerId))throw fail(404,'Artigo não encontrado na sua loja.');try{productsRepo.delete(id);}catch{throw fail(409,'Não é possível remover um artigo que já faz parte de uma encomenda.');}}
};

const checkout=db.transaction((buyerId,address,items)=>{
  const resolved=[];let total=0;
  for(const item of items){const p=db.prepare('SELECT id,seller_id,name,price_cents,stock FROM products WHERE id=?').get(item.productId);if(!p)throw fail(404,`O artigo ${item.productId} não existe.`);if(p.stock<item.quantity)throw fail(409,`Stock insuficiente para ${p.name}.`);resolved.push({product:p,quantity:item.quantity});total+=p.price_cents*item.quantity;}
  const orderId=Number(ordersRepo.create.run(buyerId,address,total).lastInsertRowid);
  const decrement=db.prepare('UPDATE products SET stock=stock-?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND stock>=?');
  for(const {product,quantity} of resolved){if(decrement.run(quantity,product.id,quantity).changes!==1)throw fail(409,`Stock alterado durante a compra de ${product.name}.`);ordersRepo.addItem.run(orderId,product.id,product.seller_id,product.name,product.price_cents,quantity);}
  return ordersRepo.get(orderId);
});
export const orderService={
  checkout:(buyerId,data)=>checkout(buyerId,data.address,data.items),
  buyerHistory:(id)=>ordersRepo.buyers(id).map((o)=>{
    const statuses=ordersRepo.sellerStatuses(o.id).map((entry)=>entry.status);
    const status=statuses.length&&statuses.every((value)=>value==='cancelled')?'cancelled':statuses.length&&statuses.every((value)=>value==='delivered')?'delivered':statuses.some((value)=>value==='shipped'||value==='delivered')?'shipped':statuses.some((value)=>value==='confirmed')?'confirmed':'pending';
    return {...o,status,items:ordersRepo.items(o.id)};
  }),
  sellerHistory:(id)=>ordersRepo.sellers(id).map((o)=>({...o,items:ordersRepo.items(o.id,id)})),
  updateSellerStatus:(sellerId,orderId,status)=>{
    if(!ordersRepo.sellerOwns(orderId,sellerId))throw fail(404,'Encomenda não encontrada na sua loja.');
    const current=ordersRepo.sellerStatuses(orderId).find((entry)=>entry.seller_id===sellerId)?.status??'pending';
    const transitions={pending:['confirmed','cancelled'],confirmed:['shipped','cancelled'],shipped:['delivered'],delivered:[],cancelled:[]};
    if(!transitions[current]?.includes(status))throw fail(409,'Esta alteração não é permitida a partir do estado actual.');
    ordersRepo.updateSellerStatus.run(orderId,sellerId,status);
    return {status};
  }
};

export const schemas={
  register:z.object({
    name:z.string().trim().min(2,{message:'O nome deve ter pelo menos 2 caracteres.'}).max(80,{message:'O nome não pode exceder 80 caracteres.'}),
    email:z.string().trim().email({message:'Introduza um endereço de e-mail válido.'}).max(254,{message:'O endereço de e-mail é demasiado longo.'}),
    password:z.string().min(8,{message:'A palavra-passe deve ter pelo menos 8 caracteres.'}).max(128,{message:'A palavra-passe não pode exceder 128 caracteres.'}),
    role:z.enum(['buyer','seller'],{message:'Escolha um perfil válido.'}).default('buyer')
  }),
  login:z.object({email:z.string().trim().email(),password:z.string().min(1)}),
  profile:z.object({name:z.string().trim().min(2).max(80)}),
  uploadImage:z.object({dataUrl:z.string().min(1).max(7_000_000)}),
  orderStatus:z.object({status:z.enum(['confirmed','shipped','delivered','cancelled'])}),
  product:z.object({categoryId:z.coerce.number().int().positive(),name:z.string().trim().min(3).max(120),description:z.string().trim().min(10).max(5000),priceCents:z.coerce.number().int().min(0),stock:z.coerce.number().int().min(0),imageUrl:z.string().trim().url().or(z.string().regex(/^\/uploads\/products\/[a-f0-9-]+\.(?:jpg|png|webp)$/)).or(z.literal(''))}),
  checkout:z.object({address:z.string().trim().min(10).max(500),items:z.array(z.object({productId:z.coerce.number().int().positive(),quantity:z.coerce.number().int().min(1).max(50)})).min(1).max(30)}),
  query:z.object({q:z.string().trim().max(120).optional().default(''),category:z.string().trim().optional().default(''),sort:z.enum(['newest','oldest','price_asc','price_desc']).optional().default('newest'),page:z.coerce.number().int().min(1).optional().default(1),limit:z.coerce.number().int().min(1).max(50).optional().default(12)})
};
