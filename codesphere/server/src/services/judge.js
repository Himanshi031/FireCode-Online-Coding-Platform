import axios from 'axios';
const ids={javascript:63,python:71,java:62,cpp:54};
export async function execute({code,language}){const url=process.env.JUDGE0_URL;if(!url)throw new Error('JUDGE0_URL is not configured');const headers={};if(process.env.JUDGE0_API_KEY)headers['X-RapidAPI-Key']=process.env.JUDGE0_API_KEY;const {data}=await axios.post(`${url.replace(/\/$/,'')}/submissions?base64_encoded=false&wait=true`,{source_code:code,language_id:ids[language],stdin:''},{headers,timeout:25000});return data;}
