import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ImageViewer } from "antd-mobile";
import "./style.css";

function Detail() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const view =()=>{
    setVisible(true)

  }
  return (
    <div className="detail">
      <nav>
        <div className="left">
          <span onClick={() => navigate(-1)}></span>
        </div>
        <div className="center ">应用详情</div>
        <div className="right"></div>
      </nav>
      <div className="main">
        <div className="info">
          <div className="left">
            <img
              src="https://gips3.baidu.com/it/u=3419425165,837936650&fm=3028&app=3028&f=JPEG&fmt=auto?w=1024&h=1024"
              alt=""
            />
          </div>
          <div className="right">
            <p>鼠鼠鼠</p>
          </div>
        </div>
        <div className="desc">
          是否在拖动超出内容区域时启用橡皮筋效果，仅在非 loop
          模式下生效是否在拖动超出内容区域时启用橡皮筋效果，仅在非 loop
          模式下生效是否在拖动超出内容区域时启用橡皮筋效果，仅在非 loop
          模式下生效
        </div>
        <div className="imgs">
          {/* <video controls autoplay playsinline>
            <source src="" type="video/mp4"></source>
          </video>
          <video controls autoplay playsinline>
            <source src="" type="video/mp4"></source>
          </video> */}
          <img onClick={view} src="https://gips1.baidu.com/it/u=3874647369,3220417986&fm=3028&app=3028&f=JPEG&fmt=auto?w=720&h=1280" />
          <img src="https://gips1.baidu.com/it/u=3874647369,3220417986&fm=3028&app=3028&f=JPEG&fmt=auto?w=720&h=1280" />
        </div>
        <div className="bnt">
          <a>
            <button>
              <span></span>下载
            </button>
          </a>
        </div>
      </div>
      <ImageViewer
        classNames={{
          mask: "customize-mask",
          body: "customize-body",
        }}
        image="https://gips1.baidu.com/it/u=3874647369,3220417986&fm=3028&app=3028&f=JPEG&fmt=auto?w=720&h=1280"
        visible={visible}
        onClose={() => {
          setVisible(false);
        }}
      />
    </div>
  );
}
export default Detail;
