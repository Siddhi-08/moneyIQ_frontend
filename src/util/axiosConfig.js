import axios from "axios";
import { API_BASE_URL } from "./apiEndpoints";
const axiosConfig = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  },
});

const excludeEndpoints = ["/login", "/register","/status","/activate","/health"];

//request interceptor
axiosConfig.interceptors.request.use((config => {
  const shouldSkipToken=excludeEndpoints.some((endpoint)=>{
    return config.url?.includes(endpoint);

  });
  if(!shouldSkipToken){
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config
}), (error) => {
  return Promise.reject(error);
})

//response interceptor
axiosConfig.interceptors.response.use((response) => {
  return response;
}, (error) => {
  if(error.response){
  if (error.response.status === 401) {
    window.location.href = "/login";
  }else if(error.response.status===500){
    console.error("Server error:", error.response.data);
  } 
}
else if(error.code==="ECONNABORTED"){
  console.error("Request timeout:", error.message);
}
return Promise.reject(error);
});

export default axiosConfig;