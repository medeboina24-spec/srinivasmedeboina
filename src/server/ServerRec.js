import axios from "axios";

const baseURL="http://localhost:5000/details";
class ServerRec{
    getalldetails(){
        return axios.get(baseURL);
    }
    
      createProduct(newrec) {
    return axios.post(baseURL, newrec);
  }
  deleteProduct(id) {
    return axios.delete(`${baseURL}/${id}`);
    
  }
  updateProduct(id, updtrec) {
    return axios.put(`${baseURL}/${id}`, updtrec);
  }
   getproductbyid(id){
      return axios.get(`${baseURL}/${id}`)
    }


} 
const serverRec = new ServerRec();
export default serverRec;

