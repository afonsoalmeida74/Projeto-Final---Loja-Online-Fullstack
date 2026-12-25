import bcrypt from 'bcryptjs';
import { db } from './database.js';

const categories=[['Supernaked','supernaked'],['SuperSport & Sport','supersport'],['Adventure','adventure'],['Modelos para carta A2','a2'],['Equipamento','equipamento']];
const addCategory=db.prepare('INSERT INTO categories(name,slug) VALUES(?,?) ON CONFLICT(slug) DO NOTHING');
for(const category of categories)addCategory.run(...category);
async function user(name,email,password,role){let row=db.prepare('SELECT id FROM users WHERE email=?').get(email);if(row)return Number(row.id);const passwordHash=await bcrypt.hash(password,10);return Number(db.prepare('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)').run(name,email,passwordHash,role).lastInsertRowid);}
const sellerId=await user('Stand TORQ MOTORS','vendedor@motora.test','MotoraVendedor2026!','seller');
await user('Cliente de Demonstração','comprador@motora.test','MotoraComprador2026!','buyer');
const products=[
 ['Supernaked','Kawasaki Z900','Uma naked de presença forte para a cidade e a estrada.',1049000,4,'https://www.kawasaki.pt/content/dam/products/pim/studio/Resource_320196_26ZR900S_40TGY1DRF3CG_A.jpg/_jcr_content/renditions/cq5dam.thumbnail.600.600.png'],
 ['Adventure','Yamaha Ténéré 700','Uma trail de inspiração rally para estrada e fora de estrada.',1149000,3,'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85'],
 ['Modelos para carta A2','Honda CB500 Hornet','Uma naked ágil com motor compatível com os limites A2.',699000,5,'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85'],
 ['SuperSport & Sport','Yamaha R7','Uma desportiva de média cilindrada com carenagem integral.',1049000,2,'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85']
];
const addProduct=db.prepare('INSERT INTO products(seller_id,category_id,name,description,price_cents,stock,image_url) SELECT ?,c.id,?,?,?,?,? FROM categories c WHERE c.name=? AND NOT EXISTS(SELECT 1 FROM products WHERE name=?)');
for(const [category,name,description,price,stock,imageUrl] of products)addProduct.run(sellerId,name,description,price,stock,imageUrl,category,name);
console.log('Seed concluído. Demonstração: vendedor@motora.test / MotoraVendedor2026!; comprador@motora.test / MotoraComprador2026!');
