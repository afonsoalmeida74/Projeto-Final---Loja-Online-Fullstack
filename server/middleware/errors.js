export function notFound(_req,_res,next) { next(Object.assign(new Error('Recurso não encontrado.'),{status:404})); }
export function errorHandler(error,_req,res,_next) {
  const status = error.status ?? (error.name === 'ZodError' ? 400 : 500);
  const details = error.name === 'ZodError' ? error.issues.map((i)=>({field:i.path.join('.'),message:i.message})) : undefined;
  if (status >= 500) console.error(error);
  const message = error.name === 'ZodError'
    ? (details[0]?.message ?? 'Verifique os dados introduzidos.')
    : (error.message ?? 'Ocorreu um erro interno.');
  res.status(status).json({error:{message,...(details?{details}:{})}});
}
