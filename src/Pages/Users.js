import { useEffect, useState } from "react";
import UserCard from "../Components/UserCard";
import SearchBar from "../Components/SearchBar";
import Pagination from "../Components/Pagination";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const usersPerPage = 6;

  // ✅ Fetch users
  useEffect(() => {
    setLoading(true);
    // fetch("https://reqres.in/api/users?per_page=12")
    //above API url have the cloudflare robot check so i have used below api url
    fetch("https://dummyjson.com/users")
      .then(res => {
        console.log("res=",res)
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then(data => {
        console.log("data=",data);
        setUsers(data.users);
        setError("");
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // ✅ Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // ✅ Reset page on search
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // ✅ Filter users
  const filteredUsers = users.filter(user =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase()) ||
    user.email.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // ✅ Pagination logic
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  return (
    <>
      <SearchBar search={search} setSearch={setSearch} />

      {loading && <p>Loading users...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {currentUsers.length > 0 ? (
            currentUsers.map(user => (
              <UserCard key={user.id} user={user} />
            ))
          ) : (
            <p>No user found</p>
          )}
        </div>
      )}

      {!loading && !error && filteredUsers.length > usersPerPage && (
        <Pagination
          totalUsers={filteredUsers.length}
          usersPerPage={usersPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </>
  );
};

export default Users;
