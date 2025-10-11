import React, { useEffect, useRef } from "react";
// 输入/输出 value ---> oldValue//扩展自定义更新逻辑
//

// 缺失泛型约束
export default function usePrevious(
  value: unknown,
  Fn: (prev: unknown, next: unknown) => boolean
) {
  // 1 render
  console.log("value22", value);
  let oldValue = useRef(value);

  //3 commit dom更新后执行,
  useEffect(() => {
    if (Fn(oldValue.current, value)) {
      oldValue.current = value;
    }
    // 确实
  }, [value]);
  return oldValue.current;
  //2 render 生成jsx 虚拟dom等
  console.log("oldValue.current", oldValue.current);
}
