import React, { useEffect, useState } from "react";
import { getAgentContactList, deleteContact } from "../api";
import styles from "../CSS/Dashboard.module.css";

const Dashboard = () => {
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);


  const fetchData = async () => {
      try {
        const res = await getAgentContactList();
        const data = await res.json();
        setAgents(data  || []);
        console.log('fethed' + res);
      } catch (err) {
        console.error('Error fetching data:', err);
        throw new Error(`Failed to load agents: ${err.message}`);
      }
    };
 useEffect(() => {
    fetchData();
  }, []);


  const handleDeleteContact = async (id) => {
    try {
      setIsDeleting(true);

      setDeletingId(id);
      await deleteContact(id);
      await fetchData();
    } catch (err) {
      console.error('Error deleting contact:', err);
      alert('Failed to delete contact');
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  };

return (
    <div className={styles.dashboard}>
      <h2 className={styles.title}>Agent Distribution Dashboard</h2>

      <table className={styles.table}>
        <thead className={styles.thead}>
          <tr>
            <th className={styles.th}>Agent Name</th>
            <th className={styles.th}>Email</th>
            <th className={styles.th}>Total Contacts</th>
            <th className={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {agents.map((agent) => (
            <tr key={agent.agentId} className={styles.tr}>
              <td className={styles.td}>{agent.name}</td>
              <td className={styles.td}>{agent.email}</td>
              <td className={styles.td} style={{ textAlign: 'center' }}>{agent.totalContacts}</td>
              <td className={styles.td} style={{ textAlign: 'center' }}>
                <button
                  onClick={() =>
                    setSelectedAgent(
                      selectedAgent === agent.agentId ? null : agent.agentId
                    )
                  }
                  className={styles.button}
                >
                  {selectedAgent === agent.agentId ? "Hide" : "View Contacts"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Show contacts below each agent */}
      {agents.map(
        (agent) =>
          selectedAgent === agent.agentId && (
            <div key={agent.agentId} className={styles.contactsSection}>
              <div className={styles.contactsTitle}>
                <span>Contacts for {agent.name}</span>
                <span className={styles.contactCount}>{agent.totalContacts} contacts</span>
              </div>
              <table className={styles.table}>
                <thead className={styles.thead}>
                  <tr>
                    <th className={styles.th}>First Name</th>
                    <th className={styles.th}>Phone</th>
                    <th className={styles.th}>Notes</th>
                    <th className={styles.th}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {agent.contacts.map((contact, i) => (
                    <tr key={i} className={styles.tr}>
                      <td className={styles.td}>{contact.firstName}</td>
                      <td className={styles.td}>{contact.phone}</td>
                      <td className={styles.td}>{contact.notes}</td>
                      <td className={styles.td} style={{ textAlign: 'center' }}>
                        <button
                          onClick={() => handleDeleteContact(contact._id)}
                          disabled={isDeleting && deletingId === contact._id}
                          className={styles.deleteButton}
                          style={{ opacity: isDeleting && deletingId === contact._id ? 0.6 : 1 }}
                        >
                          {isDeleting && deletingId === contact._id ? 'Deleting...' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
      )}
    </div>
  );
};

export default Dashboard;
