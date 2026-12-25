import express from 'express';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from './server/config.js';
import { apiRouter } from './server/routes.js';
import { errorHandler, notFound } from './server/middleware/errors.js';

const app=express();
const root=path.dirname(fileURLToPath(import.meta.url));
const publicDir=path.join(root,'public');
const distDir=path.join(root,'dist');
app.disable('x-powered-by');
app.use(helmet({contentSecurityPolicy:{directives:{imgSrc:["'self'",'https:','data:'],connectSrc:["'self'"],styleSrc:["'self'","'unsafe-inline'"]}}}));
app.use(express.json({limit:'7mb'}));
app.use('/api',apiRouter);
if(fs.existsSync(distDir))app.get('/showroom.html',(_req,res)=>res.sendFile(path.join(distDir,'index.html')));
app.use(express.static(publicDir,{index:false}));
if(fs.existsSync(distDir)){app.use(express.static(distDir));app.get('/{*path}',(req,res,next)=>req.path.startsWith('/api')?next():res.sendFile(path.join(distDir,'index.html')));}
app.use(notFound);
app.use(errorHandler);
app.listen(config.port,()=>console.log(`TORQ MOTORS disponível em http://localhost:${config.port}`));
