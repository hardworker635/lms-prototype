import React from 'react';

function AdminOptions() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Options</h1>
      <div style={styles.buttonContainer}>
        <button style={styles.button}>Add new books</button>
        <button style={styles.button}>Remove books</button>
        <button style={styles.button}>View and Search books</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
  },
  title: {
    fontSize: '24px',
    marginBottom: '20px',
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  button: {
    padding: '10px 20px',
    fontSize: '18px',
    margin: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    cursor: 'pointer',
  },
};

export default AdminOptions;
