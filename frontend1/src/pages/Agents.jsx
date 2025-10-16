import React, {useEffect, useState} from 'react';
import { fetchAgents, createAgent } from '../api';
import pageStyles from '../CSS/PageStyles.module.css';
import styles from '../CSS/Agents.module.css';

// Component to manage and display agents
export default function Agents(){

  // Store list of agents
  const [agents,setAgents] = useState([]);
  // Form state for adding new agent
  const [form,setForm] = useState({name:'',email:'',mobile:'',password:''});

  // Fetch agents from the server
  async function load(){
    try{
      console.log("Loading agents...");
        const res = await fetchAgents();
        setAgents(res || []);
    }   
    catch(err){
        console.error('Error fetching agents:', err);
    }
    
  }

  // Load agents when component mounts
  useEffect(()=>{ load() }, []);

  // Handle new agent form submission
  async function submit(e){
    e.preventDefault();
    await createAgent(form);
    setForm({name:'',email:'',mobile:'',password:''}); // Reset form
    await load(); // Refresh agents list
  }

  return (
    <div className={styles.agentContainer}>
      <h2 className={pageStyles.pageTitle}>Agents</h2>
      {/* Form for adding new agents */}
      <form onSubmit={submit} className={styles.agentForm}>
        <input 
          placeholder='Name' 
          type='text' 
          value={form.name} 
          onChange={e=>setForm({...form,name:e.target.value})}
          required
        />
        <input 
          placeholder='Email' 
          type='email' 
          value={form.email} 
          onChange={e=>setForm({...form,email:e.target.value})}
          required
        />
        <input 
          placeholder='+91-1234567890' 
          type='tel'
          value={form.mobile} 
          onChange={e=>setForm({...form,mobile:e.target.value})}
          required
        />
        <input 
          placeholder='Password' 
          type='password' 
          value={form.password} 
          onChange={e=>setForm({...form,password:e.target.value})}
          required
        />
        <button type='submit' className={styles.submitButton}>Add Agent</button>
      </form>

      {/* Display list of agents */}
      <ul className={styles.agentList}>
        {agents.map(a => (
          <li key={a._id} className={styles.agentItem}>
            <div className={styles.agentInfo}>
              <span className={styles.agentName}>{a.name}</span>
              <span className={styles.agentEmail}>{a.email}</span>
              <span className={styles.agentMobile}>{a.mobile}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
