import axios from "axios";

const baseurl="http://localhost:5004/list";
class Services{
getAllRecords(){
    return axios.get(baseurl);
}
createRecord(newRec){
return axios.post(baseurl,newRec)
}
updateRecord(id, updtrec) {
    return axios.put(`${baseurl}/${id}`, updtrec);
  }
}const services=new Services();
export default services;