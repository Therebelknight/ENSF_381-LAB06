import Controls from './Controls';
import UserList from './UserList';
import {useState, useEffect } from 'react';


function UserDirectoryPage() {
   const [users, setUsers] = useState([]);
   const [sortBy, setSortBy] = useState(null);
   const [viewMode, setViewMode] = useState("grid");

   const usersApi = "https://69a1dec02e82ee536fa26d2a.mockapi.io/users_api";

   useEffect(() => {
      fetch(usersApi).then(response => response.json()).then(data => setUsers(data));
   }, []);

   function handleDeleteClick(userId) {
      fetch(`${usersApi}/${userId}`, { method: "DELETE" })
         .then(res => {
            if (!res.ok) throw new Error("Delete failed");
            setUsers(prev => prev.filter(user => user.id !== userId));
         })
         .catch(err => console.error(err));
   }

   function handleSortByGroupClick() {
      var newArray = [...users]; 
      newArray.sort((a, b) => Number(a.user_group) - Number(b.user_group)); 
      setUsers(newArray);
   }

   function handleSortByIdClick() {
      var newArray = [...users]; 
      newArray.sort((a, b) => Number(a.id) - Number(b.id)); 
      setUsers(newArray);
   }

   function handleViewToggleClick() {
      if (viewMode === "grid"){
         setViewMode("list");
      } else {
         setViewMode("grid");
      }
   }

   return (
      <>
      <section className="panel">
      <h1>User Directory</h1>
      </section>

      <section className="panel">
      <h2>Controls</h2>
      <Controls 
      onDeleteClick={handleDeleteClick}
      onSortByGroupClick={handleSortByGroupClick}
      onSortByIdClick={handleSortByIdClick}
      onViewToggleClick={handleViewToggleClick}
      />
      </section>

      <section className="panel">
      <h2>All Users</h2>
      <UserList users={users} viewMode={viewMode} />
      </section>
      </>
   );
}

export default UserDirectoryPage;
