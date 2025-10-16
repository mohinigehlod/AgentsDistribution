import React, {useState} from 'react';
import { uploadFile } from '../api';
import styles from '../CSS/PageStyles.module.css';

export default function Upload(){
  const [file,setFile] = useState(null);
  const [msg,setMsg] = useState('');

  async function submit(e){
    e.preventDefault();
    if(!file) return setMsg('Please choose a file');
    const form = new FormData();
    form.append('file', file);
    const res = await uploadFile(form);
    setMsg(res.message || JSON.stringify(res));
  }

  return (
    <div className='container'>
      <h2 className={styles.pageTitle}>Upload CSV / XLSX</h2>
      <form onSubmit={submit}>
        <input type='file' accept='.csv,.xlsx,.xls' onChange={e=>setFile(e.target.files[0])} />
        <button type='submit'>Upload & Distribute</button>
      </form>
      {msg && <div>{msg}</div>}
    </div>
  );
}


