import axios from "axios";

const apiClient =axios.create({
    baseURL: 'http://localhost:8083/api/v1',
})

apiClient.interceptors.request.use(
    (config)=>{
        const token =localStorage.getItem('token');
        console.log('Request interceptor - Token:', token);
        if(token){
            config.headers.Authorization=`Bearer ${token}`
            console.log('Authorization header set:', config.headers.Authorization);
        } else {
            console.log('No token found in localStorage');
        }
        return config
    },
    (error)=>Promise.reject(error)
)


const methods = {
  get: (url) => apiClient.get(url).then(res => res.data),
  post: (url, body) => apiClient.post(url, body).then(res => res.data),
  put: (url, body) => apiClient.put(url, body).then(res => res.data),
  delete: (url) => apiClient.delete(url).then(res => res.data),
};
const mediaFile = {
  getAllMediaFilesByCategoryId: (id) => methods.get(`/getByCategory/${id}`),
  getAllMediaFiles: () => methods.get(`/media-files/getAll`),
};

const category = {
  getAllCategories: () => methods.get(`/categories/getAll`),
  getCategoryById: (id) => methods.get(`/categories/${id}`),
};

const auth = {
  login: (body) => methods.post("/auth/login", body),
  register: (body) => methods.post("/auth/register", body),
};

const performer={
  create:(body)=>methods.post("/performers",body),
  getAllPerformers:()=>methods.get("/performers"),
  getPerformerById:(id)=>methods.get(`/performers/${id}`),
}

const comment={
  createComment:(body)=>methods.post("/comments",body),
  getCommentByMediaFile:(id)=>methods.get(`/comments/${id}`),
}

const playList={
  create:(body)=>methods.post("/playlists",body),
  addMediaFileToPlayList:(body)=>methods.post("/playlists",body),
  getMyPlayList:()=>methods.get("/playlists"),

}

const listeningHistory={
  addToHistory:(body)=>methods.post("/history",body),
  getMyHistory:()=>methods.get("/history"),
  getRecentHistory:(limit)=>methods.get(`/history?limit=${limit}`),
}
const user ={
     getCurrentUser: () => methods.get("/users/getUserProfile"),
};
const requests = {
    mediaFile,
    auth,
    category,
    user,
    performer,
    comment,
    playList,
    listeningHistory
}

export { requests };
export default requests;