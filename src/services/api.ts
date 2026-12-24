import axios from 'axios'
export const api=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL||'',timeout:20000,headers:{Accept:'application/json','Content-Type':'application/json'}})
api.interceptors.request.use(config=>{const token=localStorage.getItem('rental_access_token');if(token)config.headers.Authorization='Bearer '+token;return config})
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401)localStorage.removeItem('rental_access_token');return Promise.reject(e)})