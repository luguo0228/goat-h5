import React, { useState, useRef } from "react";
import { Swiper } from "antd-mobile";
import Header from "./copmonets/header";
import Title from "./copmonets/title";
import Grid5 from "./copmonets/grid5";
import Row from "./copmonets/row";
import Grid2 from "./copmonets/grid2";
import "./style.css";
import data from "./data.json";
import RecommendSvg from "@/components/recommendSvg";
import DatingZoneSvg from "@/components/datingZoneSvg";
import LiveZoneSvg from "@/components/liveZoneSvg";
function Home() {
  const swiperRef = useRef();
  const [index, setIndex] = useState(0);

  const [list, setList] = useState(data);
  const chose = (i) => {
    setIndex(i);
    swiperRef.current.swipeTo(i);
  };
  const onIndexChange = (i) => {
    setIndex(i);
  };

  return (
    <div className="home">
      <Header></Header>
      <div className="tabs">
        {list.map((item, i) => (
          <div
            className={index == i ? "tab active" : "tab"}
            key={i}
            onClick={() => chose(i)}
          >
            {item.tabs} {i + 1}
          </div>
        ))}
      </div>
      <div className="flex">
        <Swiper
          ref={swiperRef}
          style={{ "--height": "100%" }}
          indicator={() => null}
          onIndexChange={setIndex}
        >
          <Swiper.Item>
            <div className="scroll">
              <div className="box">
                <Title titleZh="官方推荐" titleEn="Recommend">
                  <RecommendSvg />
                </Title>
                <div className="grid5s">
                  {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item) => (
                    <Grid5 />
                  ))}
                </div>
                <Title titleZh="同城交友" titleEn="Dating Zone">
                  <DatingZoneSvg />
                </Title>
                <div className="rows">
                  {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item) => (
                    <Row />
                  ))}
                </div>
              </div>
            </div>
          </Swiper.Item>
          <Swiper.Item>
            <div className="scroll">
              <div className="box">
                <Title titleZh="同城交友" titleEn="Dating Zone">
                  <DatingZoneSvg />
                </Title>
                <div className="rows">
                  {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item) => (
                    <Row />
                  ))}
                </div>
              </div>
            </div>
          </Swiper.Item>

          <Swiper.Item>
            <div className="scroll">
              <div className="box">
                <Title titleZh="官方推荐" titleEn="Recommend">
                  <RecommendSvg />
                </Title>
                <div className="grid5s">
                  {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item) => (
                    <Grid5 />
                  ))}
                </div>
                <Title titleZh="直播专区" titleEn="Live Zone">
                  <LiveZoneSvg />
                </Title>
                <div className="grid2s">
                  {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item) => (
                    <Grid2 />
                  ))}
                </div>
              </div>
            </div>
          </Swiper.Item>

          <Swiper.Item>
            <div className="scroll">
              <div className="box">
                <Title titleZh="官方推荐" titleEn="Recommend">
                  <RecommendSvg />
                </Title>
                <div className="grid2s">
                  {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item) => (
                    <Grid2 />
                  ))}
                </div>
              </div>
            </div>
          </Swiper.Item>
        </Swiper>
      </div>
    </div>
  );
}
export default Home;
