import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const onSubmit = async (formData) => {
    try {
      const rep = await axios.post(`${API_BASE}/admin/signin`, {
        username: formData.email,
        password: formData.password,
      });
      const { token, expired } = rep.data;
      document.cookie = `hexToken=${token};expires=${new Date(expired)};`;
      axios.defaults.headers.common.Authorization = `${token}`;
      //要改成後台連結
      navigate("/admin/product");
      reset();
    } catch (error) {
      console.error(error.response);
    }
  };
  return (
    <div className="container w-50 text-start">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-center">後台登入</h2>
        <div className="mb-3">
          <label>帳號</label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            placeholder="請輸入您的 Email"
            {...register("email", {
              required: "請輸入帳號。",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "請輸入有效的 Email 。",
              },
            })}
          />
          <p className="text-danger">{errors.email?.message}</p>
        </div>

        <div className="mb-3">
          <label>密碼</label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-control"
            placeholder="請輸入6-12位英數字"
            {...register("password", {
              required: "請輸入密碼。",
              pattern: {
                value: /^[a-zA-Z0-9]{6,12}$/,
                message: "請輸入6-12位英數字。",
              },
            })}
          />
          <p className="text-danger">{errors.password?.message}</p>
        </div>
        <button type="submit" className="btn btn-primary">
          登入
        </button>
      </form>

      <button
        type="button"
        className="btn btn-link mt-3"
        onClick={() => navigate("/")}
      >
        回前台首頁
      </button>
    </div>
  );
}

export default Login;
