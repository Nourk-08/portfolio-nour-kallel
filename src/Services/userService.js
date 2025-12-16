import api from "../api/axios";

export const getUsers = () => api.get("/users");
export const getUser = (id) => api.get(`/users/${id}`);
export const createUser = (payload) => api.post("/users"
,payload);
export const updateUser = (id, payload) => api.put(`/users/${id}`
,payload);
export const deleteUser = (id) => api.delete(`/users/${id}`);
import { getUsers } from "../../services/userService";

useEffect(() => {
const fetchUsers = async () => {
try {
const res = await getUsers();
setUsers(res.data.data || []);
} catch (e) {
setUsers([]);
}
};
fetchUsers();
}, []);