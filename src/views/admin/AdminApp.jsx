import axios from "axios";
import { useEffect, useRef, useState } from "react";
import * as bootstrap from "bootstrap";
import Product from "./ProductAdmin";
import ProductModal from "../../components/ProductModal";
import TemplateModal from "../../components/TemplateModal";
import AlertModal from "../../components/AlertModal";
import useMessage from "../../hooks/useMessage";

// 定義參數
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

// 宣告空白productForm
const emptyProduct = {
  id: "",
  title: "",
  category: "",
  content: "",
  description: "",
  imageUrl: "",
  imagesUrl: [],
  price: 0,
  origin_price: 0,
  unit: "個",
  is_enabled: false,
  storageNum: 0,
};

function AdminApp() {
  const { showSuccess, showError } = useMessage();
  // 設定products預設值
  const [products, setProducts] = useState([]);
  // 取得products資料，呼叫API
  const getData = async () => {
    try {
      const rep = await axios.get(`${API_BASE}/api/${API_PATH}/admin/products`);
      setProducts(rep.data.products);
    } catch (error) {
      console.error("獲取資料失敗", error.response);
    }
  };

  //product modal控制
  const productModalRef = useRef(null);
  const productModal = useRef(null);
  const [tempProduct, setTempProduct] = useState({});
  const openProductModal = (product) => {
    productModal.current.show();
    setTempProduct(product);
  };
  const closeProductModal = () => {
    productModal.current.hide();
  };
  // 新增、編輯modal控制
  // 建立表單
  const [templateForm, setTemplateForm] = useState(emptyProduct);
  const templateRef = useRef(null);
  const templateModal = useRef(null);
  const [formType, setFormType] = useState("create");
  const handleTemplateChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTemplateForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const openTemplateModal = (product = emptyProduct, type = "create") => {
    setFormType(type);
    setTemplateForm(type == "edit" ? product : emptyProduct);

    templateModal.current.show();
  };
  const closeTemplateModal = () => {
    templateModal.current.hide();
  };
  // 呼叫編輯、新增API
  const editForm = async () => {
    const payload = {
      ...templateForm,
      origin_price: Number(templateForm.origin_price),
      price: Number(templateForm.price),
      storageNum: Number(templateForm.storageNum),
      is_enabled: templateForm.is_enabled ? 1 : 0,
      imagesUrl: templateForm.imagesUrl || [],
    };
    try {
      if (formType == "edit") {
        // 修改
        await axios.put(
          `${API_BASE}/api/${API_PATH}/admin/product/${templateForm.id}`,
          { data: payload },
        );
        showSuccess("表單更新成功");
      } else {
        await axios.post(`${API_BASE}/api/${API_PATH}/admin/product`, {
          data: payload,
        });
        showSuccess("表單新增成功");
      }
      setTempProduct(payload);
      getData();
      closeTemplateModal();
    } catch (error) {
      console.error("表單更新失敗", error.response?.data || error);
      showError(error.response?.data?.message || "表單更新失敗");
    }
  };

  // alertModal控制
  const alertModalRef = useRef(null);
  const alertModal = useRef(null);
  const openAlertModal = () => {
    alertModal.current.show();
  };
  const closeAlertModal = () => {
    alertModal.current.hide();
  };

  // 呼叫刪除API
  const delForm = async () => {
    try {
      await axios.delete(
        `${API_BASE}/api/${API_PATH}/admin/product/${tempProduct.id}`,
      );
      closeAlertModal();
      closeProductModal();
      getData();
      showSuccess("表單刪除成功");
    } catch (error) {
      console.error("表單刪除失敗", error.response?.data || error);
      showError(error.response?.data?.message || "表單刪除失敗");
    }
  };

  // useEffect
  useEffect(() => {
    getData();
  }, []);
  // modal類要在refs宣告後面
  useEffect(() => {
    productModal.current = new bootstrap.Modal(productModalRef.current);
    templateModal.current = new bootstrap.Modal(templateRef.current);
    alertModal.current = new bootstrap.Modal(alertModalRef.current);
  }, []);

  return (
    <>
      {/* 產品內頁 */}
      <Product
        openProductModal={openProductModal}
        openTemplateModal={openTemplateModal}
        products={products}
      ></Product>

      {/* product modal */}
      <ProductModal
        tempProduct={tempProduct}
        openAlertModal={openAlertModal}
        openTemplateModal={openTemplateModal}
        productModalRef={productModalRef}
      ></ProductModal>

      {/* template modal */}
      <TemplateModal
        editForm={editForm}
        templateForm={templateForm}
        closeTemplateModal={closeTemplateModal}
        handleTemplateChange={handleTemplateChange}
        templateRef={templateRef}
        formType={formType}
      ></TemplateModal>

      {/* alert modal */}
      <AlertModal
        delForm={delForm}
        closeAlertModal={closeAlertModal}
        alertModalRef={alertModalRef}
      ></AlertModal>
    </>
  );
}

export default AdminApp;
