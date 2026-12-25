export async function api(path,options={}){
  const token=localStorage.getItem('motora-token');
  const response=await fetch(`/api${path}`,{...options,headers:{...(options.body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:`Bearer ${token}`}:{})},body:options.body?JSON.stringify(options.body):undefined});
  if(response.status===204)return null;
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data.error?.message??'Ocorreu um erro. Tente novamente.');
  return data;
}
