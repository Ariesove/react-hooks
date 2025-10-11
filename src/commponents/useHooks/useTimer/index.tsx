import React, { useEffect, useRef, useState } from "react";
// 定时器如何进行封装封装个100到0的到倒计时( )

// 最简单的写出来了

// 1.如果我想优化怎么办

// 2.传入新的参数 之前的setInteval 怎么销毁

// 3.useRef可以用来优化不
//初版 错误: 1. 直接写成函数调用了,无法做到,在组件初始化,以及只有依赖变化的时候,才去执行,避免
// 每渲染一次就清除再去创建,定时器就会不准
// 无法从组件生命周期销毁时,清除定时器,内存泄漏
// 当定时器清除为0 后,应该销毁,而不是
// 一碰到,定时器,订阅,立刻联想 内存泄漏
// 尽量不要去直接使用全局变量,从react状态去考虑
// export default (count = 100, delay = 1000) => {
//   const timerRef = useRef<null | number>(null);
//   if (timerRef.current) {
//     clearInterval(timerRef.current);
//   }
//   timerRef.current = setInterval(() => {
//     count--;
//     if (count === 0) return;
//     console.log("count", count);
//   }, delay);
// };

const useTimer = (count = 100, delay = 1000) => {
  const timerRef = useRef<number | undefined>(undefined);
  const [countState, setCountState] = useState<number>(count);
  const flagPause = useRef(false);
  if (timerRef.current) {
    clearInterval(timerRef.current);
  }
  const pause = () => {
    // 为何此时不放到依赖里
    flagPause.current = true;
  };
  const reUse = (newTime?: number) => {
    flagPause.current = false;
    if (newTime) {
      setCountState(newTime);
    }
  };
  useEffect(() => {
    if (countState === 0) {
      clearInterval(timerRef.current);
      // 这里有无必要
      timerRef.current = undefined;
    }
    timerRef.current = setInterval(() => {
      // 每次ref 的获取,类似全局变量,没有state 闭包的问题,所以没有必要作为依赖
      if (flagPause.current) {
        return;
      }
      // v-- 返回的是原值,导致值其实一直没变化
      setCountState((v) => v - 1);
    }, delay);
    // 这里简写有问题
    return () => {
      clearInterval(timerRef.current);
      timerRef.current = undefined;
    };
  }, [delay, countState]);
  return { countState, pause, reUse };
};
export default useTimer;
