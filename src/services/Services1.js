import axios from "axios";

const baseurl="http://localhost:5005/altlist";
class Services1{
getAllRecords(){
    return axios.get(baseurl)
}
createRecord(newRec1){
return axios.post(baseurl,newRec1)
}
updateRecord(id, updtrec1) {
    return axios.put(`${baseurl}/${id}`, updtrec1);
  }
}const services1=new Services1();
export default services1;