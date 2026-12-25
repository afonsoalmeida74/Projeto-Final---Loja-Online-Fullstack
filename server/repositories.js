import { db } from './db/database.js';

export const usersRepo = {
  byEmail:(email)=>db.prepare('SELECT * FROM users WHERE email=? COLLATE NOCASE').get(email),
  byId:(id)=>db.prepare('SELECT id,name,email,role,created_at AS createdAt FROM users WHERE id=?').get(id),
  create:({name,email,passwordHash,role})=>db.prepare('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)').run(name,email,passwordHash,role).lastInsertRowid,
  rename:(id,name)=>db.prepare('UPDATE users SET name=? WHERE id=?').run(name,id)
};

export const productsRepo = {
  list({q,category,sort,page,limit}) {
    const conditions=[];const args=[];
    if(q){conditions.push('(p.name LIKE ? OR p.description LIKE ?)');args.push(`%${q}%`,`%${q}%`);}
    if(category){conditions.push('c.slug=?');args.push(category);}
    const where=conditions.length?`WHERE ${conditions.join(' AND ')}`:'';
    const order={price_asc:'p.price_cents ASC,p.id ASC',price_desc:'p.price_cents DESC,p.id DESC',oldest:'p.created_at ASC,p.id ASC',newest:'p.created_at DESC,p.id DESC'}[sort]??'p.created_at DESC,p.id DESC';
    const total=db.prepare(`SELECT COUNT(*) count FROM products p JOIN categories c ON c.id=p.category_id ${where}`).get(...args).count;
    const rows=db.prepare(`SELECT p.id,p.seller_id sellerId,p.category_id categoryId,c.name category,c.slug categorySlug,p.name,p.description,p.price_cents priceCents,p.stock,p.image_url imageUrl,p.created_at createdAt,u.name sellerName FROM products p JOIN categories c ON c.id=p.category_id JOIN users u ON u.id=p.seller_id ${where} ORDER BY ${order} LIMIT ? OFFSET ?`).all(...args,limit,(page-1)*limit);
    return {rows,total};
  },
  get:(id)=>db.prepare('SELECT p.id,p.seller_id sellerId,p.category_id categoryId,c.name category,c.slug categorySlug,p.name,p.description,p.price_cents priceCents,p.stock,p.image_url imageUrl,p.created_at createdAt,u.name sellerName,u.email sellerEmail FROM products p JOIN categories c ON c.id=p.category_id JOIN users u ON u.id=p.seller_id WHERE p.id=?').get(id),
  categories:()=>db.prepare('SELECT id,name,slug FROM categories ORDER BY name').all(),
  owned:(id,sellerId)=>db.prepare('SELECT id FROM products WHERE id=? AND seller_id=?').get(id,sellerId),
  create:(sellerId,p)=>db.prepare('INSERT INTO products(seller_id,category_id,name,description,price_cents,stock,image_url) VALUES(?,?,?,?,?,?,?)').run(sellerId,p.categoryId,p.name,p.description,p.priceCents,p.stock,p.imageUrl).lastInsertRowid,
  update:(id,p)=>db.prepare('UPDATE products SET category_id=?,name=?,description=?,price_cents=?,stock=?,image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(p.categoryId,p.name,p.description,p.priceCents,p.stock,p.imageUrl,id),
  delete:(id)=>db.prepare('DELETE FROM products WHERE id=?').run(id),
  mine:(sellerId)=>db.prepare('SELECT p.id,p.category_id categoryId,c.name category,p.name,p.description,p.price_cents priceCents,p.stock,p.image_url imageUrl FROM products p JOIN categories c ON c.id=p.category_id WHERE p.seller_id=? ORDER BY p.created_at DESC,p.id DESC').all(sellerId)
};

export const ordersRepo = {
  create:db.prepare('INSERT INTO orders(buyer_id,address,total_cents) VALUES(?,?,?)'),
  addItem:db.prepare('INSERT INTO order_items(order_id,product_id,seller_id,product_name,unit_price_cents,quantity) VALUES(?,?,?,?,?,?)'),
  items:(id,sellerId)=>sellerId?db.prepare('SELECT * FROM order_items WHERE order_id=? AND seller_id=?').all(id,sellerId):db.prepare('SELECT * FROM order_items WHERE order_id=?').all(id),
  buyers:(id)=>db.prepare('SELECT * FROM orders WHERE buyer_id=? ORDER BY created_at DESC').all(id),
  sellers:(id)=>db.prepare("SELECT DISTINCT o.id,o.buyer_id,o.address,o.total_cents,o.created_at,COALESCE(s.status,'pending') status,u.name buyer_name FROM orders o JOIN order_items i ON i.order_id=o.id JOIN users u ON u.id=o.buyer_id LEFT JOIN seller_order_statuses s ON s.order_id=o.id AND s.seller_id=? WHERE i.seller_id=? ORDER BY o.created_at DESC,o.id DESC").all(id,id),
  get:(id)=>db.prepare('SELECT * FROM orders WHERE id=?').get(id),
  sellerOwns:(orderId,sellerId)=>db.prepare('SELECT 1 FROM order_items WHERE order_id=? AND seller_id=?').get(orderId,sellerId),
  sellerStatuses:(orderId)=>db.prepare("SELECT sellers.seller_id,COALESCE(statuses.status,'pending') status FROM (SELECT DISTINCT seller_id FROM order_items WHERE order_id=?) sellers LEFT JOIN seller_order_statuses statuses ON statuses.order_id=? AND statuses.seller_id=sellers.seller_id").all(orderId,orderId),
  updateSellerStatus:db.prepare("INSERT INTO seller_order_statuses(order_id,seller_id,status) VALUES(?,?,?) ON CONFLICT(order_id,seller_id) DO UPDATE SET status=excluded.status,updated_at=CURRENT_TIMESTAMP")
};
