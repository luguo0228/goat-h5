import React from "react";
import lightIcon from "@/assets/images/light.svg";
import darkIcon from "@/assets/images/dark.svg";
import msgIcon from "@/assets/images/msg.svg";
import { useTheme } from "@/contexts/ThemeContext.jsx";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const copy =()=>{
    navigator.clipboard.writeText("111")
    alert('复制成功，请去其它浏览器粘贴访问')
  }
  return (
    <header>
      <div className="msg">
        <span className="icon" src={msgIcon} />
        <p>
          <span>
            检测到当前浏览器已拦截本站部分色情APP，如APP图标无法点击，请复制网址尝试不同浏览器访问！
          </span>
        </p>
        <button onClick={copy}>复制网址</button>
      </div>
      <div className="theme" onClick={toggleTheme}>
        {theme === "light" ? (
          <span className="light" />
        ) : (
          <span className="dark" />
        )}
      </div>
    </header>
  );
}
export default Header;
