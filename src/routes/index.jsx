// 路由表配置 - 使用懒加载优化首屏性能
import { lazy, Suspense } from "react";
import { Navigate } from "react-router-dom";
import Loading from "../components/loading";

// 懒加载包装函数 - 简化写法
const lazyPage = (importFn, needAuth = false) => {
  const Component = lazy(importFn);
  return (
    <Suspense fallback={<Loading />}>
      {needAuth ? (
        <ProtectedRoute>
          <Component />
        </ProtectedRoute>
      ) : (
        <Component />
      )}
    </Suspense>
  );
};

// 登录验证
const isAuthenticated = () => !!localStorage.getItem("token");
const ProtectedRoute = ({ children }) =>
  isAuthenticated() ? children : <Navigate to="/login" replace />;

const routes = [
 
  { path: "/", element: lazyPage(() => import("../pages/home/index.jsx")) },
  { path: "/detail", element: lazyPage(() => import("../pages/detail/index.jsx")) },
  
];



export { ProtectedRoute, isAuthenticated };
export default routes;
