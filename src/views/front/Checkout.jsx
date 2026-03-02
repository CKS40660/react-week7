import axios from "axios";
import { useForm } from "react-hook-form";
import { useOutletContext } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Checkout() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const { getCart, cartProducts } = useOutletContext();
  const onSubmit = async (formData) => {
    try {
      const { name, email, tel, address, message } = formData;
      await axios.post(`${API_BASE}/api/${API_PATH}/order`, {
        data: {
          user: {
            name,
            email,
            tel,
            address,
          },
          message,
        },
      });
      alert("訂單建立成功！");
      getCart();
      reset();
    } catch (error) {
      console.error(error.response);
    }
  };
  return (
    <>
      <h2>結帳表單</h2>
      <div className="container w-50">
        <form className="text-start" onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              收件人姓名
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-control"
              placeholder="最少輸入兩字"
              {...register("name", { required: "請輸入收件人姓名。" })}
            />
            {errors.name && (
              <div className="text-danger">{errors.name.message}</div>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              aria-describedby="emailHelp"
              {...register("email", {
                required: "請輸入 Email。",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "請輸入有效的 Email。",
                },
              })}
            />
            {errors.email && (
              <p className="text-danger">{errors.email.message}</p>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="tel" className="form-label">
              聯絡電話
            </label>
            <input
              id="tel"
              name="tel"
              type="tel"
              className="form-control"
              {...register("tel", {
                required: "請輸入聯絡電話。",
                pattern: {
                  value: /^09\d{8}$/,
                  message: "請輸入有效的手機號碼（09xxxxxxxx）。",
                },
              })}
            />
            {errors.tel && <p className="text-danger">{errors.tel.message}</p>}
          </div>
          <div className="mb-3">
            <label htmlFor="address" className="form-label">
              收件地址
            </label>
            <input
              id="address"
              name="address"
              type="text"
              className="form-control"
              {...register("address", { required: "請輸入收件地址。" })}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              其他留言(選填)
            </label>
            <textarea
              id="message"
              name="message"
              className="form-control"
              placeholder="最多 200 字"
              rows={6}
              {...register("message", { maxLength: 200 })}
            />
          </div>
          <div className="d-flex">
            <button
              type="submit"
              className={`btn ms-auto ${
                cartProducts.length === 0 ? "btn-secondary" : "btn-primary"
              }`}
              disabled={cartProducts.length === 0}
            >
              送出訂單
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Checkout;
